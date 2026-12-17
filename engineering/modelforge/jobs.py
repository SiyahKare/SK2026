"""Local persistent job registry; no GPU provisioning or customer authentication."""
import sqlite3
import uuid
import json
from datetime import datetime, timezone

SCHEMA = """CREATE TABLE IF NOT EXISTS jobs (
 id TEXT PRIMARY KEY, tenant TEXT NOT NULL, spec TEXT NOT NULL,
 status TEXT NOT NULL, created TEXT NOT NULL, updated TEXT NOT NULL
)"""
TRANSITIONS={"queued":{"cancelled","running"},"running":{"failed","succeeded","cancelled"}}

class Registry:
    def __init__(self,path):
        self.path=path
        with sqlite3.connect(path) as db:
            db.execute(SCHEMA)
    def create(self,tenant,spec):
        if not tenant or not isinstance(spec,dict):
            raise ValueError("Invalid job")
        jid=uuid.uuid4().hex
        now=datetime.now(timezone.utc).isoformat()
        with sqlite3.connect(self.path) as db:
            db.execute("INSERT INTO jobs VALUES (?,?,?,?,?,?)",(jid,tenant,json.dumps(spec),"queued",now,now))
        return jid
    def get(self,tenant,jid):
        with sqlite3.connect(self.path) as db:
            db.row_factory=sqlite3.Row
            row=db.execute("SELECT * FROM jobs WHERE tenant=? AND id=?",(tenant,jid)).fetchone()
            if row is None:
                raise KeyError(jid)
            result=dict(row)
            result["spec"]=json.loads(result["spec"])
            return result
    def transition(self,tenant,jid,expected,target):
        if target not in TRANSITIONS.get(expected,set()):
            raise ValueError("Invalid transition")
        with sqlite3.connect(self.path) as db:
            cur=db.execute("UPDATE jobs SET status=?,updated=? WHERE tenant=? AND id=? AND status=?",
                (target,datetime.now(timezone.utc).isoformat(),tenant,jid,expected))
            if cur.rowcount!=1:
                raise RuntimeError("Job missing or state changed")

    def list(self,tenant,limit=50):
        if not 1 <= limit <= 100:
            raise ValueError("Invalid limit")
        with sqlite3.connect(self.path) as db:
            db.row_factory=sqlite3.Row
            rows=db.execute("SELECT * FROM jobs WHERE tenant=? ORDER BY created DESC,id DESC LIMIT ?",(tenant,limit)).fetchall()
            result=[]
            for row in rows:
                item=dict(row)
                item["spec"]=json.loads(item["spec"])
                result.append(item)
            return result
