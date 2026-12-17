"""Read-only Vast offer search. Provider schema requires live verification."""
import json
from urllib.request import Request, urlopen
from urllib.error import HTTPError

URL = "https://console.vast.ai/api/v0/bundles/"

def search(api_key):
    if not api_key or not api_key.strip():
        raise ValueError("Vast API key required")
    query = {"gpu_name": {"eq": "RTX 5090"}, "num_gpus": {"eq": 1},
             "verified": {"eq": True}, "rentable": {"eq": True},
             "rented": {"eq": False}, "disk_space": {"gte": 60},
             "type": "on-demand", "limit": 50}
    request = Request(URL, data=json.dumps(query).encode(),
                      headers={"Authorization": "Bearer " + api_key,
                               "Content-Type": "application/json"}, method="PUT")
    try:
        with urlopen(request, timeout=20) as response:
            raw = response.read(2_000_001)
    except HTTPError as exc:
        raise RuntimeError(f"Vast HTTP {exc.code}") from None
    if len(raw) > 2_000_000:
        raise ValueError("Offer response too large")
    payload = json.loads(raw)
    offers = payload["offers"]
    if not isinstance(offers, list):
        raise ValueError("Unexpected offer schema")
    # Do not interpret advertised compute prices as all-in rental quotes.
    return [{"provider": "vast", "id": str(o["id"]),
             "gpu": o.get("gpu_name"), "advertised_hourly_usd": o.get("dph_total"),
             "hourly_total_usd": None, "rentable": None}
            for o in offers]
