import os
import tempfile
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from api import app

class ApiTests(unittest.TestCase):
    def test_lifecycle(self):
        with tempfile.TemporaryDirectory() as d, patch.dict(os.environ,{"MODELFORGE_DB":d+"/jobs.db","MODELFORGE_ADMIN_TOKEN":"x"*40}):
            c=TestClient(app)
            h={"Authorization":"Bearer "+"x"*40}
            spec={"revision":"test","dataset_id":"synthetic","hourly":"0.8","budget":"3","reserve":"1"}
            self.assertEqual(c.post("/jobs",json=spec).status_code,401)
            r=c.post("/jobs",json=spec,headers=h)
            self.assertEqual(r.status_code,201,r.text)
            j=r.json()["id"]
            self.assertEqual(c.get("/jobs/"+j,headers=h).json()["status"],"queued")
            self.assertEqual(c.post("/jobs/"+j+"/cancel",headers=h).status_code,200)
            self.assertEqual(c.post("/jobs/"+j+"/cancel",headers=h).status_code,409)
            self.assertEqual(c.get("/jobs/"+j,headers=h).json()["status"],"cancelled")
            self.assertEqual(c.post("/jobs",json={**spec,"reserve":"4"},headers=h).status_code,422)

    def test_panel_and_job_list(self):
        from jobs import Registry
        import hashlib
        import base64
        with tempfile.TemporaryDirectory() as d, patch.dict(os.environ,{"MODELFORGE_DB":d+"/jobs.db","MODELFORGE_ADMIN_TOKEN":"x"*40}):
            c=TestClient(app)
            h={"Authorization":"Bearer "+"x"*40}
            panel=c.get("/")
            self.assertEqual(panel.status_code,200)
            self.assertIn("ModelForge",panel.text)
            self.assertEqual(panel.headers["Cache-Control"],"no-store")
            script=panel.text.split("<script>",1)[1].split("</script>",1)[0]
            digest=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
            self.assertIn("sha256-"+digest,panel.headers["Content-Security-Policy"])
            self.assertEqual(c.get("/jobs").status_code,401)
            self.assertEqual(c.get("/jobs",headers=h).json(),{"jobs":[]})
            Registry(d+"/jobs.db").create("different-tenant",{"private":True})
            spec={"revision":"test","dataset_id":"synthetic","hourly":"0.8","budget":"3","reserve":"1"}
            j=c.post("/jobs",json=spec,headers=h).json()["id"]
            rows=c.get("/jobs",headers=h).json()["jobs"]
            self.assertEqual([item["id"] for item in rows],[j])
            self.assertEqual(c.get("/jobs?limit=101",headers=h).status_code,422)
            c.post("/jobs/"+j+"/cancel",headers=h)
            self.assertEqual(c.get("/jobs",headers=h).json()["jobs"][0]["status"],"cancelled")
