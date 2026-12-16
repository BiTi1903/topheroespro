#!/usr/bin/env python3
"""
Synthesizes a 54.0s 48kHz Stereo Heroic Fantasy + Modern UI Product Demo Soundtrack
for "TOP HEROES PRO - Cẩm Nang & Công Cụ Toàn Diện" (/tmp/gioi-thieu-web-audio.wav).
"""
import math
import wave
from pathlib import Path
import numpy as np

SR = 48000
DURATION = 54.0
N_SAMPLES = int(SR * DURATION)
OUT_WAV = Path("/tmp/gioi-thieu-web-audio.wav")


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
    left_g = math.cos((pan + 1.0) * math.pi * 0.25)
    right_g = math.sin((pan + 1.0) * math.pi * 0.25)
    buf[dst_start : dst_start + length, 0] += seg * left_g
    buf[dst_start : dst_start + length, 1] += seg * right_g


def synth_pad_chord(notes_midi, dur: float, attack: float = 0.35, release: float = 0.6):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    sig = np.zeros(n, dtype=np.float64)
    for m in notes_midi:
        f = midi_to_hz(m)
        # Warm detuned supersaw-sine blend
        sig += 0.45 * np.sin(2 * np.pi * f * t)
        sig += 0.22 * np.sin(2 * np.pi * (f * 1.003) * t + 0.4)
        sig += 0.22 * np.sin(2 * np.pi * (f * 0.997) * t + 1.1)
        sig += 0.14 * np.sin(2 * np.pi * (f * 2.0) * t)
    sig /= max(1, len(notes_midi))
    env = np.ones(n, dtype=np.float64)
    a_n = min(n, int(attack * SR))
    r_n = min(n, int(release * SR))
    if a_n > 0:
        env[:a_n] = np.linspace(0.0, 1.0, a_n) ** 1.4
    if r_n > 0:
        env[-r_n:] *= np.linspace(1.0, 0.0, r_n) ** 1.6
    return sig * env


def synth_pluck(note_midi: float, dur: float = 0.36):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    f = midi_to_hz(note_midi)
    env = np.exp(-t * 8.5) * (1.0 - np.exp(-t * 280.0))
    sig = (
        0.60 * np.sin(2 * np.pi * f * t)
        + 0.28 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 14.0)
        + 0.14 * np.sin(2 * np.pi * f * 3.0 * t) * np.exp(-t * 22.0)
    )
    return sig * env


def synth_bell(note_midi: float, dur: float = 1.6):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    f = midi_to_hz(note_midi)
    env = np.exp(-t * 2.6) * (1.0 - np.exp(-t * 420.0))
    sig = (
        0.55 * np.sin(2 * np.pi * f * t)
        + 0.25 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 4.0)
        + 0.15 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 7.5)
        + 0.10 * np.sin(2 * np.pi * f * 4.2 * t) * np.exp(-t * 12.0)
    )
    return sig * env


def synth_kick(dur: float = 0.26):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    freq = 145.0 * np.exp(-t * 26.0) + 46.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 13.0) * (1.0 - np.exp(-t * 600.0))
    return np.tanh(np.sin(phase) * 1.4) * env


def synth_hat(dur: float = 0.08, seed: int = 1):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    # Simple high-pass difference filter
    hp = np.diff(noise, prepend=0.0)
    hp = np.diff(hp, prepend=0.0)
    env = np.exp(-t * 48.0)
    return hp * env * 0.25


def synth_whoosh(dur: float = 0.55, up: bool = True, seed: int = 7):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    # Smooth band-like sweep using sine-modulated noise + pitch sweep
    f_start, f_end = (180.0, 1250.0) if up else (1100.0, 220.0)
    freq = np.linspace(f_start, f_end, n)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.sin(np.pi * t / dur) ** 1.4
    # Low-pass smoothed noise via moving average
    kernel = np.ones(18) / 18.0
    smooth_n = np.convolve(noise, kernel, mode="same")
    return (0.55 * smooth_n + 0.35 * np.sin(phase)) * env


def synth_ui_click(pitch: float = 1100.0):
    dur = 0.075
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    env = np.exp(-t * 55.0)
    return (np.sin(2 * np.pi * pitch * t) + 0.45 * np.sin(2 * np.pi * pitch * 1.5 * t)) * env


def synth_riser(dur: float = 2.0):
    n = int(dur * SR)
    t = np.linspace(0.0, dur, n, endpoint=False)
    u = t / dur
    freq = 220.0 * (2.0 ** (2.3 * u))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    trem = 0.65 + 0.35 * np.sin(2 * np.pi * (4.0 + 18.0 * u) * t)
    env = (u ** 1.6) * (1.0 - np.exp(-(dur - t) * 40.0))
    return (0.55 * np.sin(phase) + 0.3 * np.sin(2.0 * phase)) * trem * env


def main():
    buf = np.zeros((N_SAMPLES, 2), dtype=np.float64)

    # 1. Heroic uplifting progression (BPM = 120 -> 1 beat = 0.5s, 1 bar = 2.0s)
    # Chords: Dmaj7 -> Bm7 -> Gmaj7 -> A7sus4
    chords = [
        [50, 57, 62, 66, 69],  # D
        [47, 54, 59, 62, 66],  # Bm
        [43, 50, 55, 59, 62],  # G
        [45, 52, 57, 61, 64],  # A
    ]
    arps = [
        [62, 66, 69, 74, 78, 74, 69, 66],
        [59, 62, 66, 71, 74, 71, 66, 62],
        [55, 59, 62, 67, 71, 67, 62, 59],
        [57, 61, 64, 69, 73, 69, 64, 61],
    ]

    bar_len = 2.0
    n_bars = int(DURATION / bar_len)
    for bar in range(n_bars):
        t_bar = bar * bar_len
        idx = bar % 4
        # Pad warmth
        pad_gain = 0.17 if t_bar < 50.0 else 0.21
        add_stereo(buf, t_bar, synth_pad_chord(chords[idx], bar_len + 0.35), pan=0.0, gain=pad_gain)

        # Bass foundation
        bass_note = chords[idx][0] - 12
        add_stereo(buf, t_bar, synth_pad_chord([bass_note], bar_len, attack=0.05, release=0.3), pan=0.0, gain=0.22)

        # Sparkling fantasy arpeggio (active throughout except finale hold)
        if 1.0 <= t_bar < 50.0:
            seq = arps[idx]
            for step, note in enumerate(seq):
                t_step = t_bar + step * 0.25
                pan = -0.35 + 0.70 * (step / 7.0)
                add_stereo(buf, t_step, synth_pluck(note, 0.32), pan=pan, gain=0.14)

        # Modern energetic groove (kicks + crisp hi-hats)
        if 4.0 <= t_bar < 49.5:
            for beat in range(4):
                t_b = t_bar + beat * 0.5
                if beat in (0, 2):
                    add_stereo(buf, t_b, synth_kick(), pan=0.0, gain=0.34)
                add_stereo(buf, t_b + 0.25, synth_hat(0.07, seed=bar * 10 + beat), pan=0.18 if beat % 2 else -0.18, gain=0.14)

    # 2. Scene Transitions & Synced Interactive UI / Game SFX
    # Intro logo bloom (0.4s)
    add_stereo(buf, 0.2, synth_whoosh(0.8, up=True, seed=11), pan=0.0, gain=0.26)
    for k, m in enumerate([62, 66, 69, 74, 78]):
        add_stereo(buf, 0.65 + k * 0.08, synth_bell(m, 2.2), pan=-0.3 + 0.15 * k, gain=0.16)

    # Scene 2: Chest Opening (/vanmay) at 8.0s
    add_stereo(buf, 7.85, synth_whoosh(0.55, up=True, seed=21), pan=-0.2, gain=0.28)
    # Cursor clicks Rương Vàng (9.4s) & Mở 100 Rương (10.7s)
    add_stereo(buf, 9.4, synth_ui_click(1050.0), pan=-0.1, gain=0.32)
    add_stereo(buf, 10.7, synth_ui_click(1380.0), pan=0.1, gain=0.38)
    # Chest shake tension riser (11.2s -> 13.6s)
    add_stereo(buf, 11.2, synth_riser(2.4), pan=0.0, gain=0.28)
    for r_i in range(10):
        t_r = 11.3 + r_i * (0.26 - r_i * 0.013)
        add_stereo(buf, t_r, synth_ui_click(520.0 + r_i * 65.0), pan=(-1 if r_i % 2 else 1) * 0.2, gain=0.22)
    # JACKPOT EXPLOSION (13.75s)
    add_stereo(buf, 13.75, synth_kick(0.35), pan=0.0, gain=0.52)
    add_stereo(buf, 13.75, synth_whoosh(0.75, up=False, seed=33), pan=0.0, gain=0.32)
    for k, m in enumerate([62, 66, 69, 74, 78, 81, 86]):
        add_stereo(buf, 13.80 + k * 0.065, synth_bell(m, 2.4), pan=-0.45 + 0.15 * k, gain=0.20)

    # Scene 3: Team Builder (/doi-hinh) at 19.5s
    add_stereo(buf, 19.35, synth_whoosh(0.55, up=True, seed=41), pan=0.2, gain=0.28)
    # 6 hero slot magnetic drops (rising pentatonic D major)
    slot_times = [20.9, 21.8, 22.7, 23.6, 24.5, 25.4]
    slot_notes = [62, 64, 66, 69, 71, 74]
    for idx_s, (ts, nm) in enumerate(zip(slot_times, slot_notes)):
        add_stereo(buf, ts, synth_ui_click(920.0 + idx_s * 90.0), pan=-0.3 + 0.12 * idx_s, gain=0.30)
        add_stereo(buf, ts + 0.03, synth_bell(nm, 0.9), pan=-0.3 + 0.12 * idx_s, gain=0.18)
    # 6-League Synergy Activation (26.4s)
    add_stereo(buf, 26.35, synth_kick(0.32), pan=0.0, gain=0.45)
    for k, m in enumerate([62, 69, 74, 78, 86]):
        add_stereo(buf, 26.40 + k * 0.05, synth_bell(m, 2.0), pan=-0.35 + 0.17 * k, gain=0.19)

    # Scene 4: Skin Showcase (/skin-phao-dai & /skin-anh-hung) at 31.5s
    add_stereo(buf, 31.35, synth_whoosh(0.55, up=True, seed=51), pan=-0.2, gain=0.28)
    skin_swipes = [33.2, 35.1, 37.2, 39.2, 41.1]
    for k, ts in enumerate(skin_swipes):
        add_stereo(buf, ts, synth_whoosh(0.32, up=True, seed=60 + k), pan=0.25 if k % 2 else -0.25, gain=0.18)
        add_stereo(buf, ts + 0.08, synth_bell(74 + (k % 3) * 4, 1.1), pan=0.0, gain=0.15)

    # Scene 5: Seasons 3D & Calculator Montage at 43.0s
    add_stereo(buf, 42.85, synth_whoosh(0.55, up=True, seed=71), pan=0.0, gain=0.28)
    for k in range(5):
        add_stereo(buf, 43.8 + k * 0.85, synth_ui_click(1150.0 + k * 110.0), pan=-0.3 + 0.15 * k, gain=0.22)

    # Scene 6: Grand Finale CTA at 49.5s
    add_stereo(buf, 49.35, synth_whoosh(0.7, up=False, seed=81), pan=0.0, gain=0.30)
    add_stereo(buf, 49.55, synth_kick(0.4), pan=0.0, gain=0.48)
    for k, m in enumerate([50, 57, 62, 66, 69, 74, 78, 86]):
        add_stereo(buf, 49.60 + k * 0.055, synth_bell(m, 3.6), pan=-0.4 + 0.11 * k, gain=0.17)

    # Soft master fade-in / fade-out and warm limiter
    fade_in = int(0.35 * SR)
    fade_out = int(1.6 * SR)
    buf[:fade_in] *= np.linspace(0.0, 1.0, fade_in)[:, None]
    buf[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)[:, None]

    peak = np.max(np.abs(buf))
    if peak > 0.0:
        buf = np.tanh((buf / peak) * 1.18) * 0.88

    pcm = np.clip(buf * 32767.0, -32768.0, 32767.0).astype(np.int16)
    with wave.open(str(OUT_WAV), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

    size_mb = OUT_WAV.stat().st_size / (1024 * 1024)
    print(f"Generated {OUT_WAV}: {DURATION:.1f}s stereo 48kHz ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
