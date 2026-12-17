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


# Same-origin operator UI. Token is kept only in browser memory.
from fastapi.responses import HTMLResponse
from fastapi import Query
import hashlib
import base64

PANEL = "<!doctype html><html lang=\"tr\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>ModelForge · Operator</title><style>\n:root{color-scheme:dark;font-family:system-ui,sans-serif;background:#101114;color:#eee}*{box-sizing:border-box}body{margin:0}main{max-width:1050px;margin:auto;padding:32px 20px}header{border-bottom:1px solid #333;padding-bottom:20px;margin-bottom:24px}h1{font-size:30px;margin:0 0 8px}h2{font-size:19px;margin:0 0 16px}p{color:#aaa;line-height:1.5}section{background:#191b20;border:1px solid #30343b;border-radius:14px;padding:20px;margin:18px 0}form,.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}label{display:grid;gap:6px;font-size:13px;color:#bec3cb}input,button{font:inherit;padding:11px;border:1px solid #42464e;border-radius:8px;background:#131519;color:#eee;min-width:0}button{cursor:pointer;background:#c5f66d;color:#131519;font-weight:700;border:0;align-self:end}button:disabled{opacity:.5;cursor:default}button.secondary{background:#30343b;color:white}article{border-top:1px solid #30343b;padding:14px 0;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}article div{overflow-wrap:anywhere}small{color:#a6b1bb}#status{white-space:pre-wrap;overflow-wrap:anywhere}output{color:#c5f66d} .toolbar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}\n</style></head><body><main><header><h1>ModelForge</h1><p>Özel operatör paneli · yalnızca iş planlama, GPU kiralama kapalı</p></header>\n<section><h2>Erişim</h2><div class=\"fields\"><label>Operatör anahtarı<input id=\"token\" type=\"password\" autocomplete=\"off\" placeholder=\"Sunucu tokenı\"></label><button id=\"connect\" type=\"button\">Bağlan / yenile</button><button id=\"logout\" type=\"button\" class=\"secondary\">Oturumu kapat</button></div><p id=\"status\" role=\"status\">Bağlantı bekleniyor.</p></section>\n<section><h2>Yeni eğitim planı</h2><form id=\"job\"><label>Model<input name=\"model\" value=\"Qwen/Qwen2.5-7B-Instruct\" required maxlength=\"200\"></label><label>Model revizyonu<input name=\"revision\" required maxlength=\"100\" placeholder=\"Hugging Face commit SHA\"></label><label>Dataset ID<input name=\"dataset_id\" required pattern=\"[a-zA-Z0-9_\\-]{1,80}\" placeholder=\"approved-dataset\"></label><label>Adım<input name=\"max_steps\" type=\"number\" min=\"1\" max=\"1000\" value=\"20\" required></label><label>Bağlam uzunluğu<input name=\"max_length\" type=\"number\" min=\"128\" max=\"4096\" value=\"2048\" required></label><label>Saatlik teklif (USD)<input name=\"hourly\" type=\"number\" min=\".01\" max=\"100\" step=\".01\" required></label><label>Bütçe (USD)<input name=\"budget\" type=\"number\" min=\".01\" max=\"100\" step=\".01\" value=\"3\" required></label><label>Ek gider rezervi (USD)<input name=\"reserve\" type=\"number\" min=\"0\" max=\"100\" step=\".01\" value=\"1\" required></label><label>Süre (dakika)<input name=\"minutes\" type=\"number\" min=\"1\" max=\"1440\" value=\"60\" required></label><button id=\"submit\" disabled>Planı kaydet</button></form><p>Bu işlem eğitim başlatmaz veya GPU kiralamaz. Saatlik maliyet sağlayıcıdan alınan gerçek teklif olmalıdır.</p></section>\n<section><div class=\"toolbar\"><h2>GPU Marketplace</h2><button id=\"gpuRefresh\" type=\"button\" class=\"secondary\">Kataloğu sorgula</button></div><div id=\"gpuResults\" role=\"status\">Operatör bağlantısı gerekli.</div><p>Fiyatlar gösterge niteliğindedir. Kiralama kapalı.</p></section><section><div class=\"toolbar\"><h2>Eğitim işleri</h2><output id=\"count\">—</output></div><div id=\"jobs\"><p>Bağlantı bekleniyor.</p></div></section></main><script>\n\"use strict\";\nconst el=id=>document.getElementById(id);\nlet token=\"\", session=0, busy=false;\nconst status=t=>{el(\"status\").textContent=t};\nasync function request(path,method=\"GET\",body){const r=await fetch(path,{method,headers:{\"Authorization\":\"Bearer \"+token,\"Content-Type\":\"application/json\"},body:body?JSON.stringify(body):undefined,cache:\"no-store\"});const d=await r.json();if(!r.ok)throw Error(typeof d.detail===\"string\"?d.detail:JSON.stringify(d.detail||d));return d}\nfunction setBusy(b){busy=b;el(\"connect\").disabled=b;el(\"submit\").disabled=b||!token}\nfunction draw(items){el(\"jobs\").replaceChildren();el(\"count\").textContent=items.length+\" iş\";if(!items.length){el(\"jobs\").textContent=\"Henüz iş yok.\";return;}for(const j of items){const a=document.createElement(\"article\"),d=document.createElement(\"div\"),title=document.createElement(\"strong\"),detail=document.createElement(\"small\");title.textContent=j.spec.model+\" · \"+j.status;detail.textContent=j.id+\" / \"+j.spec.dataset_id+\" / \"+j.created;d.append(title,document.createElement(\"br\"),detail,document.createElement(\"br\"),document.createTextNode(\"Plan: \"+JSON.stringify(j.spec.estimate||{})));a.append(d);if(j.status===\"queued\"){const button=document.createElement(\"button\");button.className=\"secondary\";button.textContent=\"İptal\";button.onclick=()=>action(async()=>{await request(\"/jobs/\"+encodeURIComponent(j.id)+\"/cancel\",\"POST\");return \"İş iptal edildi.\"});a.append(button)}el(\"jobs\").append(a)}}\nasync function action(fn){if(busy||!token)return;const s=session;setBusy(true);try{const message=await fn();if(s!==session)return;const data=await request(\"/jobs\");if(s!==session)return;draw(data.jobs);status(message)}catch(e){if(s===session)status(\"Hata: \"+e.message)}finally{if(s===session)setBusy(false)}}\nel(\"connect\").onclick=async()=>{if(busy)return;const entered=el(\"token\").value;el(\"token\").value=\"\";if(entered){session++;token=entered;el(\"jobs\").textContent=\"Bağlantı bekleniyor.\";el(\"count\").textContent=\"—\"}if(!token){status(\"Anahtar girin.\");setBusy(false);return}const s=session;setBusy(true);try{const data=await request(\"/jobs\");if(s!==session)return;draw(data.jobs);status(\"Bağlandı.\")}catch(e){if(s===session){token=\"\";el(\"jobs\").textContent=\"Bağlantı başarısız.\";el(\"count\").textContent=\"—\";status(\"Hata: \"+e.message)}}finally{if(s===session)setBusy(false)}};\nel(\"logout\").onclick=()=>{el(\"gpuResults\").textContent=\"Oturum kapalı.\";session++;token=\"\";el(\"token\").value=\"\";setBusy(false);el(\"jobs\").textContent=\"Oturum kapalı.\";el(\"count\").textContent=\"—\";status(\"Oturum kapatıldı.\")};\nel(\"job\").onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));for(const k of [\"max_steps\",\"max_length\",\"minutes\"])data[k]=Number(data[k]);action(async()=>{const result=await request(\"/jobs\",\"POST\",data);return \"Plan kaydedildi: \"+result.id})};\nel(\"gpuRefresh\").onclick=async()=>{if(!token||busy)return;const s=session;setBusy(true);el(\"gpuResults\").textContent=\"Sorgulanıyor...\";try{const data=await request(\"/gpu/catalog\");if(s!==session)return;const root=el(\"gpuResults\");root.replaceChildren();for(const [name,provider] of Object.entries(data.providers)){const h=document.createElement(\"h3\");h.textContent=name+\" · \"+provider.status;root.append(h);for(const item of provider.items){const p=document.createElement(\"p\");p.textContent=(item.name||item.gpu||item.id)+\" · \"+(item.vram_gb??\"?\")+\" GB · \"+(item.advertised_hourly_usd==null?\"Fiyat yok\":\"Gösterge: $\"+item.advertised_hourly_usd+\"/h\");root.append(p)}}}catch(e){if(s===session)el(\"gpuResults\").textContent=\"Katalog sorgulanamadı.\"}finally{if(s===session)setBusy(false)}};\n</script></body></html>"

@app.get("/",response_class=HTMLResponse,include_in_schema=False)
def panel():
    html=PANEL.replace("<h1>ModelForge</h1>","<h1>ModelForge</h1><a href=\"/studio\" style=\"color:#c5f66d\">Training Studio</a> <a href=\"/gpu-ops\" style=\"color:#c5f66d\">GPU Operations</a>")
    script=html.split("<script>",1)[1].split("</script>",1)[0]
    digest=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    return HTMLResponse(html,headers={
        "Cache-Control":"no-store",
        "Content-Security-Policy":f"default-src 'none'; script-src 'sha256-{digest}'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
        "X-Content-Type-Options":"nosniff",
        "Referrer-Policy":"no-referrer",
    })

@app.get("/jobs",dependencies=[Depends(auth)])
def list_jobs(limit: int = Query(default=50,ge=1,le=100)):
    return {"jobs":registry().list("operator",limit)}

from catalog_service import discover

@app.get("/gpu/catalog", dependencies=[Depends(auth)])
def gpu_catalog():
    return discover(os.environ.get("RUNPOD_API_KEY"), os.environ.get("VAST_API_KEY"))


# Studio routes expose only planning and metadata, never GPU execution.
from studio import Studio
from pydantic import StrictBool

def studio():
    return Studio(Path(os.environ.get("MODELFORGE_STUDIO_ROOT", "studio-data")),registry())

class DatasetImport(BaseModel):
    jsonl: str = Field(min_length=1,max_length=2_000_000)
    authorized: StrictBool

@app.post("/studio/datasets",status_code=201,dependencies=[Depends(auth)])
def dataset_import(body: DatasetImport):
    try:
        return studio().import_dataset(body.jsonl,body.authorized)
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from None

@app.get("/studio/datasets",dependencies=[Depends(auth)])
def dataset_list():
    return {"data":studio().list_datasets()}

@app.post("/studio/plans",status_code=201,dependencies=[Depends(auth)])
def studio_plan(body: Job):
    try:
        return studio().create_plan(body.model_dump(mode="json"))
    except KeyError:
        raise HTTPException(404,"Dataset not found") from None
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from None

@app.get("/studio/models",dependencies=[Depends(auth)])
def studio_models():
    return {"data":studio().models().list()}

@app.get("/studio",response_class=HTMLResponse,include_in_schema=False)
def studio_panel():
    html=Path(__file__).with_name("studio_panel.html").read_text(encoding="utf-8")
    script=html.split("<script>",1)[1].split("</script>",1)[0]
    digest=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    return HTMLResponse(html,headers={
        "Cache-Control":"no-store",
        "Content-Security-Policy":f"default-src 'none'; script-src 'sha256-{digest}'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
        "X-Content-Type-Options":"nosniff",
        "Referrer-Policy":"no-referrer",
    })


# Review Lab: imports evidence and evaluates it; no deployment API.
from review_lab import ReviewLab

class EvaluationEvidence(BaseModel):
    job_id: str = Field(pattern=r"^[a-f0-9]{32}$")
    cases: list[dict] = Field(min_length=1,max_length=100)
    authorized: StrictBool

@app.post("/studio/releases",status_code=201,dependencies=[Depends(auth)])
def review_create(body: EvaluationEvidence):
    try:
        return ReviewLab(studio()).evaluate(body.job_id,body.cases,body.authorized)
    except KeyError:
        raise HTTPException(404,"Model or job not found") from None
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from None

@app.get("/studio/releases",dependencies=[Depends(auth)])
def review_list():
    return {"data":ReviewLab(studio()).list()}

@app.get("/studio/releases/{rid}",dependencies=[Depends(auth)])
def review_get(rid: str):
    try:
        lab=ReviewLab(studio())
        return {**lab.get(rid),"review_approved":lab.approval(rid) is not None}
    except KeyError:
        raise HTTPException(404,"Release not found") from None
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from None

# GPU operation tracking: all spend and destruction actions remain external.
import sqlite3
from typing import Literal
from gpu_operations import GPUOperations
from provider_status import configured_observation

class GPURequest(BaseModel):
    job_id: str = Field(pattern=r"^[a-f0-9]{32}$")
    provider: Literal["runpod","vast"]
    offer_id: str = Field(min_length=1,max_length=128)
    hourly_total_usd: Decimal = Field(gt=0,le=100)
    vram_gb: int = Field(ge=32,le=512,strict=True)
    disk_gb: int = Field(ge=60,le=100000,strict=True)
    minutes: int = Field(ge=1,le=1440,strict=True)
    expires_in: int = Field(default=300,ge=60,le=3600,strict=True)
    verified: StrictBool

class GPUConfirmation(BaseModel):
    confirmed: StrictBool

class GPUAttachment(GPUConfirmation):
    instance: str = Field(min_length=1,max_length=128)
    started: int = Field(gt=0,strict=True)
    actual_rate: Decimal = Field(gt=0,le=100000)

class GPUDestroyed(GPUConfirmation):
    stopped_at: int = Field(gt=0,strict=True)
    reference: str = Field(min_length=1,max_length=256)

class GPUFinalBill(GPUConfirmation):
    total: Decimal = Field(ge=0,le=100000)
    reference: str = Field(min_length=1,max_length=256)

def gpuops():
    return GPUOperations(studio())

def gpu_action(fn):
    try:
        return fn(gpuops())
    except KeyError:
        raise HTTPException(404,"Operation or job not found") from None
    except sqlite3.IntegrityError:
        raise HTTPException(409,"Conflicting GPU operation or instance") from None
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from None

@app.get("/gpu/operations",dependencies=[Depends(auth)])
def gpu_ops_list():
    return {"data":gpuops().list()}

@app.post("/gpu/operations",status_code=201,dependencies=[Depends(auth)])
def gpu_ops_create(body: GPURequest):
    quote={"provider":body.provider,"id":body.offer_id,"hourly_total_usd":str(body.hourly_total_usd),
           "gpu":"RTX 5090","vram_gb":body.vram_gb,"disk_gb":body.disk_gb,
           "verified":body.verified,"rentable":body.verified}
    return gpu_action(lambda ops:ops.request(body.job_id,quote,body.minutes,body.expires_in,body.verified))

@app.get("/gpu/operations/{rid}",dependencies=[Depends(auth)])
def gpu_ops_get(rid: str):
    return gpu_action(lambda ops:ops.get(rid))

@app.post("/gpu/operations/{rid}/approve",dependencies=[Depends(auth)])
def gpu_ops_approve(rid: str,body: GPUConfirmation):
    return gpu_action(lambda ops:ops.approve(rid,body.confirmed))

@app.post("/gpu/operations/{rid}/cancel",dependencies=[Depends(auth)])
def gpu_ops_cancel(rid: str):
    return gpu_action(lambda ops:ops.cancel(rid))

@app.post("/gpu/operations/{rid}/attach",dependencies=[Depends(auth)])
def gpu_ops_attach(rid: str,body: GPUAttachment):
    return gpu_action(lambda ops:ops.attach(rid,body.instance,body.started,body.actual_rate,body.confirmed))

@app.post("/gpu/operations/{rid}/cleanup",dependencies=[Depends(auth)])
def gpu_ops_cleanup(rid: str):
    return gpu_action(lambda ops:ops.cleanup(rid))

@app.post("/gpu/operations/{rid}/destroyed",dependencies=[Depends(auth)])
def gpu_ops_destroyed(rid: str,body: GPUDestroyed):
    return gpu_action(lambda ops:ops.destroyed(rid,body.confirmed,body.stopped_at,body.reference))

@app.post("/gpu/operations/{rid}/billing",dependencies=[Depends(auth)])
def gpu_ops_billing(rid: str,body: GPUFinalBill):
    return gpu_action(lambda ops:ops.close_billing(rid,body.total,body.confirmed,body.reference))

@app.post("/gpu/operations/{rid}/observe",dependencies=[Depends(auth)])
def gpu_ops_observe(rid: str):
    return gpu_action(lambda ops:ops.observe(rid,configured_observation))

@app.get("/gpu-ops",response_class=HTMLResponse,include_in_schema=False)
def gpu_ops_panel():
    html=Path(__file__).with_name("gpu_ops_panel.html").read_text(encoding="utf-8")
    script=html.split("<script>",1)[1].split("</script>",1)[0]
    digest=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    return HTMLResponse(html,headers={
        "Cache-Control":"no-store",
        "Content-Security-Policy":f"default-src 'none'; script-src 'sha256-{digest}'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
        "X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"})
