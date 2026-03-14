#!/usr/bin/env bash
set -euo pipefail

# Tear down all persistent state for demo1

echo "[destroy] Removing devcontainer data volumes..."
rm -rf .devcontainer/data

echo "[destroy] Done. Rebuild with 'docker compose up --build'."
