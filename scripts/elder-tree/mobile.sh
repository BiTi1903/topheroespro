#!/usr/bin/env bash
# Lightweight option for slower connections and devices without UHD decoding.
set -euo pipefail
ffmpeg -nostdin -v error -y -threads 2 -i "${1:-master.mp4}" \
  -filter_threads 1 -vf "scale=1920:1080:flags=lanczos" -c:v libx264 -threads 3 \
  -crf 20 -maxrate 6350k -bufsize 9M -preset veryfast -g 120 \
  -c:a aac -b:a 160k -movflags +faststart -progress mobile.log trai-tim-co-thu-preview.mp4
