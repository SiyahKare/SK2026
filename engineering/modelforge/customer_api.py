"""Application factory; trusted adapters and tariffs supplied by operator."""
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field
from metering import metered_call
from typing import Literal
from saas_ledger import AdmissionDenied

class Message(BaseModel):
    role: Literal["system","user","assistant"]
    content: str = Field(min_length=1,max_length=8192)

class Completion(BaseModel):
    model: str = Field(min_length=1,max_length=200)
    messages: list[Message] = Field(min_length=1,max_length=32)
    max_tokens: int = Field(default=256,ge=1,le=2048)

def create_app(ledger, models, managed=False):
    app=FastAPI(title="ModelForge Customer API",docs_url=None,redoc_url=None,openapi_url=None)
    def tenant(auth):
        if not auth or not auth.startswith("Bearer "):
            raise HTTPException(401,"Unauthorized")
        identity=ledger.authenticate(auth[7:])
        if identity is None:
            raise HTTPException(401,"Unauthorized")
        return identity

    def allowed(identity,name,config):
        return ledger.allowed(identity,name) if managed else identity in config["tenants"]

    if managed:
        @app.get("/v1/quota")
        def quota(authorization: str | None = Header(default=None)):
            return ledger.quota(tenant(authorization))

    @app.get("/v1/balance")
    def balance(authorization: str | None = Header(default=None)):
        return {"balance_usd_micros":ledger.balance(tenant(authorization))}

    @app.get("/v1/models")
    def catalog(authorization: str | None = Header(default=None)):
        identity=tenant(authorization)
        return {"object":"list","data":[{"id":name,"object":"model","owned_by":"modelforge"}
                for name,config in sorted(models.items()) if allowed(identity,name,config)]}

    @app.get("/v1/usage")
    def usage(limit: int = 50, authorization: str | None = Header(default=None)):
        identity=tenant(authorization)
        if not 1<=limit<=100:
            raise HTTPException(422,"Invalid limit")
        return {"data":ledger.history(identity,limit)}

    @app.post("/v1/chat/completions")
    def completion(body: Completion, authorization: str | None = Header(default=None), idempotency_key: str | None = Header(default=None)):
        identity=tenant(authorization)
        config=models.get(body.model)
        if config is None or not allowed(identity,body.model,config):
            raise HTTPException(404,"Model unavailable")
        messages=[m.model_dump() for m in body.messages]
        if body.max_tokens > config.get("max_output", 2048):
            raise HTTPException(422,"Output limit exceeded")
        # Bound must cover the actual provider chat template (or full context).
        upper=config["input_bound"](messages)
        if type(upper) is not int or not 1<=upper<=config["max_input"]:
            raise HTTPException(422,"Input limit exceeded")
        gate=config.get("gate")
        if gate is not None and not gate.acquire(blocking=False):
            raise HTTPException(429,"Model busy")
        try:
            result=metered_call(ledger,identity,config["tariff"],upper,body.max_tokens,
                                lambda limit:config["invoke"](messages,limit),
                                reserve=(lambda amount:ledger.reserve_request(identity,authorization[7:],body.model,amount,idempotency_key)) if managed else None)
        except AdmissionDenied as exc:
            raise HTTPException(exc.status,str(exc)) from None
        except ValueError:
            raise HTTPException(402,"Budget unavailable") from None
        finally:
            if gate is not None:
                gate.release()
        if result["state"]!="settled":
            raise HTTPException(503,detail={"state":result["state"],"reservation_id":result["reservation_id"]})
        answer=result["result"]
        return {"id":result["reservation_id"],"object":"chat.completion","model":body.model,
                "choices":[{"index":0,"message":{"role":"assistant","content":answer["answer"]},"finish_reason":None}],
                "usage":answer["usage"]}
    return app
