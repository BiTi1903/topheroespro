import numpy as np
from scipy import signal
from scipy.io import wavfile
from math import pi
from timing import F, SOURCE_DURATION, DURATION, edit_effects

rng = np.random.default_rng(746)
N = SOURCE_DURATION * F
music = np.zeros((N, 2))
fx = np.zeros_like(music)


def add(buf, u, y, amp, p=0, flip=0):
    i = int(u * F)
    j = max(0, -i)
    n = min(len(y), N - i)
    if n <= j:
        return
    buf[i + j : i + n, :] += y[j:n, None] * amp * np.sqrt([0.5 - p * 0.49, 0.5 + p * 0.49])


def vec(s):
    return np.arange(int(F * s), dtype=float) / F


def sn(p):
    return np.sin(2 * pi * p)


def fil(y, h, l=None):
    return signal.sosfilt(
        signal.butter(3, (h, l) if l else h, fs=F, btype="bandpass" if l else "lowpass", output="sos"), y
    )


def noise(t, h, l=None):
    z = fil(rng.normal(0, 1, len(t)), h, l)
    return z / (np.std(z) + 1e-8)


def hz(m):
    return 440 * 2 ** ((m - 69) / 12)


def env(t, a, d):
    return (1 - np.exp(-t / a)) * np.exp(-t / d)


def stop(t, a):
    return np.clip((t[-1] - t) / a, 0, 1)


def drum(start, power, base=54, p=0):
    t = vec(1.1)
    ph = base * t + 2.42 * (1 - np.exp(-t * 46)) + 1.32 * (1 - np.exp(-t * 7))
    z = (sn(ph) + 0.44 * sn(1.51 * ph + 0.21) + 0.23 * sn(2.59 * ph + 0.22)) * env(t, 0.0016, 0.185)
    z += 0.48 * noise(t, 160, 1040) * env(t, 0.001, 0.054) + 0.3 * noise(t, 1900, 6500) * env(
        t, 0.001, 0.008
    )
    add(music, start, z, power, p)


def rush(center, d, v, p=0, tone=1):
    t = vec(d)
    for n in [-1, 1]:
        y = (
            noise(t, 80, 480 * tone) * 0.58
            + noise(t, 520 * tone, 2600 * tone) * 0.21
            + noise(t, 3400, 7500) * 0.044
        )
        y += sn(117 * t * tone + 225 * t * t / d * tone) * 0.37
        add(
            fx,
            center - 0.69 * d,
            y * (np.sin(pi * t / d) ** 3) * np.linspace(0.05, 1.72, len(t)),
            v,
            p * 0.55 + n * 0.38,
        )


def smash(start, v, p=0, k=0):
    t = vec(1.73)
    z = sn(43 * t + 3.1 * (1 - np.exp(-35 * t))) * env(t, 0.001, 0.22)
    z += (
        noise(t, 60, 300) * env(t, 0.002, 0.217) * 0.72
        + noise(t, 340, 1400) * env(t, 0.001, 0.047) * 0.5
        + noise(t, 1700, 6400) * env(t, 0.001, 0.078) * 0.27
    )
    add(fx, start, z, v, p)
    if k:
        for j in range(5):
            f = 455 * [1, 2.13, 2.64, 4.35, 6.74][j] * k
            add(
                fx,
                start,
                (sn(f * t) + sn(f * t * 1.005)) * 0.5 * env(t, 0.001, 0.38 / (1 + j * 0.35)),
                v * 0.37 / (1 + j * 0.5),
                p,
            )


def thunder(a, p):
    t = vec(2)
    for n in [-0.3, 0.3]:
        z = (
            np.tanh(noise(t, 70, 640) * 2) * env(t, 0.005, 0.24)
            + noise(t, 80, 170) * env(t, 0.036, 0.39) * 0.65
        )
        z += 0.42 * noise(t, 1200, 5600) * env(t, 0.001, 0.09)
        add(fx, a, fil(z, 5500), 0.29, p + n)


def glitter(a, base, v):
    for k in range(11):
        f = hz(base + [0, 3, 7, 12, 15, 19, 24][k % 7])
        t = vec(0.72)
        add(
            fx,
            a + 0.05 * k,
            (sn(t * f) + sn(t * f * 2.7) * 0.14) * env(t, 0.001, 0.125),
            v * (1 - k * 0.065),
            rng.uniform(-0.7, 0.7),
        )


# Doppler motion follows the travel of a spell across the frame.
def moving(u, y, v, p, q):
    phase = np.linspace(p, q, len(y))
    for i, sgn in enumerate([-1, 1]):
        out = y * np.sqrt(0.5 + 0.47 * sgn * phase) * v
        a = round(u * F)
        n = min(N - a, len(out))
        if n > 0:
            fx[a : a + n, i] += out[:n]


def layer(u, d, vol, lo, hi, p=0, attack=0.19, decay=0.21):
    t = vec(d)
    add(fx, u, noise(t, lo, hi) * (1 - np.exp(-t / attack)) * stop(t, decay), vol, p)


def scatter(u, d, n, kind, level):
    for j in range(n):
        start = u + rng.uniform(0, d)
        p = rng.uniform(-1, 1)
        tau = rng.uniform(0.013, 0.06)
        t = vec(0.19)
        if kind == "fire":
            v = noise(t, 620, 5500) * np.exp(-t / (tau * 0.3)) + 0.32 * sn(
                rng.uniform(350, 990) * t + 1.8 * (1 - np.exp(-t * 131))
            ) * np.exp(-t / 0.022)
        if kind == "water":
            freq = rng.uniform(370, 1700)
            v = sn(freq * t + 36 * (t**1.43)) * env(t, 0.001, tau * 0.52) + 0.39 * noise(
                t, 2900, 8900
            ) * env(t, 0.001, 0.011)
        if kind == "stone":
            low = rng.uniform(132, 301)
            v = noise(t, low, low * 3.4) * env(t, 0.0006, tau * 0.56) + 0.43 * noise(t, 1700, 7000) * env(
                t, 0.001, 0.011
            )
        if kind == "glass":
            f = rng.uniform(2100, 6120)
            v = sn(f * t) * env(t, 0.0007, tau) + 0.41 * noise(t, 4900, 12300) * env(t, 0.0014, 0.012)
        add(fx, start, v * stop(t, 0.023), rng.uniform(0.33, 1.1) * level, p)


def glide(start, f0, f1, d, v, p, q):
    t = vec(d)
    tone = sn(f0 * t + 0.5 * (f1 - f0) * t * t / d)
    moving(start, (tone + 0.39 * noise(t, 1200, 6500)) * np.sin(t * pi / d) ** 2, v, p, q)


def resonator(start, pitch, ratios, decay, level, pan, bend=0):
    t = vec(4 * decay)
    # Inharmonic modes decay at different rates. A slight pitch bend lets
    # the heavy gong settle while the short bamboo resonances stay tuned.
    phase = pitch * t + bend * (1 - np.exp(-8 * t))
    tone = sum(
        sn(ratio * phase) * env(t, 0.001, decay / (1 + 0.28 * i)) / (1 + 0.41 * i)
        for i, ratio in enumerate(ratios)
    )
    add(fx, start, tone * stop(t, 0.04), level, pan)


def pluck(start, pitch, level, pan):
    # Recirculate a short excitation in a damped string delay line.
    size = round(F / pitch - 0.5)
    t = vec(0.58)
    impulse = np.zeros_like(t)
    impulse[:size] = rng.normal(size=size)
    string = signal.lfilter([1], [1] + [0] * (size - 1) + [-0.486, -0.486], impulse)
    add(fx, start, string * env(t, 0.001, 0.23) * stop(t, 0.08), level, pan)


def rumble(u, volume=0.52, d=0.97):
    t = vec(d)
    sig = sn(32 * t + 2.11 * (1 - np.exp(-18 * t))) + noise(t, 43, 126) * 0.59
    add(fx, u, sig * env(t, 0.011, 0.26) * stop(t, 0.22), volume, 0)


def chime(u, m, p, v=0.144):
    t = vec(2.3)
    for mul, decay, amp in [(1, 0.48, 1), (2.005, 0.31, 0.35), (3.863, 0.21, 0.13), (5.02, 0.12, 0.11)]:
        f = hz(m) * mul
        z = (sn(f * t) + sn(f * 1.0021 * t)) * 0.5
        add(fx, u, z * env(t, 0.003, decay) * stop(t, 0.14), v * amp, p)


def choir(u, d, f, p, level=0.087):
    t = vec(d)
    phi = f * t + 0.18 * np.sin(19 * t)
    tone = sum((sn((k + 1) * phi) + sn((k + 1) * phi * 0.9974)) * 0.5 / (1 + k * 0.41) for k in range(6))
    add(fx, u, tone * (1 - np.exp(-t / 0.28)) * stop(t, 0.68), level, p)


for i, m in enumerate([62, 69, 74]):
    rush(0.56 + i * 0.11, 0.53, 0.153, i - 1, 1.44)
    chime(0.65 + i * 0.11, m, i - 1)
rumble(0.52, 0.44)
for a in [3.5, 17, 30.5, 44, 57.5]:
    rush(a - 0.08, 0.85, 0.21)
    smash(a, 0.33)
    for k in [0, 1]:
        x = a + 0.49 + 0.17 * k
        drum(x, 0.32, 75, k - 0.5)
        if a != 57.5:
            scatter(x, 0.27, 19, "stone", 0.052)
# The duel hits have separate excitation and decay models. Reserve the
# broadband smash for scene transitions, collapsing stone and the supernova.
for j, at in enumerate([7.74, 8.29, 8.86, 9.69]):
    # Two edges cross at speed. The second has a shorter, brighter ring.
    pan = [-0.46, -0.29, -0.52, -0.19][j]
    for side in (-1, 1):
        t = vec(0.21)
        cut = noise(t, 1500, 8100) + 0.43 * sn((1560 + j * 87) * t - 2390 * t**2)
        moving(at - 0.15 + side * 0.021, cut * np.sin(pi * t / 0.21) ** 4, 0.16, -side * 0.68, side * 0.61)
        resonator(at + (1 + side) * 0.028, (772 + side * 198) * (1 - 0.061 * j),
                  [1, 1.58, 2.61, 4.22], 0.16 - side * 0.055, 0.18, pan + 0.14 * side)
    t = vec(0.31)
    add(fx, at, noise(t, 151, 616) * env(t, 0.0009, 0.054), 0.27 + j * 0.04, pan)
    scatter(at, 0.21, 23, "stone", 0.066)
# Shield contact, charged downstrokes and the aftershock in the ground.
for j, at in enumerate([12.82, 13.75, 14.92, 15.29]):
    t = vec(0.92)
    phase = (66 - j * 7) * t + (5 + j) * (1 - np.exp(-37 * t))
    snap = noise(t, 530, 7500) * env(t, 0.0003, 0.015)
    weight = sn(phase) * env(t, 0.001, 0.185) + 0.54 * snap
    add(fx, at, weight, [0.49, 0.69, 0.79, 0.62][j], 0.17 + j * 0.07)
    if j in (1, 2):
        glide(at - 0.32, 930, 82, 0.33, 0.146, -0.34, 0.51)
    else:
        resonator(at, 228 - 47 * j, [1, 2.1, 3.62, 5.55], 0.43, 0.28, 0.11)

for p in [-0.76, 0.76]:
    t = vec(3.97)
    moving(
        6.39,
        (noise(t, 122, 733) * 0.87 + 0.31 * noise(t, 1700, 4700))
        * (0.62 + 0.3 * sn(t * 2.8 + p))
        * env(t, 0.46, 5)
        * stop(t, 0.59),
        0.147,
        p,
        -p,
    )
scatter(6.74, 3.53, 143, "stone", 0.043)
glide(11.85, 344, 810, 0.68, 0.069, -0.47, 0.28)
glide(14.17, 180, 1100, 0.63, 0.09, -0.68, 0.25)
thunder(14.93, 0.21)
rumble(14.93)
scatter(14.93, 1.1, 91, "stone", 0.086)
chime(15.62, 69, -0.45)
for j, u in enumerate([21.48, 21.87, 22.22, 23.25]):
    # A falling column displaces air before the low bronze resonance.
    t = vec(0.44)
    gust = noise(t, 92, 331) + 0.26 * noise(t, 373, 1665)
    moving(u - 0.38, gust * np.sin(pi * t / 0.44) ** 1.2, 0.27, 0.55, -0.38)
    resonator(u, [121, 104, 86, 61][j], [1, 1.32, 1.74, 2.41, 3.08, 4.94], 0.49, 0.42, -0.38, 2.4)
    scatter(u, 0.59, 38, "stone", 0.106)
    rumble(u, 0.36)
for j, u in enumerate([26.21, 26.67, 27.19, 27.83, 28.73, 29.03]):
    # Two hollow bamboo sections strike a few milliseconds apart.
    pitch = [246, 328, 392, 296, 198, 159][j]
    resonator(u, pitch, [1, 2.78, 5.15], 0.079, 0.52, 0.33)
    resonator(u + 0.035, pitch * 1.52, [1, 2.93, 4.28], 0.056, 0.29, 0.59)
    t = vec(0.29)
    add(fx, u, noise(t, 426, 2370) * env(t, 0.0006, 0.022), 0.38, 0.46)
    layer(u, 0.47, 0.061, 1900, 8200, 0.42, 0.003, 0.41)

# Near and far rainfall, off-axis droplets, a distant rumble and two close bolts.
for p in [-0.9, 0.9]:
    layer(30.5, 13.35, 0.037, 3400, 13400, p, 1.04, 0.57)
    layer(30.5, 13.37, 0.038, 442, 3727, p, 1.1, 0.53)
    layer(38.84, 4.86, 0.026, 120, 570, p, 0.15, 0.55)
scatter(31.02, 12.43, 638, "water", 0.041)
rumble(31.51, 0.35, 1.8)
for j in range(4):
    a = 30.5 + [4.64, 5.07, 5.56, 6.27][j]
    t = vec(1.09)
    ph = (181 + 35 * j) * t + 138 * t * t - 106 * t**3 + 0.21 * sn(7 * t)
    ghost = sn(ph) + 0.23 * sn(2 * ph) + 0.23 * sn(4.021 * ph) + 0.16 * noise(t, 200, 1580)
    moving(a - 0.94, ghost * np.sin(t * pi / 1.09) ** 2, 0.117, 0.74, -0.48)
    # A reversed breath is cut short by a plunging, pitch-shifting vowel.
    t = vec(0.38)
    breath = noise(t, 330, 830) + 0.41 * noise(t, 1520, 3690)
    moving(a - 0.38, breath * env(t, 0.003, 0.096)[::-1], 0.26, 0.71, -0.54)
    t = vec(0.78)
    phase = (69 - j * 8) * t + 8 * (1 - np.exp(-18 * t)) + 0.24 * sn(t * 9)
    vowel = sn(phase) + 0.51 * sn(phase * 2.02) + 0.32 * sn(phase * 4.93)
    add(fx, a, vowel * env(t, 0.003, 0.153), 0.43 if j == 3 else 0.34, -0.45)
rumble(36.77, 0.71)
glitter(38.11, 77, 0.078)
glide(39.14, 275, 894, 0.83, 0.076, -0.51, -0.1)
for j in range(8):
    a = 30.5 + [10.31, 10.48, 10.66, 10.81, 11, 11.23, 11.43, 11.58][j]
    glide(39.98 + j * 0.031, 1160 + j * 123, 2610 + j * 89, 0.29, 0.034, -0.73, 0.19)
    glide(a - 0.31, 2360 + j * 44, 380 + j * 35, 0.34, 0.078, -0.18, 0.69)
    pluck(a - 0.32, 212 + j * 27, 0.21, -0.64)
    t = vec(0.32)
    snap = noise(t, 1700, 9120) * env(t, 0.0007, 0.013)
    thud = sn((167 + 11 * j) * t + 1.2 * (1 - np.exp(-145 * t))) * env(t, 0.001, 0.06)
    add(fx, a, snap + thud, 0.31, 0.48 + 0.17 * np.sin(j * 1.32))
    scatter(a, 0.17, 16, "water", 0.112)
for a in [40.87, 42.78]:
    thunder(a, 0.35)
    rumble(a, 0.59)
    scatter(a, 0.6, 43, "water", 0.074)
glide(42.53, 2143, 234, 0.27, 0.17, -0.58, 0.62)
# Flame plumes with hot sparks, crackle, aerodynamic tails and low impacts.
for p in [-0.75, 0.75]:
    layer(45.86, 11.39, 0.073, 78, 414, p, 1.24, 0.43)
    layer(46.42, 10.61, 0.037, 237, 1287, p, 0.92, 0.26)
scatter(46, 11.26, 599, "fire", 0.097)
for j, m in enumerate([4.26, 4.69, 5.08, 5.42, 5.71, 6.26, 9.34, 9.98, 10.5, 11.14, 11.92, 12.39]):
    a = 44 + m
    p = [-0.12, -0.61, -0.14, -0.3, 0.12, -0.48][j] if j < 6 else 0.42
    if j < 6:
        t = vec(0.61)
        z = noise(t, 119, 450) * 0.7 + noise(t, 740, 1910) * 0.4 + sn(413 * t - 279 * t * t) * 0.38
        moving(a - 0.55, z * np.sin(t * pi / 0.61) ** 1.47, 0.217, p + 0.4, p)
        # A pressure wave followed by a dense cloud of cooling cinders.
        t = vec(1.13)
        drop = sn((53 - 3 * j) * t + 3.6 * (1 - np.exp(-46 * t)))
        burst = np.tanh(1.86 * noise(t, 71, 537)) * env(t, 0.006, 0.29)
        add(fx, a, drop * env(t, 0.002, 0.27) + 0.68 * burst, 0.67 if j == 5 else 0.48, p)
        layer(a, 0.63, 0.13, 208, 1777, p, 0.008, 0.55)
        scatter(a, 0.51, 57, "fire", 0.163)
        scatter(a, 0.52, 26, "stone", 0.073)
    else:
        # Wheel contact. A short, accelerating metallic trill circles the hit.
        t = vec(0.46)
        rate = 8 * t + 27 * t**2
        ring = sn((385 + 37 * j) * t + 0.89 * sn(rate)) + 0.31 * sn(1699 * t + 37 * t**2)
        air = noise(t, 589, 3602) * (0.62 + 0.38 * sn(rate))
        moving(a - 0.21, (ring + air) * np.sin(pi * t / 0.46) ** 2, 0.216, -0.64, 0.69)
        resonator(a, 149 + j * 10, [1, 1.93, 3.1, 5.77], 0.145, 0.33, p, 2.8)
        scatter(a, 0.22, 18, "fire", 0.089)
        if j == 11:
            rumble(a, 0.56)

chime(58.95, 77, -0.58, 0.11)
glitter(63.79, 74, 0.065)
for j, m in enumerate([62, 65, 69, 74, 77]):
    choir(64.48 + j * 0.16, 3.69 - j * 0.16, hz(m), -0.59 + j * 0.29, 0.066)
for j, u in enumerate([65.57, 65.98, 66.41, 67.17]):
    p = [0, -0.51, 0.49, 0][j]
    for k, m in enumerate([74, 77, 81, 86]):
        chime(u + k * 0.091, m, p, 0.178 - 0.024 * k)
    scatter(u, 0.43, 12, "water", 0.063)
    pluck(u, hz([62, 65, 69, 74][j]), 0.18, p)
# Horizontal blade rotation, audible from alternating sides.
t = vec(3.4)
phase = 5 * t / 3.4 - 0.28 * sn(t / 3.4)
for sign in (-1, 1):
    angular = sn(phase + 0.25 * sign)
    wind = noise(t, 182, 1240) + 0.36 * noise(t, 2200, 5100)
    pan = (0.64 + 0.36 * angular) * np.sin(pi * t / 3.4) ** 0.56
    add(fx, 6.86, (wind + 0.34 * sn(363 * t + 3.11 * sn(phase))) * pan, 0.099, sign * 0.84)
for j, at in enumerate([13.75, 14.92]):
    rumble(at, 0.45 + 0.11 * j)
    t = vec(0.94)
    ring = sum(
        sn(t * m * (1 - 0.11 * j)) * env(t, 0.0008, 0.21 / (1 + 0.14 * k)) / (1 + 0.5 * k)
        for k, m in enumerate([316, 748, 1381, 2030, 3461])
    )
    add(fx, at, ring, 0.156, 0.33)
    add(fx, at + 0.006, noise(t, 104, 446) * env(t, 0.0008, 0.055), 0.31, 0.2)
# Ruyi descends. Low resonant impact, brass harmonics and small stones.
glide(22.38, 436, 53, 0.92, 0.182, 0.21, -0.52)
layer(22.47, 0.82, 0.121, 137, 837, -0.34, 0.47, 0.056)
layer(23.25, 0.67, 0.19, 86, 509, -0.38, 0.005, 0.61)
rumble(23.25, 0.54, 1.7)
scatter(23.25, 0.9, 88, "stone", 0.092)
for j, m in enumerate([38, 50, 57]):
    chime(23.25 + 0.014 * j, m, -0.37, 0.135)
# Rising bamboo sweeps and short woody knocks.
for j, a in enumerate([26.21, 26.67, 27.19, 27.83, 28.73, 29.03]):
    glide(a - 0.173, 194, 791 + j * 38, 0.263, 0.084, -0.31, 0.55)
    t = vec(0.27)
    knock = sn((335 + 127 * (j % 3)) * t) + sn((1197 + j * 57) * t) * 0.62 + 0.61 * noise(t, 450, 1150)
    add(fx, a - 0.026, knock * env(t, 0.0006, 0.043), 0.203, 0.36)
scatter(28.65, 0.8, 86, "stone", 0.044)
for a in [40.81, 41.32, 41.72, 42.78]:
    scatter(a, 0.54, 39, "water", 0.059)
    layer(a, 0.55, 0.054, 1094, 8119, 0.56, 0.015, 0.49)
# Each portrait introduces a sound that returns with its hero's gesture.
# Sandstorm — two crossing metal scrapes, then the grit under each spin.
for at, power in [(5.49, 1), (7.74, 0.77), (8.86, 0.65), (9.69, 0.8)]:
    for side in [-1, 1]:
        u = at + (side + 1) * 0.096
        t = vec(0.38)
        blade = noise(t, 2380, 8900) * 0.43 + sn(1121 * t + 1301 * t ** 2 + 0.34 * sn(57 * t))
        moving(u, blade * np.sin(pi * t / 0.38) ** 2, 0.14 * power, side * 0.85, -side * 0.8)
        resonator(u + 0.08, 829 + side * 168, [1, 1.49, 2.23, 3.37], 0.27, 0.098 * power, -side * 0.57)
scatter(5.39, 1.32, 115, "stone", 0.056)

# Judgment — a great bell with a corona of electric discharges.
for at, pan in [(10.74, -0.52), (13.75, 0.18), (14.92, 0.35)]:
    resonator(at, 146.83, [1, 2, 2.4, 3.04, 4.05, 5.35, 7.23], 0.86, 0.22, pan)
    for j in range(22):
        t = vec(0.047)
        arc = noise(t, 1330, 9590) + sn(341 * t + 0.39 * noise(t, 110, 220))
        add(fx, at + rng.uniform(-0.15, 0.19), arc * env(t, 0.0004, 0.006), 0.093, rng.uniform(-0.8, 0.8))

# The descending pillar rings like a low, flexing bronze gong.
for at, pan in [(19.02, 0.43), (21.48, -0.32), (23.25, -0.54)]:
    resonator(at, 98, [1, 1.32, 1.74, 2.41, 3.08, 4.94, 6.2], 0.78, 0.236, pan, 4.2)
    layer(at, 0.87, 0.097, 80, 246, pan, 0.006, 0.81)

# Bamboo — the hollow clacks pass from left to right, followed by leaf rustle.
for at, gain in [(24.24, 1), (26.21, 0.71), (27.83, 0.79), (28.73, 1)]:
    for j, pitch in enumerate([523, 392, 784]):
        resonator(at + j * 0.119, pitch, [1, 2.74, 4.29], 0.093, 0.26 * gain, -0.57 + 0.46 * j)
    layer(at + 0.17, 0.61, 0.064 * gain, 2690, 10500, 0.37, 0.09, 0.51)

# Black Spirit — a low breath moving through shifting vowel resonances.
for at, duration in [(32.44, 1.52), (34.87, 1.93)]:
    t = vec(duration)
    phase = 166 * t - 26 * t ** 2 + 0.24 * sn(5.31 * t)
    raw = signal.sawtooth(2 * pi * phase, 0.42) + noise(t, 133, 1760) * 0.23
    voice = fil(raw, 395, 623) + 0.43 * fil(raw, 986, 1293) + 0.17 * fil(raw, 2450, 2790)
    moving(at, (voice + 0.17 * sn(phase * 0.5)) * env(t, 0.25, 3) * stop(t, 0.13), 0.93, 0.81, -0.69)

# The first string twang is isolated, then individual strings answer in the rain.
for at in [37.73, 40.04, 42.37]:
    for j, pitch in enumerate([196, 294, 392, 587]):
        pluck(at + j * 0.041, pitch, 0.34, -0.76 + 0.27 * j)
    glide(at + 0.09, 1718, 422, 0.42, 0.093, -0.73, 0.72)

# Falling fire — sustained turbulent roar interrupted by six descending whistles.
for at, level in [(45.95, 0.21), (47.79, 0.132), (49.72, 0.196)]:
    t = vec(1.09)
    air = noise(t, 77, 395) + 0.39 * noise(t, 641, 1754)
    roar = np.tanh(air * 1.63) * (0.71 + 0.29 * sn(t * 9 + sn(3 * t)))
    moving(at, roar * env(t, 0.065, 0.81) * stop(t, 0.37), level, 0.76, -0.43)
    scatter(at, 0.77, 75, "fire", 0.113)
for hit in [48.26, 48.69, 49.08, 49.42, 49.71, 50.26]:
    glide(hit - 0.52, 922, 77, 0.53, 0.098, 0.37, -0.38)

# Twin wheels — two pitches accelerate out of phase and return to the caster.
for at, duration in [(51.24, 1.48), (52.68, 2.51), (55.33, 1.47)]:
    t = vec(duration)
    for side in [-1, 1]:
        angle = 3.51 * t + 1.56 * t ** 2 + side * 0.21
        rotor = sn((92 + 12 * side) * t + 18 * t ** 2 + sn(angle) * 1.89)
        gust = noise(t, 308, 2030) * 0.61 + noise(t, 2081, 6362) * 0.18
        z = (rotor + gust) * (0.21 + 0.79 * (0.5 + 0.5 * sn(angle)) ** 3)
        moving(at, z * env(t, 0.11, 4) * stop(t, 0.27), 0.197, side * 0.81, -side * 0.71)

# Healing — a suspended glass chord and soft high overtones over the choir.
for at in [63.71, 65.57, 67.17]:
    for j, pitch in enumerate([62, 69, 74, 77, 81, 86]):
        resonator(at + 0.104 * j, hz(pitch), [1, 2.007, 3.019], 0.47, 0.124, 0.28 * j - 0.7)
    choir(at, 1.57, hz(81), 0, 0.065)


# A single release. Three timbres converge in exactly 24 frames.
impact = 69.22
launch = impact - 0.4
for side, pitch in [(-1, 146.83), (0, 220), (1, 98)]:
    t = vec(0.78)
    phase = pitch * t + pitch * 0.49 * t ** 2
    if side < 0:
        tone = sn(phase) + 0.4 * sn(2.401 * phase) + noise(t, 2400, 7400) * 0.18
    elif side == 0:
        tone = sn(phase + 0.18 * sn(6 * t)) + 0.36 * sn(3 * phase)
    else:
        tone = np.tanh(2.8 * sn(phase)) + 0.41 * noise(t, 160, 723)
    moving(impact - 0.78, tone * (t / 0.78) ** 1.3 * stop(t, 0.054), 0.177, side * 0.85, 0)
    rush(launch + 0.13, 0.53, 0.108, side, 1.37 + side * 0.43)
smash(impact, 0.72, 0, 0.78)
rumble(impact, 0.52)
scatter(impact, 0.49, 46, "glass", 0.055)
scatter(impact + 0.03, 0.66, 35, "stone", 0.063)
thunder(impact, 0)


# The initial glass tear propagates outwards. Planetary faults answer more
# slowly, with low rock creaks on the side of the corresponding planet.
for at, pan, scale in [(69.22, 0, 1), (73.82, -0.79, 0.74), (74.61, 0.84, 0.79),
                       (85.02, -0.76, 0.57), (85.22, 0.8, 0.52)]:
    scatter(at + 0.02, 0.97, 128, "glass" if pan == 0 else "stone", scale * 0.109)
    for i in range(16):
        t = vec(0.31)
        start = at + 0.006 * i**1.74
        side = (i % 2 * 2 - 1) * i / 16 if pan == 0 else pan * (0.63 + i / 42)
        crack = noise(t, 1550, 9710) * env(t, 0.0002, 0.007 + 0.0007 * i)
        pitch = rng.uniform(1620, 3800) if pan == 0 else rng.uniform(68, 185)
        tail = sn(t * pitch + 2.2 * (1 - np.exp(-30 * t))) * env(t, 0.001, 0.061)
        add(fx, start, crack + 0.77 * tail, scale * 0.245, side)
    if pan != 0:
        layer(at + 0.41, 1.42, 0.152 * scale, 48, 286, pan, 0.1, 0.92)

# Hold the beams about the nascent singularity, then let the floor give way.
for side in [-1, 1]:
    t = vec(1.76)
    carrier = sn(96 * t + 18 * t * t + 0.37 * sn(5.1 * t + side * 0.17))
    energy = carrier + 0.42 * noise(t, 233, 1503)
    add(fx, 68.82, energy * env(t, 0.093, 2.84) * stop(t, 0.37), 0.149, 0.74 * side)
    layer(69.41, 5.43, 0.105, 47, 123, 0.73 * side, 0.89, 1.23)
    glide(69.29, 783 + 53 * side, 41, 1.17, 0.085, side * 0.83, -side * 0.13)
for at, pan in [(70.31, -0.42), (70.94, 0.56), (71.72, 0.09), (72.58, -0.51), (73.66, 0.27)]:
    smash(at, 0.57, pan)
    scatter(at, 0.88, 101, "stone", 0.134)
    scatter(at + 0.16, 0.66, 52, "glass", 0.045)
    rumble(at + 0.02, 0.53, 1.46)
    t = vec(0.83)
    rubble = noise(t, 72, 471) * (0.55 + 0.45 * sn(t * 8 + sn(t * 2.67))) + noise(t, 813, 2717) * 0.14
    moving(at, rubble * env(t, 0.019, 0.42) * stop(t, 0.21), 0.24, pan, -pan)
# Rising octave layers turn into a descending, narrowing jet on approach.
for side in [-1, 1]:
    t = vec(7.3)
    for octave in range(3):
        pitch = 41.2 * 2 ** octave
        phase = pitch * (t + 0.16 * t * t) + 0.16 * sn(2.6 * t)
        add(fx, 72.42, sn(phase) * np.sin(pi * t / 7.3) ** 2, 0.062 / (octave + 1), 0.68 * side)
    glide(79.61, 949, 53, 1.24, 0.085, 0.94 * side, 0)


# Oscillating gravitational drone and swept noise with changing stereo position.
t = vec(8.83)
for sign in (-1, 1):
    growth = t / t[-1]
    pan = sn(0.118 * t + 0.067 * t * t + 0.24 * sign)
    env0 = (1 - np.exp(-t / 0.86)) * stop(t, 0.59)
    air = noise(t, 48, 490) * (0.53 + 0.22 * pan) + 0.19 * noise(t, 360, 2000) * growth
    cycles = 43 * t + 0.87 * t**2 + 0.83 * sn(0.91 * t + 0.082 * t * t)
    tone = sn(cycles) * 0.48 + sn(cycles * 1.5 + sign * 0.22) * 0.29
    add(fx, 72.17, (tone + air) * env0 * (0.58 + growth), 0.18, sign * 0.73)
# Pulls match the nine individual launch times.
for j, (a, pan) in enumerate(
    zip(
        [75.26, 75.64, 76.02, 76.4, 76.79, 77.15, 77.52, 77.88, 78.28],
        [-0.61, -0.88, -0.51, -0.37, 0, 0.47, 0.79, 0.43, 0.63],
    )
):
    t = vec(1.75)
    v = noise(t, 199, 1035) + 0.29 * noise(t, 1440, 4700)
    moving(a - 0.07, v * np.sin(t * pi / 1.75) ** 2, 0.079, pan, -pan * 0.42)
    glide(a + 0.12, 181 + 31 * j, 574 + 45 * j, 0.86, 0.037, pan, -pan * 0.52)
    chime(a + 1.7, [65, 62, 69, 73, 77, 74, 81, 76, 86][j], pan * 0.43, 0.049)
scatter(75.57, 5.29, 159, "stone", 0.042)
rush(80.97, 1.43, 0.38)
rumble(81.02, 0.48)
glitter(81.18, 74, 0.058)
for p in [-0.76, 0.76]:
    layer(81.06, 1.58, 0.05, 1633, 7701, p, 0.31, 0.36)
rush(82.56, 0.83, 0.19)
chime(82.63, 81, 0.29, 0.119)
for k, m in enumerate([50, 57, 62, 65, 69]):
    choir(82.58 + 0.091 * k, 1.94 - 0.091 * k, hz(m), 0.31 * k - 0.62, 0.044)
for i in range(7):
    t = vec(1.19)
    moving(
        83.25,
        noise(t, 167 + i * 84, 930 + i * 410) * np.sin(pi * t / 1.19) ** 2 * t,
        0.053,
        (-1) ** i * 0.87,
        0,
    )
glide(83.68, 140, 971, 0.68, 0.091, 0.33, 0)
# A small drop in pressure leads into the blast, then a stereo wash of dust.
for j, pan in enumerate([0, -0.52, 0.59]):
    smash(84.7 + j * 0.079, 0.83 - j * 0.214, pan)
rumble(84.71, 0.73, 2.07)
for p in [-0.91, 0.91]:
    t = vec(3.85)
    v = noise(t, 46, 198) + 0.54 * noise(t, 241, 1043) + noise(t, 1280, 5700) * 0.29 * np.exp(-t * 0.91)
    add(fx, 84.7, v * env(t, 0.064, 0.89) * stop(t, 0.55), 0.219, p)
# The outer and inner pressure fronts cross the planets in opposite channels.
for at, side in [(85.02, -1), (85.22, 1)]:
    t = vec(1.68)
    shell = sn(76 * t + 6 * (1 - np.exp(-18 * t))) + noise(t, 92, 790) * 0.74
    moving(at, shell * env(t, 0.045, 0.43) * stop(t, 0.44), 0.216, side * 0.43, side)
    resonator(at, 146.83, [1, 1.5, 2, 2.5, 3], 0.89, 0.126, side * 0.69)
scatter(84.73, 1.26, 143, "fire", 0.095)
scatter(84.86, 1.72, 133, "glass", 0.047)
chime(86.51, 74, 0, 0.127)
for k, m in enumerate([74, 78, 81, 86, 90]):
    chime(86.71 + k * 0.267, m, k * 0.29 - 0.58, 0.07)
# Separate orchestral bus, stereo reflections and transient control.
fx = edit_effects(fx)
music = edit_effects(music)
N = DURATION * F
orch = wavfile.read("orchestra.wav")[1].astype(float)
assert fx.shape == music.shape == orch.shape == (N, 2)
# Orchestral dynamics follow the collapse. Pull both buses down briefly
# as the stellar core contracts, then restore the full mix on the blast.
clock = np.arange(N) / F
orch *= np.interp(clock, [62.31, 62.49, 63.86, 64.46], [1, 0.29, 0.46, 1])[:, None]
duck = np.maximum(
    0.62,
    1 - np.sqrt(signal.fftconvolve((fx**2).mean(axis=1), np.ones(7200) / 7200, mode="same").clip(0)) * 0.66,
)
mix = orch * 1.37 * duck[:, None] + music * 0.67 + fx * 0.86
for c in [0, 1]:
    h = vec(2.05)
    ir = noise(h, 156, 6410) * np.exp(-h / 0.39) * np.clip((h - 0.019) * 25, 0, 1)
    ir *= 0.267 / np.linalg.norm(ir)
    mix[:, c] += signal.fftconvolve(fx[:, c] * 0.61 + fx[:, 1 - c] * 0.26, ir)[:N]
mix = signal.sosfilt(signal.butter(2, 33, fs=F, btype="highpass", output="sos"), mix, axis=0)
mix *= np.interp(clock, [76.28, 76.56, 76.69, 76.7], [1, 0.11, 0.06, 1])[:, None]
mix = np.tanh(mix * 1.34) * 0.847
mix[-30240:] *= np.linspace(1, 0, 30240)[:, None]
mix[:1200] *= np.linspace(0, 1, 1200)[:, None]
wavfile.write("battle.wav", F, (mix * 32767).astype("int16"))
print("mix rms", 20 * np.log10(np.sqrt((mix**2).mean())), "mix peak", np.max(abs(mix)))
