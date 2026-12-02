#!/usr/bin/env bash
# Build local + envio do site estático para a VPS via rsync.
#
# Uso:
#   DEPLOY_HOST=usuario@ip-da-vps ./deploy/deploy.sh
# Variáveis opcionais:
#   DEPLOY_PATH  (padrão: /srv/ojoaobr.dev/www)
set -euo pipefail

: "${DEPLOY_HOST:?Defina DEPLOY_HOST, ex: DEPLOY_HOST=deploy@203.0.113.10}"
DEPLOY_PATH="${DEPLOY_PATH:-/srv/ojoaobr.dev/www}"

cd "$(dirname "$0")/.."

echo "→ Build"
npm ci
npm run build

echo "→ Enviando dist/ para ${DEPLOY_HOST}:${DEPLOY_PATH}"
rsync -rlvz --delete dist/ "${DEPLOY_HOST}:${DEPLOY_PATH}/"
ssh "${DEPLOY_HOST}" "find ${DEPLOY_PATH} -type d -exec chmod 755 {} + && find ${DEPLOY_PATH} -type f -exec chmod 644 {} +"

echo "✓ Deploy concluído"
