#!/usr/bin/env bash
# webhook-listener.sh — tiny webhook receiver for deploy.sh
#
# Listens on a local port, waits for a POST to /deploy with the correct
# X-Deploy-Token header, then runs deploy.sh. Requires `nc` (netcat) only.
#
# Run in background on the server:
#   nohup ./webhook-listener.sh > webhook.log 2>&1 &
#
# Then forward your DEPLOY_WEBHOOK_URL (e.g. https://<your-domain>/deploy)
# to http://127.0.0.1:9000/deploy (via nginx/caddy reverse proxy, or expose
# the port directly). GitHub will POST there; this script catches it.

set -uo pipefail

LISTEN_PORT="${LISTEN_PORT:-9000}"
DEPLOY_TOKEN="${DEPLOY_TOKEN:-changeme}"
DEPLOY_SCRIPT="${DEPLOY_SCRIPT:-/root/biv/deploy.sh}"

echo "Webhook listener on :$LISTEN_PORT (token: ${DEPLOY_TOKEN:0:3}***)"

while true; do
  # Read one HTTP request
  req=$(nc -l -p "$LISTEN_PORT" -q 1 2>/dev/null || true)
  [ -z "$req" ] && continue

  method=$(printf '%s\n' "$req" | head -1 | awk '{print $1}')
  path=$(printf '%s\n' "$req" | head -1 | awk '{print $2}')
  token=$(printf '%s\n' "$req" | grep -i '^X-Deploy-Token:' | awk '{print $2}' | tr -d '\r')

  if [ "$method" = "POST" ] && [ "$path" = "/deploy" ] && [ "$token" = "$DEPLOY_TOKEN" ]; then
    echo "[$(date)] deploy triggered"
    # Acknowledge quickly, run deploy in background so the connection closes fast
    printf 'HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: 2\r\n\r\nok'
    nohup bash "$DEPLOY_SCRIPT" > /root/biv/deploy-run.log 2>&1 &
  else
    printf 'HTTP/1.1 403 Forbidden\r\nContent-Length: 0\r\n\r\n'
  fi
done
