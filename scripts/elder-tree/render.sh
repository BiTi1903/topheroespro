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
# Two or three simultaneous renders keep the encoder fed on a four-core host.
printf '%s\n' '0 4' '4 9' '9 13' '13 17' '17 20' '20 25' '25 30' '30 33' '33 38' '38 42' '42 48' '48 54' '54 60' \
  | xargs -P "${JOBS:-3}" -n 2 bash "$dir/chunk.sh"
if [[ ${VIDEO_ONLY:-0} != 1 ]]; then
  bash "$dir/stream.sh" battle 12950 0 4 9 13 17 20 25 30 33 38
  bash "$dir/stream.sh" ending 12350 42 48 54
  bash "$dir/assemble.sh"
fi
