#!/usr/bin/env bash
# A VOD playlist of short independent fragments avoids a single oversized static file.
# H.264 and AAC packets are copied from the download, with no second compression step.
set -euo pipefail
input=${1:-master.mp4}
output=${2:-co-thu-impact}
mkdir -p "$output"
ffmpeg -nostdin -v error -y -i "$input" -map 0:v:0 -map 0:a:0 -c copy -f hls \
  -hls_segment_type fmp4 -hls_time 2 -hls_playlist_type vod -hls_flags independent_segments \
  -hls_fmp4_init_filename init.mp4 -hls_segment_filename "$output/%03d.m4s" "$output/film.m3u8"
# The playback stream and the standard MP4 contain identical coded video packets.
digest() {
  ffmpeg -v error -nostdin -i "$1" -map 0:v:0 -c copy -f hash -hash sha256 -
}
[[ $(digest "$input") == $(digest "$output/film.m3u8") ]] || { echo 'HLS video mismatch' >&2; exit 1; }
