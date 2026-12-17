"""Customer pilot: offline simulation or explicitly configured loopback inference."""
import argparse
import base64
import hashlib
import os
from pathlib import Path
from threading import BoundedSemaphore

from fastapi.responses import HTMLResponse
from customer_api import create_app
from metering import Tariff
from tenant_ledger import Ledger
from serving import complete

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
    return build_panel(ledger, tenant, {
        MODEL: {"tenants": {tenant}, "input_bound": units, "max_input": 8192,
                "tariff": Tariff(1_000_000, 2_000_000), "invoke": demo_invoke}
    }, "offline_demo")

def build_local(ledger, tenant, model, upstream_port, upstream_key, context_tokens,
                max_output=512, tariff=Tariff(1_000_000, 2_000_000)):
    config=local_config(model,upstream_port,upstream_key,context_tokens,max_output,tariff)
    config["tenants"]={tenant}
    return build_panel(ledger,tenant,{model:config},"local_inference")

def local_config(model,upstream_port,upstream_key,context_tokens,max_output,tariff):
    """Reserve against a configured full upstream context, not guessed tokens.
    Operator must configure the upstream to enforce this context ceiling.
    All credit is fictitious; uncertainty is never auto-refunded.
    """
    if not isinstance(model,str) or not model.strip() or len(model)>200 or model==MODEL:
        raise ValueError("Explicit upstream model name required")
    if type(upstream_port) is not int or not 1<=upstream_port<=65535 or not upstream_key or "\n" in upstream_key or "\r" in upstream_key:
        raise ValueError("Invalid loopback upstream configuration")
    if type(context_tokens) is not int or not 128<=context_tokens<=131072:
        raise ValueError("Invalid context limit")
    if type(max_output) is not int or not 1<=max_output<=min(2048,context_tokens-1):
        raise ValueError("Invalid output limit")
    config={"input_bound":lambda messages:context_tokens,
            "max_input":context_tokens,"max_output":max_output,"tariff":tariff,
            "gate":BoundedSemaphore(1),
            "invoke":lambda messages,limit:complete(model,messages,upstream_key,limit,upstream_port)}
    return config

def build_panel(ledger, tenant, models, mode, managed=False):
    if not managed:
        ledger.balance(tenant)  # Fail closed unless the tenant already exists.
    app=create_app(ledger,models,managed=managed)
    panel = Path(__file__).with_name("customer_panel.html").read_text(encoding="utf-8")
    if mode=="local_inference":
        panel=panel.replace("Offline simülasyon. Gerçek model çalışmaz; kredi ve token değerleri test amaçlıdır. Ödeme alınmaz.",
            "Yerel model bağlantısı. Gerçek yanıt ve sunucunun bildirdiği token kullanımı; krediler test amaçlıdır. Ödeme alınmaz.")
        panel=panel.replace("Simüle kullanım:", "Model sunucusu kullanımı:")
    if managed:
        panel=panel.replace("Yerel pilot","Çok müşterili yerel pilot").replace('id="quotaStatus" hidden','id="quotaStatus"')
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
        return {"status": "ok", "mode": mode, "external_calls": False,
                "upstream": "loopback_configured_not_probed" if mode=="local_inference" else "none"}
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
    serve.add_argument("--mode", choices=["demo","local"], default="demo")
    serve.add_argument("--model")
    serve.add_argument("--upstream-port", type=int, default=8000)
    serve.add_argument("--context-tokens", type=int)
    serve.add_argument("--max-output", type=int, default=512)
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
    if args.mode=="local":
        if args.host!="127.0.0.1" or args.port==args.upstream_port:
            parser.error("Local inference pilot requires loopback binding and distinct ports")
        if args.context_tokens is None or not args.model:
            parser.error("Local mode requires --model and --context-tokens")
        try:
            app=build_local(ledger,args.tenant,args.model,args.upstream_port,
                os.environ.get("MODELFORGE_UPSTREAM_KEY",""),args.context_tokens,args.max_output)
        except ValueError as exc:
            parser.error(str(exc))
    else:
        app=build_demo(ledger,args.tenant)
    uvicorn.run(app, host=args.host, port=args.port)

if __name__ == "__main__":
    main()
