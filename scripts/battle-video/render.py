#!/usr/bin/env python3
"""
Deterministic 1920x1080@30fps Chromium -> FFmpeg Pipeline
Generates public/videos/dai-chien-tam-he.mp4 + 6 lossless keyframes + poster WebP.
Run with: python3 scripts/battle-video/render.py [--keyframes-only]
"""

import functools
import http.server
import json
import mimetypes
import os
import queue
import socketserver
import subprocess
import sys
import threading
import time
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from playwright.sync_api import sync_playwright

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent.parent
OUT_MP4 = REPO_ROOT / "public" / "videos" / "dai-chien-tam-he.mp4"
OUT_POSTER = REPO_ROOT / "public" / "images" / "art" / "dai-chien-poster.webp"
AUDIO_WAV = Path("/tmp/dai-chien-audio.wav")

TOTAL_FRAMES = 2340  # 78.0s * 30fps
BATCH_SIZE = 24

KEYFRAMES = [
    (90, "/tmp/keyframe_1.png"),    # 3.0s  - Intro: 3 Castles + Vanguard + Title Slam
    (495, "/tmp/keyframe_2.png"),   # 16.5s - Act I: Freeze & Silence Dome + Shockwave
    (1086, "/tmp/keyframe_3.png"),  # 36.2s - Act II: Colossal Tsunami & Nature Clash
    (1365, "/tmp/keyframe_4.png"),  # 45.5s - Act III: Angelic Resurrection Miracle Beams
    (1812, "/tmp/keyframe_5.png"),  # 60.4s - Act IV: Thánh Đồ Skin Ám Nguyệt + Chính Nghĩa Bất Bại Cut-In
    (2070, "/tmp/keyframe_6.png"),  # 69.0s - Act IV: Tri-Faction Ultimate Beam Supernova
]


class BattleHTTPHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass  # keep terminal clean

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/" or path == "/renderer.html":
            file_path = SCRIPT_DIR / "renderer.html"
        elif path == "/timeline.mjs":
            file_path = SCRIPT_DIR / "timeline.mjs"
        elif path.startswith("/fonts/"):
            rel = path[len("/fonts/"):]
            file_path = REPO_ROOT / "src" / "app" / "fonts" / rel
        elif path.startswith("/images/"):
            rel = path[len("/images/"):]
            file_path = REPO_ROOT / "public" / "images" / rel
        else:
            self.send_error(404)
            return

        if not file_path.is_file():
            self.send_error(404, f"Missing: {file_path}")
            return

        ctype, _ = mimetypes.guess_type(str(file_path))
        if str(file_path).endswith(".mjs"):
            ctype = "application/javascript; charset=utf-8"
        elif str(file_path).endswith(".woff2"):
            ctype = "font/woff2"
        elif str(file_path).endswith(".woff"):
            ctype = "font/woff"
        elif not ctype:
            ctype = "application/octet-stream"

        data = file_path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/frame":
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length", "0"))
        payload = self.rfile.read(length)
        qs = parse_qs(parsed.query)
        idx = int(qs.get("i", ["-1"])[0])

        pipe_target = getattr(self.server, "ffmpeg_stdin", None)
        if pipe_target is not None:
            pipe_target.write(payload)
            pipe_target.flush()

        self.send_response(200)
        self.send_header("Content-Length", "2")
        self.end_headers()
        self.wfile.write(b"OK")


class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True


def main():
    keyframes_only = "--keyframes-only" in sys.argv
    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)
    OUT_POSTER.parent.mkdir(parents=True, exist_ok=True)

    # 1. Generate audio if not keyframe-only test
    ffmpeg_proc = None
    ffmpeg_log_file = None
    ffmpeg_log_path = Path("/tmp/ffmpeg-battle.log")
    if not keyframes_only:
        if AUDIO_WAV.is_file() and AUDIO_WAV.stat().st_size > 14_000_000:
            print(f"Step 1/3: Reusing existing 48kHz audio track ({AUDIO_WAV.stat().st_size / (1024 * 1024):.2f} MB).", flush=True)
        else:
            print("Step 1/3: Synthesizing 48kHz Stereo Soundtrack & Combat SFX...", flush=True)
            subprocess.run(["/usr/bin/python3", str(SCRIPT_DIR / "generate-audio.py")], check=True)
        if not AUDIO_WAV.is_file():
            raise RuntimeError(f"Missing audio track: {AUDIO_WAV}")

        ffmpeg_cmd = [
            "ffmpeg",
            "-y",
            "-nostats",
            "-loglevel", "warning",
            "-f", "image2pipe",
            "-vcodec", "mjpeg",
            "-framerate", "30",
            "-i", "-",
            "-i", str(AUDIO_WAV),
            "-c:v", "libx264",
            "-preset", "faster",
            "-crf", "18",
            "-maxrate", "5.5M",
            "-bufsize", "11M",
            "-pix_fmt", "yuv420p",
            "-c:a", "aac",
            "-b:a", "192k",
            "-ar", "48000",
            "-ac", "2",
            "-shortest",
            "-movflags", "+faststart",
            str(OUT_MP4),
        ]
        print("Step 2/3: Launching FFmpeg encoder...", flush=True)
        ffmpeg_log_file = open(ffmpeg_log_path, "wb")
        ffmpeg_proc = subprocess.Popen(
            ffmpeg_cmd,
            stdin=subprocess.PIPE,
            stdout=subprocess.DEVNULL,
            stderr=ffmpeg_log_file,
        )

    # Start HTTP server on ephemeral localhost port
    server = ThreadedHTTPServer(("127.0.0.1", 0), BattleHTTPHandler)
    server.ffmpeg_stdin = ffmpeg_proc.stdin if ffmpeg_proc else None
    port = server.server_address[1]
    srv_thread = threading.Thread(target=server.serve_forever, daemon=True)
    srv_thread.start()
    print(f"Asset server listening on http://127.0.0.1:{port}/renderer.html")

    t_start = time.time()
    keyframe_map = {f: out for f, out in KEYFRAMES}

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True, args=["--no-sandbox"])
            page = browser.new_page(viewport={"width": 1920, "height": 1080})
            page.on("console", lambda msg: print(f"[Browser {msg.type}] {msg.text}") if msg.type == "error" else None)
            page.on("pageerror", lambda err: print(f"[PageError] {err}"))

            page.goto(f"http://127.0.0.1:{port}/renderer.html", wait_until="networkidle", timeout=60000)
            page.wait_for_function("() => window.__ASSETS_READY === true || window.__ASSET_ERROR", timeout=60000)

            err = page.evaluate("() => window.__ASSET_ERROR || null")
            if err:
                raise RuntimeError(f"Renderer boot failed: {err}")
            print("All assets decoded & fonts warmed up cleanly!", flush=True)

            if keyframes_only:
                print("Rendering 6 verification keyframes...", flush=True)
                for frame_idx, out_path in KEYFRAMES:
                    page.evaluate(f"() => window.__renderFrame({frame_idx})")
                    page.locator("canvas#stage").screenshot(path=out_path)
                    print(f"  Saved {out_path} (frame {frame_idx})", flush=True)
            else:
                print(f"Step 3/3: Rendering {TOTAL_FRAMES} frames (78.0s @ 30fps) -> {OUT_MP4}...", flush=True)
                canvas_el = page.locator("canvas#stage")
                next_kf_frames = sorted(keyframe_map.keys())
                kf_pos = 0

                i = 0
                while i < TOTAL_FRAMES:
                    # Stop batch cleanly on keyframes so we can screenshot lossless PNG at exact frame!
                    end_i = min(TOTAL_FRAMES, i + BATCH_SIZE)
                    if kf_pos < len(next_kf_frames) and next_kf_frames[kf_pos] < end_i:
                        end_i = next_kf_frames[kf_pos] + 1

                    count = end_i - i
                    page.evaluate(f"() => window.__renderBatch({i}, {count})")

                    if kf_pos < len(next_kf_frames) and end_i - 1 == next_kf_frames[kf_pos]:
                        kf_frame = next_kf_frames[kf_pos]
                        canvas_el.screenshot(path=keyframe_map[kf_frame])
                        print(f"  Captured keyframe {kf_pos+1}/6 at frame {kf_frame} -> {keyframe_map[kf_frame]}", flush=True)
                        kf_pos += 1

                    i = end_i
                    if i % 120 == 0 or i == TOTAL_FRAMES:
                        elapsed = time.time() - t_start
                        fps_actual = i / max(0.01, elapsed)
                        eta = (TOTAL_FRAMES - i) / max(0.01, fps_actual)
                        print(f"  Progress: {i}/{TOTAL_FRAMES} ({100*i/TOTAL_FRAMES:.1f}%) | {fps_actual:.1f} fps render | ETA {eta:.0f}s", flush=True)

            browser.close()
    finally:
        server.shutdown()
        if ffmpeg_proc:
            if ffmpeg_proc.stdin and not ffmpeg_proc.stdin.closed:
                ffmpeg_proc.stdin.close()
            ret = ffmpeg_proc.wait(timeout=120)
            if ffmpeg_log_file and not ffmpeg_log_file.closed:
                ffmpeg_log_file.close()
            if ret != 0:
                err_txt = ffmpeg_log_path.read_text(errors="ignore") if ffmpeg_log_path.is_file() else ""
                print("FFmpeg stderr:\n", err_txt, flush=True)
                raise RuntimeError(f"FFmpeg exited with code {ret}")
        elif ffmpeg_log_file and not ffmpeg_log_file.closed:
            ffmpeg_log_file.close()

    if not keyframes_only:
        size_mb = OUT_MP4.stat().st_size / (1024 * 1024)
        print(f"Video encoded: {OUT_MP4} ({size_mb:.2f} MB) in {time.time() - t_start:.1f}s")

        # Export high-res poster WebP from keyframe 6 (Tri-Faction Climax) via /usr/bin/python3 PIL
        poster_src = "/tmp/keyframe_6.png"
        subprocess.run([
            "/usr/bin/python3",
            "-c",
            f"from PIL import Image; Image.open('{poster_src}').convert('RGB').save('{OUT_POSTER}', 'WEBP', quality=88)",
        ], check=True)
        print(f"Saved poster: {OUT_POSTER} ({OUT_POSTER.stat().st_size/1024:.1f} KB)")


if __name__ == "__main__":
    main()
