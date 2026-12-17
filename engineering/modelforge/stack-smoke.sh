#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export MODELFORGE_ADMIN_TOKEN="$(python3 -c 'import secrets; print(secrets.token_hex(32))')"
export MODELFORGE_SAAS_ADMIN_TOKEN="$(python3 -c 'import secrets; print(secrets.token_hex(32))')"
export COMPOSE_PROJECT_NAME="mf-smoke-$(python3 -c 'import secrets; print(secrets.token_hex(6))')"
dc(){ docker compose -f compose.pilot.yaml "$@"; }
trap 'dc down -v' EXIT
dc up -d --build
wait_ready(){
  for i in $(seq 1 60); do
    if curl -fsS http://127.0.0.1:8101/health >/dev/null && curl -fsS http://127.0.0.1:8103/admin >/dev/null; then return; fi
    sleep 2
  done
  dc logs --tail=50
  return 1
}
wait_ready
curl -fsS http://127.0.0.1:8101/studio >/dev/null
curl -fsS http://127.0.0.1:8101/gpu-ops >/dev/null
test "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8103/admin/tenants)" = 401
curl -fsS -X POST -H "Authorization: Bearer $MODELFORGE_SAAS_ADMIN_TOKEN" -H 'Content-Type: application/json' -d '{"tenant":"smoke","balance_usd_micros":1000000,"daily_limit":10}' http://127.0.0.1:8103/admin/tenants
dc down
dc up -d
wait_ready
curl -fsS -H "Authorization: Bearer $MODELFORGE_SAAS_ADMIN_TOKEN" http://127.0.0.1:8103/admin/tenants/smoke >/dev/null
echo 'Pilot persistence smoke passed'
original_project="$COMPOSE_PROJECT_NAME"
backup_dir="$(mktemp -d)"
restore_project="mf-restore-$(python3 -c 'import secrets; print(secrets.token_hex(6))')"
cleanup(){
  COMPOSE_PROJECT_NAME="$restore_project" docker compose -f compose.pilot.yaml down -v
  COMPOSE_PROJECT_NAME="$original_project" docker compose -f compose.pilot.yaml down -v
  rm -rf "$backup_dir"
}
trap cleanup EXIT
bash backup-pilot.sh "$backup_dir/snapshot"
dc down
export COMPOSE_PROJECT_NAME="$restore_project"
bash restore-pilot.sh "$backup_dir/snapshot"
dc up -d
wait_ready
curl -fsS -H "Authorization: Bearer $MODELFORGE_SAAS_ADMIN_TOKEN" http://127.0.0.1:8103/admin/tenants/smoke >/dev/null
echo 'Isolated backup and restore smoke passed'
