#!/usr/bin/env bash
set -euo pipefail
source_dir=$(cd "$(dirname "$0")" && pwd)
output_dir=${1:-$(mktemp -d)}
mkdir -p "$output_dir"
cd "$output_dir"
printf 'Rendering in %s\n' "$PWD"
python3 "$source_dir/music.py"
python3 "$source_dir/sound.py"
render_chunk() {
  node "$source_dir/render.mjs" "$1" "$2" | ffmpeg -nostdin -hide_banner -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -r 60 -i pipe:0 -an -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:v libx264 -preset fast -crf 17 -maxrate 8030k -bufsize 13000k -x264-params aq-mode=3:aq-strength=0.82 -threads 2 -g 120 -pix_fmt yuv420p -y "ch$1.mp4"
}
render_chunk 0 1020
render_chunk 1020 810
render_chunk 1830 810
render_chunk 2640 810
render_chunk 3450 630
render_chunk 4080 540
render_chunk 4620 240
render_chunk 4860 540
printf 'file ch0.mp4\nfile ch1020.mp4\nfile ch1830.mp4\nfile ch2640.mp4\nfile ch3450.mp4\nfile ch4080.mp4\nfile ch4620.mp4\nfile ch4860.mp4\n' > sequence.txt
ffmpeg -v error -f concat -safe 0 -i sequence.txt -i battle.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 224k -ar 48000 -af volume=-1.0dB -movflags +faststart -metadata title='Tam Hệ Tranh Bá — Đại Chiến Vương Thành' -metadata artist='Top Heroes Pro' -y dai-chien-3-he-am-thanh.mp4
ffmpeg -v error -ss 74.69 -i dai-chien-3-he-am-thanh.mp4 -frames:v 1 -quality 88 -c:v libwebp -y dai-chien-poster.webp
