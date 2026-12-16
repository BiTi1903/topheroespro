# Trái Tim Cổ Thụ

This 60-second film uses the existing Thẩm Phán, Pháp Sư Lửa and Nhà Chiêm Tinh models in `cast.h` and the existing wolf and ogre in `action.h`. The renderer reads their three 512 × 512 face textures from `public/images/heroes/lien-minh`. It does not use the skin gallery or generate new portraits.

## Render

Run `bash scripts/elder-tree/render.sh /tmp/elder-film` from the repository root. Use GCC with C++17, FFmpeg with libx264 and libwebp, FluidSynth with TimGM6mb, Python 3, NumPy and SciPy. Set `GM_FONT` to an alternative General MIDI soundfont if necessary. The CPU renderer defaults to three concurrent jobs. Lower `JOBS` to reduce memory use.

The renderer computes 1,800 frames at 4096 × 2304, then filters them down to 3840 × 2160 at 30 fps. Each job writes a separate closed-GOP MP4. To rerender one part, compile the executable again in the output directory and run `bash /path/to/scripts/elder-tree/chunk.sh 25 30` for the desired start and end times. The exact intervals appear in `render.sh`. Run the affected two-pass encode from the end of that script before reassembling the film.

## Files

- `master.mp4` is the high-bitrate 4K export. Keep it outside the Git repository.
- `trai-tim-co-thu.mp4` is the 4K theater version. `trai-tim-co-thu-preview.mp4` is the 720p home preview.
- `stills.sh` extracts the poster and six chapter images from the original render.
- `assemble.sh` rebuilds the stereo score, mixes the final MP4s and refreshes the stills. Run it from the output directory.
- Copy the two website videos into `public/videos` and the `co-thu*.webp` files into `public/images/art`. Update the media version in the player and page metadata when replacing assets.

## Timeline

| Seconds | Sequence | Scene code |
| --- | --- | --- |
| 0–9 | Portal and first crossing | combat.h |
| 9–20 | Wolf ambush | combat.h |
| 20–25 | Valley and second bridge | combat.h, valley.h |
| 25–42 | Arena battle | combat.h, valley.h |
| 42–48 | Treasure and crystal | finale.h |
| 48–60 | Royal City | finale.h, kingdom.h |

Inspect a pose from the output directory with `./quest 1280 28.48 | ffmpeg -f rawvideo -pixel_format rgb24 -video_size 1280x720 -i - -frames:v 1 frame.png`.
