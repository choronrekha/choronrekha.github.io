#!/usr/bin/env bash
# Screenshot a page with headless Chrome for visual checks.
# Usage: scripts/shot.sh <url> <out.png> [width=1440] [height=3200]
# Use a tall height to capture long pages; use width 390 for mobile.
set -euo pipefail
url="$1"; out="$2"; w="${3:-1440}"; h="${4:-3200}"
google-chrome --headless=new --disable-gpu --hide-scrollbars --no-sandbox \
  --virtual-time-budget=6000 --window-size="$w,$h" --screenshot="$out" "$url" >/dev/null 2>&1
echo "$out"
