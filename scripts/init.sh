#!/usr/bin/env bash
set -euo pipefail

# Idempotent bootstrap for demo1 local dev environment

echo "[init] Installing dependencies..."
pnpm install

echo "[init] Building packages..."
pnpm build

echo "[init] Done. Run 'pnpm dev' to start."
