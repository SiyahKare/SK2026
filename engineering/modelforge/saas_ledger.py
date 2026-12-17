"""Single-host managed pilot. All credits and quotas are test-only."""
import hashlib
import re
import secrets
import sqlite3
import uuid
from datetime import datetime, timezone

from tenant_ledger import Ledger

TENANT_ID=re.compile(r"[a-zA-Z0-9_-]{1,64}")
IDEMPOTENCY=re.compile(r"[a-zA-Z0-9_.:-]{1,128}")

class AdmissionDenied(Exception):
    def __init__(self,status,message):
        self.status=status
        super().__init__(message)

def utc_day():
    return datetime.now(timezone.utc).date().isoformat()

def key_digest(key):
    return hashlib.sha256(key.encode()).hexdigest()

class ManagedLedger(Ledger):
    def __init__(self,path):
        super().__init__(path)
        with self.connect() as db:
            db.executescript("""
            CREATE TABLE IF NOT EXISTS policies(
              tenant TEXT PRIMARY KEY REFERENCES tenants(id),
              enabled INTEGER NOT NULL CHECK(enabled IN (0,1)),
              daily_limit INTEGER NOT NULL CHECK(daily_limit BETWEEN 1 AND 100000));
            CREATE TABLE IF NOT EXISTS entitlements(
              tenant TEXT NOT NULL REFERENCES policies(tenant), model TEXT NOT NULL,
              PRIMARY KEY(tenant,model));
            CREATE TABLE IF NOT EXISTS daily_usage(
              tenant TEXT NOT NULL REFERENCES policies(tenant), day TEXT NOT NULL,
              count INTEGER NOT NULL CHECK(count>=0), PRIMARY KEY(tenant,day));
            CREATE TABLE IF NOT EXISTS request_meta(
              reservation TEXT PRIMARY KEY REFERENCES reservations(id),
              tenant TEXT NOT NULL REFERENCES policies(tenant), model TEXT NOT NULL,
              day TEXT NOT NULL, request_key TEXT, UNIQUE(tenant,request_key));
            CREATE TABLE IF NOT EXISTS credit_events(
              id TEXT PRIMARY KEY, tenant TEXT NOT NULL REFERENCES policies(tenant),
              amount INTEGER NOT NULL CHECK(amount>0), created TEXT NOT NULL);
            """)

    @staticmethod
    def policy_limit(limit):
        if type(limit) is not int or not 1<=limit<=100000:
            raise ValueError("Invalid daily request limit")

    def create_managed(self,tenant,balance,daily_limit):
        if not isinstance(tenant,str) or not TENANT_ID.fullmatch(tenant):
            raise ValueError("Invalid tenant ID")
        self.amount(balance,True)
        self.policy_limit(daily_limit)
        with self.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            db.execute("INSERT INTO tenants VALUES (?,?)",(tenant,balance))
            db.execute("INSERT INTO policies VALUES (?,1,?)",(tenant,daily_limit))
            if balance:
                db.execute("INSERT INTO credit_events VALUES (?,?,?,?)",
                    (uuid.uuid4().hex,tenant,balance,datetime.now(timezone.utc).isoformat()))

    def configure(self,tenant,enabled,daily_limit):
        if type(enabled) is not bool:
            raise ValueError("Invalid enabled status")
        self.policy_limit(daily_limit)
        with self.connect() as db:
            if db.execute("UPDATE policies SET enabled=?,daily_limit=? WHERE tenant=?",
                          (int(enabled),daily_limit,tenant)).rowcount!=1:
                raise KeyError("Unknown managed tenant")

    def grant(self,tenant,model,enabled):
        if not isinstance(model,str) or not model.strip() or len(model)>200 or type(enabled) is not bool:
            raise ValueError("Invalid entitlement")
        with self.connect() as db:
            if not db.execute("SELECT 1 FROM policies WHERE tenant=?",(tenant,)).fetchone():
                raise KeyError("Unknown managed tenant")
            if enabled:
                db.execute("INSERT OR IGNORE INTO entitlements VALUES (?,?)",(tenant,model))
            else:
                db.execute("DELETE FROM entitlements WHERE tenant=? AND model=?",(tenant,model))

    def credit(self,tenant,amount):
        self.amount(amount)
        with self.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            if not db.execute("SELECT 1 FROM policies WHERE tenant=?",(tenant,)).fetchone():
                raise KeyError("Unknown managed tenant")
            # Keep total test credit including unresolved reservations within ledger bounds.
            held=db.execute("SELECT COALESCE(SUM(amount),0) FROM reservations WHERE tenant=? AND state='reserved'",(tenant,)).fetchone()[0]
            if db.execute("UPDATE tenants SET balance=balance+? WHERE id=? AND balance+?+?<=?",
                          (amount,tenant,amount,held,10**12)).rowcount!=1:
                raise ValueError("Credit limit exceeded")
            db.execute("INSERT INTO credit_events VALUES (?,?,?,?)",
                (uuid.uuid4().hex,tenant,amount,datetime.now(timezone.utc).isoformat()))

    def issue_managed_key(self,tenant):
        key="mf_"+secrets.token_urlsafe(32)
        kid=key_digest(key)
        with self.connect() as db:
            if not db.execute("SELECT 1 FROM policies WHERE tenant=?",(tenant,)).fetchone():
                raise KeyError("Unknown managed tenant")
            db.execute("INSERT INTO credentials VALUES (?,?)",(kid,tenant))
        return {"key_id":kid,"api_key":key}

    def keys(self,tenant):
        with self.connect() as db:
            if not db.execute("SELECT 1 FROM policies WHERE tenant=?",(tenant,)).fetchone():
                raise KeyError("Unknown managed tenant")
            return [{"key_id":r[0]} for r in db.execute("SELECT digest FROM credentials WHERE tenant=? ORDER BY digest",(tenant,))]

    def revoke_id(self,tenant,kid):
        if not isinstance(kid,str) or not re.fullmatch(r"[a-f0-9]{64}",kid):
            raise ValueError("Invalid key ID")
        with self.connect() as db:
            return db.execute("DELETE FROM credentials WHERE tenant=? AND digest=?",(tenant,kid)).rowcount==1

    def authenticate(self,key):
        if not isinstance(key,str) or not 1<=len(key)<=128:
            return None
        with self.connect() as db:
            row=db.execute("SELECT c.tenant FROM credentials c JOIN policies p ON p.tenant=c.tenant WHERE c.digest=? AND p.enabled=1",(key_digest(key),)).fetchone()
            return row[0] if row else None

    def allowed(self,tenant,model):
        with self.connect() as db:
            return db.execute("SELECT 1 FROM entitlements e JOIN policies p ON e.tenant=p.tenant WHERE e.tenant=? AND e.model=? AND p.enabled=1",(tenant,model)).fetchone() is not None

    def quota(self,tenant):
        day=utc_day()
        with self.connect() as db:
            row=db.execute("SELECT p.daily_limit,COALESCE(d.count,0) FROM policies p LEFT JOIN daily_usage d ON p.tenant=d.tenant AND d.day=? WHERE p.tenant=?",(day,tenant)).fetchone()
        if not row:
            raise KeyError("Unknown managed tenant")
        return {"utc_day":day,"daily_limit":row[0],"used":row[1],"remaining":max(0,row[0]-row[1])}

    def tenants(self):
        with self.connect() as db:
            rows=db.execute("SELECT p.tenant,p.enabled,p.daily_limit,t.balance FROM policies p JOIN tenants t ON t.id=p.tenant ORDER BY p.tenant LIMIT 500").fetchall()
            return [{"tenant":t,"enabled":bool(e),"daily_limit":limit,"balance_usd_micros":balance,
                     "models":[r[0] for r in db.execute("SELECT model FROM entitlements WHERE tenant=? ORDER BY model",(t,))]}
                    for t,e,limit,balance in rows]

    def stats(self,tenant):
        with self.connect() as db:
            if not db.execute("SELECT 1 FROM policies WHERE tenant=?",(tenant,)).fetchone():
                raise KeyError("Unknown managed tenant")
            credit=db.execute("SELECT COALESCE(SUM(amount),0) FROM credit_events WHERE tenant=?",(tenant,)).fetchone()[0]
            rows=db.execute("""SELECT m.model,COUNT(*),
                COALESCE(SUM(CASE WHEN r.state='settled' THEN r.actual ELSE 0 END),0),
                COALESCE(SUM(CASE WHEN r.state='reserved' THEN r.amount ELSE 0 END),0)
                FROM request_meta m JOIN reservations r ON r.id=m.reservation
                WHERE m.tenant=? GROUP BY m.model ORDER BY m.model""",(tenant,)).fetchall()
        return {"credited_usd_micros":credit,"models":[dict(zip(("model","requests","settled_usd_micros","held_usd_micros"),row)) for row in rows]}

    def reserve_request(self,tenant,key,model,amount,request_key=None):
        """Check revocation, entitlement, daily quota and credit in one transaction."""
        self.amount(amount)
        if request_key is not None and (not isinstance(request_key,str) or not IDEMPOTENCY.fullmatch(request_key)):
            raise AdmissionDenied(422,"Invalid Idempotency-Key")
        day=utc_day()
        rid=uuid.uuid4().hex
        with self.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            policy=db.execute("SELECT p.daily_limit FROM policies p JOIN credentials c ON p.tenant=c.tenant WHERE p.tenant=? AND c.digest=? AND p.enabled=1",(tenant,key_digest(key))).fetchone()
            if not policy:
                raise AdmissionDenied(401,"Unauthorized")
            if not db.execute("SELECT 1 FROM entitlements WHERE tenant=? AND model=?",(tenant,model)).fetchone():
                raise AdmissionDenied(404,"Model unavailable")
            if request_key is not None and db.execute("SELECT 1 FROM request_meta WHERE tenant=? AND request_key=?",(tenant,request_key)).fetchone():
                raise AdmissionDenied(409,"Duplicate request; inspect usage history")
            used=db.execute("SELECT count FROM daily_usage WHERE tenant=? AND day=?",(tenant,day)).fetchone()
            if used and used[0]>=policy[0]:
                raise AdmissionDenied(429,"Daily request quota exhausted")
            if db.execute("UPDATE tenants SET balance=balance-? WHERE id=? AND balance>=?",(amount,tenant,amount)).rowcount!=1:
                raise AdmissionDenied(402,"Budget unavailable")
            db.execute("INSERT INTO reservations VALUES (?,?,?,NULL,'reserved')",(rid,tenant,amount))
            db.execute("INSERT INTO request_meta VALUES (?,?,?,?,?)",(rid,tenant,model,day,request_key))
            db.execute("INSERT INTO daily_usage VALUES (?,?,1) ON CONFLICT(tenant,day) DO UPDATE SET count=count+1",(tenant,day))
        return rid

    def history(self,tenant,limit=50):
        if type(limit) is not int or not 1<=limit<=100:
            raise ValueError("Invalid limit")
        with self.connect() as db:
            rows=db.execute("SELECT r.id,r.amount,r.actual,r.state,m.model,m.day FROM reservations r LEFT JOIN request_meta m ON r.id=m.reservation WHERE r.tenant=? ORDER BY r.rowid DESC LIMIT ?",(tenant,limit)).fetchall()
        return [dict(zip(("id","reserved_usd_micros","actual_usd_micros","state","model","utc_day"),row)) for row in rows]
