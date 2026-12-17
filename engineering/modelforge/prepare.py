"""Offline dataset preparation for ModelForge. No network or GPU allocation."""
import argparse
import hashlib
import json
import random
from pathlib import Path

def prepare(lines, seed=42):
    rows = {}
    prompts = {}
    for i, line in enumerate(lines, 1):
        if not line.strip():
            continue
        try:
            obj = json.loads(line)
            messages = obj["messages"]
            if not isinstance(messages, list) or len(messages) < 2:
                raise ValueError("expected conversation")
            if any(not isinstance(m, dict) or m.get("role") not in ("system","user","assistant") or not isinstance(m.get("content"), str) or not m["content"].strip() for m in messages):
                raise ValueError("invalid message")
            if messages[-1]["role"] != "assistant" or not any(m["role"] == "user" for m in messages):
                raise ValueError("expected user and final assistant")
            canonical = json.dumps({"messages": [{"role": m["role"], "content": m["content"].strip()} for m in messages]}, ensure_ascii=False, sort_keys=True)
            normalized=json.loads(canonical)["messages"]
            prompt=json.dumps(normalized[:-1],ensure_ascii=False,sort_keys=True)
            if prompt in prompts and prompts[prompt]!=canonical:
                raise ValueError("Conflicting assistant answers for same prompt")
            prompts[prompt]=canonical
            rows[hashlib.sha256(canonical.encode()).hexdigest()] = canonical
        except (ValueError, KeyError, TypeError) as exc:
            raise ValueError(f"Invalid dataset row {i}") from exc
    data = [rows[k] for k in sorted(rows)]
    if len(data) < 2:
        raise ValueError("Need at least two unique conversations")
    random.Random(seed).shuffle(data)
    n = max(1, len(data)//10)
    return data[n:], data[:n]

def main():
    p = argparse.ArgumentParser()
    p.add_argument("input", type=Path)
    p.add_argument("output", type=Path)
    a = p.parse_args()
    train, valid = prepare(a.input.read_text(encoding="utf-8").splitlines())
    a.output.mkdir(parents=True, exist_ok=False)
    for name, rows in (("train",train),("validation",valid)):
        (a.output / (name+".jsonl")).write_text("\n".join(rows)+"\n", encoding="utf-8")
    print(json.dumps({"train":len(train),"validation":len(valid)}))

if __name__ == "__main__":
    main()
