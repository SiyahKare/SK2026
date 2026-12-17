"""Build review manifests locally. No publishing or deployment authority."""
import hashlib
import json
import re
from pathlib import Path
from artifacts import manifest
from quality_gate import assess

def build_release(adapter, model, revision, reference, baseline, candidate, critical_ids=()):
    if not isinstance(model, str) or not model.strip():
        raise ValueError("Missing base model")
    if not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError("Immutable model revision required")
    artifact = manifest(adapter)
    evaluation = assess(reference, baseline, candidate, critical_ids)
    evidence = json.dumps({"reference": reference, "baseline": baseline,
                           "candidate": candidate}, sort_keys=True, ensure_ascii=False).encode()
    release = {"base_model": model, "revision": revision, "artifact": artifact,
               "evaluation": evaluation, "evaluation_sha256": hashlib.sha256(evidence).hexdigest(),
               "state": "review_pending" if evaluation["eligible_for_review"] else "blocked",
               "deployment_authorized": False}
    canonical = json.dumps(release, sort_keys=True, separators=(",", ":"), allow_nan=False).encode()
    release["release_id"] = hashlib.sha256(canonical).hexdigest()
    return release

def save_release(release, destination):
    with Path(destination).open("x", encoding="utf-8") as stream:
        json.dump(release, stream, indent=2, allow_nan=False)
