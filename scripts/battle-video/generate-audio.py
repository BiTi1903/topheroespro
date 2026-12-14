#!/usr/bin/env python3
"""
Synthesizes a 48kHz Stereo Epic Fantasy Soundtrack & Synced Combat SFX Track
matching every cue in scripts/battle-video/timeline.mjs.
Output: /tmp/dai-chien-audio.wav
"""

import json
import math
import os
import subprocess
import wave
import numpy as np

SR = 48000
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_WAV = "/tmp/dai-chien-audio.wav"

# Load exact timeline JSON via Node
node_cmd = [
    "node",
    "--input-type=module",
    "-e",
    f"import * as tl from '{os.path.join(ROOT_DIR, 'timeline.mjs')}'; console.log(JSON.stringify({{ config: tl.VIDEO_CONFIG, events: tl.COMBAT_EVENTS }}));",
]
raw_json = subprocess.check_output(node_cmd, text=True)
data = json.loads(raw_json)
DURATION = float(data["config"]["duration"])
EVENTS = data["events"]

N = int(round(DURATION * SR))
audio = np.zeros((N, 2), dtype=np.float32)

rng = np.random.default_rng(20261214)
t_all = np.arange(N, dtype=np.float32) / SR


def add_stereo(sig_mono: np.ndarray, start_s: float, pan: float = 0.0, gain: float = 1.0):
    i0 = int(round(start_s * SR))
    if i0 >= N:
        return
    if i0 < 0:
        sig_mono = sig_mono[-i0:]
        i0 = 0
    i1 = min(N, i0 + len(sig_mono))
    L = i1 - i0
    if L <= 0:
        return
    p = max(-1.0, min(1.0, float(pan)))
    gl = math.cos((p + 1.0) * math.pi * 0.25) * gain
    gr = math.sin((p + 1.0) * math.pi * 0.25) * gain
    audio[i0:i1, 0] += sig_mono[:L] * gl
    audio[i0:i1, 1] += sig_mono[:L] * gr


def add_dual(sig_L: np.ndarray, sig_R: np.ndarray, start_s: float, gain: float = 1.0):
    i0 = int(round(start_s * SR))
    if i0 >= N:
        return
    i1 = min(N, i0 + len(sig_L))
    L = i1 - i0
    if L <= 0:
        return
    audio[i0:i1, 0] += sig_L[:L] * gain
    audio[i0:i1, 1] += sig_R[:L] * gain


def env_exp(dur: float, attack: float = 0.01, decay: float = 6.0) -> np.ndarray:
    n = int(round(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    att = np.minimum(1.0, t / max(1e-4, attack))
    dec = np.exp(-decay * np.maximum(0.0, t - attack))
    fade_end = np.minimum(1.0, (dur - t) / 0.02)
    return att * dec * np.maximum(0.0, fade_end)


def taiko(dur: float = 0.55, f0: float = 120.0, f1: float = 38.0) -> np.ndarray:
    n = int(round(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    freq = f1 + (f0 - f1) * np.exp(-16.0 * t)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    body = np.sin(phase) * env_exp(dur, 0.004, 6.5)
    click = rng.normal(0, 0.35, n).astype(np.float32) * env_exp(dur, 0.002, 28.0)
    return np.tanh(body * 1.4 + click)


def rich_pad(freqs, dur: float, attack: float = 0.28, release: float = 0.45):
    n = int(round(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    left = np.zeros(n, dtype=np.float32)
    right = np.zeros(n, dtype=np.float32)
    for idx, f in enumerate(freqs):
        # Rich detuned stereo pair per note
        det = 1.0 + 0.0035
        lfo = 1.0 + 0.0018 * np.sin(2.0 * np.pi * 4.5 * t + idx)
        sL = 0.5 * np.sin(2 * np.pi * f * lfo * t) + 0.28 * np.sin(4 * np.pi * f * det * t) + 0.14 * np.sin(6 * np.pi * f * t)
        sR = 0.5 * np.sin(2 * np.pi * (f / det) * lfo * t) + 0.28 * np.sin(4 * np.pi * f * t) + 0.14 * np.sin(6 * np.pi * f * t)
        left += sL
        right += sR
    att = np.minimum(1.0, t / max(1e-4, attack))
    rel = np.minimum(1.0, np.maximum(0.0, (dur - t) / max(1e-4, release)))
    env = (att * rel) / max(1, len(freqs))
    return left * env, right * env


# ============================================================
# 1. EPIC ORCHESTRAL / SYNTH WAR SOUNDTRACK (136 BPM -> beat=0.441176s)
# ============================================================
print("Synthesizing epic soundtrack...")
BEAT = 60.0 / 136.0
BAR = BEAT * 4.0

# Chord progression in D minor (frequencies in Hz)
CHORDS_INTRO = [
    [146.83, 220.00, 293.66, 349.23],  # Dm
    [116.54, 174.61, 233.08, 293.66],  # Bb
    [130.81, 196.00, 261.63, 329.63],  # C
    [110.00, 164.81, 220.00, 277.18],  # A
]
CHORDS_BATTLE = [
    [146.83, 220.00, 293.66, 349.23],  # Dm
    [155.56, 233.08, 311.13, 392.00],  # Gm / Eb color
    [116.54, 174.61, 233.08, 349.23],  # Bb
    [130.81, 196.00, 261.63, 329.63],  # C
]
CHORDS_CLIMAX = [
    [116.54, 174.61, 293.66, 466.16],  # Bbmaj7
    [130.81, 196.00, 329.63, 523.25],  # C
    [146.83, 220.00, 349.23, 587.33],  # Dm
    [146.83, 220.00, 369.99, 587.33],  # D major victory resolution!
]

t_bar = 0.0
bar_idx = 0
while t_bar < DURATION - 0.5:
    if t_bar < 6.0:
        chord = CHORDS_INTRO[bar_idx % 4]
        intensity = 0.72
    elif t_bar < 40.5:
        chord = CHORDS_BATTLE[bar_idx % 4]
        intensity = 0.85
    elif t_bar < 72.5:
        chord = CHORDS_CLIMAX[bar_idx % 4]
        intensity = 0.96
    else:
        chord = CHORDS_CLIMAX[3]  # D major triumphant finish!
        intensity = 0.88

    # Lush string/brass chord pad per bar
    pL, pR = rich_pad(chord, min(BAR + 0.15, DURATION - t_bar), 0.22, 0.35)
    add_dual(pL, pR, t_bar, gain=0.22 * intensity)

    # Sub-bass pulse on root
    root = chord[0] * 0.5
    sub_n = int(round(min(BAR, DURATION - t_bar) * SR))
    st = np.arange(sub_n, dtype=np.float32) / SR
    pulse = 0.65 + 0.35 * np.sin(2 * np.pi * (st / BEAT) * 2.0)
    sub_sig = np.sin(2 * np.pi * root * st) * pulse * np.minimum(1.0, st / 0.03) * np.minimum(1.0, np.maximum(0.0, (BAR - st) / 0.08))
    add_stereo(sub_sig, t_bar, pan=0.0, gain=0.18 * intensity)

    # War drums & staccato rhythm (every beat & offbeat during battle)
    if t_bar >= 5.5 and t_bar < 74.0:
        add_stereo(taiko(0.45, 115, 36), t_bar, pan=-0.1, gain=0.40 * intensity)
        add_stereo(taiko(0.28, 150, 52), t_bar + BEAT * 1.5, pan=0.2, gain=0.25 * intensity)
        add_stereo(taiko(0.40, 122, 38), t_bar + BEAT * 2.0, pan=0.1, gain=0.35 * intensity)
        add_stereo(taiko(0.24, 165, 58), t_bar + BEAT * 3.0, pan=-0.22, gain=0.26 * intensity)
        add_stereo(taiko(0.22, 180, 62), t_bar + BEAT * 3.5, pan=0.25, gain=0.28 * intensity)
    elif t_bar < 5.5:
        add_stereo(taiko(0.6, 95, 32), t_bar, pan=0.0, gain=0.34)
    else:
        add_stereo(taiko(0.8, 92, 30), t_bar, pan=0.0, gain=0.45)

    # High heroic arpeggio plucks in Act III & IV
    if 40.5 <= t_bar < 73.5:
        for step in range(8):
            st_t = t_bar + step * (BEAT * 0.5)
            if st_t >= DURATION:
                break
            f = chord[step % len(chord)] * 2.0
            n_p = int(round(0.28 * SR))
            tt = np.arange(n_p, dtype=np.float32) / SR
            pluck = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(4 * np.pi * f * tt)) * env_exp(0.28, 0.005, 11.0)
            add_stereo(pluck, st_t, pan=(-0.35 if step % 2 == 0 else 0.35), gain=0.12)

    t_bar += BAR
    bar_idx += 1

# ============================================================
# 2. SYNCED COMBAT SFX LAYER
# ============================================================
print("Adding frame-synced combat SFX cues...")


def sfx_whoosh(dur=0.45, f_center=900.0):
    n = int(round(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.normal(0, 1.0, n).astype(np.float32)
    # Swept bandpass approximation using ring modulation
    sweep = np.sin(2 * np.pi * (f_center * (0.4 + 0.9 * t / dur)) * t)
    env = np.sin(np.pi * t / dur) ** 1.4
    return (noise * 0.35 + sweep * 0.3) * env


def sfx_arpeggio(notes, step_dt=0.075, dur=0.55):
    total_n = int(round((len(notes) * step_dt + dur) * SR))
    out = np.zeros(total_n, dtype=np.float32)
    for i, f in enumerate(notes):
        off = int(round(i * step_dt * SR))
        nn = int(round(dur * SR))
        t = np.arange(nn, dtype=np.float32) / SR
        tone = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t)) * env_exp(dur, 0.006, 7.5)
        out[off:off + nn] += tone
    return out / max(1, len(notes) * 0.45)


def sfx_cutin():
    # Sharp anime katana chime + deep impact
    dur = 0.8
    n = int(round(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    chime = (np.sin(2 * np.pi * 1174.66 * t) + 0.7 * np.sin(2 * np.pi * 1760.0 * t)) * env_exp(dur, 0.004, 6.0)
    thud = taiko(dur, 140, 34)
    return chime * 0.45 + thud * 0.75


for ev in EVENTS:
    sfx = ev.get("sfx")
    if not sfx:
        continue
    ts = float(ev["start"])
    pan = float(ev.get("pan", 0.0))

    if sfx == "horn_intro":
        L, R = rich_pad([73.42, 110.0, 146.83, 220.0], 2.2, 0.35, 0.8)
        add_dual(L, R, ts, gain=0.45)
        add_stereo(taiko(0.9, 100, 30), ts + 0.6, 0.0, 0.6)
    elif sfx == "awaken":
        add_stereo(sfx_arpeggio([587.33, 739.99, 880.0, 1174.66, 1479.98], 0.06, 0.6), ts, pan, 0.42)
        add_stereo(taiko(0.45, 130, 42), ts, pan, 0.38)
    elif sfx in ("harp_buff", "heal_chime"):
        add_stereo(sfx_arpeggio([587.33, 659.25, 880.0, 1046.5, 1318.5], 0.07, 0.55), ts, pan, 0.44)
    elif sfx == "shield":
        n = int(round(0.65 * SR))
        t = np.arange(n, dtype=np.float32) / SR
        bell = (np.sin(2 * np.pi * 440 * t) + 0.6 * np.sin(2 * np.pi * 660 * t) + 0.4 * np.sin(2 * np.pi * 880 * t)) * env_exp(0.65, 0.01, 5.5)
        add_stereo(bell + taiko(0.65, 110, 45) * 0.5, ts, pan, 0.42)
    elif sfx in ("sand_slash", "fire_dash", "wind_storm", "arrow_volley"):
        add_stereo(sfx_whoosh(0.42, 1100), ts, pan, 0.46)
        add_stereo(sfx_whoosh(0.35, 1600), ts + 0.18, pan * -0.5, 0.36)
        add_stereo(taiko(0.35, 150, 48), ts + 0.12, pan, 0.45)
    elif sfx in ("heavy_slam", "wukong_boom"):
        gain = 0.72 if sfx == "wukong_boom" else 0.56
        add_stereo(taiko(0.85, 165, 28), ts + 0.25, pan, gain)
        add_stereo(sfx_whoosh(0.5, 500), ts + 0.25, pan, 0.4)
    elif sfx == "lifesteal":
        n = int(round(0.9 * SR))
        t = np.arange(n, dtype=np.float32) / SR
        f_sweep = 480.0 - 240.0 * np.sin(np.pi * t / 0.9)
        drain = np.sin(2 * np.pi * np.cumsum(f_sweep) / SR) * env_exp(0.9, 0.05, 3.0)
        add_stereo(drain, ts, pan, 0.42)
    elif sfx.startswith("cutin_"):
        add_stereo(sfx_cutin(), ts, pan, 0.52)
    elif sfx == "ice_shatter":
        n = int(round(0.85 * SR))
        t = np.arange(n, dtype=np.float32) / SR
        shimmer = (np.sin(2 * np.pi * 2349 * t) + 0.8 * np.sin(2 * np.pi * 3136 * t) + 0.6 * np.sin(2 * np.pi * 4186 * t)) * env_exp(0.85, 0.003, 7.0)
        crackle = rng.normal(0, 0.28, n).astype(np.float32) * env_exp(0.85, 0.005, 9.0)
        add_stereo(shimmer * 0.45 + crackle + taiko(0.85, 120, 40) * 0.5, ts, pan, 0.48)
    elif sfx == "fire_dragon":
        add_stereo(sfx_whoosh(0.9, 420), ts, pan, 0.52)
        add_stereo(taiko(0.7, 130, 32), ts + 0.35, pan, 0.55)
        add_stereo(taiko(0.55, 145, 34), ts + 0.75, pan, 0.50)
    elif sfx == "drum_heal":
        add_stereo(taiko(0.45, 95, 35), ts, pan, 0.48)
        add_stereo(taiko(0.45, 95, 35), ts + 0.22, pan, 0.44)
        add_stereo(sfx_arpeggio([587.33, 783.99, 1046.5], 0.08, 0.5), ts + 0.1, pan, 0.36)
    elif sfx in ("nature_arrive", "horde_arrive", "league_arrive"):
        L, R = rich_pad([146.83, 220.0, 293.66], 1.1, 0.08, 0.5)
        add_dual(L, R, ts, gain=0.45)
        add_stereo(taiko(0.6, 125, 34), ts, pan, 0.52)
    elif sfx == "root_snare":
        add_stereo(taiko(0.4, 150, 52), ts, pan, 0.46)
        add_stereo(sfx_whoosh(0.45, 650), ts + 0.05, pan, 0.36)
    elif sfx == "lotus_charm":
        add_stereo(sfx_arpeggio([783.99, 987.77, 1174.66, 1567.98], 0.07, 0.6), ts, pan, 0.42)
    elif sfx == "tsunami":
        n = int(round(1.9 * SR))
        t = np.arange(n, dtype=np.float32) / SR
        surf = rng.normal(0, 0.5, n).astype(np.float32) * (np.sin(np.pi * t / 1.9) ** 0.9)
        add_stereo(surf * 0.55 + taiko(1.9, 120, 30) * 0.55, ts + 0.2, pan, 0.56)
    elif sfx == "resurrect":
        # Radiant golden revival chord + soaring arpeggio!
        L, R = rich_pad([293.66, 369.99, 440.0, 587.33], 2.2, 0.15, 0.9)
        add_dual(L, R, ts, gain=0.52)
        add_stereo(sfx_arpeggio([587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0], 0.075, 0.8), ts + 0.1, pan, 0.48)
    elif sfx == "gears_overdrive":
        for k in range(6):
            add_stereo(sfx_arpeggio([880.0 + k * 90], 0.02, 0.12), ts + k * 0.09, pan, 0.32)
    elif sfx == "tri_climax":
        # Massive beam collision turbine + supernova drop!
        n = int(round(2.4 * SR))
        t = np.arange(n, dtype=np.float32) / SR
        rise = np.sin(2 * np.pi * np.cumsum(140.0 + 520.0 * (t / 2.4)) / SR) * np.minimum(1.0, t / 0.2) * np.exp(-0.5 * np.maximum(0, t - 1.5))
        add_stereo(rise, ts, 0.0, 0.45)
        add_stereo(taiko(1.2, 160, 26), ts + 1.55, 0.0, 0.78)
        L, R = rich_pad([146.83, 220.0, 293.66, 440.0], 2.5, 0.2, 1.0)
        add_dual(L, R, ts + 1.55, gain=0.52)

# Gentle master fade in/out + soft tanh limiting to -1dBFS
fade_in = np.minimum(1.0, t_all / 0.35)[:, None]
fade_out = np.minimum(1.0, np.maximum(0.0, (DURATION - t_all) / 1.5))[:, None]
audio = audio * fade_in * fade_out

peak = float(np.max(np.abs(audio)))
if peak > 0:
    audio = np.tanh(audio / max(1.0, peak * 0.78)) * 0.89

pcm16 = np.clip(audio * 32767.0, -32768, 32767).astype("<i2")
with wave.open(OUT_WAV, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm16.tobytes())

print(f"Generated {OUT_WAV}: {DURATION}s stereo 48kHz ({os.path.getsize(OUT_WAV)/1e6:.2f} MB)")
