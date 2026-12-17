import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from customer_runtime import MODEL, units, demo_invoke
from metering import Tariff
from saas_ledger import ManagedLedger,AdmissionDenied
from saas_runtime import managed_app,verified_handoff

class SaaSTests(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path=Path(tmp.name)/"saas.db"
        self.ledger=ManagedLedger(self.path)
        configs={MODEL:{"input_bound":units,"max_input":8192,"tariff":Tariff(1000000,2000000),"invoke":demo_invoke}}
        self.admin="a"*40
        self.headers={"Authorization":"Bearer "+self.admin}
        self.client=TestClient(managed_app(self.ledger,configs,self.admin))
        self.addCleanup(self.client.close)
        self.body={"model":MODEL,"messages":[{"role":"user","content":"hello"}],"max_tokens":8}

    def create(self,name,quota=2,credit=1000):
        r=self.client.post("/admin/tenants",headers=self.headers,json={"tenant":name,"daily_limit":quota,"balance_usd_micros":credit})
        self.assertEqual(r.status_code,201,r.text)
        key=self.client.post(f"/admin/tenants/{name}/keys",headers=self.headers).json()
        self.assertEqual(self.client.put(f"/admin/tenants/{name}/models",headers=self.headers,json={"model":MODEL,"enabled":True}).status_code,200)
        return key

    def auth(self,key):
        return {"Authorization":"Bearer "+key["api_key"]}

    def test_admin_and_tenant_isolation(self):
        self.assertEqual(self.client.get("/admin/tenants").status_code,401)
        a=self.create("a")
        b=self.create("b")
        self.assertEqual(self.client.get("/admin/tenants",headers=self.auth(a)).status_code,401)
        self.assertEqual(self.client.get("/v1/balance",headers=self.headers).status_code,401)
        self.assertEqual(self.client.get("/admin").headers["Cache-Control"],"no-store")
        r=self.client.post("/v1/chat/completions",headers=self.auth(a),json=self.body)
        self.assertEqual(r.status_code,200,r.text)
        self.assertEqual(len(self.client.get("/v1/usage",headers=self.auth(a)).json()["data"]),1)
        self.assertEqual(self.client.get("/v1/usage",headers=self.auth(b)).json()["data"],[])
        self.assertEqual(self.client.get("/v1/balance",headers=self.auth(b)).json()["balance_usd_micros"],1000)
        data=self.client.get("/admin/tenants/a",headers=self.headers).text
        self.assertNotIn(a["api_key"],data)
        self.assertNotIn(b["key_id"],data)
        stats=self.client.get("/admin/tenants/a",headers=self.headers).json()["stats"]
        self.assertEqual(stats["models"][0]["requests"],1)
        self.assertEqual(stats["credited_usd_micros"],1000)
        self.assertEqual(self.client.delete("/admin/tenants/b/keys/"+a["key_id"],headers=self.headers).status_code,404)

    def test_idempotency_quota_and_day_rollover(self):
        a=self.create("a",quota=1)
        h={**self.auth(a),"Idempotency-Key":"once"}
        self.assertEqual(self.client.post("/v1/chat/completions",headers=h,json=self.body).status_code,200)
        self.assertEqual(self.client.post("/v1/chat/completions",headers=h,json=self.body).status_code,409)
        self.assertEqual(self.client.post("/v1/chat/completions",headers=self.auth(a),json=self.body).status_code,429)
        self.assertEqual(self.client.get("/v1/quota",headers=self.auth(a)).json()["remaining"],0)
        with patch("saas_ledger.utc_day",return_value="2099-01-01"):
            self.assertEqual(self.client.post("/v1/chat/completions",headers=self.auth(a),json=self.body).status_code,200)
        self.assertEqual(len(self.ledger.history("a")),2)

    def test_revocation_suspend_entitlement_and_credit(self):
        a=self.create("a",credit=0)
        h=self.auth(a)
        self.assertEqual(self.client.post("/v1/chat/completions",headers=h,json=self.body).status_code,402)
        self.assertEqual(self.ledger.quota("a")["used"],0)
        self.assertEqual(self.client.post("/admin/tenants/a/credits",headers=self.headers,json={"amount_usd_micros":1000}).status_code,200)
        self.assertEqual(self.client.put("/admin/tenants/a/models",headers=self.headers,json={"model":MODEL,"enabled":False}).status_code,200)
        self.assertEqual(self.client.get("/v1/models",headers=h).json()["data"],[])
        self.assertEqual(self.client.post("/v1/chat/completions",headers=h,json=self.body).status_code,404)
        self.assertEqual(self.client.put("/admin/tenants/a/policy",headers=self.headers,json={"enabled":False,"daily_limit":2}).status_code,200)
        self.assertEqual(self.client.get("/v1/balance",headers=h).status_code,401)
        self.assertEqual(self.client.put("/admin/tenants/a/policy",headers=self.headers,json={"enabled":True,"daily_limit":2}).status_code,200)
        self.assertEqual(self.client.delete("/admin/tenants/a/keys/"+a["key_id"],headers=self.headers).status_code,200)
        self.assertEqual(self.client.get("/v1/balance",headers=h).status_code,401)
        self.assertEqual(self.client.get("/admin/tenants/a",headers=self.headers).json()["keys"],[])

    def test_concurrent_admission_and_restart(self):
        a=self.create("a",quota=1)
        def admit(i):
            try:
                self.ledger.reserve_request("a",a["api_key"],MODEL,100,str(i))
                return 200
            except AdmissionDenied as e:
                return e.status
        with ThreadPoolExecutor(max_workers=8) as pool:
            codes=list(pool.map(admit,range(8)))
        self.assertEqual(codes.count(200),1)
        self.assertEqual(codes.count(429),7)
        self.assertEqual(ManagedLedger(self.path).quota("a")["used"],1)
        self.assertEqual(ManagedLedger(self.path).balance("a"),900)

    def test_unmanaged_legacy_fails_closed_and_handoff_required(self):
        self.ledger.create_tenant("legacy",100)
        key=self.ledger.issue_key("legacy")
        self.assertIsNone(self.ledger.authenticate(key))
        with self.assertRaises(ValueError):
            verified_handoff("missing","missing","e"*64,False)
        with self.assertRaises(ValueError):
            verified_handoff("missing","missing","e"*64,True)
