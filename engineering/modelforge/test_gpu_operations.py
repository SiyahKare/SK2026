import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from fastapi.testclient import TestClient
from api import app
from gpu_operations import GPUOperations,now
from jobs import Registry
from studio import Studio
from test_studio import dataset
from provider_status import observe

class GPUOpsTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root=Path(tmp.name)/"studio"
        db=Path(tmp.name)/"jobs.db"
        env=patch.dict(os.environ,{"MODELFORGE_STUDIO_ROOT":str(root),"MODELFORGE_DB":str(db),"MODELFORGE_ADMIN_TOKEN":"x"*40})
        env.start()
        self.addCleanup(env.stop)
        self.s=Studio(root,Registry(db))
        self.ops=GPUOperations(self.s)
        ds=self.s.import_dataset(dataset(),True)
        self.spec={"dataset_id":ds["id"],"model":"Qwen/Qwen2.5-7B-Instruct","revision":"a"*40,
                   "max_steps":20,"max_length":2048,"hourly":"0.89","budget":"3","reserve":"1","minutes":120}
        self.job=self.s.create_plan(self.spec)["id"]
        self.client=TestClient(app)
        self.addCleanup(self.client.close)
        self.h={"Authorization":"Bearer "+"x"*40}
        self.body={"job_id":self.job,"provider":"runpod","offer_id":"offer-1","hourly_total_usd":"0.89","vram_gb":32,"disk_gb":80,"minutes":120,"expires_in":300,"verified":True}

    def create(self):
        r=self.client.post("/gpu/operations",headers=self.h,json=self.body)
        self.assertEqual(r.status_code,201,r.text)
        return r.json()["id"]

    def action(self,rid,action,body):
        return self.client.post(f"/gpu/operations/{rid}/{action}",headers=self.h,json=body)

    def test_api_lifecycle_and_billing(self):
        self.assertIn("GPU Operations",self.client.get("/gpu-ops").text)
        self.assertEqual(self.client.get("/gpu/operations").status_code,401)
        self.assertEqual(self.client.post("/gpu/operations",headers=self.h,json={**self.body,"verified":False}).status_code,422)
        rid=self.create()
        self.assertEqual(self.client.post("/gpu/operations",headers=self.h,json=self.body).status_code,409)
        self.assertEqual(self.action(rid,"attach",{"instance":"pod1","started":now(),"actual_rate":"0.89","confirmed":True}).status_code,422)
        self.assertEqual(self.action(rid,"approve",{"confirmed":False}).status_code,422)
        r=self.action(rid,"approve",{"confirmed":True})
        self.assertEqual(r.json()["state"],"approved")
        self.assertFalse(r.json()["automatic_provider_actions"])
        started=now()
        r=self.action(rid,"attach",{"instance":"pod1","started":started,"actual_rate":"0.89","confirmed":True})
        self.assertEqual(r.json()["state"],"active",r.text)
        with patch("api.configured_observation",return_value={"status":"not_listed","billing_confirmed":False}):
            r=self.action(rid,"observe",{})
        self.assertEqual(r.json()["state"],"active")
        self.assertEqual(self.action(rid,"billing",{"total":"0.5","confirmed":True,"reference":"bill"}).status_code,422)
        self.assertEqual(self.action(rid,"cancel",{}).status_code,422)
        self.assertEqual(self.action(rid,"cleanup",{}).json()["state"],"cleanup_pending")
        self.assertEqual(self.action(rid,"destroyed",{"stopped_at":now(),"confirmed":True,"reference":"console record"}).json()["state"],"destroyed_pending_billing")
        r=self.action(rid,"billing",{"total":"3.1","confirmed":True,"reference":"final bill"})
        self.assertEqual(r.json()["state"],"closed")
        self.assertTrue(r.json()["budget_exceeded"])

    def test_deadline_and_completed_job(self):
        rid=self.create()
        self.ops.approve(rid,True)
        start=now()
        self.ops.attach(rid,"pod2",start,"0.89",True)
        with patch("gpu_operations.now",return_value=start+7200):
            self.assertEqual(self.ops.get(rid)["state"],"cleanup_pending")
            self.assertEqual(self.ops.attention()[0]["id"],rid)
        self.s.jobs.transition("operator",self.job,"queued","cancelled")
        self.assertEqual(GPUOperations(self.s).get(rid)["state"],"cleanup_pending")

    def test_job_completion_immediately_requires_cleanup(self):
        rid=self.create()
        self.ops.approve(rid,True)
        self.ops.attach(rid,"pod3",now(),"0.89",True)
        self.s.jobs.transition("operator",self.job,"queued","running")
        self.s.jobs.transition("operator",self.job,"running","succeeded")
        self.assertEqual(self.ops.get(rid)["state"],"cleanup_pending")

    def test_expired_quote_and_price_overrun(self):
        rid=self.create()
        with patch("gpu_operations.now",return_value=now()+301):
            with self.assertRaises(ValueError):
                self.ops.approve(rid,True)
        self.ops.cancel(rid)
        rid=self.create()
        self.ops.approve(rid,True)
        self.assertEqual(self.ops.attach(rid,"pod4",now(),"1.00",True)["state"],"cleanup_pending")

    def test_unaffordable_or_unverified(self):
        self.assertEqual(self.client.post("/gpu/operations",headers=self.h,json={**self.body,"hourly_total_usd":"2"}).status_code,422)
        self.assertEqual(self.client.post("/gpu/operations",headers=self.h,json={**self.body,"minutes":121}).status_code,422)
        self.assertEqual(self.client.post("/gpu/operations",headers=self.h,json={**self.body,"vram_gb":24}).status_code,422)

class ObservationTests(unittest.TestCase):
    def test_read_only_and_unavailable(self):
        with patch("provider_status.request_json") as p:
            self.assertEqual(observe("runpod","p")["status"],"not_configured")
            p.assert_not_called()
            p.return_value={"data":{"myself":{"pods":[{"id":"p","desiredStatus":"EXITED"}]}}}
            data=observe("runpod","p",runpod_key="fixture")
            self.assertEqual(data["state_kind"],"desired")
            self.assertFalse(data["billing_confirmed"])
            self.assertIn("query",p.call_args.args[2])
            p.return_value={"instances":[{"id":42,"actual_status":"running"}]}
            self.assertEqual(observe("vast","42",vast_key="fixture")["reported_state"],"running")
            self.assertEqual(len(p.call_args.args),2)
            self.assertEqual(observe("vast","43",vast_key="fixture")["status"],"not_listed")
            p.side_effect=RuntimeError("secret")
            data=observe("vast","42",vast_key="fixture")
            self.assertEqual(data["status"],"unavailable")
            self.assertNotIn("secret",str(data))
