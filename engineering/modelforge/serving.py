"""Local inference client for a separately configured vLLM server."""
import json
from urllib.request import Request, build_opener, HTTPRedirectHandler, ProxyHandler
from urllib.error import HTTPError

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def complete(model, messages, api_key, max_tokens=256, port=8000):
    if not isinstance(model, str) or not model.strip() or len(model)>200:
        raise ValueError("Invalid model")
    if not api_key or not 1 <= max_tokens <= 2048 or not 1 <= port <= 65535:
        raise ValueError("Invalid inference configuration")
    if not isinstance(messages,list) or not 1 <= len(messages) <= 32:
        raise ValueError("Invalid messages")
    for m in messages:
        if not isinstance(m,dict) or m.get("role") not in ("system","user","assistant") or not isinstance(m.get("content"),str) or len(m["content"])>8192:
            raise ValueError("Invalid message")
    body = json.dumps({"model":model,"messages":messages,"max_tokens":max_tokens,
                       "temperature":0,"stream":False}).encode()
    req = Request(f"http://127.0.0.1:{port}/v1/chat/completions",data=body,
                  headers={"Authorization":"Bearer "+api_key,"Content-Type":"application/json"})
    try:
        with build_opener(ProxyHandler({}), NoRedirect()).open(req,timeout=60) as response:
            raw = response.read(2_000_001)
    except HTTPError as exc:
        raise RuntimeError(f"Inference HTTP {exc.code}") from None
    if len(raw)>2_000_000:
        raise ValueError("Inference response too large")
    result=json.loads(raw)
    if result.get("model") != model or len(result["choices"]) != 1:
        raise ValueError("Unexpected inference model or choice count")
    answer=result["choices"][0]["message"]["content"]
    if not isinstance(answer,str):
        raise ValueError("Invalid inference answer")
    usage=result["usage"]
    inp,out,total=(usage[k] for k in ("prompt_tokens","completion_tokens","total_tokens"))
    if any(type(n) is not int or n<0 for n in (inp,out,total)) or total!=inp+out or out>max_tokens:
        raise ValueError("Invalid inference usage")
    return {"answer":answer,"model":model,"usage":{"prompt_tokens":inp,"completion_tokens":out,"total_tokens":total}}
