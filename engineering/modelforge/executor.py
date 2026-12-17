"""Explicit local execution only; never rents GPU instances."""
import argparse
import json
import os
import re
import signal
import subprocess
import sys
from pathlib import Path
from artifacts import manifest

def execute(data, out, model, revision, steps, length, timeout, approved=False):
    if not approved:
        raise PermissionError("Explicit execution approval required")
    if not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError("Pin model revision to a commit SHA")
    if not 1 <= steps <= 1000 or not 128 <= length <= 4096 or not 1 <= timeout <= 86400:
        raise ValueError("Invalid execution limits")
    out = Path(out).resolve()
    out.mkdir(parents=True, exist_ok=False)
    cmd = [sys.executable, str(Path(__file__).with_name("train.py")), "--data", str(Path(data).resolve()),
           "--out", str(out / "training"), "--model", model, "--revision", revision,
           "--max-steps", str(steps), "--max-length", str(length)]
    result = {"status": "failed", "gpu_provisioned": False}
    try:
        with (out / "training.log").open("wb") as log:
            proc = subprocess.Popen(cmd, stdout=log, stderr=subprocess.STDOUT, start_new_session=True)
            try:
                code = proc.wait(timeout=timeout)
            except subprocess.TimeoutExpired:
                try:
                    os.killpg(proc.pid, signal.SIGKILL)
                except ProcessLookupError:
                    pass
                proc.wait()
                result["status"] = "timed_out"
                return result
        if code != 0:
            result["exit_code"] = code
            return result
        result["artifact"] = manifest(out / "training" / "adapter")
        result["status"] = "succeeded"
        return result
    finally:
        (out / "execution.json").write_text(json.dumps(result, indent=2), encoding="utf-8")

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--data", required=True)
    p.add_argument("--out", required=True)
    p.add_argument("--model", required=True)
    p.add_argument("--revision", required=True)
    p.add_argument("--steps", type=int, default=20)
    p.add_argument("--length", type=int, default=2048)
    p.add_argument("--timeout", type=int, default=3600)
    p.add_argument("--approve-local-execution", action="store_true")
    a = p.parse_args()
    result = execute(a.data,a.out,a.model,a.revision,a.steps,a.length,a.timeout,a.approve_local_execution)
    print(json.dumps(result))
    sys.exit(0 if result["status"] == "succeeded" else 1)
