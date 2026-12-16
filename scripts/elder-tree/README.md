# Trái Tim Cổ Thụ

Run `bash scripts/elder-tree/render.sh /tmp/elder-film` from the repository root with GCC (C++17), FFmpeg with libx264 and libwebp, Python 3, NumPy, SciPy and FluidSynth. The default soundfont is TimGM6mb. Set `GM_FONT` to choose another General MIDI soundfont.

The renderer works entirely on the CPU. It draws 1,440 frames at 3200 × 1800, then downsamples to 1080p. The three 16-second chunks render concurrently. Run `assemble.sh` from the output directory to remix the sound and rebuild the posters without rendering those chunks again. Copy both finished MP4 files to `public/videos` and the three WebP files to `public/images/art` when replacing the film.

- `cast.h` constructs the three articulated characters, hair curves, hats, capes and accessories. Face UVs refer to the existing 512 × 512 images in `public/images/heroes/lien-minh` in the order Thẩm Phán, Pháp Sư Lửa, Nhà Chiêm Tinh.
- `world.h`, `action.h` and `kingdom.h` build the sets, creatures, chest, magic and tree.
- `quest.cpp` controls the camera, blocking and timing in seconds. `core.h` handles geometry, rasterization and compositing.
- `score.py` sequences the music and creates the stereo effects.

To inspect a pose in the output directory, use `./quest 1280 13.8 | ffmpeg -f rawvideo -pixel_format rgb24 -video_size 1280x720 -i - -frames:v 1 frame.png`.
