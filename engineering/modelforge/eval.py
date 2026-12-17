"""Compare precomputed baseline and candidate answers on identical held-out IDs.
Exact match is suitable for closed-answer tasks, not general dialogue quality."""
import argparse
import json
import unicodedata
from pathlib import Path

def load(path):
    rows={}
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip(): continue
        r=json.loads(line)
        if not isinstance(r["id"],str) or not r["id"] or r["id"] in rows:
            raise ValueError("Invalid or duplicate ID")
        if not isinstance(r["answer"],str):
            raise ValueError("Answer must be text")
        rows[r["id"]]=r["answer"]
    if not rows: raise ValueError("Empty evaluation")
    return rows

def norm(s):
    return " ".join(unicodedata.normalize("NFKC",s).casefold().split())

def compare(reference, baseline, candidate):
    if not reference or set(reference)!=set(baseline) or set(reference)!=set(candidate):
        raise ValueError("Evaluation IDs must match exactly")
    n=len(reference)
    b=c=improved=regressed=0
    for k,v in reference.items():
        x=norm(v)==norm(baseline[k])
        y=norm(v)==norm(candidate[k])
        b+=x; c+=y; improved+=not x and y; regressed+=x and not y
    return {"metric":"normalized_exact_match","samples":n,"baseline_accuracy":b/n,
            "candidate_accuracy":c/n,"delta_percentage_points":100*(c-b)/n,
            "improved":improved,"regressed":regressed}

if __name__=="__main__":
    p=argparse.ArgumentParser()
    for name in ("reference","baseline","candidate"): p.add_argument(name,type=Path)
    a=p.parse_args()
    print(json.dumps(compare(load(a.reference),load(a.baseline),load(a.candidate)),indent=2))
