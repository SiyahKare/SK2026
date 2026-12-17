"""Controlled fixtures only: no actual model weights, GPU, or cloud operations."""
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from api import app
from artifacts import manifest
from jobs import Registry
from review_lab import ReviewLab
from studio import Studio
from test_studio import dataset

def cases(n=30,wrong=False,with_answers=True):
    result=[]
    for i in range(n):
        r={"id":str(i),"messages":[{"role":"user","content":f"held-out question {i}"}],
           "reference":"yes","critical":i==0}
        if with_answers:
            r.update({"baseline":"yes","candidate":"no" if wrong and i==0 else "yes"})
        result.append(r)
    return result

class ReviewTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root=Path(tmp.name)/"studio"
        db=Path(tmp.name)/"jobs.db"
        env=patch.dict(os.environ,{"MODELFORGE_STUDIO_ROOT":str(root),"MODELFORGE_DB":str(db),"MODELFORGE_ADMIN_TOKEN":"z"*40})
        env.start()
        self.addCleanup(env.stop)
        self.s=Studio(root,Registry(db))
        self.lab=ReviewLab(self.s)
        ds=self.s.import_dataset(dataset(),True)
        self.spec={"dataset_id":ds["id"],"model":"Qwen/Qwen2.5-7B-Instruct","revision":"a"*40,
                   "max_steps":20,"max_length":2048,"hourly":"0.89","budget":"3","reserve":"1","minutes":60}
        self.jid=self.s.create_plan(self.spec)["id"]
        def fixture(data,out,model,revision,steps,length,timeout,approved):
            adapter=out/"training"/"adapter"
            adapter.mkdir(parents=True)
            (adapter/"adapter.safetensors").write_bytes(b"fixture only")
            return {"status":"succeeded","artifact":manifest(adapter)}
        with patch("studio.execute",side_effect=fixture):
            self.s.run(self.jid,True)
        self.client=TestClient(app)
        self.addCleanup(self.client.close)
        self.auth={"Authorization":"Bearer "+"z"*40}

    def test_review_api_and_explicit_approval(self):
        self.assertIn("Evaluation Lab",self.client.get("/studio").text)
        body={"job_id":self.jid,"cases":cases(),"authorized":True}
        self.assertEqual(self.client.post("/studio/releases",json=body).status_code,401)
        self.assertEqual(self.client.post("/studio/releases",json={**body,"authorized":False},headers=self.auth).status_code,422)
        r=self.client.post("/studio/releases",json=body,headers=self.auth)
        self.assertEqual(r.status_code,201,r.text)
        report=r.json()
        self.assertEqual(report["state"],"review_pending")
        self.assertEqual(report["evidence_source"],"operator_supplied")
        self.assertFalse(report["deployment_authorized"])
        rid=report["release_id"]
        with self.assertRaises(PermissionError):
            self.lab.approve(rid)
        from saas_runtime import verified_handoff
        with self.assertRaises(ValueError):
            verified_handoff(self.s.root,self.s.jobs.path,rid,True)
        decision=self.lab.approve(rid,True)
        self.assertEqual(verified_handoff(self.s.root,self.s.jobs.path,rid,True)["release_id"],rid)
        self.assertFalse(decision["deployment_authorized"])
        self.assertEqual(decision,self.lab.approve(rid,True))
        self.assertTrue(self.client.get("/studio/releases/"+rid,headers=self.auth).json()["review_approved"])
        self.assertEqual(self.lab.evaluate(self.jid,list(reversed(cases())),True),report)

    def test_blocked_critical_and_small_sample(self):
        for rows in (cases(wrong=True),cases(4)):
            r=self.lab.evaluate(self.jid,rows,True)
            self.assertEqual(r["state"],"blocked")
            with self.assertRaises(ValueError):
                self.lab.approve(r["release_id"],True)

    def test_holdout_leak_and_untrained(self):
        data=cases()
        data[0]["messages"]=[{"role":"user","content":"q0"}]
        with self.assertRaises(ValueError):
            self.lab.evaluate(self.jid,data,True)
        data=cases()
        data[0]["messages"]=data[1]["messages"]
        with self.assertRaises(ValueError):
            self.lab.evaluate(self.jid,data,True)
        other=self.s.create_plan(self.spec)["id"]
        with self.assertRaises(ValueError):
            self.lab.evaluate(other,cases(),True)

    def test_artifact_and_evidence_integrity(self):
        r=self.lab.evaluate(self.jid,cases(),True)
        rid=r["release_id"]
        evidence=self.lab.root()/rid/"evidence.json"
        data=evidence.read_bytes()
        evidence.write_bytes(data.replace(b'"candidate":"yes"',b'"candidate":"no"',1))
        with self.assertRaises(ValueError):
            self.lab.approve(rid,True)
        evidence.write_bytes(data)
        adapter=self.s.root/"runs"/self.jid/"training"/"adapter"/"adapter.safetensors"
        adapter.write_bytes(b"modified")
        with self.assertRaises(ValueError):
            self.lab.approve(rid,True)
        self.assertEqual(self.lab.list(),[])

    def test_benchmark_explicit_and_no_secret_storage(self):
        base={"model":"base","port":8000,"key":"secret-base"}
        cand={"model":"candidate","port":8001,"key":"secret-candidate"}
        with patch("review_lab.complete",return_value={"answer":"yes"}) as infer:
            with self.assertRaises(PermissionError):
                self.lab.benchmark(self.jid,cases(with_answers=False),base,cand)
            infer.assert_not_called()
            r=self.lab.benchmark(self.jid,cases(with_answers=False),base,cand,True)
            self.assertEqual(infer.call_count,60)
            self.assertEqual(r["evidence_source"],"loopback_reported")
            self.assertEqual(r["state"],"review_pending")
        text=(self.lab.root()/r["release_id"]/"evidence.json").read_text()
        self.assertNotIn("secret-base",text)
        self.assertNotIn("secret-candidate",text)

    def test_benchmark_failure_not_registered(self):
        base={"model":"base","port":8000,"key":"a"}
        cand={"model":"candidate","port":8001,"key":"b"}
        with patch("review_lab.complete",side_effect=RuntimeError("upstream unavailable")):
            with self.assertRaises(RuntimeError):
                self.lab.benchmark(self.jid,cases(with_answers=False),base,cand,True)
        self.assertEqual(self.lab.list(),[])
