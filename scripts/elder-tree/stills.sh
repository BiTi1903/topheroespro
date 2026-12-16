#!/usr/bin/env bash
set -euo pipefail
frame() {
  ffmpeg -v error -nostdin -y -ss "$2" -threads 2 -i "part$1.mp4" -frames:v 1 \
    -vf "scale=$3:-2:flags=lanczos" -c:v libwebp -quality "$4" "$5.webp"
}
# Seek relative to the source reel so the posters don't undergo another H.264 encode.
frame 25 3.48 2560 96 co-thu
frame 25 3.48 1280 92 co-thu-preview
frame 25 3.48 320 88 co-thu-card
frame 0 3.44 320 88 co-thu-0
frame 9 3.21 320 88 co-thu-9
frame 20 2.68 320 88 co-thu-20
frame 25 3.48 320 88 co-thu-25
frame 42 3.59 320 88 co-thu-42
frame 54 3.61 320 88 co-thu-48
