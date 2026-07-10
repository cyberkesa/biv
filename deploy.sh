#!/usr/bin/env bash
# deploy.sh — pulls the latest code from GitHub, builds and (re)starts the app.
# Run on the server (via SSH console). Safe to re-run: it stops the old process,
# rebuilds and starts a fresh one.
#
# Usage:
#   ./deploy.sh                 # use defaults
#   PORT=8080 ./deploy.sh       # custom port
#   REPO=https://...git ./deploy.sh   # custom repo
#
# Requirements on the server: git, node (18.18+/20+), npm.

set -euo pipefail

# ---- Config (override via env) ---------------------------------------------
REPO="${REPO:-https://github.com/cyberkesa/biv.git}"
BRANCH="${BRANCH:-main}"
DEPLOY_DIR="${DEPLOY_DIR:-/root/biv}"
APP_PORT="${PORT:-3000}"
# ---- End config ------------------------------------------------------------

echo "==> Deploying biv"
echo "    repo:   $REPO"
echo "    branch: $BRANCH"
echo "    dir:    $DEPLOY_DIR"
echo "    port:   $APP_PORT"

# 1. Clone if missing, otherwise pull latest
mkdir -p "$(dirname "$DEPLOY_DIR")"
if [ ! -d "$DEPLOY_DIR/.git" ]; then
  echo "==> Cloning repo into $DEPLOY_DIR"
  git clone --branch "$BRANCH" "$REPO" "$DEPLOY_DIR"
else
  echo "==> Pulling latest changes"
  cd "$DEPLOY_DIR"
  git fetch --all --prune
  git reset --hard "origin/$BRANCH"
  git clean -fd
fi

cd "$DEPLOY_DIR"

# 2. Install deps
echo "==> Installing dependencies"
npm ci

# 3. Build (standalone)
echo "==> Building"
npm run build

# 4. Stop previous instance
echo "==> Stopping previous instance (if any)"
pkill -f "next start" || true
pkill -f "node server.js" || true
sleep 1

# 5. Start
echo "==> Starting app on port $APP_PORT"
HOSTNAME=0.0.0.0 PORT="$APP_PORT" nohup npm run start -- -p "$APP_PORT" > biv.log 2>&1 &

# 6. Wait and report
sleep 4
echo "==> biv.log (tail):"
tail -n 15 biv.log || true
echo "==> Deploy finished. App should be on http://0.0.0.0:$APP_PORT"
