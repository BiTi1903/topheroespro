# Original score for the 48-second Elder Tree film
import ctypes as ct
from ctypes import c_void_p as P, c_int as I, c_double as D, c_char_p as S
from ctypes.util import find_library
import numpy as np
from scipy.io import wavfile
import os

F = 44100
DURATION = 48


def frame(t):
    return round(F * t)


N = DURATION * F
lib = ct.CDLL(find_library("fluidsynth"))


def fn(name, types=[], ret=I):
    f = getattr(lib, name)
    f.restype = ret
    f.argtypes = types
    return f


settings = fn("new_fluid_settings", [], P)()
setnum = fn("fluid_settings_setnum", [P, S, D])
setnum(settings, b"synth.sample-rate", F)
setnum(settings, b"synth.gain", 0.31)
synth = fn("new_fluid_synth", [P], P)(settings)
font = os.getenv("GM_FONT", "/usr/share/sounds/sf2/TimGM6mb.sf2")
sfid = fn("fluid_synth_sfload", [P, S, I])(synth, os.fsencode(font), 1)
assert sfid >= 0
write = fn("fluid_synth_write_float", [P, I, P, I, I, P, I, I])
select = fn("fluid_synth_program_select", [P, I, I, I, I])
cc = fn("fluid_synth_cc", [P, I, I, I])
play = fn("fluid_synth_noteon", [P, I, I, I])
release = fn("fluid_synth_noteoff", [P, I, I])
for ch, (program, pan, level) in enumerate(
    [
        (48, 38, 97),
        (49, 95, 103),
        (60, 57, 109),
        (42, 88, 124),
        (46, 34, 114),
        (52, 69, 89),
        (47, 61, 107),
        (73, 70, 109),
        (9, 82, 88),
        (0, 64, 99),
        (45, 98, 109),
        (56, 77, 85),
        (105, 52, 114),
        (40, 37, 98),
        (116, 56, 106),
        (53, 84, 112),
    ]
):
    select(synth, ch, sfid, 128 if ch == 9 else 0, program)
    cc(synth, ch, 10, pan)
    cc(synth, ch, 7, level)
    cc(synth, ch, 91, 57)
ev = []
rng = np.random.default_rng(12471)


def note(c, u, p, t, v):
    at = max(0, frame(u))
    ev.append((at, c, p, int(np.clip(v + rng.uniform(-3, 4), 1, 126))))
    ev.append((frame(u + t), c, p, 0))


# 120 bpm, from woodwinds and harp into a brass ostinato and a major reprise
chords = [
    (50, 57, 65),
    (46, 53, 62),
    (41, 48, 60),
    (48, 55, 64),
    (50, 57, 65),
    (43, 50, 58),
    (45, 52, 61),
    (50, 57, 65),
    (46, 53, 62),
    (48, 55, 64),
    (43, 50, 58),
    (46, 53, 62),
    (45, 52, 61),
    (45, 52, 61),
    (50, 57, 65),
    (46, 53, 62),
    (41, 48, 57),
    (48, 55, 64),
    (46, 53, 62),
    (48, 55, 64),
    (50, 57, 65),
    (46, 53, 62),
    (48, 55, 64),
    (41, 48, 57),
]
melody = [
    [74, 0, 81, 0],
    [77, 76, 74, 0],
    [72, 77, 81, 84],
    [83, 79, 76, 72],
    [74, 0, 0, 0],
    [67, 0, 70, 69],
    [69, 0, 0, 73],
    [74, 69, 65, 0],
    [70, 0, 77, 74],
    [72, 76, 79, 0],
    [62, 0, 67, 70],
    [70, 74, 77, 0],
    [76, 73, 69, 0],
    [69, 73, 76, 81],
    [74, 0, 0, 0],
    [70, 0, 74, 77],
    [81, 0, 84, 0],
    [79, 76, 72, 0],
    [70, 74, 77, 81],
    [79, 0, 76, 72],
    [74, 0, 81, 0],
    [82, 81, 77, 74],
    [76, 79, 84, 0],
    [81, 0, 0, 0],
]
for bar, (root, fifth, third) in enumerate(chords):
    at = bar * 2
    fight = 5 <= bar < 15
    end = bar >= 18
    for j, p in enumerate([root, fifth, third]):
        note(0 if fight or end else 1, at, p + 12, 1.94, 66 if fight else 58)
        if end or bar in [0, 16, 17]:
            note(5, at, p + 12, 1.9, 56)
        if end:
            note(2, at, p, 1.9, 77)
    pitches = [root, fifth, third, root + 24, fifth + 12, third, fifth, third]
    for j, pitch in enumerate(pitches):
        if fight:
            note(
                3,
                at + j * 0.25,
                (root if j % 4 in (0, 1) else fifth) - 12,
                0.208,
                97 if j % 2 == 0 else 68,
            )
            note(0, at + j * 0.25, pitch, 0.19, 87 if j % 3 == 0 else 65)
        else:
            note(4, at + j * 0.25, pitch + 12, 1.03, 68 - j * 2)
    if not fight:
        note(3, at, root - 12, 1.92, 74)
    for j, p in enumerate(melody[bar]):
        if p:
            duration = next((k for k in range(j + 1, 4) if melody[bar][k]), 4) - j
            note(
                2 if fight else 7,
                at + j * 0.5,
                p - 12 if fight else p,
                duration * 0.5 - 0.03,
                84 if fight else 65,
            )
            if end:
                note(13, at + j * 0.5, p, duration * 0.5, 72)
    if fight or (end and bar < 23):
        for beat in ([0, 0.75, 1, 1.5, 1.75] if fight else [0, 1, 1.75]):
            note(6, at + beat, root - 12 if beat == 0 else fifth - 12, 0.46, 99 if beat % 1 == 0 else 73)
            note(9, at + beat, 36 if beat % 1 == 0 else 45, 0.18, 108 if beat % 1 == 0 else 66)
        for beat in [0.5, 1.5]:
            note(9, at + beat, 38, 0.26, 67 if fight else 43)
    if bar in [2, 5, 10, 14, 16, 18, 21, 23]:
        note(9, at, 49, 1.9, 76)
for at in [0.86, 4.64, 16.65, 29.56, 32.32, 35.22, 41.32, 45.88]:
    for i, p in enumerate([62, 69, 74, 77, 81, 86, 89, 93]):
        note(4, at + 0.077 * i, p, 1.46, 85)
        note(8, at + 0.078 * i, p + 12 if i < 5 else p, 1.22, 66)
sound = np.zeros((N, 2), dtype="float32")
pos = 0
for idx, c, p, v in sorted(ev + [(N, 0, 0, 0)]):
    if idx > pos:
        location = sound.ctypes.data + pos * 8
        write(synth, min(idx, N) - pos, location, 0, 2, location, 1, 2)
        pos = idx
    if idx >= N:
        break
    if v == 0:
        release(synth, c, p)
    else:
        play(synth, c, p, v)
print("rms", sound.std(), "peak", np.abs(sound).max())

# Stereo foley, moving air, fire and crystal overtones.
from scipy.signal import butter, sosfilt

fx = np.zeros_like(sound)


def emit(at, data, pan=0):
    start = frame(at)
    data = data[: max(0, N - start)]
    if not len(data):
        return
    pan = np.broadcast_to(pan, (len(data),)) if np.isscalar(pan) else pan[: len(data)]
    for side in [0, 1]:
        fx[start : start + len(data), side] += data * np.sqrt(0.5 + (side - 0.5) * pan)


def noise(t, lo, hi):
    v = sosfilt(butter(2, [lo, hi], fs=F, btype="band", output="sos"), rng.normal(size=t.shape))
    return v / max(0.001, v.std())


def time(d):
    return np.arange(frame(d)) / F


def ring(at, f, gain=0.11, pan=0, d=0.92):
    t = time(d)
    y = sum(
        np.sin(2 * np.pi * t * f * k) * a * np.exp(-t / d * b)
        for k, a, b in [(1, 1, 5), (2.011, 0.42, 9), (3.72, 0.22, 14)]
    )
    emit(at, gain * y * (1 - np.exp(-610 * t)), pan)


def rush(at, d, gain, pan=1, high=900):
    t = time(d)
    w = t / d
    y = noise(t, 90, high) * 0.73 + noise(t, high, high * 4) * w**3 * 0.52
    emit(at, y * gain * np.sin(np.pi * w) ** 2, pan * (w * 1.7 - 0.85))


def hit(at, gain, pitch=49, d=1):
    t = time(d)
    y = np.sin(2 * np.pi * (pitch * t + 3.2 * (1 - np.exp(-53 * t)))) * np.exp(-6 * t / d)
    y += noise(t, 65, 430) * 0.57 * np.exp(-9 * t / d) + noise(t, 490, 7900) * 0.53 * np.exp(-34 * t / d)
    emit(at, gain * y * (1 - np.exp(-1450 * t)))


for pan in [-0.83, 0.83]:
    for at, d, gain in [(0, 12, 0.014), (14, 9, 0.009), (29, 18.6, 0.014)]:
        t = time(d)
        emit(at, noise(t, 130, 1640) * gain * np.sin(t * np.pi / d) ** 2, pan)
for at in [5.15, 5.55, 7.46, 8.11, 30.53, 31.3, 36.52, 38.4]:
    t = time(0.24)
    emit(
        at,
        0.05
        * np.sin(2 * np.pi * (1790 * t + 2100 * t * t + 4 * np.sin(23 * t)))
        * np.sin(np.pi * t / 0.24) ** 2,
        rng.uniform(-0.8, 0.8),
    )
for at in [
    0.86,
    1.55,
    1.86,
    4.99,
    14.64,
    17.97,
    22.52,
    23.15,
    25.92,
    26.52,
    27.15,
    29.75,
    32.35,
    35.5,
    39.48,
    41.65,
]:
    rush(at - 0.44, 0.84, 0.13 if at < 20 else 0.18, 1 if at not in (22.52, 23.15) else -1)
for a, b in [(1, 10.68), (22.35, 23.28), (28.44, 31.84), (35.61, 40.53)]:
    for at in np.arange(a, b, 0.305):
        for j in range(3):
            hit(at + 0.085 * j, 0.13 - j * 0.027, 115 if 6 < at < 9 or at > 35 else 82, 0.118)
for at in [10.43, 11.72, 12.43, 20.15, 22.29]:
    t = time(0.93)
    y = noise(t, 85, 381) * (1 + np.sin(97 * t + 1.8 * np.sin(14 * t))) * np.sin(np.pi * t / 0.93) ** 1.6
    emit(at, y * (0.13 if at > 19 else 0.086), 0.47)
for i in range(117):
    at = rng.uniform(13.25, 16.44)
    hit(at, rng.uniform(0.014, 0.072), rng.uniform(76, 510), rng.uniform(0.026, 0.11))
for at, power in [
    (15.18, 0.78),
    (18.54, 0.53),
    (21, 0.89),
    (23.39, 0.74),
    (27.31, 1.05),
    (29.85, 0.34),
    (32.31, 0.37),
    (35.49, 0.45),
    (41.64, 0.82),
]:
    hit(at, power, 47, 1.28)
    rush(at - 0.085, 0.6, 0.17)
for at in (23.39, 27.31, 32.31):
    for f in (291, 705, 1123, 1766):
        ring(at, f, 0.11)
for at, dur, count in [
    (0.52, 3, 15),
    (16.5, 1, 15),
    (18.43, 0.82, 30),
    (32.55, 2.38, 36),
    (41.52, 5.24, 42),
]:
    for i in range(count):
        ring(
            at + dur * (i / count) ** 1.66,
            rng.choice([587, 880, 1175, 1397, 1760, 2093, 2349, 2794]),
            rng.uniform(0.036, 0.095),
            rng.uniform(-0.8, 0.8),
        )
for at in [33.28, 34.12, 35.06, 39.8, 40.69, 41.51]:
    hit(at, 0.32, 67, 0.47)
    hit(at + 0.145, 0.21, 75, 0.28)
for d in [0.049, 0.092, 0.162, 0.267]:
    k = frame(d)
    fx[k:] += fx[:-k, ::-1] * (0.19 * np.exp(-d * 4))
mix = sound * 0.117 / max(sound.std(), 0.001) + fx * 0.088 / max(fx.std(), 0.001)
mix[: frame(0.4)] *= np.linspace(0, 1, frame(0.4))[:, None]
mix[-frame(1.28) :] *= np.linspace(1, 0, frame(1.28))[:, None]
wavfile.write("score.wav", F, (np.tanh(mix * 1.21) * 30300).astype(np.int16))
