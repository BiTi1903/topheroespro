# Original score. Each duel has 27 beats at 129.6 BPM.
import ctypes as ct
from ctypes import c_void_p as P, c_int as I, c_double as D, c_char_p as S
from ctypes.util import find_library
import numpy as np
from scipy.io import wavfile
import os

from timing import F, DURATION, frame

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


def stack(c, u, ns, t, v):
    for i, p in enumerate(ns):
        note(c, u + i * 0.012, p, t - 0.013 * i, v)


def roll(u, n):
    for i in range(n):
        note(9, u + i * 0.0625, 38, 0.046, 36 + i * 40 / n)


for i, p in enumerate([50, 57, 62, 65, 69, 74, 77, 81]):
    note(4, 0.02 + i * 0.176, p, 1.83, 96)
    if i > 2:
        note(8, 0.02 + i * 0.176, p + 12, 1.7, 55)
stack(1, 0, [38, 45, 53, 57, 62], 3.29, 90)
stack(5, 0.17, [50, 57, 65], 3.1, 69)
for i, p in enumerate([62, 65, 69, 73]):
    note(2, 0.47 + i * 0.716, p, 0.69, 82)
roll(2.75, 12)
Dmin = (38, 45, 53, 57, 62)
Bb = (34, 41, 50, 53, 58)
A = (33, 40, 52, 57, 61)
C = (36, 43, 52, 55, 60)
Gm = (31, 38, 50, 55, 58)
Fmaj = (29, 36, 48, 53, 57)
for stage, start in enumerate([3.5, 17, 30.5, 44, 57.5]):
    chords = [
        [Dmin, Bb, C, A, Dmin, Gm, A],
        [Dmin, Fmaj, C, Gm, Bb, C, A],
        [Gm, Bb, Dmin, A, Gm, Bb, C],
        [Dmin, C, Bb, A, Gm, Bb, A],
        [Dmin, Bb, C, Dmin, Bb, C, A],
    ][stage]
    for bar, ch in enumerate(chords):
        if stage == 4 and bar in (1, 2, 6):
            continue
        a = start + 2 * bar
        dur = 1.42 if bar == 6 else 1.93
        soft = stage == 4 and bar in [3, 4]
        stack(1, a, ch[:2], dur, 101)
        stack(0, a, ch[2:], dur, 76 if soft else 86)
        if stage == 2 or soft or stage == 3 and bar >= 4 or stage == 4:
            stack(5, a, [ch[1] + 12, ch[4]], dur, 75 if soft else 63)
        for i in range(6 if bar == 6 else 8):
            v = a + i * 0.25
            index = [0, 1, 0, 2, 0, 1, 2, 1][i]
            if not soft:
                note(3, v, ch[index] + 12, 0.17, 98 if i % 3 == 0 else 76)
                note(10, v + 0.007, ch[index] + 24, 0.18, 86 if i % 3 == 0 else 73)
                if i in [0, 3, 6]:
                    note(6, v, ch[i % 2], 0.44, 101 if i == 0 else 82)
                if i in [2, 6] and stage != 2:
                    note(9, v, 40, 0.21, 69)
                if i % 2 and stage >= 1:
                    note(9, v, 42, 0.088, 49)
            if stage in (1, 2) or soft or i in (0, 4):
                note(4, v, ch[[2, 4, 3, 2, 1, 2, 3, 4][i]] + 12, 0.39, 84 if i % 2 == 0 else 65)
        if bar == 0:
            lead = [69, 62, 58, 74, 74][stage]
            note([2, 7, 13, 2, 2][stage], a, lead, 1.26, 91)
        if bar == 0 or bar == 4 and not soft:
            note(9, a, 49, 1.03, 73)
    if stage != 4:
        roll(start + 13, 8)

# The pulse below is an eighth note. Each theme has two voices, one
# answering the other. Rests leave room for the contact sounds.
def theme(start, instrument, answer, phrase, accents, velocity=98):
    for beat, length, pitch in phrase:
        note(instrument, start + beat * 0.25, pitch, length * 0.235, velocity + (6 if beat % 4 == 0 else -3))
    for beat, length, pitch in accents:
        note(answer, start + beat * 0.25, pitch, length * 0.24, velocity - 12)


# Sandstorm. Plucked lute in dotted groups, echoed by the flute.
theme(5.3, 12, 7,
      [(0, 1, 62), (1, 1, 65), (2, 2, 70), (4, 1, 69), (5, 2, 65), (7, 1, 62),
       (9, 2, 67), (11, 1, 64), (12, 1, 67), (13, 2, 72), (15, 1, 71), (17, 3, 73)],
      [(2, 3, 77), (6, 1, 74), (9, 3, 76), (12, 1, 79), (14, 2, 76), (17, 3, 81)])
# Judgment. A rising brass call, with held horns beneath the downstrokes.
theme(10.55, 11, 2,
      [(0, 3, 64), (3, 1, 69), (4, 3, 74), (8, 2, 69), (10, 1, 74), (11, 1, 77),
       (12, 4, 79), (17, 2, 74), (19, 1, 70), (20, 1, 73), (21, 4, 76)],
      [(0, 4, 45), (4, 6, 50), (11, 1, 53), (12, 6, 55), (20, 5, 57)], 106)
# The descending pillar. Wide horn intervals and a rolling taiko response.
theme(18.8, 2, 14,
      [(0, 4, 53), (4, 2, 60), (6, 2, 65), (9, 3, 67), (13, 2, 64), (16, 1, 60), (17, 4, 55)],
      [(1, 2, 43), (3, 1, 50), (4, 1, 43), (7, 2, 48), (10, 2, 43), (13, 1, 50),
       (14, 1, 48), (15, 1, 43), (17, 3, 38)], 111)
# Bamboo. A nimble pentatonic figure climbing into the air.
theme(24.05, 7, 12,
      [(0, 2, 67), (2, 1, 70), (3, 1, 74), (4, 2, 77), (6, 1, 74), (7, 1, 70),
       (8, 2, 74), (11, 1, 77), (12, 2, 79), (14, 1, 76), (15, 1, 79), (16, 2, 84),
       (19, 1, 79), (20, 4, 81)],
      [(0, 2, 55), (4, 1, 58), (6, 1, 62), (8, 2, 65), (12, 2, 60), (16, 2, 67), (20, 4, 69)])
# Black Spirit. Suspended wordless voices move against a descending violin.
theme(32.3, 15, 13,
      [(0, 5, 70), (5, 4, 65), (9, 6, 69), (15, 2, 65), (17, 4, 61)],
      [(1, 6, 77), (7, 2, 74), (9, 5, 77), (14, 3, 76), (17, 4, 73)], 107)
# Storm arrows. Staccato violin answered by upward flute runs.
theme(37.55, 13, 7,
      [(0, 3, 69), (3, 1, 73), (4, 3, 74), (7, 1, 70), (8, 2, 67), (10, 2, 70),
       (12, 1, 74), (13, 1, 77), (14, 1, 74), (15, 1, 70), (16, 1, 74), (17, 1, 77),
       (18, 1, 82), (19, 1, 77), (20, 4, 79)],
      [(4, 2, 79), (6, 1, 82), (7, 2, 86), (12, 3, 82), (16, 3, 86), (20, 4, 84)], 97)
# Falling fire. Trumpet octaves over a descending horn line.
theme(45.8, 2, 11,
      [(0, 2, 67), (2, 3, 72), (5, 2, 67), (7, 1, 64), (9, 2, 65),
       (11, 1, 62), (13, 2, 58), (15, 1, 53), (17, 4, 57)],
      [(0, 2, 72), (3, 3, 79), (9, 1, 77), (11, 1, 74), (13, 2, 70), (17, 4, 69)], 108)
# Twin wheels. Interlocking thirds accelerate through the final pass.
theme(51.05, 11, 13,
      [(0, 2, 69), (2, 2, 73), (4, 3, 74), (7, 1, 70), (8, 2, 67), (10, 1, 70),
       (11, 1, 74), (12, 3, 77), (15, 1, 74), (16, 1, 70), (18, 1, 74), (20, 4, 76)],
      [(1, 2, 76), (4, 2, 79), (6, 2, 82), (8, 2, 79), (10, 2, 74),
       (13, 1, 82), (15, 1, 77), (17, 1, 82), (19, 1, 77), (20, 4, 81)], 105)
# Healing. Soprano over harp, followed by the full ensemble at the release.
theme(63.5, 15, 8,
      [(0, 4, 62), (4, 4, 65), (8, 3, 70), (11, 4, 74), (15, 3, 72)],
      [(1, 2, 74), (4, 2, 77), (8, 2, 82), (10, 2, 86), (12, 2, 89), (15, 2, 86)], 92)
for i, pitch in enumerate([55, 60, 64, 67, 72, 76]):
    note(11, 68 + 0.19 * i, pitch, 0.19, 88 + 5 * i)
    note(14, 68 + 0.19 * i, 38 + 2 * i, 0.18, 82 + 5 * i)


# The brass and timpani strike together as the beams meet. Leave space for
# the sound of the breaking arena before the low string ostinato returns.
ev = [e for e in ev if e[0] < frame(69.2) or e[3] == 0]
roll(68.46, 12)
stack(2, 69.22, [38, 45, 50, 53], 0.93, 106)
stack(1, 69.22, [26, 38, 45], 1.26, 108)
for at, pitch in [(69.22, 38), (70.31, 37), (70.94, 33), (71.72, 31)]:
    note(6, at, pitch, 0.45, 109)
for i, ch in enumerate(
    [
        [26, 33, 41, 50, 57],
        [25, 32, 41, 49, 56],
        [27, 34, 42, 51, 58],
        [24, 31, 39, 48, 55],
        [25, 32, 40, 49, 56],
    ]
):
    a = 72.25 + i * 1.75
    stack(1, a, ch[0:3], 1.82, 76 + 4 * i)
    stack(5, a + 0.05, ch[2:], 1.85, 65 + 5 * i)
    if i > 0:
        note(2, a, ch[3], 1.66, 65 + 5 * i)
        note(2, a + 0.77, ch[4], 0.88, 68 + 4 * i)
        for j in range(7):
            note(3, a + 0.25 * j, ch[j % 3] + 12, 0.19, 68 + 6 * i)
            if j % 3 == 0:
                note(6, a + 0.25 * j, ch[0] + 12, 0.28, 81 + 6 * i)
    if i > 1:
        for j in range(7):
            note(0, a + 0.24 * j, ch[(4 - j) % 3 + 2] + 12, 0.18, 66 + 5 * i)
stack(5, 81.1, [38, 45, 53, 62, 69], 2.89, 87)
stack(1, 81.17, [38, 45, 53], 2.87, 76)
for i, pitch in enumerate([62, 65, 69, 74, 77, 81, 86, 89]):
    note(4, 81.36 + 0.268 * i, pitch, 1.18, 88)
    note(8, 81.78 + 0.263 * i, pitch, 0.87, 56)
# Resolve to D major in the wide shot.
stack(1, 84.71, [26, 33, 38, 45], 2.42, 109)
note(6, 84.71, 38, 1.48, 115)
for c in [0, 1, 5]:
    stack(c, 85.19, [50, 57, 62, 66, 69, 74], 3.82, 71 if c == 0 else 77)
for i, pitch in enumerate([50, 57, 62, 66, 69, 74, 78, 81]):
    note(4, 85.85 + 0.203 * i, pitch, 1.88, 91)
    if i >= 4:
        note(8, 85.9 + 0.203 * i, pitch, 1.36, 66)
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
wavfile.write("orchestra.wav", F, sound)
