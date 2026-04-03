#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

RESET_DB=false
if [[ "${1:-}" == "--reset-db" ]]; then
  RESET_DB=true
fi

if [[ ! -f ".env" && -f ".env.example" ]]; then
  cp ".env.example" ".env"
  echo "Arquivo .env criado a partir de .env.example"
fi

if [[ -f ".env" ]]; then
  set -a
  source ".env"
  set +a
fi

if [[ "$RESET_DB" == "true" ]]; then
  echo "Resetando containers e volume do banco..."
  docker compose down -v
fi

echo "Subindo stack (frontend + api + postgres)..."
docker compose up --build -d

API_PORT="${API_PORT:-5000}"
FRONTEND_PORT="${FRONTEND_PORT:-3000}"
HEALTH_URL="http://localhost:${API_PORT}/health"

echo "Aguardando API responder em ${HEALTH_URL}..."
for attempt in $(seq 1 60); do
  if curl --silent --fail "$HEALTH_URL" > /dev/null; then
    break
  fi
  sleep 2
  if [[ "$attempt" -eq 60 ]]; then
    echo "API nao respondeu a tempo. Verifique logs: docker compose logs dotnet-api"
    exit 1
  fi
done

echo "Validando listagem inicial de produtos..."
PRODUCTS_URL="http://localhost:${API_PORT}/products?page=1&limit=10"
if ! curl --silent --fail "$PRODUCTS_URL" > /dev/null; then
  echo "Falha ao consultar produtos iniciais em ${PRODUCTS_URL}"
  exit 1
fi

echo ""
echo "Ambiente pronto para avaliacao."
echo "Frontend: http://localhost:${FRONTEND_PORT}"
echo "API: http://localhost:${API_PORT}"
echo "Health: ${HEALTH_URL}"
echo "Produtos: ${PRODUCTS_URL}"
