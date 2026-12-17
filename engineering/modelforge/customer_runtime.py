"""Explicit offline customer pilot. No external model, payment or GPU calls."""
import argparse
import base64
import hashlib
import os
from pathlib import Path

from fastapi.responses import HTMLResponse
from customer_api import create_app
from metering import Tariff
from tenant_ledger import Ledger

MODEL = "offline-demo"
DEMO_BALANCE = 1_000_000
# Simulation uses whitespace units, NOT actual model tokenizer counts.
def units(messages):
    return sum(len(m["content"].split()) + 1 for m in messages)

def demo_invoke(messages, limit):
    answer = " ".join("Demo response only. No language model was called.".split()[:limit])
    return {"answer": answer, "usage": {
        "prompt_tokens": units(messages),
        "completion_tokens": len(answer.split()),
        "total_tokens": units(messages) + len(answer.split()),
    }}

def build_demo(ledger, tenant):
    ledger.balance(tenant)  # Fail closed unless the tenant already exists.
    app = create_app(ledger, {
        MODEL: {"tenants": {tenant}, "input_bound": units, "max_input": 8192,
                "tariff": Tariff(1_000_000, 2_000_000), "invoke": demo_invoke}
    })
    panel = Path(__file__).with_name("customer_panel.html").read_text(encoding="utf-8")
    script = panel.split("<script>", 1)[1].split("</script>", 1)[0]
    digest = base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()

    @app.middleware("http")
    async def privacy(request, call_next):
        response = await call_next(request)
        response.headers["Cache-Control"] = "no-store"
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "no-referrer"
        return response

    @app.get("/", response_class=HTMLResponse)
    def home():
        return HTMLResponse(panel, headers={
            "Content-Security-Policy": f"default-src 'none'; script-src 'sha256-{digest}'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
        })

    @app.get("/health")
    def health():
        return {"status": "ok", "mode": "offline_demo", "external_calls": False}
    return app

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", required=True, type=Path)
    parser.add_argument("--tenant", default="demo")
    sub = parser.add_subparsers(dest="action", required=True)
    sub.add_parser("init", help="Create an explicitly local simulated-credit tenant")
    sub.add_parser("issue-key", help="Create another key for an existing tenant")
    serve = sub.add_parser("serve")
    serve.add_argument("--host", default="127.0.0.1", choices=["127.0.0.1", "0.0.0.0"])
    serve.add_argument("--port", type=int, default=8102)
    args = parser.parse_args()
    os.umask(0o077)
    if args.action == "init":
        ledger = Ledger(args.db)
        ledger.create_tenant(args.tenant, DEMO_BALANCE)
        print(ledger.issue_key(args.tenant))
        return
    if not args.db.is_file():
        parser.error("Demo ledger missing; run init explicitly first")
    ledger = Ledger(args.db)
    if args.action == "issue-key":
        ledger.balance(args.tenant)
        print(ledger.issue_key(args.tenant))
        return
    import uvicorn
    uvicorn.run(build_demo(ledger, args.tenant), host=args.host, port=args.port)

if __name__ == "__main__":
    main()
