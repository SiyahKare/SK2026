"""Local GPU rental records. No method provisions, stops, or destroys infrastructure."""
import json
import re
import sqlite3
import time
import uuid
from decimal import Decimal,InvalidOperation
from pathlib import Path
from contextlib import closing
from providers import compare_providers
from studio import JOB_ID

IDENT=re.compile(r"[a-zA-Z0-9_.:-]{1,128}")
REQUEST_ID=re.compile(r"[a-f0-9]{32}")

def money(value,zero=False):
    try:
        d=Decimal(str(value))
    except (InvalidOperation,ValueError,TypeError):
        raise ValueError("Invalid USD amount") from None
    if not d.is_finite() or d<0 or (not zero and d==0) or d>100000 or d.as_tuple().exponent < -6:
        raise ValueError("Invalid USD amount")
    return d

def now():
    return int(time.time())

class GPUOperations:
    def __init__(self,studio):
        self.studio=studio
        studio.datasets()
        self.path=studio.root/"gpu-operations.db"
        if self.path.is_symlink():
            raise ValueError("Invalid operations ledger")
        with closing(self.connect()) as db,db:
            db.executescript("""
              CREATE TABLE IF NOT EXISTS gpu_ops(
                id TEXT PRIMARY KEY, job TEXT NOT NULL, provider TEXT NOT NULL,
                quote TEXT NOT NULL, quote_expires INTEGER NOT NULL, state TEXT NOT NULL,
                instance TEXT, started INTEGER, deadline INTEGER, actual_rate TEXT,
                destroyed INTEGER, billed_total TEXT, created INTEGER NOT NULL,
                updated INTEGER NOT NULL, observation TEXT,
                UNIQUE(provider,instance));
              CREATE UNIQUE INDEX IF NOT EXISTS one_open_gpu_job ON gpu_ops(job)
                WHERE state IN ('requested','approved','active','cleanup_pending','destroyed_pending_billing');
              CREATE TABLE IF NOT EXISTS gpu_events(
                seq INTEGER PRIMARY KEY AUTOINCREMENT, op TEXT NOT NULL REFERENCES gpu_ops(id),
                at INTEGER NOT NULL, event TEXT NOT NULL, evidence TEXT NOT NULL);
            """)

    def connect(self):
        db=sqlite3.connect(self.path,timeout=10)
        db.row_factory=sqlite3.Row
        db.execute("PRAGMA foreign_keys=ON")
        return db

    def event(self,db,rid,event,evidence=None):
        db.execute("INSERT INTO gpu_events(op,at,event,evidence) VALUES (?,?,?,?)",
                   (rid,now(),event,json.dumps(evidence or {},sort_keys=True)))

    def row(self,db,rid):
        if not isinstance(rid,str) or not REQUEST_ID.fullmatch(rid):
            raise ValueError("Invalid operation ID")
        row=db.execute("SELECT * FROM gpu_ops WHERE id=?",(rid,)).fetchone()
        if row is None:
            raise KeyError("GPU operation not found")
        return row

    def queued(self,jid):
        if not isinstance(jid,str) or not JOB_ID.fullmatch(jid):
            raise ValueError("Invalid job ID")
        job=self.studio.jobs.get("operator",jid)
        if job["status"]!="queued" or job["spec"].get("kind")!="studio_training":
            raise ValueError("A queued Studio training plan is required")
        fresh=self.studio.preflight(job["spec"])
        if any(job["spec"].get(k)!=v for k,v in fresh.items()):
            raise ValueError("Training plan integrity failed")
        return job

    def request(self,jid,quote,minutes,expires_in,verified):
        if verified is not True:
            raise ValueError("Confirm independently checked all-in quote")
        job=self.queued(jid)
        spec=job["spec"]
        if type(minutes) is not int or not 1<=minutes<=spec["estimate"]["max_minutes"]:
            raise ValueError("Requested duration exceeds training plan")
        if type(expires_in) is not int or not 60<=expires_in<=3600:
            raise ValueError("Quote validity must be 60–3600 seconds")
        if not isinstance(quote,dict) or quote.get("provider") not in ("runpod","vast") or not IDENT.fullmatch(str(quote.get("id",""))):
            raise ValueError("Invalid provider or offer ID")
        rate=money(quote.get("hourly_total_usd"))
        if quote.get("gpu")!="RTX 5090" or type(quote.get("vram_gb")) is not int or type(quote.get("disk_gb")) is not int:
            raise ValueError("Invalid GPU quote")
        normalized={**quote,"hourly_total_usd":str(rate)}
        ranked=compare_providers([normalized],spec["budget"],spec["reserve"],minutes)
        if not ranked:
            raise ValueError("Quote fails hardware, verification or budget requirements")
        q={"provider":quote["provider"],"offer_id":str(quote["id"]),"rate_usd_per_hour":str(rate),
           "minutes":minutes,"gpu":"RTX 5090","vram_gb":quote["vram_gb"],"disk_gb":quote["disk_gb"],
           "budget_usd":str(spec["budget"]),"reserve_usd":str(spec["reserve"]),"estimate":ranked[0]["estimate"],
           "source":"operator_supplied_all_in_estimate","billing_cap":False}
        rid=uuid.uuid4().hex
        with closing(self.connect()) as db,db:
            db.execute("INSERT INTO gpu_ops(id,job,provider,quote,quote_expires,state,created,updated) VALUES (?,?,?,?,?,'requested',?,?)",
                       (rid,jid,quote["provider"],json.dumps(q),now()+expires_in,now(),now()))
            self.event(db,rid,"requested")
        return self.get(rid)

    def approve(self,rid,confirmed):
        if confirmed is not True:
            raise ValueError("Explicit local plan approval required")
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            row=self.row(db,rid)
            if row["state"]!="requested" or row["quote_expires"]<=now():
                raise ValueError("Quote is expired or no longer pending")
            self.queued(row["job"])
            db.execute("UPDATE gpu_ops SET state='approved',updated=? WHERE id=?",(now(),rid))
            self.event(db,rid,"plan_approved_no_provisioning")
        return self.get(rid)

    def cancel(self,rid):
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            row=self.row(db,rid)
            if row["state"] not in ("requested","approved"):
                raise ValueError("An attached rental requires cleanup instead")
            db.execute("UPDATE gpu_ops SET state='cancelled',updated=? WHERE id=?",(now(),rid))
            self.event(db,rid,"cancelled_no_provider_action")
        return self.get(rid)

    def attach(self,rid,instance,started,actual_rate,confirmed):
        if confirmed is not True:
            raise ValueError("Confirm external rental already exists")
        if not isinstance(instance,str) or not IDENT.fullmatch(instance):
            raise ValueError("Invalid instance ID")
        if type(started) is not int or not 0<started<=now():
            raise ValueError("Invalid actual start timestamp")
        rate=money(actual_rate)
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            row=self.row(db,rid)
            if row["state"]!="approved":
                raise ValueError("Plan approval required before attachment")
            q=json.loads(row["quote"])
            deadline=started+q["minutes"]*60
            job=self.studio.jobs.get("operator",row["job"])
            overdue=deadline<=now() or row["quote_expires"]<=started or started<row["created"] or rate>money(q["rate_usd_per_hour"]) or job["status"] not in ("queued","running")
            state="cleanup_pending" if overdue else "active"
            db.execute("UPDATE gpu_ops SET instance=?,started=?,deadline=?,actual_rate=?,state=?,updated=? WHERE id=?",
                       (instance,started,deadline,str(rate),state,now(),rid))
            self.event(db,rid,"existing_instance_attached",{"cleanup_required":overdue})
        return self.get(rid)

    def sweep(self):
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            for row in db.execute("SELECT * FROM gpu_ops WHERE state='active'").fetchall():
                try:
                    status=self.studio.jobs.get("operator",row["job"])["status"]
                except KeyError:
                    status="missing"
                if row["deadline"]<=now() or status not in ("queued","running"):
                    db.execute("UPDATE gpu_ops SET state='cleanup_pending',updated=? WHERE id=?",(now(),row["id"]))
                    self.event(db,row["id"],"cleanup_due",{"job_status":status,"deadline_passed":row["deadline"]<=now()})

    def cleanup(self,rid):
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            row=self.row(db,rid)
            if row["state"]=="active":
                db.execute("UPDATE gpu_ops SET state='cleanup_pending',updated=? WHERE id=?",(now(),rid))
                self.event(db,rid,"operator_cleanup_requested")
            elif row["state"]!="cleanup_pending":
                raise ValueError("No attached active rental")
        return self.get(rid)

    def destroyed(self,rid,confirmed,stopped_at,reference):
        if confirmed is not True or not isinstance(reference,str) or not 1<=len(reference.strip())<=256:
            raise ValueError("Independent destruction confirmation and reference required")
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            row=self.row(db,rid)
            if row["state"]!="cleanup_pending" or type(stopped_at) is not int or not row["started"]<=stopped_at<=now():
                raise ValueError("Invalid cleanup state or stop timestamp")
            db.execute("UPDATE gpu_ops SET destroyed=?,state='destroyed_pending_billing',updated=? WHERE id=?",(stopped_at,now(),rid))
            self.event(db,rid,"operator_reported_destroyed",{"reference":reference.strip()})
        return self.get(rid)

    def close_billing(self,rid,total,confirmed,reference):
        if confirmed is not True or not isinstance(reference,str) or not 1<=len(reference.strip())<=256:
            raise ValueError("Confirm final provider charges including storage and extras")
        billed=money(total,True)
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            row=self.row(db,rid)
            if row["state"]!="destroyed_pending_billing":
                raise ValueError("Destruction must be confirmed first")
            db.execute("UPDATE gpu_ops SET billed_total=?,state='closed',updated=? WHERE id=?",(str(billed),now(),rid))
            self.event(db,rid,"operator_reported_billing_closed",{"reference":reference.strip()})
        return self.get(rid)

    def observe(self,rid,fetch):
        row=self.get(rid)
        if not row["instance"] or row["state"] in ("closed","cancelled"):
            raise ValueError("No observed rental")
        data=fetch(row["provider"],row["instance"])
        with closing(self.connect()) as db,db:
            db.execute("BEGIN IMMEDIATE")
            self.row(db,rid)
            db.execute("UPDATE gpu_ops SET observation=?,updated=? WHERE id=?",
                       (json.dumps(data),now(),rid))
            self.event(db,rid,"read_only_observation")
        return self.get(rid)

    def render(self,row):
        result=dict(row)
        result["quote"]=json.loads(row["quote"])
        result["observation"]=json.loads(row["observation"]) if row["observation"] else None
        result["elapsed_cost_estimate_usd"]=None
        if row["started"] is not None:
            cost=money(row["actual_rate"])*Decimal(max(0,(row["destroyed"] or now())-row["started"]))/3600
            result["elapsed_cost_estimate_usd"]=str(cost.quantize(Decimal("0.000001")))
        result["billing_cap"]=False
        result["automatic_provider_actions"]=False
        result["quote_expired"]=row["quote_expires"]<=now()
        result["budget_exceeded"]=row["billed_total"] is not None and money(row["billed_total"],True)>money(result["quote"]["budget_usd"])
        return result

    def get(self,rid):
        self.sweep()
        with closing(self.connect()) as db:
            result=self.render(self.row(db,rid))
            result["events"]=[dict(r) for r in db.execute("SELECT at,event,evidence FROM gpu_events WHERE op=? ORDER BY seq",(rid,))]
        return result

    def list(self):
        self.sweep()
        with closing(self.connect()) as db:
            return [self.render(row) for row in db.execute("SELECT * FROM gpu_ops ORDER BY CASE state WHEN 'cleanup_pending' THEN 0 WHEN 'destroyed_pending_billing' THEN 1 WHEN 'active' THEN 2 WHEN 'approved' THEN 3 WHEN 'requested' THEN 4 ELSE 5 END,created DESC LIMIT 100")]

    def attention(self):
        self.sweep()
        with closing(self.connect()) as db:
            return [dict(row) for row in db.execute("SELECT id,provider,instance,state,deadline FROM gpu_ops WHERE state IN ('cleanup_pending','destroyed_pending_billing') ORDER BY deadline")]

def main():
    import argparse
    import os
    from jobs import Registry
    from studio import Studio
    p=argparse.ArgumentParser(description="Local GPU cleanup monitor; never calls provider actions.")
    p.add_argument("--root",default=os.environ.get("MODELFORGE_STUDIO_ROOT","studio-data"))
    p.add_argument("--jobs-db",default=os.environ.get("MODELFORGE_DB","jobs.db"))
    p.add_argument("--watch",action="store_true")
    p.add_argument("--interval",type=int,default=30)
    a=p.parse_args()
    if not 5<=a.interval<=3600:
        p.error("Interval must be 5–3600 seconds")
    if not Path(a.jobs_db).is_file() or not Path(a.root,"gpu-operations.db").is_file():
        p.error("Existing Studio and GPU operations ledgers required")
    operations=GPUOperations(Studio(a.root,Registry(a.jobs_db)))
    while True:
        pending=operations.attention()
        print(json.dumps({"checked_at":now(),"manual_attention":pending,"automatic_actions":False}),flush=True)
        if not a.watch:
            raise SystemExit(2 if pending else 0)
        time.sleep(a.interval)

if __name__=="__main__":
    main()
