"""Internal single-operator API. Not a public multi-tenant service."""
import os
import secrets
from pathlib import Path
from decimal import Decimal
from fastapi import FastAPI, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, Field
from jobs import Registry
from budget import plan

app = FastAPI(title="ModelForge Internal API", docs_url=None, redoc_url=None, openapi_url=None)
bearer = HTTPBearer(auto_error=False)

def auth(credentials: HTTPAuthorizationCredentials = Depends(bearer)):
    token = os.environ.get("MODELFORGE_ADMIN_TOKEN", "")
    if len(token) < 32:
        raise HTTPException(503, "Operator token not configured")
    if not credentials or not secrets.compare_digest(credentials.credentials.encode(), token.encode()):
        raise HTTPException(401, "Unauthorized")

def registry():
    return Registry(Path(os.environ.get("MODELFORGE_DB", "jobs.db")))

class Job(BaseModel):
    model: str = Field(default="Qwen/Qwen2.5-7B-Instruct", max_length=200)
    revision: str = Field(min_length=1,max_length=100)
    dataset_id: str = Field(pattern=r"^[a-zA-Z0-9_-]{1,80}$")
    max_steps: int = Field(default=20,ge=1,le=1000)
    max_length: int = Field(default=2048,ge=128,le=4096)
    hourly: Decimal = Field(gt=0,le=100)
    budget: Decimal = Field(gt=0,le=100)
    reserve: Decimal = Field(ge=0,le=100)
    minutes: int = Field(default=60,ge=1,le=1440)

@app.get("/health")
def health():
    return {"status":"ok","gpu_provisioning":False}

@app.post("/jobs",status_code=201,dependencies=[Depends(auth)])
def create(job: Job):
    try:
        estimate=plan(job.hourly,job.budget,job.reserve,job.minutes)
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from exc
    spec=job.model_dump(mode="json")
    spec["estimate"]=estimate
    jid=registry().create("operator",spec)
    return {"id":jid,"status":"queued","estimate":estimate}

@app.get("/jobs/{jid}",dependencies=[Depends(auth)])
def get(jid: str):
    try:
        return registry().get("operator",jid)
    except KeyError:
        raise HTTPException(404,"Job not found")

@app.post("/jobs/{jid}/cancel",dependencies=[Depends(auth)])
def cancel(jid: str):
    try:
        registry().transition("operator",jid,"queued","cancelled")
    except RuntimeError:
        raise HTTPException(409,"Job missing or not queued")
    return {"id":jid,"status":"cancelled"}


from eval import compare

class Evaluation(BaseModel):
    reference: dict[str,str] = Field(min_length=1,max_length=500)
    baseline: dict[str,str] = Field(min_length=1,max_length=500)
    candidate: dict[str,str] = Field(min_length=1,max_length=500)

@app.post("/evaluations",dependencies=[Depends(auth)])
def evaluate(data: Evaluation):
    for rows in (data.reference,data.baseline,data.candidate):
        if any(not k or len(k)>128 or len(v)>8192 for k,v in rows.items()):
            raise HTTPException(422,"Invalid evaluation sample")
    try:
        return compare(data.reference,data.baseline,data.candidate)
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from exc
