"""Local single-operator registry; does not deploy or load models."""
import sqlite3
import json
import re
from datetime import datetime, timezone

class ModelRegistry:
    def __init__(self, path):
        self.path = path
        with sqlite3.connect(path) as db:
            db.execute("""CREATE TABLE IF NOT EXISTS model_versions (
                name TEXT NOT NULL, version TEXT NOT NULL, artifact_id TEXT NOT NULL,
                metadata TEXT NOT NULL, created TEXT NOT NULL, PRIMARY KEY(name,version))""")

    def register(self, name, version, artifact_id, metadata):
        for value in (name, version):
            if not re.fullmatch(r"[a-zA-Z0-9_.-]{1,100}", value):
                raise ValueError("Invalid model or version")
        if not re.fullmatch(r"[a-f0-9]{64}", artifact_id):
            raise ValueError("Invalid artifact digest")
        if not isinstance(metadata, dict) or not metadata.get("base_model") or not metadata.get("revision"):
            raise ValueError("Missing provenance")
        payload = json.dumps(metadata, allow_nan=False, sort_keys=True)
        with sqlite3.connect(self.path) as db:
            db.execute("INSERT INTO model_versions VALUES (?,?,?,?,?)",
                       (name, version, artifact_id, payload, datetime.now(timezone.utc).isoformat()))

    def get(self,name,version):
        with sqlite3.connect(self.path) as db:
            row=db.execute("SELECT artifact_id,metadata,created FROM model_versions WHERE name=? AND version=?",(name,version)).fetchone()
        if row is None:
            raise KeyError("Model version not found")
        return {"name":name,"version":version,"artifact_id":row[0],"metadata":json.loads(row[1]),"created":row[2]}

    def list(self, limit=50):
        if type(limit) is not int or not 1 <= limit <= 100:
            raise ValueError("Invalid limit")
        with sqlite3.connect(self.path) as db:
            rows = db.execute("SELECT name,version,artifact_id,metadata,created FROM model_versions ORDER BY created DESC LIMIT ?", (limit,)).fetchall()
        return [{"name": n, "version": v, "artifact_id": a, "metadata": json.loads(m), "created": c}
                for n,v,a,m,c in rows]
