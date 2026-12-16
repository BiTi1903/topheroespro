# Trái Tim Cổ Thụ

The 60-second film uses the Thẩm Phán, Pháp Sư Lửa and Nhà Chiêm Tinh rigs in `cast.h` and the wolf and ogre in `action.h`. The face meshes, hair, hat brims and UV landmarks are in `portrait.h`. Eyes, eyebrows, mouths and the monocle use the original 512 × 512 character icons from `public/images/heroes/lien-minh`.

## Render the film

Run `bash scripts/elder-tree/render.sh /tmp/elder-film` at the repository root. Dependencies include GCC with C++17, FFmpeg with libx264 and libwebp, FluidSynth with TimGM6mb, Python 3, NumPy and SciPy. Set `GM_FONT` for an alternate General MIDI soundfont. The CPU renderer defaults to three concurrent jobs. Lower `JOBS` to reduce memory use.

The renderer evaluates 3,600 distinct 3D poses at 3840 × 2160 and 60 fps. Each job writes a separate closed-GOP MP4. The website encode uses H.264 High Level 5.2. The theater offers the original HLS stream, a lighter 4K MP4 and a 1080p MP4. All three use 60 fps. The home player uses the lighter 4K MP4 when the adventure is selected.

The combat rig uses impulses from `contact.h` for hand recoil, weight shift, knee flexion and cloth motion. `response.h` handles skids, ballistic rebounds, secondary dust, heat marks and cracks. Keep the shared event times in `score.py` aligned with the contact times in `combat.h` when retiming a shot.

To rerender one part, compile the executable again and run `bash /path/to/scripts/elder-tree/chunk.sh 25 30` from the output directory for the desired start and end times. The exact intervals appear in `render.sh`. Run the affected two-pass encode listed in `reels.sh` before reassembling the film. Use a fresh output directory for each full render.

## Export the 3D viewer

After creating the three raw face textures with the renderer, run the following from the repository root.

```sh
scripts="$PWD/scripts/elder-tree"
(cd /tmp/elder-film && bash "$scripts/models.sh")
cp /tmp/elder-film/{tham-phan,phap-su-lua,chiem-tinh}.{glb,webp} public/models/co-thu/
```

The static GLBs capture geometry from the same character functions before camera projection. Each file contains indexed triangles, baked vertex lighting and embedded textures using KHR_materials_unlit. The film evaluates motion with its C++ character rig. GLBs represent the neutral poses for rotation, zoom and download. The viewer opens from the theater or directly via `/dai-chien?phim=co-thu&model=tham-phan`.

## Outputs

- `master.mp4` is the high-bitrate 4K export. Keep it outside the Git repository.
- `trai-tim-co-thu.mp4` is the default 4K option. `trai-tim-co-thu-preview.mp4` is the lighter 1080p option.
- `stream-master.sh` packages the original as VOD HLS with a fragmented MP4 initialization file and media segments. It compares SHA-256 digests of the H.264 packets to verify lossless packaging. The web player prefers native HLS with hls.js as a fallback. The download button combines the init file and ordered fragments into one MP4.
- `stills.sh` extracts the poster and six chapter images from the original render.
- `assemble.sh` rebuilds the stereo score, mixes the final MP4s and refreshes the stills. Run it from the output directory.
- Copy the two website videos and the full `co-thu-impact` directory into `public/videos`, then copy the `co-thu*.webp` files into `public/images/art`. Use a fresh stream directory for each release. Update the paths in `AdventureQuality.tsx` and `next.config.ts` together and bump the poster and MP4 version strings.
- Check playback at `/dai-chien?phim=co-thu&chat-luong=goc`. Verify the chapter buttons, switching formats while playing and paused, and a download of the original.

## Timeline

| Seconds | Sequence | Scene code |
| --- | --- | --- |
| 0–9 | Portal and first crossing | combat.h |
| 9–20 | Wolf ambush, shield, firebird and star chart | combat.h, skills.h |
| 20–25 | Valley and second bridge | combat.h, valley.h |
| 25–42 | Arena, fire vortex and gold crests | combat.h, skills.h, valley.h |
| 42–48 | Treasure and crystal | finale.h |
| 48–60 | Royal City | finale.h, kingdom.h |

Inspect a pose from the output directory with `./quest 1280 28.48 | ffmpeg -f rawvideo -pixel_format rgb24 -video_size 1280x720 -i - -frames:v 1 frame.png`.
