"""Read-only provider observations, deliberately never interpreted as billing closure."""
import json
import os
import re
import httpx

RUNPOD="https://api.runpod.io/graphql"
VAST="https://cloud.vast.ai/api/v0/instances/"
QUERY="query { myself { pods { id desiredStatus costPerHr } } }"

def request_json(url,key,body=None):
    if not key or "\n" in key or "\r" in key:
        raise ValueError("Missing or invalid read-only key")
    with httpx.Client(timeout=20,follow_redirects=False,trust_env=False) as client:
        with client.stream("POST" if body is not None else "GET",url,
                headers={"Authorization":"Bearer "+key},json=body) as response:
            response.raise_for_status()
            raw=bytearray()
            for part in response.iter_bytes():
                raw.extend(part)
                if len(raw)>2_000_000:
                    raise ValueError("Provider response too large")
    return json.loads(raw)

def observe(provider,instance,runpod_key=None,vast_key=None):
    if provider not in ("runpod","vast"):
        raise ValueError("Unknown provider")
    key=runpod_key if provider=="runpod" else vast_key
    if not key:
        return {"status":"not_configured","provider":provider,"billing_confirmed":False}
    try:
        if provider=="runpod":
            payload=request_json(RUNPOD,key,{"query":QUERY})
            if payload.get("errors"):
                raise ValueError("GraphQL error")
            rows=payload["data"]["myself"]["pods"]
            status_field="desiredStatus"
        else:
            payload=request_json(VAST,key)
            rows=payload["instances"]
            status_field="actual_status"
        if not isinstance(rows,list):
            raise ValueError("Unexpected response")
        matches=[r for r in rows if str(r.get("id"))==instance]
        if not matches:
            return {"status":"not_listed","provider":provider,"billing_confirmed":False}
        if len(matches)!=1:
            raise ValueError("Ambiguous provider record")
        state=matches[0].get(status_field)
        if not isinstance(state,str) or not re.fullmatch(r"[a-zA-Z0-9_ -]{1,40}",state):
            raise ValueError("Unexpected status")
        return {"status":"observed","provider":provider,"reported_state":state,
                "state_kind":"desired" if provider=="runpod" else "reported_actual",
                "billing_confirmed":False}
    except Exception:
        return {"status":"unavailable","provider":provider,"billing_confirmed":False}

def configured_observation(provider,instance):
    return observe(provider,instance,os.environ.get("RUNPOD_API_KEY"),os.environ.get("VAST_API_KEY"))
