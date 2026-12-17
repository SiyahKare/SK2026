"""Actual loopback HTTP transport with a controlled upstream fixture, not an LLM."""
import json
import os
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from customer_runtime import build_local, DEMO_BALANCE
from tenant_ledger import Ledger

class Upstream(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        self.server.calls.append((self.path,self.headers.get("Authorization"),
            json.loads(self.rfile.read(int(self.headers["Content-Length"])))))
        if self.server.behavior=="redirect":
            self.send_response(307)
            self.send_header("Location","http://127.0.0.1:1/never-follow")
            self.end_headers()
            return
        if self.server.behavior=="wait":
            self.server.entered.set()
            self.server.release.wait(10)
        usage={"prompt_tokens":12,"completion_tokens":3,"total_tokens":15}
        if self.server.behavior=="invalid_usage":
            usage={"prompt_tokens":513,"completion_tokens":3,"total_tokens":516}
        data=json.dumps({"model":"fixture-qwen","choices":[{"message":{"content":"fixture response"}}],"usage":usage}).encode()
        self.send_response(200)
        self.send_header("Content-Type","application/json")
        self.send_header("Content-Length",str(len(data)))
        self.end_headers()
        self.wfile.write(data)

class LocalTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.ledger=Ledger(Path(self.tmp.name)/"test.db")
        self.ledger.create_tenant("a",DEMO_BALANCE)
        self.key=self.ledger.issue_key("a")
        self.auth={"Authorization":"Bearer "+self.key}
        self.server=ThreadingHTTPServer(("127.0.0.1",0),Upstream)
        self.server.calls=[]
        self.server.behavior="ok"
        self.server.entered=threading.Event()
        self.server.release=threading.Event()
        worker=threading.Thread(target=self.server.serve_forever,daemon=True)
        worker.start()
        def cleanup():
            self.server.release.set()
            self.server.shutdown()
            self.server.server_close()
            worker.join(5)
        self.addCleanup(cleanup)
        self.app=build_local(self.ledger,"a","fixture-qwen",self.server.server_port,"upstream-only",512,32)
        self.client=TestClient(self.app)
        self.addCleanup(self.client.close)
        self.body={"model":"fixture-qwen","messages":[{"role":"user","content":"hello"}],"max_tokens":16}

    def test_http_and_settlement(self):
        with patch.dict(os.environ,{"HTTP_PROXY":"http://127.0.0.1:1","NO_PROXY":""}):
            r=self.client.post("/v1/chat/completions",headers=self.auth,json=self.body)
        self.assertEqual(r.status_code,200)
        self.assertEqual(r.json()["choices"][0]["message"]["content"],"fixture response")
        self.assertEqual(r.json()["usage"]["total_tokens"],15)
        self.assertEqual(self.ledger.balance("a"),DEMO_BALANCE-18)
        self.assertEqual(self.server.calls[0][0],"/v1/chat/completions")
        self.assertEqual(self.server.calls[0][1],"Bearer upstream-only")
        self.assertNotIn(self.key,json.dumps(self.server.calls))
        self.assertIn("Yerel model bağlantısı",self.client.get("/").text)
        self.assertEqual(self.client.get("/health").json()["upstream"],"loopback_configured_not_probed")

    def test_unauthorized_and_limit(self):
        self.assertEqual(self.client.post("/v1/chat/completions",json=self.body).status_code,401)
        self.assertEqual(self.client.post("/v1/chat/completions",headers=self.auth,json={**self.body,"max_tokens":33}).status_code,422)
        self.assertEqual(self.server.calls,[])
        self.assertEqual(self.ledger.balance("a"),DEMO_BALANCE)

    def test_invalid_usage_keeps_reservation(self):
        self.server.behavior="invalid_usage"
        r=self.client.post("/v1/chat/completions",headers=self.auth,json=self.body)
        self.assertEqual(r.status_code,503)
        self.assertEqual(r.json()["detail"]["state"],"reconciliation_required")
        self.assertEqual(self.ledger.history("a")[0]["state"],"reserved")
        self.assertEqual(self.ledger.balance("a"),DEMO_BALANCE-544)

    def test_redirect_not_followed(self):
        self.server.behavior="redirect"
        r=self.client.post("/v1/chat/completions",headers=self.auth,json=self.body)
        self.assertEqual(r.status_code,503)
        self.assertEqual(len(self.server.calls),1)
        self.assertEqual(self.ledger.history("a")[0]["state"],"reserved")

    def test_parallel_inference_blocked(self):
        self.server.behavior="wait"
        results=[]
        thread=threading.Thread(target=lambda:results.append(self.client.post("/v1/chat/completions",headers=self.auth,json=self.body)))
        thread.start()
        try:
            self.assertTrue(self.server.entered.wait(5))
            r=self.client.post("/v1/chat/completions",headers=self.auth,json=self.body)
            self.assertEqual(r.status_code,429)
            self.assertEqual(len(self.ledger.history("a")),1)
        finally:
            self.server.release.set()
            thread.join(10)
        self.assertEqual(results[0].status_code,200)

    def test_unknown_or_missing_configuration(self):
        for model,port,ctx in (("offline-demo",8000,512),("qwen",0,512),("qwen",8000,0)):
            with self.assertRaises(ValueError):
                build_local(self.ledger,"a",model,port,"key",ctx,32)
