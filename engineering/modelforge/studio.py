"""Single-operator dataset/preflight studio and manually approved execution CLI."""
import argparse
import hashlib
import json
import os
import re
import shutil
import tempfile
from pathlib import Path

from artifacts import manifest
from budget import plan
from executor import execute
from jobs import Registry
from model_registry import ModelRegistry
from prepare import prepare
from train import load

DIGEST=re.compile(r"[a-f0-9]{64}")
REVISION=re.compile(r"[a-f0-9]{40}")
JOB_ID=re.compile(r"[a-f0-9]{32}")
MODEL=re.compile(r"[a-zA-Z0-9][a-zA-Z0-9_.-]*(?:/[a-zA-Z0-9][a-zA-Z0-9_.-]*)?")
MAX_BYTES=2_000_000
MAX_ROWS=10000

def digest(data):
    return hashlib.sha256(data).hexdigest()

def canonical(value):
    return json.dumps(value,sort_keys=True,separators=(",",":"),allow_nan=False).encode()

def check_dir(path):
    if path.is_symlink() or not path.is_dir():
        raise ValueError("Invalid studio directory")
    return path

def check_file(path):
    if path.is_symlink() or not path.is_file():
        raise ValueError("Invalid studio file")
    return path

class Studio:
    def __init__(self,root,jobs):
        self.root=Path(root)
        self.jobs=jobs

    def datasets(self):
        self.root.mkdir(mode=0o700,parents=True,exist_ok=True)
        check_dir(self.root)
        path=self.root/"datasets"
        path.mkdir(mode=0o700,exist_ok=True)
        return check_dir(path)

    def import_dataset(self,text,authorized):
        if authorized is not True:
            raise ValueError("Confirm dataset authorization")
        if not isinstance(text,str) or len(text.encode())>MAX_BYTES:
            raise ValueError("Dataset exceeds 2 MB")
        rows=text.splitlines()
        if len(rows)>MAX_ROWS:
            raise ValueError("Too many dataset rows")
        train,val=prepare(rows)
        splits={name:("\n".join(items)+"\n").encode() for name,items in (("train",train),("validation",val))}
        if any(len(data)>MAX_BYTES for data in splits.values()):
            raise ValueError("Prepared split exceeds 2 MB")
        metadata={"format":"modelforge-jsonl-v1","train":len(train),"validation":len(val),
                  "sha256":{name:digest(data) for name,data in splits.items()}}
        dataset_id=digest(canonical(metadata))
        metadata["id"]=dataset_id
        root=self.datasets()
        dest=root/dataset_id
        if dest.exists():
            return self.get_dataset(dataset_id)
        temp=Path(tempfile.mkdtemp(dir=root,prefix=".import-"))
        try:
            for name,data in splits.items():
                (temp/(name+".jsonl")).write_bytes(data)
            (temp/"manifest.json").write_bytes(canonical(metadata))
            try:
                temp.rename(dest)
            except OSError:
                if not dest.is_dir():
                    raise
            return self.get_dataset(dataset_id)
        finally:
            if temp.exists():
                shutil.rmtree(temp)

    def get_dataset(self,dataset_id):
        if not isinstance(dataset_id,str) or not DIGEST.fullmatch(dataset_id):
            raise ValueError("Invalid dataset ID")
        path=self.datasets()/dataset_id
        if not path.exists():
            raise KeyError("Dataset not found")
        check_dir(path)
        metadata=json.loads(check_file(path/"manifest.json").read_bytes())
        expected={k:v for k,v in metadata.items() if k!="id"}
        if metadata.get("id")!=dataset_id or digest(canonical(expected))!=dataset_id:
            raise ValueError("Dataset manifest integrity failed")
        for name in ("train","validation"):
            file=check_file(path/(name+".jsonl"))
            if file.stat().st_size>MAX_BYTES or digest(file.read_bytes())!=metadata["sha256"][name]:
                raise ValueError("Dataset split integrity failed")
        return metadata

    def list_datasets(self,limit=50):
        paths=sorted(self.datasets().iterdir(),key=lambda p:p.name)
        result=[]
        for path in paths:
            if DIGEST.fullmatch(path.name):
                try:
                    result.append(self.get_dataset(path.name))
                except (ValueError,KeyError,OSError):
                    # Do not offer modified datasets for planning.
                    continue
                if len(result)>=limit:
                    break
        return result

    def preflight(self,spec):
        dataset_id=spec["dataset_id"]
        metadata=self.get_dataset(dataset_id)
        model=spec["model"]
        if not isinstance(model,str) or len(model)>200 or not MODEL.fullmatch(model):
            raise ValueError("Invalid base model ID")
        if not REVISION.fullmatch(spec["revision"]):
            raise ValueError("A pinned model commit SHA is required")
        steps,length=spec["max_steps"],spec["max_length"]
        if not 1<=steps<=1000 or not 128<=length<=4096:
            raise ValueError("Invalid training limits")
        estimate=plan(spec["hourly"],spec["budget"],spec["reserve"],spec["minutes"])
        path=self.datasets()/dataset_id
        train,val=(load(path/(n+".jsonl")) for n in ("train","validation"))
        prompt=lambda row: canonical(row["prompt"])
        if {prompt(r) for r in train}&{prompt(r) for r in val}:
            raise ValueError("Overlapping prompts")
        if len(train)!=metadata["train"] or len(val)!=metadata["validation"]:
            raise ValueError("Invalid split counts")
        return {"kind":"studio_training","dataset_id":dataset_id,"model":model,"revision":spec["revision"],
            "max_steps":steps,"max_length":length,"estimate":estimate,
            "train_rows":len(train),"validation_rows":len(val),"gpu_provisioned":False,
            "execution_requires_cli_approval":True}

    def create_plan(self,spec):
        preflight=self.preflight(spec)
        # Keep original price inputs for deterministic verification on execution.
        saved={**spec,**preflight}
        jid=self.jobs.create("operator",saved)
        return {"id":jid,"status":"queued","spec":saved}

    def models(self):
        self.datasets()  # Validate/create only the local studio root.
        path=self.root/"models.db"
        if path.is_symlink():
            raise ValueError("Invalid registry file")
        return ModelRegistry(path)

    def run(self,jid,approved=False):
        if not approved:
            raise PermissionError("Explicit local GPU execution approval required")
        if not JOB_ID.fullmatch(jid):
            raise ValueError("Invalid job ID")
        job=self.jobs.get("operator",jid)
        spec=job["spec"]
        if spec.get("kind")!="studio_training" or job["status"]!="queued":
            raise ValueError("Job is not a queued Studio plan")
        fresh=self.preflight(spec)
        if any(fresh[key]!=spec.get(key) for key in fresh):
            raise ValueError("Stored plan no longer matches preflight")
        outputs=self.root/"runs"
        outputs.mkdir(mode=0o700,exist_ok=True)
        check_dir(outputs)
        out=outputs/jid
        if out.exists() or out.is_symlink():
            raise ValueError("Output already exists")
        self.jobs.transition("operator",jid,"queued","running")
        try:
            result=execute(self.datasets()/spec["dataset_id"],out,spec["model"],spec["revision"],
                spec["max_steps"],spec["max_length"],spec["estimate"]["max_minutes"]*60,approved=True)
            if result["status"]!="succeeded":
                self.jobs.transition("operator",jid,"running","failed")
                return result
            artifact=manifest(out/"training"/"adapter")
            if artifact!=result["artifact"]:
                raise ValueError("Adapter integrity failed")
            self.models().register("trained-adapter",jid,artifact["artifact_id"],
                {"base_model":spec["model"],"revision":spec["revision"],"dataset_id":spec["dataset_id"],
                 "job_id":jid,"state":"unreviewed","deployment_authorized":False})
            self.jobs.transition("operator",jid,"running","succeeded")
            return result
        except Exception:
            self.jobs.transition("operator",jid,"running","failed")
            raise

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root",default=os.environ.get("MODELFORGE_STUDIO_ROOT","studio-data"))
    parser.add_argument("--jobs-db",default=os.environ.get("MODELFORGE_DB","jobs.db"))
    parser.add_argument("--job",required=True)
    parser.add_argument("--approve-local-execution",action="store_true")
    args=parser.parse_args()
    if not args.approve_local_execution:
        parser.error("Explicit local GPU execution approval required")
    os.umask(0o077)
    result=Studio(args.root,Registry(args.jobs_db)).run(args.job,True)
    print(json.dumps(result))
    raise SystemExit(0 if result["status"]=="succeeded" else 1)

if __name__=="__main__":
    main()
