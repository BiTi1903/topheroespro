#!/usr/bin/env bash
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
python3 "$dir/score.py"
printf "file 'part%d.mp4'\n" 0 4 9 13 17 20 25 30 33 38 42 48 54 > full.txt
printf "file '%s.mp4'\n" intro wolves crossing arena finish ending > web.txt
# Keep the high bitrate UHD master separately from the browser version.
for name in master trai-tim-co-thu; do
  list=web.txt
  if [[ $name == master ]]; then list=full.txt; fi
  ffmpeg -nostdin -v error -y -f concat -safe 0 -i "$list" -i score.wav \
    -c:v copy -af volume=-1.35dB -c:a aac -b:a 224k -movflags +faststart "$name.mp4"
done
ffmpeg -nostdin -v error -y -threads 3 -i master.mp4 -vf 'scale=1280:720:flags=lanczos' -filter_threads 1 \
  -c:v libx264 -crf 21 -threads 3 -preset veryfast -maxrate 4200k -bufsize 7M \
  -c:a aac -b:a 144k -movflags +faststart trai-tim-co-thu-preview.mp4
bash "$dir/stills.sh"
check_export() {
  local info
  info=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames -of csv=p=0 "$1")
  if [[ $info != "$2,60/1,3600" ]]; then
    echo "Incorrect video dimensions, frame rate or frame count in $1 ($info)" >&2
    exit 1
  fi
}
check_export master.mp4 3840,2160
check_export trai-tim-co-thu.mp4 3840,2160
check_export trai-tim-co-thu-preview.mp4 1280,720
