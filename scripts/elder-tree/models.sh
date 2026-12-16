#!/usr/bin/env bash
# Run inside the render directory, after render.sh has read the three source textures.
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd)"
g++ -Wno-narrowing -std=c++17 -O2 "$dir/export.cpp" -o export-cast
./export-cast
python3 "$dir/export.py"
g++ -Wno-narrowing -std=c++17 -O2 "$dir/portraits.cpp" -o portraits
./portraits | ffmpeg -nostdin -v error -y -f rawvideo -pix_fmt rgb24 -video_size 1600x900 -i - \
    -vf 'crop=900:900,scale=512:512:flags=lanczos' -c:v libwebp -quality 93 -f image2 'hero-%d.webp'
mv hero-1.webp tham-phan.webp
mv hero-2.webp phap-su-lua.webp
mv hero-3.webp chiem-tinh.webp
