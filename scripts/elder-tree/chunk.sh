#!/usr/bin/env bash
set -euo pipefail
# start / end in whole seconds. Each closed GOP is independently replaceable.
from=$1
to=$2
width=${WIDTH:-3840}
height=$((width*9/16))
./quest "$width" film "$((from*60))" "$((to*60))" |
  ffmpeg -nostdin -v error -y -f rawvideo -pixel_format rgb24 -video_size "${width}x${height}" -framerate 60 -i - \
    -filter_threads 1 -vf 'scale=3840:2160:flags=lanczos:out_color_matrix=bt709,format=yuv420p' \
    -color_primaries bt709 -colorspace bt709 -color_trc bt709 -c:v libx264 -threads 2 -crf 15 -g 120 -preset veryfast \
    -progress "part$from.log" "part$from.tmp.mp4"
count=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "part$from.tmp.mp4")
if [[ $count != $(((to-from)*60)) ]]; then
  echo "Incomplete frames for seconds $from to $to: $count" >&2
  exit 1
fi
mv "part$from.tmp.mp4" "part$from.mp4"
