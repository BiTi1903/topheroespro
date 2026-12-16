#!/usr/bin/env bash
# Each reel begins at a cut. Allocate bits by motion rather than capping every shot at the same quality.
set -euo pipefail
name=$1
rate=$2
shift 2
printf "file 'part%d.mp4'\n" "$@" > "$name.txt"
for pass in 1 2; do
  if [[ $pass = 1 ]]; then dest=(-f null /dev/null); else dest=("$name.mp4"); fi
  ffmpeg -hide_banner -loglevel error -nostdin -y -threads 2 -f concat -safe 0 -i "$name.txt" \
    -map 0:v -an -c:v libx264 -threads 4 -pix_fmt yuv420p -preset veryfast -g 120 -profile:v high -level:v 5.2 \
    -color_primaries bt709 -colorspace bt709 -color_trc bt709 \
    -b:v "${rate}k" -maxrate 28000k -bufsize 32M -x264-params 'aq-mode=3:aq-strength=0.78' \
    -pass "$pass" -passlogfile "$name" -progress "$name-$pass.log" "${dest[@]}"
done
