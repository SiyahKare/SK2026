CREATE TABLE IF NOT EXISTS jobs (
 id TEXT PRIMARY KEY,
 tenant TEXT NOT NULL,
 spec TEXT NOT NULL CHECK(json_valid(spec)),
 status TEXT NOT NULL CHECK(status IN ('queued','running','cancelled','failed','succeeded')),
 created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS jobs_tenant_created ON jobs(tenant,created DESC);
CREATE TABLE IF NOT EXISTS leases (
 instance_id TEXT PRIMARY KEY,
 job_id TEXT NOT NULL REFERENCES jobs(id),
 deadline INTEGER NOT NULL,
 state TEXT NOT NULL CHECK(state IN ('active','cleanup_pending','destroyed'))
);
CREATE INDEX IF NOT EXISTS leases_due ON leases(state,deadline);
