#!/usr/bin/env bash
# dev.sh — launch the Astro dev server from the repo root.
#
# The Astro app lives in ./astro; the repo root is just a wrapper. This
# saves cd-ing into astro/ every time — from the project root just run:
#
#   ./dev.sh
#
# Any extra args are passed through to `astro dev`, e.g. `./dev.sh --host`.
set -euo pipefail

cd "$(dirname "$0")/astro"

# Fresh clone? Install dependencies before the first run.
if [ ! -d node_modules ]; then
  echo "dev.sh: astro/node_modules not found — running 'npm install' first…"
  npm install
fi

echo "dev.sh: starting Astro dev server in ./astro …"
exec npm run dev -- "$@"
