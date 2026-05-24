#!/usr/bin/env bash
# dev.sh — backward-compat shim for ./start-dev-server (kept so old
# muscle memory and any tooling that hard-codes the name still works).
# The canonical entry point is ./start-dev-server.

exec "$(dirname "$0")/start-dev-server" "$@"
