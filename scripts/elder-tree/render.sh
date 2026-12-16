#!/usr/bin/env bash
# Run from any directory with g++, ffmpeg, FluidSynth, a GM soundfont and Python (numpy, scipy).
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
public="$dir/../../public"
mkdir -p "${1:-elder-output}"
cd "${1:-elder-output}"
heroes=(tham-phan phap-su-lua chiem-tinh)
for i in 0 1 2; do
  ffmpeg -y -loglevel error -i "$public/images/heroes/lien-minh/${heroes[i]}.png" -vf scale=512:512,unsharp=3:3:.52:3:3:0 -pix_fmt rgba -f rawvideo "face$i"
done
g++ -Wno-narrowing -std=c++17 -O3 -ffast-math -march=native "$dir/quest.cpp" -o quest
pids=()
for i in 0 1 2; do
  (
    ./quest 3200 film "$((i*480))" "$(((i+1)*480))" |
      ffmpeg -v error -y -f rawvideo -pixel_format rgb24 -video_size 3200x1800 -framerate 30 -i - \
      -vf 'scale=1920:1080:flags=lanczos,format=yuv420p' -threads 2 -filter_threads 1 \
      -c:v libx264 -crf 16 -maxrate 14M -bufsize 20M -preset veryfast "part$i.mp4"
  ) &
  pids+=("$!")
done
for pid in "${pids[@]}"; do wait "$pid"; done
if [[ ${VIDEO_ONLY:-0} != 1 ]]; then bash "$dir/assemble.sh"; fi
