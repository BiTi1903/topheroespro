#!/usr/bin/env python3
"""
Renders the 1920x1080 30fps "CẨM NANG · COMING SOON" Teaser & Feature Demo Video:
  - public/videos/cam-nang-coming-soon.mp4 (64.0s, H.264 + 48kHz Stereo AAC)
  - public/images/art/cam-nang-coming-soon-poster.webp
  - 8 verification keyframes (/tmp/teaser_kf_1.png .. /tmp/teaser_kf_8.png)
"""
import mimetypes
import subprocess
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from socketserver import ThreadingMixIn
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SCRIPT_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = ROOT / "public"
FONTS_DIR = ROOT / "src" / "app" / "fonts"

AUDIO_WAV = Path("/tmp/cam-nang-coming-soon-audio.wav")
OUT_MP4 = PUBLIC_DIR / "videos" / "cam-nang-demo-coming-soon.mp4"
OUT_POSTER = PUBLIC_DIR / "images" / "art" / "cam-nang-demo-coming-soon-poster.webp"

TOTAL_FRAMES = 1920  # 64.0s @ 30fps
BATCH_SIZE = 30

KEYFRAMES = [
    (90, "/tmp/teaser_kf_1.png"),    # Scene 1: CẨM NANG only intro (3.0s)
    (320, "/tmp/teaser_kf_2.png"),   # Scene 2: Mở Rương Vận May Jackpot (10.7s)
    (585, "/tmp/teaser_kf_3.png"),   # Scene 3: Lập Đội 6 Ô Thiên Nhiên (19.5s)
    (680, "/tmp/teaser_kf_4.png"),   # Scene 4: Skin Anh Hùng Hào Sĩ (22.7s)
    (935, "/tmp/teaser_kf_5.png"),   # Scene 5: Skin Pháo Đài (31.2s)
    (1185, "/tmp/teaser_kf_6.png"),  # Scene 6: Linh Thể Ngọc Long & Trang Bị Độc Quyền (39.5s)
    (1455, "/tmp/teaser_kf_7.png"),  # Scene 7: Thuật Ngữ & Chiêu Mộ Anh Hùng x10 (48.5s)
    (1655, "/tmp/teaser_kf_8.png"),  # Scene 8: Nâng Pháo Đài & Quang Huy (55.2s)
    (1830, "/tmp/teaser_kf_9.png"),  # Scene 9: COMING SOON Outro (61.0s)
]


class ThreadedHTTPServer(ThreadingMixIn, HTTPServer):
    daemon_threads = True
    ffmpeg_stdin = None


class TeaserHTTPHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        return

    def do_GET(self):
        parsed = urlparse(self.path)
        req_path = parsed.path

        if req_path in ("/", "/renderer.html"):
            target = SCRIPT_DIR / "renderer.html"
        elif req_path.startswith("/fonts/"):
            target = FONTS_DIR / req_path[len("/fonts/"):]
        else:
            target = PUBLIC_DIR / req_path.lstrip("/")

        if not target.is_file():
            self.send_error(404, f"Not found: {req_path}")
            return

        mime, _ = mimetypes.guess_type(str(target))
        if not mime:
            if target.suffix == ".woff2":
                mime = "font/woff2"
            elif target.suffix == ".woff":
                mime = "font/woff"
            elif target.suffix == ".webp":
                mime = "image/webp"
            else:
                mime = "application/octet-stream"

        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "max-age=3600")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/frame":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length)
        if self.server.ffmpeg_stdin:
            self.server.ffmpeg_stdin.write(body)
        self.send_response(200)
        self.send_header("Content-Length", "2")
        self.end_headers()
        self.wfile.write(b"OK")


def main():
    keyframes_only = "--keyframes-only" in sys.argv
    OUT_MP4.parent.mkdir(parents=True, exist_ok=True)
    OUT_POSTER.parent.mkdir(parents=True, exist_ok=True)

    ffmpeg_proc = None
    ffmpeg_log_file = None
    ffmpeg_log_path = Path("/tmp/ffmpeg-teaser.log")

    if not keyframes_only:
        if AUDIO_WAV.is_file() and AUDIO_WAV.stat().st_size > 11_000_000:
            print(f"Step 1/3: Reusing existing 48kHz audio track ({AUDIO_WAV.stat().st_size / (1024 * 1024):.2f} MB).", flush=True)
        else:
            print("Step 1/3: Synthesizing 64s 48kHz Stereo Soundtrack & Interactive SFX...", flush=True)
            subprocess.run(["/usr/bin/python3", str(SCRIPT_DIR / "generate-audio.py")], check=True)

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
            "-crf", "19",
            "-maxrate", "4.5M",
            "-bufsize", "9M",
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

    server = ThreadedHTTPServer(("127.0.0.1", 0), TeaserHTTPHandler)
    server.ffmpeg_stdin = ffmpeg_proc.stdin if ffmpeg_proc else None
    port = server.server_address[1]
    srv_thread = threading.Thread(target=server.serve_forever, daemon=True)
    srv_thread.start()
    print(f"Asset server listening on http://127.0.0.1:{port}/renderer.html", flush=True)

    t_start = time.time()
    keyframe_map = {f: out for f, out in KEYFRAMES}

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True, args=["--no-sandbox"])
            page = browser.new_page(viewport={"width": 1920, "height": 1080})
            page.on("console", lambda msg: print(f"[Browser {msg.type}] {msg.text}", flush=True) if msg.type == "error" else None)
            page.on("pageerror", lambda err: print(f"[PageError] {err}", flush=True))

            page.goto(f"http://127.0.0.1:{port}/renderer.html", wait_until="networkidle", timeout=60000)
            page.wait_for_function("() => window.__ASSETS_READY === true || window.__ASSET_ERROR", timeout=60000)

            err = page.evaluate("() => window.__ASSET_ERROR || null")
            if err:
                raise RuntimeError(f"Renderer boot failed: {err}")
            print("All teaser assets & Vietnamese fonts loaded cleanly!", flush=True)

            if keyframes_only:
                print("Rendering 9 verification keyframes...", flush=True)
                for frame_idx, out_path in KEYFRAMES:
                    page.evaluate(f"() => window.__renderFrame({frame_idx})")
                    page.locator("canvas#stage").screenshot(path=out_path)
                    print(f"  Saved {out_path} (frame {frame_idx})", flush=True)
            else:
                print(f"Step 3/3: Rendering {TOTAL_FRAMES} frames (64.0s @ 30fps) -> {OUT_MP4}...", flush=True)
                canvas_el = page.locator("canvas#stage")
                next_kf_frames = sorted(keyframe_map.keys())
                kf_pos = 0

                i = 0
                while i < TOTAL_FRAMES:
                    end_i = min(TOTAL_FRAMES, i + BATCH_SIZE)
                    if kf_pos < len(next_kf_frames) and next_kf_frames[kf_pos] < end_i:
                        end_i = next_kf_frames[kf_pos] + 1

                    count = end_i - i
                    page.evaluate(f"() => window.__renderBatch({i}, {count})")

                    if kf_pos < len(next_kf_frames) and end_i - 1 == next_kf_frames[kf_pos]:
                        kf_frame = next_kf_frames[kf_pos]
                        canvas_el.screenshot(path=keyframe_map[kf_frame])
                        print(f"  Captured keyframe {kf_pos+1}/9 at frame {kf_frame} -> {keyframe_map[kf_frame]}", flush=True)
                        kf_pos += 1

                    i = end_i
                    if i % 240 == 0 or i == TOTAL_FRAMES:
                        elapsed = time.time() - t_start
                        fps_actual = i / max(0.01, elapsed)
                        eta = (TOTAL_FRAMES - i) / max(0.01, fps_actual)
                        print(f"  Progress: {i}/{TOTAL_FRAMES} ({100*i/TOTAL_FRAMES:.1f}%) | {fps_actual:.1f} fps | ETA {eta:.0f}s", flush=True)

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
        print(f"Video encoded: {OUT_MP4} ({size_mb:.2f} MB) in {time.time() - t_start:.1f}s", flush=True)

        # Save poster WebP from keyframe 9 (COMING SOON) via /usr/bin/python3 PIL
        poster_src = "/tmp/teaser_kf_9.png"
        subprocess.run([
            "/usr/bin/python3",
            "-c",
            f"from PIL import Image; Image.open('{poster_src}').convert('RGB').save('{OUT_POSTER}', 'WEBP', quality=88)",
        ], check=True)
        print(f"Saved poster: {OUT_POSTER} ({OUT_POSTER.stat().st_size/1024:.1f} KB)", flush=True)


if __name__ == "__main__":
    main()
