#!/usr/bin/env bash
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
# Encode independently across scene cuts. Two-pass allocation favors the faster camera moves.
encode() {
  local reel=$1 rate=$2
  shift 2
  if [[ ${PIPELINE:-0} == 1 ]]; then
    for start in "$@"; do
      until [[ -s part$start.mp4 ]]; do sleep 3;done
    done
  fi
  bash "$dir/stream.sh" "$reel" "$rate" "$@"
}
encode intro 13100 0 4
encode crossing 13800 20
encode ending 12500 42 48 54
encode arena 13100 25 30
encode finish 13800 33 38
encode wolves 13600 9 13 17
