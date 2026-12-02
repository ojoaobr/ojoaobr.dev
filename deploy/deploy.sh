#!/usr/bin/env bash
# Build local + envio do site estático para a VPS via rsync.
#
# Uso:
#   DEPLOY_HOST=usuario@ip-da-vps ./deploy/deploy.sh
# Variáveis opcionais:
#   DEPLOY_PATH  (padrão: /var/www/ojoaobr.dev)
set -euo pipefail

: "${DEPLOY_HOST:?Defina DEPLOY_HOST, ex: DEPLOY_HOST=deploy@203.0.113.10}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/ojoaobr.dev}"

cd "$(dirname "$0")/.."

echo "→ Build"
npm ci
npm run build

echo "→ Enviando dist/ para ${DEPLOY_HOST}:${DEPLOY_PATH}"
rsync -avz --delete dist/ "${DEPLOY_HOST}:${DEPLOY_PATH}/"

echo "✓ Deploy concluído"
