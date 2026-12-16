#!/usr/bin/env python3
"""
Original 64.0s 48kHz Stereo Epic Hybrid Trailer-Electronic Soundtrack & Interactive UI SFX
for "CẨM NANG · COMING SOON" (/tmp/cam-nang-coming-soon-audio.wav).
Key: E minor / G major (Em -> C -> G -> D), 124 BPM.
"""
import math
import wave
from pathlib import Path
import numpy as np

SR = 48000
DURATION = 64.0
N_SAMPLES = int(SR * DURATION)
OUT_WAV = Path("/tmp/cam-nang-coming-soon-audio.wav")


def midi_to_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def add_stereo(buf: np.ndarray, t0: float, sig: np.ndarray, pan: float = 0.0, gain: float = 1.0):
    i0 = int(t0 * SR)
    if i0 >= N_SAMPLES or i0 + len(sig) <= 0:
        return
    src_start = max(0, -i0)
    dst_start = max(0, i0)
    length = min(len(sig) - src_start, N_SAMPLES - dst_start)
    if length <= 0:
        return
    seg = sig[src_start : src_start + length] * gain
    lg = math.cos((pan + 1.0) * math.pi * 0.25)
    rg = math.sin((pan + 1.0) * math.pi * 0.25)
    buf[dst_start : dst_start + length, 0] += seg * lg
    buf[dst_start : dst_start + length, 1] += seg * rg


def synth_cinematic_pad(notes_midi, dur: float, attack: float = 0.4, release: float = 0.7):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    sig = np.zeros(n, dtype=np.float64)
    for idx, m in enumerate(notes_midi):
        f = midi_to_hz(m)
        det = 1.0 + (idx - 1.5) * 0.0022
        sig += 0.42 * np.sin(2 * np.pi * f * t)
        sig += 0.24 * np.sin(2 * np.pi * f * det * t + 0.7)
        sig += 0.16 * np.sin(2 * np.pi * f * 2.0 * t + 0.3) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.35 * t))
        sig += 0.08 * np.sin(2 * np.pi * f * 3.0 * t)
    sig /= max(1, len(notes_midi))
    env = np.ones(n, dtype=np.float64)
    a_n = min(n, int(attack * SR))
    r_n = min(n, int(release * SR))
    if a_n > 0:
        env[:a_n] = np.linspace(0.0, 1.0, a_n) ** 1.5
    if r_n > 0:
        env[-r_n:] *= np.linspace(1.0, 0.0, r_n) ** 1.7
    return sig * env


def synth_sub_boom(dur: float = 1.25):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    freq = 115.0 * np.exp(-t * 14.0) + 38.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 3.4) * (1.0 - np.exp(-t * 320.0))
    return np.tanh(np.sin(phase) * 1.6) * env


def synth_kick(dur: float = 0.24):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    freq = 155.0 * np.exp(-t * 30.0) + 48.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 15.0) * (1.0 - np.exp(-t * 700.0))
    return np.tanh(np.sin(phase) * 1.5) * env


def synth_snare_clap(dur: float = 0.16, seed: int = 3):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    body = np.sin(2 * np.pi * 195.0 * t) * np.exp(-t * 28.0)
    snap = np.diff(noise, prepend=0.0) * np.exp(-t * 24.0) * 0.42
    return (body * 0.55 + snap) * (1.0 - np.exp(-t * 500.0))


def synth_hat(dur: float = 0.065, seed: int = 1):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    hp = np.diff(np.diff(noise, prepend=0.0), prepend=0.0)
    return hp * np.exp(-t * 55.0) * 0.20


def synth_ostinato(note_midi: float, dur: float = 0.24):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    f = midi_to_hz(note_midi)
    env = np.exp(-t * 11.5) * (1.0 - np.exp(-t * 360.0))
    sig = (
        0.58 * np.sin(2 * np.pi * f * t)
        + 0.30 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 16.0)
        + 0.14 * np.sin(2 * np.pi * f * 3.0 * t) * np.exp(-t * 24.0)
    )
    return sig * env


def synth_crystal_bell(note_midi: float, dur: float = 1.75):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    f = midi_to_hz(note_midi)
    env = np.exp(-t * 2.4) * (1.0 - np.exp(-t * 480.0))
    sig = (
        0.52 * np.sin(2 * np.pi * f * t)
        + 0.26 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 4.5)
        + 0.15 * np.sin(2 * np.pi * f * 3.02 * t) * np.exp(-t * 8.0)
        + 0.10 * np.sin(2 * np.pi * f * 4.05 * t) * np.exp(-t * 13.0)
    )
    return sig * env


def synth_whoosh(dur: float = 0.55, up: bool = True, seed: int = 9):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    f0, f1 = (160.0, 1380.0) if up else (1280.0, 190.0)
    freq = np.linspace(f0, f1, n)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.sin(np.pi * t / dur) ** 1.35
    smooth_n = np.convolve(noise, np.ones(16) / 16.0, mode="same")
    return (0.52 * smooth_n + 0.38 * np.sin(phase)) * env


def synth_ui_click(pitch: float = 1220.0):
    dur = 0.068
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    env = np.exp(-t * 62.0)
    return (np.sin(2 * np.pi * pitch * t) + 0.42 * np.sin(2 * np.pi * pitch * 1.5 * t)) * env


def synth_riser(dur: float = 1.9):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    u = t / dur
    freq = 210.0 * (2.0 ** (2.4 * u))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    trem = 0.68 + 0.32 * np.sin(2 * np.pi * (5.0 + 20.0 * u) * t)
    env = (u ** 1.55) * (1.0 - np.exp(-(dur - t) * 45.0))
    return (0.55 * np.sin(phase) + 0.30 * np.sin(2.0 * phase)) * trem * env


def synth_spirit_shimmer(dur: float = 1.6):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    env = np.sin(np.pi * t / dur) ** 1.2
    sig = (
        0.35 * np.sin(2 * np.pi * 523.25 * t + 2.0 * np.sin(2 * np.pi * 6.0 * t))
        + 0.30 * np.sin(2 * np.pi * 783.99 * t + 1.5 * np.sin(2 * np.pi * 8.5 * t))
        + 0.25 * np.sin(2 * np.pi * 1046.5 * t)
        + 0.20 * np.sin(2 * np.pi * 1318.5 * t)
    )
    return sig * env * 0.42


def main():
    buf = np.zeros((N_SAMPLES, 2), dtype=np.float64)

    # 124 BPM -> beat = 0.48387s, bar (4 beats) = 1.9355s
    beat = 60.0 / 124.0
    bar_len = beat * 4.0

    # Epic Em -> C -> G -> D progression
    chords = [
        [52, 55, 59, 64, 67],  # Em
        [48, 55, 60, 64, 67],  # C
        [43, 50, 55, 59, 62],  # G
        [50, 57, 62, 66, 69],  # D
    ]
    ostinatos = [
        [64, 67, 71, 76, 71, 67, 74, 71],
        [60, 64, 67, 72, 67, 64, 71, 67],
        [59, 62, 67, 71, 67, 62, 69, 67],
        [62, 66, 69, 74, 69, 66, 71, 69],
    ]

    n_bars = int(DURATION / bar_len) + 1
    for bar in range(n_bars):
        t_bar = bar * bar_len
        if t_bar >= DURATION - 0.5:
            break
        idx = bar % 4

        # Orchestral synth pad
        pad_g = 0.16 if t_bar < 58.0 else 0.20
        add_stereo(buf, t_bar, synth_cinematic_pad(chords[idx], bar_len + 0.4), pan=0.0, gain=pad_g)

        # Deep pulsing bass foundation
        bass_m = chords[idx][0] - 12
        add_stereo(buf, t_bar, synth_cinematic_pad([bass_m], bar_len, attack=0.04, release=0.28), pan=0.0, gain=0.22)

        # Driving rhythmic ostinato (active during feature showcase 5.5s..57.8s)
        if 4.5 <= t_bar < 57.5:
            seq = ostinatos[idx]
            for step, note in enumerate(seq):
                ts = t_bar + step * (beat * 0.5)
                pan = -0.38 + 0.76 * (step / 7.0)
                add_stereo(buf, ts, synth_ostinato(note, 0.24), pan=pan, gain=0.14)

        # Modern energetic electronic drums (5.5s..57.5s)
        if 5.2 <= t_bar < 57.5:
            for b in range(4):
                tb = t_bar + b * beat
                if b in (0, 2):
                    add_stereo(buf, tb, synth_kick(), pan=0.0, gain=0.34)
                if b in (1, 3):
                    add_stereo(buf, tb, synth_snare_clap(0.15, seed=bar * 7 + b), pan=0.0, gain=0.20)
                add_stereo(buf, tb + beat * 0.5, synth_hat(0.06, seed=bar * 13 + b), pan=0.22 if b % 2 else -0.22, gain=0.14)

    # 2. Frame-Accurate Interactive UI & Cinematic SFX
    # Scene 1 (0.0s): "CẨM NANG" majestic sub-boom + golden chime
    add_stereo(buf, 0.15, synth_sub_boom(1.4), pan=0.0, gain=0.45)
    for k, m in enumerate([64, 67, 71, 76, 79]):
        add_stereo(buf, 0.55 + k * 0.10, synth_crystal_bell(m, 2.4), pan=-0.35 + 0.17 * k, gain=0.16)

    # Scene 2 (5.5s): Mở Rương Vận May
    add_stereo(buf, 5.35, synth_whoosh(0.50, up=True, seed=12), pan=-0.2, gain=0.28)
    add_stereo(buf, 6.45, synth_ui_click(1080.0), pan=-0.15, gain=0.34)  # Click Rương Vàng
    add_stereo(buf, 7.35, synth_ui_click(1420.0), pan=0.10, gain=0.38)   # Click Mở 100 Rương
    add_stereo(buf, 7.55, synth_riser(1.90), pan=0.0, gain=0.30)         # Chest shake riser
    for r_i in range(8):
        add_stereo(buf, 7.65 + r_i * (0.24 - r_i * 0.012), synth_ui_click(560 + r_i * 75), pan=(-1 if r_i % 2 else 1) * 0.25, gain=0.22)
    # Jackpot Explosion at 9.50s!
    add_stereo(buf, 9.50, synth_sub_boom(1.0), pan=0.0, gain=0.48)
    for k, m in enumerate([64, 67, 71, 76, 79, 83, 88]):
        add_stereo(buf, 9.55 + k * 0.06, synth_crystal_bell(m, 2.2), pan=-0.45 + 0.15 * k, gain=0.19)

    # Scene 3 (13.0s): Sắp Xếp Đội Hình 6 Ô Thiên Nhiên
    add_stereo(buf, 12.85, synth_whoosh(0.50, up=True, seed=22), pan=0.2, gain=0.28)
    drop_times = [14.0, 14.7, 15.4, 16.1, 16.8, 17.5]
    drop_notes = [64, 67, 69, 71, 74, 76]
    for idx_s, (ts, nm) in enumerate(zip(drop_times, drop_notes)):
        add_stereo(buf, ts, synth_ui_click(960 + idx_s * 95), pan=-0.3 + 0.12 * idx_s, gain=0.30)
        add_stereo(buf, ts + 0.03, synth_crystal_bell(nm, 0.85), pan=-0.3 + 0.12 * idx_s, gain=0.18)
    # 6/6 Nature Synergy Ignition at 18.2s
    add_stereo(buf, 18.20, synth_sub_boom(0.85), pan=0.0, gain=0.42)
    for k, m in enumerate([64, 71, 76, 79, 88]):
        add_stereo(buf, 18.25 + k * 0.05, synth_crystal_bell(m, 1.9), pan=-0.3 + 0.15 * k, gain=0.18)

    # Scene 4 (21.0s): Skin Anh Hùng — HÀO SĨ
    add_stereo(buf, 20.85, synth_whoosh(0.52, up=True, seed=32), pan=-0.2, gain=0.28)
    for k, ts in enumerate([23.6, 26.3]):
        add_stereo(buf, ts, synth_whoosh(0.32, up=True, seed=35 + k), pan=0.25 if k % 2 else -0.25, gain=0.22)
        add_stereo(buf, ts + 0.06, synth_crystal_bell(76 + k * 3, 1.2), pan=0.0, gain=0.17)

    # Scene 5 (29.0s): Skin Pháo Đài
    add_stereo(buf, 28.85, synth_whoosh(0.52, up=True, seed=42), pan=0.2, gain=0.28)
    for k, ts in enumerate([31.3, 33.6]):
        add_stereo(buf, ts, synth_whoosh(0.30, up=True, seed=45 + k), pan=-0.2 if k % 2 else 0.2, gain=0.20)
        add_stereo(buf, ts + 0.06, synth_crystal_bell(74 + k * 5, 1.2), pan=0.0, gain=0.16)

    # Scene 6 (36.0s): Linh Thể (Ngọc Long) & Trang Bị Độc Quyền
    add_stereo(buf, 35.85, synth_whoosh(0.55, up=True, seed=52), pan=0.0, gain=0.28)
    add_stereo(buf, 36.4, synth_spirit_shimmer(1.8), pan=-0.25, gain=0.48)
    for k in range(4):
        add_stereo(buf, 38.2 + k * 1.1, synth_ui_click(1180 + k * 120), pan=0.3, gain=0.24)

    # Scene 7 (43.5s): Thuật Ngữ & Chiêu Mộ Anh Hùng x10
    add_stereo(buf, 43.35, synth_whoosh(0.52, up=True, seed=62), pan=-0.2, gain=0.28)
    # Quick glossary typing blips
    for k in range(6):
        add_stereo(buf, 44.2 + k * 0.12, synth_ui_click(1450 + (k % 3) * 140), pan=-0.35, gain=0.16)
    # 10x Hero Recruitment Summon at 46.2s
    add_stereo(buf, 46.0, synth_ui_click(1350.0), pan=0.3, gain=0.35)
    add_stereo(buf, 46.2, synth_whoosh(0.65, up=True, seed=68), pan=0.25, gain=0.30)
    for k, m in enumerate([67, 71, 74, 79, 83]):
        add_stereo(buf, 46.7 + k * 0.08, synth_crystal_bell(m, 1.8), pan=0.0 + 0.1 * k, gain=0.18)

    # Scene 8 (51.0s): Nâng Pháo Đài & Quang Huy
    add_stereo(buf, 50.85, synth_whoosh(0.52, up=True, seed=72), pan=0.0, gain=0.28)
    for k in range(4):
        add_stereo(buf, 52.0 + k * 0.9, synth_ui_click(1020 + k * 110), pan=-0.25 + 0.16 * k, gain=0.22)

    # Scene 9 (58.0s): COMING SOON Grand Finale
    add_stereo(buf, 57.75, synth_whoosh(0.75, up=False, seed=82), pan=0.0, gain=0.32)
    add_stereo(buf, 58.00, synth_sub_boom(1.8), pan=0.0, gain=0.55)
    for k, m in enumerate([52, 59, 64, 67, 71, 76, 79, 88]):
        add_stereo(buf, 58.05 + k * 0.06, synth_crystal_bell(m, 4.2), pan=-0.4 + 0.11 * k, gain=0.17)

    # Master fade & warm mastering limiter
    fade_in = int(0.30 * SR)
    fade_out = int(1.80 * SR)
    buf[:fade_in] *= np.linspace(0.0, 1.0, fade_in)[:, None]
    buf[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)[:, None]

    peak = np.max(np.abs(buf))
    if peak > 0:
        buf = np.tanh((buf / peak) * 1.22) * 0.89

    pcm = np.clip(buf * 32767.0, -32768.0, 32767.0).astype(np.int16)
    with wave.open(str(OUT_WAV), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

    print(f"Generated {OUT_WAV}: {DURATION:.1f}s stereo 48kHz ({OUT_WAV.stat().st_size / (1024*1024):.2f} MB)")


if __name__ == "__main__":
    main()
