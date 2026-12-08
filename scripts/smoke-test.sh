#!/bin/sh
# Smoke test del contenedor de Cepa Andina.
#
# Uso:
#   sh scripts/smoke-test.sh [imagen] [version] [puerto]
#
# Ejemplos:
#   sh scripts/smoke-test.sh cepa-andina-landing:ci ci
#   sh scripts/smoke-test.sh cepa-andina-landing:local local 8080
#
# Verifica que la imagen recién construida:
#   1. arranque y responda /healthz;
#   2. sirva /version.json con la versión inyectada;
#   3. entregue la landing con el nombre de la empresa;
#   4. declare un usuario final distinto de root.
#
# Requiere Docker y curl. En GitHub Actions corre automáticamente después
# del build, tanto en CI como antes del deploy a Render.

set -eu

IMAGE="${1:-cepa-andina-landing:ci}"
VERSION="${2:-ci}"
PORT="${3:-8080}"

CONTAINER="cepa-andina-smoke-$$"
BASE_URL="http://127.0.0.1:${PORT}"

for cmd in docker curl; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "ERROR: falta el comando '${cmd}'." >&2
    exit 1
  fi
done

case "$VERSION" in
  '' | *[!A-Za-z0-9._-]*)
    echo "ERROR: la versión solo puede usar letras, números, punto, guion o guion bajo." >&2
    exit 1
    ;;
esac

cleanup() {
  docker rm --force "$CONTAINER" >/dev/null 2>&1 || true
}

trap cleanup EXIT
trap 'exit 130' INT TERM

echo "Levantando ${IMAGE} en ${BASE_URL} con versión ${VERSION}…"
docker run \
  --detach \
  --name "$CONTAINER" \
  --publish "${PORT}:8080" \
  --env "APP_VERSION=${VERSION}" \
  "$IMAGE" >/dev/null

attempt=1
while [ "$attempt" -le 30 ]; do
  if curl --fail --silent --show-error "${BASE_URL}/healthz" >/dev/null 2>&1; then
    break
  fi

  if [ "$attempt" -eq 30 ]; then
    echo "ERROR: /healthz no respondió después de 30 intentos." >&2
    docker logs "$CONTAINER" >&2 || true
    exit 1
  fi

  attempt=$((attempt + 1))
  sleep 1
done
echo "OK: /healthz responde."

expected_version="{\"version\":\"${VERSION}\"}"
actual_version="$(curl --fail --silent --show-error "${BASE_URL}/version.json")"
if [ "$actual_version" != "$expected_version" ]; then
  echo "ERROR: version.json no coincide." >&2
  echo "  esperado: ${expected_version}" >&2
  echo "  obtenido: ${actual_version}" >&2
  exit 1
fi
echo "OK: version.json coincide con la versión inyectada."

if ! curl --fail --silent --show-error "${BASE_URL}/" | grep -qi "Cepa Andina"; then
  echo "ERROR: la landing no contiene el nombre de la empresa." >&2
  exit 1
fi
echo "OK: la landing responde y contiene 'Cepa Andina'."

configured_user="$(docker inspect --format '{{.Config.User}}' "$CONTAINER")"
case "$configured_user" in
  101 | 101:101) ;;
  *)
    echo "ERROR: el contenedor no declara un usuario final no root (USER=${configured_user:-vacío})." >&2
    echo "       Se esperaba USER=101 (nginx-unprivileged)." >&2
    exit 1
    ;;
esac
echo "OK: el contenedor declara USER=${configured_user} (no root)."

echo "Smoke test del contenedor completado correctamente."
