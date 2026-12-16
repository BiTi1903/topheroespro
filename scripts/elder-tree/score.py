# Original score for the 60-second Elder Tree film
import ctypes as ct
from ctypes import c_void_p as P, c_int as I, c_double as D, c_char_p as S
from ctypes.util import find_library
import numpy as np
from scipy.io import wavfile
import os

F = 44100
DURATION = 60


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
# A four-beat break at the second bridge, then a six-bar extension for the arena.
chords[10:10] = [(46, 53, 62), (41, 48, 57), (48, 55, 64), (50, 57, 65), (43, 50, 58), (45, 52, 61)]
melody[10:10] = [
    [74, 77, 81, 84],
    [81, 79, 77, 74],
    [72, 76, 79, 81],
    [74, 0, 62, 0],
    [67, 70, 74, 77],
    [76, 0, 73, 69],
]
for bar, (root, fifth, third) in enumerate(chords):
    at = bar * 2
    fight = 5 <= bar < 21 and bar not in (10, 11)
    end = bar >= 24
    for j, p in enumerate([root, fifth, third]):
        note(0 if fight or end else 1, at, p + 12, 1.94, 66 if fight else 58)
        if end or bar in [0, 22, 23]:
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
    if fight or (end and bar < 29):
        for beat in ([0, 0.75, 1, 1.5, 1.75] if fight else [0, 1, 1.75]):
            note(6, at + beat, root - 12 if beat == 0 else fifth - 12, 0.46, 99 if beat % 1 == 0 else 73)
            note(9, at + beat, 36 if beat % 1 == 0 else 45, 0.18, 108 if beat % 1 == 0 else 66)
        for beat in [0.5, 1.5]:
            note(9, at + beat, 38, 0.26, 67 if fight else 43)
    if bar in [2, 5, 10, 13, 17, 20, 22, 24, 27, 29]:
        note(9, at, 49, 1.9, 76)
for at in [0.75, 4.3, 14.52, 22.31, 37.64, 41.13, 44.32, 47.22, 53.32, 57.88]:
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


def growl(at, duration, gain, low, pan):
    t = time(duration)
    u = t / duration
    base = low * t + 5.3 * np.sin(u * np.pi) + 0.21 * np.sin(98 * t)
    vocal = sum(np.sin(2 * np.pi * base * j) / (1 + j * 0.34) for j in range(1, 8))
    breath = noise(t, 135, 730) * (1 + 0.42 * np.sin(73 * t))
    emit(at, (vocal + 0.72 * breath) * gain * np.sin(np.pi * u) ** 1.32, pan)


# Panned water at the two bridges, wind and morning birds.
for pan in [-0.83, 0.83]:
    for at, d, gain in [(0, 12, 0.014), (18.4, 8.5, 0.013), (40, 19.6, 0.014)]:
        t = time(d)
        emit(at, noise(t, 130, 1640) * gain * np.sin(t * np.pi / d) ** 2, pan)
    for at, d in [(4.33, 4.6), (20.52, 4.05), (47.53, 3.92)]:
        t = time(d)
        emit(
            at,
            (0.019 * noise(t, 210, 1349) + 0.012 * noise(t, 2261, 7700)) * np.sin(t * np.pi / d) ** 2,
            pan,
        )
for at in [4.52, 4.72, 6.14, 7.31, 20.78, 22.54, 48.51, 49.36]:
    t = time(0.237)
    emit(
        at,
        0.034
        * np.sin(2 * np.pi * (1790 * t + 2100 * t * t + 4 * np.sin(23 * t)))
        * np.sin(np.pi * t / 0.237) ** 2,
        rng.uniform(-0.83, 0.83),
    )
for at in [
    0.74,
    1.58,
    2.06,
    4.4,
    8.97,
    11.09,
    14.57,
    17.14,
    18.277,
    20.03,
    22.31,
    25.77,
    28.998,
    33.75,
    34.31,
    38.34,
    39.09,
    44.32,
    47.5,
    51.44,
    53.59,
]:
    rush(at - 0.385, 0.751, 0.115 if at < 20 else 0.167, -1 if at in (17.14, 25.77, 28.998, 34.31) else 1)
for a, b in [(0.71, 10.12), (18.99, 25.77), (31.08, 32.21), (41.19, 43.57), (47.58, 52.17)]:
    for at in np.arange(a, b, 0.269):
        for j in range(3):
            hit(
                at + 0.078 * j,
                0.101 - 0.023 * j,
                124 if 5.72 < at < 8 or 21.2 < at < 24 or at > 47 else 81,
                0.108,
            )
for at in [9.16, 10.06, 11.845, 13.17, 16.535, 28.36, 31.26]:
    growl(at, 0.59, 0.122, 91, 0.48)
for at in [26.53, 28.28, 33.56, 39.41]:
    growl(at, 1.06, 0.183, 49, 0.25)
for at in [11.91, 12.773, 13.447, 30.067, 30.18, 35.94, 36.13]:
    rush(at - 0.088, 0.604, 0.155, 1, 1460)
    for j in range(19):
        hit(
            at + rng.uniform(0.016, 0.66),
            rng.uniform(0.022, 0.071),
            rng.uniform(76, 510),
            rng.uniform(0.026, 0.11),
        )
for at in [
    10.499,
    11.185,
    12.546,
    13.344,
    14.026,
    15.965,
    17.263,
    18.574,
    26.445,
    29.237,
    30.452,
    30.694,
    32.014,
    32.457,
    34.55,
    36.382,
    36.514,
    36.646,
    37.147,
    37.25,
    37.36,
    39.368,
    40.136,
    41.598,
    44.343,
    47.5,
    53.62,
]:
    heavy = at in [18.574, 26.445, 29.237, 34.55, 39.368, 53.62]
    hit(at, 1.031 if heavy else 0.557, 43 if heavy else 74, 1.264 if heavy else 0.493)
    rush(at - 0.092, 0.59 if heavy else 0.328, 0.145)
    if heavy:
        for j in range(6):
            hit(at + rng.uniform(0.11, 0.54), 0.146, rng.uniform(86, 329), 0.118)
for at in [10.499, 11.185, 17.263, 18.574, 29.237, 32.457, 39.368, 44.34]:
    for f in [291, 705, 1123, 1766]:
        ring(at, f, 0.114)
for at, d, count in [
    (0.51, 2.46, 15),
    (14.64, 0.53, 12),
    (15.96, 0.81, 21),
    (31.74, 0.69, 19),
    (37.17, 1.22, 24),
    (40.68, 0.91, 11),
    (44.55, 2.38, 36),
    (53.52, 5.24, 42),
]:
    for i in range(count):
        ring(
            at + d * (i / count) ** 1.66,
            rng.choice([587, 880, 1175, 1397, 1760, 2093, 2349, 2794]),
            rng.uniform(0.036, 0.094),
            rng.uniform(-0.79, 0.79),
        )
for at in [45.28, 46.12, 47.06, 51.8, 52.69, 53.51]:
    hit(at, 0.32, 67, 0.47)
    hit(at + 0.145, 0.21, 75, 0.28)
# Match the plates, wing beats, star release, fire vortex and the gold crests.
for at in [10.091, 16.942, 28.321]:
    for j in range(3):
        ring(at + 0.034 * j, [587, 880, 1175][j], 0.058, 0.18 * (j - 1), 0.45)
for at in [13.397, 13.656, 13.839]:
    rush(at, 0.261, 0.125, 1, 2500)
for at in [14.447, 35.767]:
    for j, freq in enumerate([659, 988, 1175, 1480, 1976]):
        ring(at + j * 0.098, freq, 0.089, 0.29 * np.cos(j * 2.4), 0.62)
for j in range(3):
    rush(30.61 + 0.259 * j, 0.64, 0.117, (-1) ** j, 1195 + j * 270)
for at in [37.75, 38.128, 38.39]:
    rush(at, 0.485, 0.087)
    ring(at, 587 if at < 38 else 1175, 0.093)
for j in range(4):
    hit(39.368 + j * 0.082, 0.175 - j * 0.023, 128 + 23 * j, 0.414)

# Sync the onset, grit and decay with the actual contacts in combat.h.
for at, length in [(10.499, .316), (17.263, .413), (29.237, .531)]:
    t = time(length)
    grit = noise(t, 214, 2031) * (.83 + .17 * np.sin(73 * t)) + .27 * noise(t, 2310, 5270)
    envelope = (1 - t / length) ** 1.36 * (1 - np.exp(-116 * t))
    emit(at, .231 * grit * envelope, .13 - .57 * t / length)
    ring(at + .009, 381, .121, .08, .36)
    ring(at + .024, 1544, .074, .02, .271)
for at in [11.185, 12.546, 14.026, 15.965, 18.574, 30.452, 32.014]:
    hit(at + .569, .192, 106, .19)
    hit(at + .769, .088, 148, .113)
    t = time(.283)
    emit(at + .573, noise(t, 220, 1030) * np.exp(-14 * t) * .141, .422)
for at in [26.445, 34.55, 39.368, 40.136]:
    t = time(.648)
    rumble = noise(t, 44, 108) * np.exp(-5.4 * t)
    snap = noise(t, 380, 3055) * np.exp(-27 * t)
    emit(at, (.31 * rumble + .38 * snap) * (1 - np.exp(-531 * t)), .17)
    for j in range(19):
        length = rng.uniform(.029, .106)
        t = time(length)
        chip = noise(t, 964, 4987) * .354 + .632 * noise(t, 231, 1120)
        click = chip * np.exp(-8 * t / length) * rng.uniform(.109, .336)
        pan = rng.uniform(-.71, .881)
        land = rng.uniform(.194, .659)
        emit(at + land, click, pan)
        emit(at + 1.41 * land, click * .4, pan)
for at in [12.546, 14.026, 30.694, 36.382]:
    t = time(.685)
    emit(at, noise(t, 133, 854) * .129 * np.exp(-4.31 * t), .31)
    for i in range(17):
        t = time(.056)
        emit(at + rng.uniform(.012, .562), noise(t, 1222, 6011) * .124 * np.exp(-153 * t), .391)
for at in [15.965, 32.014, 37.226]:
    for i in range(5):
        ring(at + i * .031, 1861 + i * 283, .056, .081 + i * .073, .248)

for d in [0.049, 0.092, 0.162, 0.267]:
    k = frame(d)
    fx[k:] += fx[:-k, ::-1] * (0.19 * np.exp(-d * 4))
mix = sound * 0.117 / max(sound.std(), 0.001) + fx * 0.088 / max(fx.std(), 0.001)
mix[: frame(0.4)] *= np.linspace(0, 1, frame(0.4))[:, None]
mix[-frame(1.28) :] *= np.linspace(1, 0, frame(1.28))[:, None]
wavfile.write("score.wav", F, (np.tanh(mix * 1.21) * 30300).astype(np.int16))
