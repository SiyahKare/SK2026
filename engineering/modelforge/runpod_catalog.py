"""Read-only RunPod catalog. Catalog prices are indicative, not rental quotes."""
import json
from urllib.request import Request, urlopen
from urllib.error import HTTPError

URL = "https://api.runpod.io/graphql"
QUERY = """query { gpuTypes { id displayName memoryInGb } }"""

def catalog(api_key):
    if not api_key or not api_key.strip():
        raise ValueError("RunPod API key required")
    request = Request(URL, data=json.dumps({"query": QUERY}).encode(),
                      headers={"Authorization": "Bearer " + api_key,
                               "Content-Type": "application/json"}, method="POST")
    try:
        with urlopen(request, timeout=20) as response:
            raw = response.read(2_000_001)
    except HTTPError as exc:
        raise RuntimeError(f"RunPod HTTP {exc.code}") from None
    if len(raw) > 2_000_000:
        raise ValueError("Catalog response too large")
    payload = json.loads(raw)
    if payload.get("errors"):
        raise RuntimeError("RunPod catalog query failed")
    return [{"id": item["id"], "name": item["displayName"],
             "vram_gb": item["memoryInGb"], "provider": "runpod",
             "rentable": None, "hourly_total_usd": None}
            for item in payload["data"]["gpuTypes"]]
