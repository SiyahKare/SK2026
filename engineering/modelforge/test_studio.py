import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from fastapi.testclient import TestClient

from api import app
from artifacts import manifest
from jobs import Registry
from studio import Studio

def dataset(n=20):
    return "\n".join(json.dumps({"messages":[{"role":"user","content":f"q{i}"},
        {"role":"assistant","content":f"a{i}"}]}) for i in range(n))

class StudioTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root=Path(tmp.name)/"studio"
        self.db=Path(tmp.name)/"jobs.db"
        self.env=patch.dict(os.environ,{"MODELFORGE_STUDIO_ROOT":str(self.root),"MODELFORGE_DB":str(self.db),"MODELFORGE_ADMIN_TOKEN":"x"*40})
        self.env.start()
        self.addCleanup(self.env.stop)
        self.auth={"Authorization":"Bearer "+"x"*40}
        self.client=TestClient(app)
        self.addCleanup(self.client.close)
        self.studio=Studio(self.root,Registry(self.db))

    def import_data(self):
        return self.studio.import_dataset(dataset(),True)

    def spec(self,ds):
        return {"dataset_id":ds["id"],"model":"Qwen/Qwen2.5-7B-Instruct","revision":"a"*40,
            "max_steps":20,"max_length":2048,"hourly":"0.89","budget":"3","reserve":"1","minutes":60}

    def test_full_api_flow(self):
        panel=self.client.get("/studio")
        self.assertEqual(panel.status_code,200)
        self.assertIn("Training Studio",panel.text)
        self.assertIn("sha256-",panel.headers["Content-Security-Policy"])
        self.assertIn('href="/studio"',self.client.get("/").text)
        for endpoint in ("/studio/datasets","/studio/models"):
            self.assertEqual(self.client.get(endpoint).status_code,401)
        body={"jsonl":dataset(),"authorized":True}
        self.assertEqual(self.client.post("/studio/datasets",json=body).status_code,401)
        self.assertEqual(self.client.post("/studio/datasets",json={**body,"authorized":False},headers=self.auth).status_code,422)
        r=self.client.post("/studio/datasets",json=body,headers=self.auth)
        self.assertEqual(r.status_code,201,r.text)
        ds=r.json()
        self.assertEqual((ds["train"],ds["validation"]),(18,2))
        self.assertEqual(self.client.get("/studio/datasets",headers=self.auth).json()["data"],[ds])
        with patch("studio.execute") as gpu:
            r=self.client.post("/studio/plans",json=self.spec(ds),headers=self.auth)
            self.assertEqual(r.status_code,201,r.text)
            queued=r.json()
            self.assertTrue(queued["spec"]["execution_requires_cli_approval"])
            self.assertFalse(queued["spec"]["gpu_provisioned"])
            gpu.assert_not_called()
        self.assertEqual(self.client.get("/jobs/"+queued["id"],headers=self.auth).json()["status"],"queued")
        self.assertEqual(self.client.post("/jobs/"+queued["id"]+"/cancel",headers=self.auth).status_code,200)
        self.assertEqual(self.client.get("/studio/models",headers=self.auth).json(),{"data":[]})

    def test_deterministic_dataset_and_conflicts(self):
        ds=self.import_data()
        self.assertEqual(ds,self.studio.import_dataset("\n".join(reversed(dataset().splitlines())),True))
        row=json.dumps({"messages":[{"role":"user","content":"q0"},{"role":"assistant","content":"other answer"}]})
        with self.assertRaises(ValueError):
            self.studio.import_dataset(dataset()+"\n"+row,True)
        with self.assertRaises(ValueError):
            self.studio.import_dataset(dataset(),False)

    def test_tamper_and_unpinned_blocked(self):
        ds=self.import_data()
        self.assertEqual(self.client.post("/studio/plans",json={**self.spec(ds),"revision":"master"},headers=self.auth).status_code,422)
        self.assertEqual(self.client.post("/studio/plans",json={**self.spec(ds),"dataset_id":"b"*64},headers=self.auth).status_code,404)
        (self.root/"datasets"/ds["id"]/"train.jsonl").write_text("tampered")
        self.assertEqual(self.client.post("/studio/plans",json=self.spec(ds),headers=self.auth).status_code,422)
        self.assertEqual(self.client.get("/studio/datasets",headers=self.auth).json()["data"],[])

    def test_execution_requires_explicit_approval(self):
        job=self.studio.create_plan(self.spec(self.import_data()))
        with patch("studio.execute") as execute:
            with self.assertRaises(PermissionError):
                self.studio.run(job["id"])
            execute.assert_not_called()
        self.assertEqual(self.studio.jobs.get("operator",job["id"])["status"],"queued")

    def test_successful_execution_fixture_registers_unreviewed(self):
        job=self.studio.create_plan(self.spec(self.import_data()))
        def fixture(data,out,model,revision,steps,length,timeout,approved):
            self.assertTrue(approved)
            self.assertEqual(timeout,3600)
            adapter=out/"training"/"adapter"
            adapter.mkdir(parents=True)
            (adapter/"adapter.safetensors").write_bytes(b"test fixture, not weights")
            return {"status":"succeeded","artifact":manifest(adapter)}
        with patch("studio.execute",side_effect=fixture) as run:
            self.studio.run(job["id"],True)
            run.assert_called_once()
            with self.assertRaises(ValueError):
                self.studio.run(job["id"],True)
        self.assertEqual(self.studio.jobs.get("operator",job["id"])["status"],"succeeded")
        model=self.studio.models().list()[0]
        self.assertEqual(model["metadata"]["state"],"unreviewed")
        self.assertFalse(model["metadata"]["deployment_authorized"])

    def test_execution_failure_and_tamper(self):
        ds=self.import_data()
        job=self.studio.create_plan(self.spec(ds))
        with patch("studio.execute",return_value={"status":"timed_out"}):
            self.studio.run(job["id"],True)
        self.assertEqual(self.studio.jobs.get("operator",job["id"])["status"],"failed")
        self.assertEqual(self.studio.models().list(),[])
        other=self.studio.create_plan(self.spec(ds))
        (self.root/"datasets"/ds["id"]/"validation.jsonl").write_text("tampered")
        with patch("studio.execute") as run:
            with self.assertRaises(ValueError):
                self.studio.run(other["id"],True)
            run.assert_not_called()
