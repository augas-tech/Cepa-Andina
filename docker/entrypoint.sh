#!/bin/sh
set -eu

# Render inyecta RENDER_GIT_COMMIT en cada deploy. En local se puede pasar
# APP_VERSION. Si no hay dato confiable, se muestra "dev".
version="${APP_VERSION:-${RENDER_GIT_COMMIT:-dev}}"

# Evitar romper el JSON con valores inesperados.
case "$version" in
  *[!A-Za-z0-9._-]*) version="dev" ;;
esac

printf '{"version":"%s"}\n' "$version" > /usr/share/nginx/html/version.json

exec nginx -g 'daemon off;'
