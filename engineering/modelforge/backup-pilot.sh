#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")"
: "${COMPOSE_PROJECT_NAME:?Set the existing pilot project name explicitly}"
dest="$(realpath -m "${1:?Specify new backup directory}")"
mkdir "$dest"
dc(){ docker compose -f compose.pilot.yaml "$@"; }
# Stop both writers before copying SQLite and artifacts.
dc stop operator saas
trap 'dc start operator saas' EXIT
for service in operator saas; do
  dc run --rm --no-deps -T --entrypoint tar "$service" -C /data -cf - . > "$dest/$service.tar"
  tar -tf "$dest/$service.tar" >/dev/null
done
(cd "$dest" && sha256sum operator.tar saas.tar > SHA256SUMS)
echo "Backup created; store securely. Restore must be tested separately."
