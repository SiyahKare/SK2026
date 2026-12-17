import tempfile
import unittest
from pathlib import Path
from fastapi.testclient import TestClient
from customer_runtime import build_demo, MODEL, DEMO_BALANCE
from tenant_ledger import Ledger

class RuntimeTests(unittest.TestCase):
    def test_panel_to_usage(self):
        with tempfile.TemporaryDirectory() as tmp:
            ledger = Ledger(Path(tmp) / "demo.db")
            for name in ("demo", "other"):
                ledger.create_tenant(name, DEMO_BALANCE)
            key = ledger.issue_key("demo")
            other = ledger.issue_key("other")
            client = TestClient(build_demo(ledger, "demo"))
            auth = {"Authorization": "Bearer " + key}
            auth_other = {"Authorization": "Bearer " + other}
            panel = client.get("/")
            self.assertEqual(panel.status_code, 200)
            self.assertIn("Offline simülasyon", panel.text)
            self.assertIn("sha256-", panel.headers["Content-Security-Policy"])
            self.assertEqual(client.get("/health").json()["external_calls"], False)
            for path in ("/v1/models", "/v1/balance", "/v1/usage"):
                self.assertEqual(client.get(path).status_code, 401)
            self.assertEqual(client.get("/v1/models", headers=auth_other).json()["data"], [])
            self.assertEqual(client.get("/v1/models", headers=auth).json()["data"][0]["id"], MODEL)
            body = {"model": MODEL, "messages": [{"role": "user", "content": "hello"}], "max_tokens": 8}
            self.assertEqual(client.post("/v1/chat/completions", json=body, headers=auth_other).status_code, 404)
            result = client.post("/v1/chat/completions", json=body, headers=auth)
            self.assertEqual(result.status_code, 200)
            self.assertIn("Demo", result.json()["choices"][0]["message"]["content"])
            history = client.get("/v1/usage", headers=auth).json()["data"]
            self.assertEqual(len(history), 1)
            self.assertEqual(history[0]["state"], "settled")
            self.assertEqual(history[0]["id"], result.json()["id"])
            self.assertEqual(client.get("/v1/balance", headers=auth).json()["balance_usd_micros"], DEMO_BALANCE-history[0]["actual_usd_micros"])
            self.assertEqual(client.get("/v1/usage", headers=auth_other).json()["data"], [])
            self.assertEqual(client.get("/v1/usage?limit=0", headers=auth).status_code, 422)
            self.assertEqual(client.get("/v1/balance",headers=auth).headers["Cache-Control"], "no-store")
            ledger.revoke("demo", key)
            self.assertEqual(client.get("/v1/balance", headers=auth).status_code, 401)

    def test_no_uninitialized_tenant(self):
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(ValueError):
                build_demo(Ledger(Path(tmp) / "demo.db"), "missing")
