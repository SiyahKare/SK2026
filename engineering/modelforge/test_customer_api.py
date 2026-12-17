import tempfile
import unittest
from pathlib import Path
from fastapi.testclient import TestClient
from tenant_ledger import Ledger
from metering import Tariff
from customer_api import create_app

class CustomerAPITests(unittest.TestCase):
    def test_customer_flow(self):
        with tempfile.TemporaryDirectory() as tmp:
            ledger=Ledger(Path(tmp)/"ledger.db")
            for t in ("a","b"):
                ledger.create_tenant(t,1000)
            a=ledger.issue_key("a")
            b=ledger.issue_key("b")
            models={"demo":{"tenants":{"a"},"input_bound":lambda m:100,"max_input":200,
                            "tariff":Tariff(1000000,2000000),
                            "invoke":lambda m,n:{"answer":"ok","usage":{"prompt_tokens":10,"completion_tokens":5}}}}
            client=TestClient(create_app(ledger,models))
            payload={"model":"demo","messages":[{"role":"user","content":"hello"}],"max_tokens":20}
            self.assertEqual(client.post("/v1/chat/completions",json=payload).status_code,401)
            self.assertEqual(client.post("/v1/chat/completions",json=payload,headers={"Authorization":"Bearer "+b}).status_code,404)
            result=client.post("/v1/chat/completions",json=payload,headers={"Authorization":"Bearer "+a})
            self.assertEqual(result.status_code,200)
            self.assertEqual(result.json()["choices"][0]["message"]["content"],"ok")
            self.assertEqual(ledger.balance("a"),980)
            self.assertEqual(ledger.balance("b"),1000)
