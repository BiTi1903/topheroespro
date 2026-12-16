#!/usr/bin/env bash
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
python3 "$dir/score.py"
printf "file 'part%d.mp4'\n" 0 1 2 > list.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i list.txt -i score.wav -c:v copy -af volume=-3.2dB -c:a aac -b:a 192k -movflags +faststart trai-tim-co-thu.mp4
ffmpeg -loglevel error -y -i trai-tim-co-thu.mp4 -vf 'scale=896:504:flags=lanczos' -c:v libx264 -crf 25 -preset fast -maxrate 1350k -bufsize 3M -c:a aac -b:a 112k -movflags +faststart trai-tim-co-thu-preview.mp4
./quest 2560 3.59 | ffmpeg -loglevel error -y -f rawvideo -pixel_format rgb24 -video_size 2560x1440 -i - -vf scale=1920:1080:flags=lanczos -c:v libwebp -quality 94 co-thu.webp
ffmpeg -loglevel error -y -i co-thu.webp -vf scale=896:504 -quality 90 co-thu-preview.webp
ffmpeg -loglevel error -y -i co-thu.webp -vf scale=320:180 -quality 85 co-thu-card.webp
