# Đại Chiến Vương Thành

This directory contains the renderer for the 90-second cut used by `BattleCinema`. It uses the nine original transparent character sprites in `public/images/heroes`. The joint locations and masks in `bones.mjs` refer to sprite coordinates after trimming transparent edges. The backgrounds and particles are drawn separately. Changing a sprite's outline may require adjusting its masks.

## Rendering

Use a Linux machine with Node.js 20 or newer, FFmpeg with libx264 and libwebp, Python 3 with NumPy and SciPy, FluidSynth 2, TimGM6mb and the Noto Sans and Serif fonts. The default font and sound bank paths follow Debian's fonts-noto-core and timgm6mb-soundfont packages. Set `GM_FONT` to select another General MIDI sound bank.

From this directory, run the following commands.

```sh
npm install --no-package-lock
bash movie.sh
```

The script prints its temporary output directory. It renders the orchestral parts in `music.py`, mixes the stereo effects in `sound.py` and renders eight consecutive 60 fps video segments. The final two files are `dai-chien-3-he-am-thanh.mp4` and `dai-chien-poster.webp`. After review, copy them into `public/videos` and `public/images/art` respectively and update the asset version in `BattleCinema.tsx`.

## Timing

The four duels start at 3.5, 17, 30.5 and 44 seconds. Each uses a local clock starting at zero. The nine-hero battle starts at 57.5 seconds. The first three volleys hit at 60.14, 61.59 and 62.98 seconds. The healing scene begins at 63.5 seconds and the three factions start charging at 68 seconds. The final salvo launches at 68.82 seconds and opens the black hole at 69.22 seconds. The arena fractures from 70 seconds onward. The nine heroes are pulled in from 75.26 seconds and reappear in space at 81 seconds. The supernova starts at 84.7 seconds. The last title stays on screen through the final frame. Keep the chapter links in sync when changing the timings.

To preview individual frames without rendering the whole film, run `W=960 node render.mjs frames 8.1 40.92 50.36 66.36 75.04 83.56 85.28 89.8` in this directory. The renderer writes one JPEG per timestamp.
