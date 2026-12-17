"""Local SaaS foundation. Monetary amounts are integer USD micros."""
import sqlite3
import secrets
import hashlib
import uuid

class Ledger:
    def __init__(self,path):
        self.path=path
        with self.connect() as db:
            db.executescript("""
            CREATE TABLE IF NOT EXISTS tenants(id TEXT PRIMARY KEY, balance INTEGER NOT NULL CHECK(balance>=0));
            CREATE TABLE IF NOT EXISTS credentials(digest TEXT PRIMARY KEY, tenant TEXT NOT NULL REFERENCES tenants(id));
            CREATE TABLE IF NOT EXISTS reservations(id TEXT PRIMARY KEY, tenant TEXT NOT NULL REFERENCES tenants(id),
              amount INTEGER NOT NULL CHECK(amount>0), actual INTEGER, state TEXT NOT NULL);
            """)
    def connect(self):
        db=sqlite3.connect(self.path,timeout=10)
        db.execute("PRAGMA foreign_keys=ON")
        return db
    @staticmethod
    def amount(value,zero=False):
        if type(value) is not int or not (0 if zero else 1)<=value<=10**12:
            raise ValueError("Invalid USD micros")
    def create_tenant(self,tenant,balance=0):
        self.amount(balance,True)
        if not isinstance(tenant,str) or not 1<=len(tenant)<=100:
            raise ValueError("Invalid tenant")
        with self.connect() as db:
            db.execute("INSERT INTO tenants VALUES (?,?)",(tenant,balance))
    def issue_key(self,tenant):
        key="mf_"+secrets.token_urlsafe(32)
        with self.connect() as db:
            db.execute("INSERT INTO credentials VALUES (?,?)",(hashlib.sha256(key.encode()).hexdigest(),tenant))
        return key
    def authenticate(self,key):
        if not isinstance(key,str) or not 1<=len(key)<=128:
            return None
        with self.connect() as db:
            row=db.execute("SELECT tenant FROM credentials WHERE digest=?",(hashlib.sha256(key.encode()).hexdigest(),)).fetchone()
        return row[0] if row else None
    def revoke(self,tenant,key):
        with self.connect() as db:
            return db.execute("DELETE FROM credentials WHERE tenant=? AND digest=?",(tenant,hashlib.sha256(key.encode()).hexdigest())).rowcount==1
    def reserve(self,tenant,amount):
        self.amount(amount)
        rid=uuid.uuid4().hex
        with self.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            if db.execute("UPDATE tenants SET balance=balance-? WHERE id=? AND balance>=?",(amount,tenant,amount)).rowcount!=1:
                raise ValueError("Insufficient balance")
            db.execute("INSERT INTO reservations VALUES (?,?,?,NULL,'reserved')",(rid,tenant,amount))
        return rid
    def settle(self,tenant,rid,actual):
        self.amount(actual,True)
        with self.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            row=db.execute("SELECT amount FROM reservations WHERE id=? AND tenant=? AND state='reserved'",(rid,tenant)).fetchone()
            if not row or actual>row[0]:
                raise ValueError("Invalid settlement; reconcile excess manually")
            db.execute("UPDATE reservations SET actual=?,state='settled' WHERE id=?",(actual,rid))
            db.execute("UPDATE tenants SET balance=balance+? WHERE id=?",(row[0]-actual,tenant))
    def balance(self,tenant):
        with self.connect() as db:
            row=db.execute("SELECT balance FROM tenants WHERE id=?",(tenant,)).fetchone()
        if row is None:
            raise ValueError("Unknown tenant")
        return row[0]

    def history(self,tenant,limit=50):
        if type(limit) is not int or not 1<=limit<=100:
            raise ValueError("Invalid limit")
        with self.connect() as db:
            rows=db.execute("SELECT id,amount,actual,state FROM reservations WHERE tenant=? ORDER BY rowid DESC LIMIT ?",(tenant,limit)).fetchall()
        return [dict(zip(("id","reserved_usd_micros","actual_usd_micros","state"),row)) for row in rows]
