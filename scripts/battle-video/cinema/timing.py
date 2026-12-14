"""Convert choreography cues into the 82-second edit used by render.mjs."""

import numpy as np
from scipy import signal

F = 48000
DURATION = 82
SOURCE_DURATION = 90


def frame(t):
    if t < 3.5:
        return round(t * F)
    if t < 57.5:
        return round((3.5 + (t - 3.5) * 25 / 27) * F)
    if t < 63.5:
        return round(min(t - 4, 55.5) * F)
    return round((t - 8) * F)


def edit_effects(bus):
    # Speed up short, non-musical transients with their gestures. The
    # orchestra is scheduled note by note to preserve its tuning.
    duel = signal.resample_poly(bus[round(3.5 * F):round(57.5 * F)], 25, 27, axis=0)
    entrance = bus[round(57.5 * F):round(59.5 * F)]
    healing = bus[round(63.5 * F):]
    ramp = np.linspace(0, 1, round(0.016 * F))[:, None]
    entrance[-len(ramp):] *= 1 - ramp
    healing[:len(ramp)] *= ramp
    return np.concatenate((bus[:round(3.5 * F)], duel, entrance, healing))
