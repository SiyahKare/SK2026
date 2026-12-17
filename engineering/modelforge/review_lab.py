"""Local holdout evaluation and immutable release review. Never deploys models."""
import argparse
import json
import os
import shutil
import tempfile
from pathlib import Path

from artifacts import manifest
from jobs import Registry
from release import build_release
from serving import complete
from studio import Studio, JOB_ID, DIGEST, canonical, digest, check_dir, check_file
from train import load

MAX_EVIDENCE=2_000_000
MAX_CASES=100

def parse_cases(rows,with_answers):
    if not isinstance(rows,list) or not 1<=len(rows)<=MAX_CASES:
        raise ValueError("Provide 1–100 benchmark cases")
    if len(canonical(rows))>MAX_EVIDENCE:
        raise ValueError("Benchmark exceeds size limit")
    clean=[]
    ids=set()
    prompts=set()
    for row in rows:
        if not isinstance(row,dict):
            raise ValueError("Invalid case")
        cid=row.get("id")
        if not isinstance(cid,str) or not cid.strip() or len(cid)>128 or cid in ids:
            raise ValueError("Invalid or duplicate case ID")
        ids.add(cid)
        messages=row.get("messages")
        if not isinstance(messages,list) or not 1<=len(messages)<=32:
            raise ValueError("Invalid case messages")
        normalized=[]
        for msg in messages:
            if not isinstance(msg,dict) or msg.get("role") not in ("system","user","assistant"):
                raise ValueError("Invalid benchmark role")
            content=msg.get("content")
            if not isinstance(content,str) or not content.strip() or len(content)>8192:
                raise ValueError("Invalid benchmark text")
            normalized.append({"role":msg["role"],"content":content.strip()})
        if normalized[-1]["role"]!="user":
            raise ValueError("Benchmark prompt must end with user")
        key=canonical(normalized)
        if key in prompts:
            raise ValueError("Duplicate benchmark prompt")
        prompts.add(key)
        critical=row.get("critical",False)
        if type(critical) is not bool:
            raise ValueError("Invalid critical flag")
        item={"id":cid,"messages":normalized,"critical":critical}
        for field in (("reference","baseline","candidate") if with_answers else ("reference",)):
            value=row.get(field)
            if not isinstance(value,str) or len(value)>8192 or (field=="reference" and not value.strip()):
                raise ValueError("Invalid benchmark answer")
            item[field]=value
        clean.append(item)
    return sorted(clean,key=lambda row:row["id"])

class ReviewLab:
    def __init__(self,studio):
        self.studio=studio

    def root(self):
        self.studio.datasets()
        path=self.studio.root/"releases"
        path.mkdir(mode=0o700,exist_ok=True)
        return check_dir(path)

    def trained(self,job_id):
        if not isinstance(job_id,str) or not JOB_ID.fullmatch(job_id):
            raise ValueError("Invalid job ID")
        job=self.studio.jobs.get("operator",job_id)
        spec=job["spec"]
        if job["status"]!="succeeded" or spec.get("kind")!="studio_training":
            raise ValueError("Only succeeded Studio jobs can be reviewed")
        model=self.studio.models().get("trained-adapter",job_id)
        if any(model["metadata"].get(k)!=spec[v] for k,v in (("base_model","model"),("revision","revision"),("dataset_id","dataset_id"))):
            raise ValueError("Model provenance mismatch")
        adapter=self.studio.root/"runs"/job_id/"training"/"adapter"
        for directory in (adapter.parent.parent.parent,adapter.parent.parent,adapter.parent,adapter):
            check_dir(directory)
        if manifest(adapter)["artifact_id"]!=model["artifact_id"]:
            raise ValueError("Registered adapter integrity failed")
        self.studio.get_dataset(spec["dataset_id"])
        return job,adapter

    def holdout(self,job,rows):
        path=self.studio.datasets()/job["spec"]["dataset_id"]
        seen={canonical(row["prompt"]) for name in ("train","validation") for row in load(path/(name+".jsonl"))}
        if any(canonical(r["messages"]) in seen for r in rows):
            raise ValueError("Benchmark overlaps training or validation prompts")

    def evaluate(self,job_id,rows,authorized,source="operator_supplied",inference=None):
        if authorized is not True:
            raise ValueError("Confirm benchmark authorization")
        if source not in ("operator_supplied","loopback_reported"):
            raise ValueError("Invalid evidence source")
        if source=="loopback_reported" and not inference:
            raise ValueError("Missing inference metadata")
        clean=parse_cases(rows,True)
        job,adapter=self.trained(job_id)
        self.holdout(job,clean)
        evidence={"job_id":job_id,"source":source,"cases":clean,"inference":inference}
        report=self.report(job,adapter,evidence)
        rid=report["release_id"]
        root=self.root()
        destination=root/rid
        temp=Path(tempfile.mkdtemp(dir=root,prefix=".review-"))
        try:
            (temp/"evidence.json").write_bytes(canonical(evidence))
            (temp/"manifest.json").write_bytes(canonical(report))
            try:
                temp.rename(destination)
            except OSError:
                if not destination.is_dir():
                    raise
            return self.get(rid)
        finally:
            if temp.exists():
                shutil.rmtree(temp)

    def report(self,job,adapter,evidence):
        rows=evidence["cases"]
        maps=[{r["id"]:r[k] for r in rows} for k in ("reference","baseline","candidate")]
        result=build_release(adapter,job["spec"]["model"],job["spec"]["revision"],*maps,
                             critical_ids=[r["id"] for r in rows if r["critical"]])
        result.pop("release_id")
        result.update({"job_id":job["id"],"dataset_id":job["spec"]["dataset_id"],
            "evidence_source":evidence["source"],"evidence_sha256":digest(canonical(evidence)),
            "deployment_authorized":False})
        result["release_id"]=digest(canonical(result))
        return result

    def get(self,rid):
        if not isinstance(rid,str) or not DIGEST.fullmatch(rid):
            raise ValueError("Invalid release ID")
        path=self.root()/rid
        if not path.exists():
            raise KeyError("Release not found")
        check_dir(path)
        evidence=json.loads(check_file(path/"evidence.json").read_bytes())
        stored=json.loads(check_file(path/"manifest.json").read_bytes())
        job,adapter=self.trained(evidence["job_id"])
        clean=parse_cases(evidence["cases"],True)
        if clean!=evidence["cases"]:
            raise ValueError("Evidence integrity failed")
        self.holdout(job,clean)
        expected=self.report(job,adapter,evidence)
        if stored!=expected or expected["release_id"]!=rid:
            raise ValueError("Release integrity failed")
        return expected

    def list(self):
        results=[]
        for path in sorted(self.root().iterdir(),key=lambda p:p.name):
            if not DIGEST.fullmatch(path.name):
                continue
            try:
                value=self.get(path.name)
                value["review_approved"]=self.approval(path.name) is not None
                results.append(value)
            except (ValueError,KeyError,OSError):
                continue
            if len(results)>=50:
                break
        return results

    def approval(self,rid):
        path=self.root()/rid/"approval.json"
        if not path.exists():
            return None
        review=json.loads(check_file(path).read_bytes())
        expected={"release_id":rid,"decision":"approved_for_manual_handoff","deployment_authorized":False}
        if review!=expected:
            raise ValueError("Invalid approval record")
        return review

    def approve(self,rid,confirmed=False):
        if confirmed is not True:
            raise PermissionError("Explicit review confirmation required")
        report=self.get(rid)
        if report["state"]!="review_pending":
            raise ValueError("Quality gate blocked release")
        existing=self.approval(rid)
        if existing:
            return existing
        decision={"release_id":rid,"decision":"approved_for_manual_handoff","deployment_authorized":False}
        path=self.root()/rid/"approval.json"
        # Exclusive creation; never replace a previous audit decision.
        try:
            with path.open("xb") as stream:
                stream.write(canonical(decision))
        except FileExistsError:
            return self.approval(rid)
        return decision

    def benchmark(self,job_id,rows,baseline,candidate,approved=False,max_tokens=128):
        if approved is not True:
            raise PermissionError("Explicit local inference approval required")
        if not 1<=max_tokens<=512:
            raise ValueError("Invalid benchmark output limit")
        clean=parse_cases(rows,False)
        job,_=self.trained(job_id)
        self.holdout(job,clean)
        if baseline["model"]==candidate["model"] and baseline["port"]==candidate["port"]:
            raise ValueError("Baseline and candidate endpoints must be distinct")
        metadata={}
        for label,endpoint in (("baseline",baseline),("candidate",candidate)):
            if not endpoint.get("key") or not isinstance(endpoint["port"],int) or not 1<=endpoint["port"]<=65535 or not endpoint.get("model"):
                raise ValueError("Invalid inference endpoint")
            metadata[label]={"model":endpoint["model"],"port":endpoint["port"]}
        metadata["max_tokens"]=max_tokens
        for row in clean:
            for label,endpoint in (("baseline",baseline),("candidate",candidate)):
                result=complete(endpoint["model"],row["messages"],endpoint["key"],max_tokens,endpoint["port"])
                row[label]=result["answer"]
        return self.evaluate(job_id,clean,True,"loopback_reported",metadata)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",default=os.environ.get("MODELFORGE_STUDIO_ROOT","studio-data"))
    p.add_argument("--jobs-db",default=os.environ.get("MODELFORGE_DB","jobs.db"))
    sub=p.add_subparsers(dest="action",required=True)
    b=sub.add_parser("benchmark")
    b.add_argument("--job",required=True)
    b.add_argument("--cases",type=Path,required=True)
    b.add_argument("--baseline-model",required=True)
    b.add_argument("--baseline-port",type=int,default=8000)
    b.add_argument("--candidate-model",required=True)
    b.add_argument("--candidate-port",type=int,default=8001)
    b.add_argument("--max-tokens",type=int,default=128)
    b.add_argument("--approve-local-inference",action="store_true")
    a=sub.add_parser("approve")
    a.add_argument("--release",required=True)
    a.add_argument("--confirm-review",action="store_true")
    args=p.parse_args()
    if (args.action=="benchmark" and not args.approve_local_inference) or (args.action=="approve" and not args.confirm_review):
        p.error("Explicit approval required")
    os.umask(0o077)
    lab=ReviewLab(Studio(args.root,Registry(args.jobs_db)))
    if args.action=="approve":
        result=lab.approve(args.release,args.confirm_review)
    else:
        if args.cases.stat().st_size>MAX_EVIDENCE:
            p.error("Benchmark exceeds size limit")
        result=lab.benchmark(args.job,json.loads(args.cases.read_text()),
            {"model":args.baseline_model,"port":args.baseline_port,"key":os.environ.get("MODELFORGE_BASELINE_KEY")},
            {"model":args.candidate_model,"port":args.candidate_port,"key":os.environ.get("MODELFORGE_CANDIDATE_KEY")},
            args.approve_local_inference,args.max_tokens)
    print(json.dumps(result,indent=2))

if __name__=="__main__":
    main()
