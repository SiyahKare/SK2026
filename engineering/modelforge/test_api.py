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
