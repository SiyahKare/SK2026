#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
umask 077
command -v python3 >/dev/null
docker compose version >/dev/null
python3 - <<'PY'
import os, secrets, stat
p=".env.pilot"
try:
    fd=os.open(p,os.O_WRONLY|os.O_CREAT|os.O_EXCL,0o600)
except FileExistsError:
    s=os.lstat(p)
    if not stat.S_ISREG(s.st_mode) or s.st_mode & 0o077 or s.st_uid != os.getuid():
        raise SystemExit("Unsafe existing .env.pilot")
else:
    with os.fdopen(fd,"w") as f:
        for k in ("MODELFORGE_ADMIN_TOKEN","MODELFORGE_SAAS_ADMIN_TOKEN"):
            f.write(k+"="+secrets.token_hex(32)+"\n")
PY
unset MODELFORGE_ADMIN_TOKEN MODELFORGE_SAAS_ADMIN_TOKEN
docker compose --env-file .env.pilot -p modelforge-pilot -f compose.pilot.yaml up -d --build --wait --wait-timeout 120
echo "Local pilot: http://127.0.0.1:8101/studio and http://127.0.0.1:8103/admin"
echo "Credentials stored in .env.pilot; do not share or commit."
