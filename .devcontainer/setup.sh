#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "=== Development environment ==="

dotnet --version
node --version
npm --version
docker --version

echo "=== Restoring backend dependencies ==="

dotnet restore SsePlayground.slnx --locked-mode

echo "=== Restoring frontend dependencies ==="

npm --prefix frontend ci --ignore-scripts

echo "=== Restoring E2E dependencies ==="

npm --prefix e2e ci --ignore-scripts

echo "=== Installing Playwright browsers ==="

(
    cd e2e
    npx playwright install --with-deps
)

echo "=== Development environment ready ==="

