#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null; then open index.html; exit 0; fi
open http://localhost:8000
python3 -m http.server 8000 --bind 127.0.0.1
