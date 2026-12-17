"""Aggregate discovery data without treating catalog entries as bookable quotes."""
from concurrent.futures import ThreadPoolExecutor
from runpod_catalog import catalog
from vast_catalog import search

def discover(runpod_key=None, vast_key=None):
    sources = [("runpod", catalog, runpod_key), ("vast", search, vast_key)]
    result = {}
    def fetch(fn, key):
        if not key:
            return {"status": "not_configured", "items": []}
        try:
            return {"status": "ok", "items": fn(key)}
        except Exception:
            # Never expose provider exceptions that may contain credentials.
            return {"status": "unavailable", "items": []}
    with ThreadPoolExecutor(max_workers=2) as pool:
        pending = {name: pool.submit(fetch, fn, key) for name, fn, key in sources}
        for name, future in pending.items():
            result[name] = future.result()
    return {"providers": result, "provisioning_enabled": False,
            "approval_required": True, "catalog_only": True}
