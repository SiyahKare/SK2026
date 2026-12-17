#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
src="$(realpath "${1:?Specify backup directory}")"
: "${COMPOSE_PROJECT_NAME:?Set a NEW isolated project name}"
[[ "$COMPOSE_PROJECT_NAME" =~ ^mf-restore-[a-z0-9-]+$ ]] || { echo 'Use a fresh mf-restore-* project'; exit 1; }
dc(){ docker compose -f compose.pilot.yaml "$@"; }
(cd "$src" && sha256sum -c SHA256SUMS)
python3 - "$src" <<'PY'
import sys, tarfile
from pathlib import Path, PurePosixPath
for name in ("operator", "saas"):
    with tarfile.open(Path(sys.argv[1]) / (name + ".tar"), "r:") as archive:
        for m in archive:
            p = PurePosixPath(m.name)
            if p.is_absolute() or ".." in p.parts or not (m.isfile() or m.isdir()):
                raise SystemExit("Unsafe archive member")
PY
for suffix in operator_data saas_data; do
  if docker volume inspect "${COMPOSE_PROJECT_NAME}_$suffix" >/dev/null 2>&1; then
    echo 'Refusing existing volume'; exit 1
  fi
done
test -z "$(dc ps -aq)"
dc build
for service in operator saas; do
  dc run --rm --no-deps -T --entrypoint sh "$service" -ec 'test -z "$(ls -A /data)"; tar --no-same-owner --no-same-permissions -xf - -C /data' < "$src/$service.tar"
done
echo 'Restored to isolated volumes. Start only after stopping any stack using ports 8101 and 8103.'
