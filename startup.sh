#!/bin/sh
# Bring the LexIA Paraguay portal back after a hibernate/revive.
cd "$(dirname "$0")" || exit 1
if curl -sf -o /dev/null --max-time 2 http://127.0.0.1:3000/; then
  exit 0
fi
nohup npm run dev > /tmp/lexia-dev.log 2>&1 &
exit 0
