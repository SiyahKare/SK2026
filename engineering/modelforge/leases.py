"""Persistent lease tracking. Does not call a cloud provider or stop billing."""
import sqlite3
from contextlib import closing
import time

class Leases:
    def __init__(self,path):
        self.path=path
        with closing(sqlite3.connect(path)) as db, db:
            db.execute("""CREATE TABLE IF NOT EXISTS leases (
                instance_id TEXT PRIMARY KEY, job_id TEXT NOT NULL,
                deadline INTEGER NOT NULL, state TEXT NOT NULL)""")
    def register(self,instance_id,job_id,deadline):
        if not instance_id or not job_id or not isinstance(deadline,int) or deadline<=time.time():
            raise ValueError("Invalid lease")
        with closing(sqlite3.connect(self.path)) as db, db:
            db.execute("INSERT INTO leases VALUES (?,?,?,?)",(instance_id,job_id,deadline,"active"))
    def request_cleanup(self,instance_id):
        with closing(sqlite3.connect(self.path)) as db, db:
            db.execute("UPDATE leases SET state='cleanup_pending' WHERE instance_id=? AND state='active'",(instance_id,))
    def due(self,now=None):
        now=int(time.time()) if now is None else now
        with closing(sqlite3.connect(self.path)) as db, db:
            db.execute("UPDATE leases SET state='cleanup_pending' WHERE state='active' AND deadline<=?",(now,))
            return db.execute("SELECT instance_id,job_id FROM leases WHERE state='cleanup_pending' ORDER BY deadline").fetchall()
    def confirm_destroyed(self,instance_id):
        """Call only after independent provider confirmation of destruction."""
        with closing(sqlite3.connect(self.path)) as db, db:
            cur=db.execute("UPDATE leases SET state='destroyed' WHERE instance_id=? AND state='cleanup_pending'",(instance_id,))
            if cur.rowcount!=1:
                raise ValueError("No pending cleanup")
