"""Explicit managed customer pilot. Local SQLite; no payments or cloud calls."""
import argparse
import base64
import hashlib
import os
import secrets
import sqlite3
from pathlib import Path

from fastapi import Depends, Header, HTTPException
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, Field, StrictBool, StrictInt
from customer_runtime import MODEL, units, demo_invoke, build_panel, local_config
from metering import Tariff
from saas_ledger import ManagedLedger

class NewTenant(BaseModel):
    tenant: str = Field(pattern=r"^[a-zA-Z0-9_-]{1,64}$")
    balance_usd_micros: StrictInt = Field(ge=0,le=10**12)
    daily_limit: StrictInt = Field(ge=1,le=100000)

class Policy(BaseModel):
    enabled: StrictBool
    daily_limit: StrictInt = Field(ge=1,le=100000)

class Credit(BaseModel):
    amount_usd_micros: StrictInt = Field(gt=0,le=10**12)

class Entitlement(BaseModel):
    model: str = Field(min_length=1,max_length=200)
    enabled: StrictBool

def managed_app(ledger,models,admin_token,mode="offline_demo"):
    if not isinstance(admin_token,str) or len(admin_token)<32 or admin_token.startswith("mf_"):
        raise ValueError("Independent SaaS admin token of at least 32 characters required")
    app=build_panel(ledger,None,models,mode,managed=True)

    def auth(authorization: str | None=Header(default=None)):
        if not authorization or not authorization.startswith("Bearer ") or not secrets.compare_digest(authorization[7:].encode(),admin_token.encode()):
            raise HTTPException(401,"Unauthorized")

    def perform(fn):
        try:
            return fn()
        except KeyError:
            raise HTTPException(404,"Managed tenant not found") from None
        except sqlite3.IntegrityError:
            raise HTTPException(409,"Record already exists or conflicts") from None
        except ValueError as exc:
            raise HTTPException(422,str(exc)) from None

    @app.get("/admin",response_class=HTMLResponse)
    def panel():
        html=Path(__file__).with_name("saas_admin.html").read_text(encoding="utf-8")
        script=html.split("<script>",1)[1].split("</script>",1)[0]
        digest=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
        return HTMLResponse(html,headers={"Content-Security-Policy":
            f"default-src 'none'; script-src 'sha256-{digest}'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"})

    @app.get("/admin/tenants",dependencies=[Depends(auth)])
    def list_tenants():
        return {"data":ledger.tenants(),"models":sorted(models)}

    @app.post("/admin/tenants",status_code=201,dependencies=[Depends(auth)])
    def create(body: NewTenant):
        perform(lambda:ledger.create_managed(body.tenant,body.balance_usd_micros,body.daily_limit))
        return {"tenant":body.tenant,"test_only":True}

    @app.get("/admin/tenants/{tenant}",dependencies=[Depends(auth)])
    def details(tenant: str):
        return perform(lambda: {"quota":ledger.quota(tenant),"keys":ledger.keys(tenant),"usage":ledger.history(tenant),"stats":ledger.stats(tenant)})

    @app.put("/admin/tenants/{tenant}/policy",dependencies=[Depends(auth)])
    def update(tenant: str,body: Policy):
        perform(lambda:ledger.configure(tenant,body.enabled,body.daily_limit))
        return {"ok":True}

    @app.post("/admin/tenants/{tenant}/credits",dependencies=[Depends(auth)])
    def credit(tenant: str,body: Credit):
        perform(lambda:ledger.credit(tenant,body.amount_usd_micros))
        return {"balance_usd_micros":ledger.balance(tenant),"test_only":True}

    @app.put("/admin/tenants/{tenant}/models",dependencies=[Depends(auth)])
    def entitlement(tenant: str,body: Entitlement):
        if body.enabled and body.model not in models:
            raise HTTPException(404,"Model not configured")
        perform(lambda:ledger.grant(tenant,body.model,body.enabled))
        return {"ok":True}

    @app.post("/admin/tenants/{tenant}/keys",status_code=201,dependencies=[Depends(auth)])
    def issue(tenant: str):
        return perform(lambda:ledger.issue_managed_key(tenant))

    @app.delete("/admin/tenants/{tenant}/keys/{kid}",dependencies=[Depends(auth)])
    def revoke(tenant: str,kid: str):
        if not perform(lambda:ledger.revoke_id(tenant,kid)):
            raise HTTPException(404,"Key not found")
        return {"ok":True}

    return app

def verified_handoff(root,jobs_db,rid,confirmed):
    """Verify the review record before offering a model; not upstream attestation."""
    if not confirmed or not rid:
        raise ValueError("Approved release and explicit upstream adapter confirmation required")
    if not Path(jobs_db).is_file() or Path(jobs_db).is_symlink():
        raise ValueError("Existing Studio job registry required")
    from review_lab import ReviewLab
    from studio import Studio
    from jobs import Registry
    lab=ReviewLab(Studio(root,Registry(jobs_db)))
    report=lab.get(rid)
    if report["state"]!="review_pending" or lab.approval(rid) is None:
        raise ValueError("Approved manual handoff required")
    return report

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--db",required=True,type=Path)
    p.add_argument("--port",type=int,default=8103)
    p.add_argument("--mode",choices=["demo","local"],default="demo")
    p.add_argument("--model")
    p.add_argument("--upstream-port",type=int,default=8000)
    p.add_argument("--context-tokens",type=int)
    p.add_argument("--max-output",type=int,default=512)
    p.add_argument("--initialize-local-test-ledger",action="store_true")
    p.add_argument("--release-id")
    p.add_argument("--studio-root",default="studio-data")
    p.add_argument("--studio-jobs-db",default="jobs.db")
    p.add_argument("--confirm-upstream-adapter",action="store_true")
    a=p.parse_args()
    admin=os.environ.get("MODELFORGE_SAAS_ADMIN_TOKEN","")
    if len(admin)<32 or admin.startswith("mf_"):
        p.error("Set independent MODELFORGE_SAAS_ADMIN_TOKEN securely")
    if a.db.is_symlink() or (not a.db.is_file() and not a.initialize_local_test_ledger):
        p.error("Existing test ledger or explicit local initialization required")
    if a.initialize_local_test_ledger and a.db.exists():
        p.error("Initialization requires a new file; existing ledgers must be opened explicitly")
    tariff=Tariff(1_000_000,2_000_000)
    if a.mode=="local":
        if a.port==a.upstream_port or a.context_tokens is None:
            p.error("Set context ceiling and distinct server ports")
        upstream_key=os.environ.get("MODELFORGE_UPSTREAM_KEY","")
        if upstream_key==admin:
            p.error("Upstream and administration credentials must be distinct")
        try:
            verified_handoff(a.studio_root,a.studio_jobs_db,a.release_id,a.confirm_upstream_adapter)
            config=local_config(a.model,a.upstream_port,upstream_key,a.context_tokens,a.max_output,tariff)
        except (ValueError,KeyError,OSError) as exc:
            p.error(str(exc))
        models={a.model:config}
    else:
        models={MODEL:{"input_bound":units,"max_input":8192,"tariff":tariff,"invoke":demo_invoke}}
    os.umask(0o077)
    ledger=ManagedLedger(a.db)
    import uvicorn
    uvicorn.run(managed_app(ledger,models,admin,"local_inference" if a.mode=="local" else "offline_demo"),
                host="127.0.0.1",port=a.port)

if __name__=="__main__":
    main()
