# Đại Chiến Vương Thành

This directory contains the 82-second, 2560×1440, 60 fps cut used by `BattleCinema`. The nine transparent portraits come from `public/images/heroes`. The masks in `bones.mjs` use coordinates after trimming transparent edges.

`rig.mjs` builds a connected relief mesh from each portrait. It blends joint rotations, projects the mesh in perspective and uses a depth buffer for overlapping triangles. The portraits only provide one view, so the camera stays near the front. When replacing art, check the silhouettes, pivots and hand attachment points in `render.mjs`. The shared release is timed to the projected positions of all nine hands and props.

## Rendering

Use a Linux machine with Node.js 20 or newer, FFmpeg with libx264 and libwebp, Python 3 with NumPy and SciPy, FluidSynth 2, TimGM6mb and the Noto Sans and Serif fonts. The default font and sound bank paths follow Debian's fonts-noto-core and timgm6mb-soundfont packages. Set `GM_FONT` to select another General MIDI sound bank.

From this directory, run the following commands.

```sh
npm install --no-package-lock
bash movie.sh
```

The script prints its temporary output directory. It renders the orchestral parts in `music.py`, mixes the stereo effects in `sound.py` and renders eight consecutive 60 fps video segments. The final two files are `dai-chien-3-he-am-thanh.mp4` and `dai-chien-poster.webp`. After review, copy them into `public/videos` and `public/images/art` respectively and update the asset version in `BattleCinema.tsx`.

## Timing

Times below are playback seconds. The source choreography and sound cues use a local clock. `draw` in `render.mjs` and `timing.py` apply the same edit. The four duels play 8% faster, with the orchestra scheduled at 129.6 BPM to preserve its pitch. The transition from the melee entrance to the healing portrait skips four seconds of source time.

| Start | Scene |
| --- | --- |
| 0 | Prologue |
| 3.5, 16, 28.5, 41 | Duels |
| 53.5 | Nine heroes enter |
| 55.5 | Healing portrait, followed by HP recovery at 57.57, 57.98, 58.41 and 59.17 |
| 60 | Shared wind-up, release at 60.82 |
| 61.22 | The single impact fractures the sky and opens the black hole |
| 62.14 | Arena collapse |
| 65.82, 66.61 | Planetary crusts break apart |
| 67.26 | First hero pulled into orbit |
| 73 | Passage to space |
| 76.7 | Supernova and planetary shock fronts |
| 82 | End |

Keep the chapter links, duration and asset version in `BattleCinema.tsx` in sync with the exported film. To preview selected frames, run `W=960 node render.mjs frames 8.13 14.08 26.43 37.12 50.1 58.6 61.46 66.69 77.89 81.75` in this directory. The renderer writes one JPEG per timestamp.
