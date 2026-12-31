"""Ep 10 "The Three Rules": voice bus, free synthesised score (dynamic per act, no kiddy sounds) and SFX stem.
48 kHz float WAV, lossless. Then: bash scripts/mix_ep10.sh
Run: .venv-tools/bin/python scripts/make_audio_ep10.py"""
import json
from math import gcd
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000
OUT = "out/ep10"
rng = np.random.default_rng(10)


def load(path):
    x, sr = sf.read(path, always_2d=True)
    x = x.mean(1)
    if sr != SR:
        g = gcd(SR, sr)
        x = resample_poly(x, SR // g, sr // g)
    return x


bp = lambda x, lo, hi, o=4: sosfilt(butter(o, [lo, hi], "bandpass", fs=SR, output="sos"), x)
lp = lambda x, hz, o=4: sosfilt(butter(o, hz, "lowpass", fs=SR, output="sos"), x)
hp = lambda x, hz, o=2: sosfilt(butter(o, hz, "highpass", fs=SR, output="sos"), x)


def db(x):
    x = x[np.abs(x) > 1e-5]
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)


def env(n, a, r):
    e = np.ones(n)
    a, r = int(a * SR), int(r * SR)
    if a:
        e[:a] = np.linspace(0, 1, a)
    if r:
        e[-r:] *= np.linspace(1, 0, r)
    return e


words = json.load(open("public/ep10/ep10.words.json"))
CL = {w[0][1:-1]: (w[1], w[2]) for w in words["words"] if w[0].startswith("[")}
TOTAL = words["total"] + 1.6
N = int(TOTAL * SR)
t = np.arange(N) / SR

# ── voice bus ────────────────────────────────────────────────────────────────
narr = load("public/ep10/narr.wav")
vr = db(narr)


def room(x, taps):
    y = x.copy()
    for d, g in taps:
        k = int(d * SR)
        y[k:] += x[:-k] * g
    return y


def match(x, target):
    return x * 10 ** ((target - db(x)) / 20) if np.abs(x).max() > 0 else x


def phone(x):
    y = bp(x, 320, 3400)
    return room(np.tanh(y * 3.0) / 3.0, ((0.011, 0.12),))


hale = load("public/ep10/hale.wav")
# the payoff line is in the basement: a little concrete room on it
i3 = int(CL["HALE3"][0] * SR)
hale_b = hale.copy()
hale_b[i3:] = room(hale[i3:], ((0.023, 0.22), (0.047, 0.12)))
bas = room(lp(bp(load("public/ep10/bas.wav"), 90, 5000, 2), 1900, 2), ((0.019, 0.35), (0.037, 0.25), (0.061, 0.15), (0.093, 0.08)))
voices = [narr, match(hale_b, vr - 1.0), match(bas, vr - 2.0), match(phone(load("public/ep10/phone.wav")), vr - 1.5),
          match(load("public/ep10/gary.wav"), vr - 1.0), match(phone(load("public/ep10/garyph.wav")), vr - 1.0),
          match(phone(load("public/ep10/ruthie.wav")), vr - 1.5)]
voice = np.zeros(N)
for x in voices:
    voice[: len(x)] += x[:N]
sf.write(f"{OUT}/voice.wav", voice.astype(np.float32), SR, subtype="FLOAT")

# ── music ────────────────────────────────────────────────────────────────────
saw = lambda f: 2 * ((t * f) % 1) - 1
sine = lambda f: np.sin(2 * np.pi * f * t)


def pad(freqs):
    y = sum(sine(f * (1 + d)) + 0.3 * sine(2 * f * (1 + d)) for f in freqs for d in (-0.002, 0.0, 0.003))
    return lp(y / (len(freqs) * 3), 1400) * (0.75 + 0.25 * np.sin(2 * np.pi * t / 7))


def shape(points):
    p = np.array(points, dtype=float)
    return np.interp(t, p[:, 0], p[:, 1])


# dark drone (C minor) for the tension acts
drone = lp(sum(saw(f * (1 + d)) for f in (65.41, 98.0, 77.78) for d in (-0.003, 0.0, 0.004)) / 9, 320) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 9) ** 2)
# warm pad (Eb major-ish, slow) for the neighbourly setup and the reunion
warm = pad((155.56, 196.0, 233.08, 311.13))
# sad pad (Ab major 7 low) for "the cost"
sad = pad((103.83, 130.81, 155.56, 196.0))
drone_lvl = shape([(0, 0.8), (16.2, 0.9), (16.3, 0), (52.0, 0), (52.2, 0.5), (60.6, 0.5), (60.8, 0.45), (115.2, 0.6), (115.3, 0), (122.2, 0), (122.4, 0.6),
                   (221.7, 0.9), (221.8, 0), (243.8, 0), (244.0, 0.8), (300.0, 1.0), (300.7, 0.7), (331.3, 1.0), (331.45, 0), (345.6, 0), (345.8, 0.9),
                   (360.6, 1.0), (360.7, 0), (TOTAL, 0)])
warm_lvl = shape([(0, 0), (18.3, 0), (19.5, 0.7), (51.5, 0.7), (52.0, 0), (331.4, 0), (333.0, 0.8), (345.0, 0.8), (345.7, 0), (TOTAL, 0)])
sad_lvl = shape([(0, 0), (221.7, 0), (222.5, 0.8), (243.5, 0.8), (243.9, 0), (TOTAL, 0)])
pulse = np.zeros(N)


def thump(at, g=1.0):
    n = int(0.45 * SR)
    tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * 50 * tt) * np.exp(-tt * 10) * g
    i = int(at * SR)
    m = max(0, min(n, N - i))
    pulse[i : i + m] += s[:m]


def beats(a, b, period, g=1.0, double=False):
    p = a
    while p < b:
        thump(p, g)
        if double:
            thump(p + 0.22, g * 0.6)
        p += period


beats(0.3, 16.2, 1.2, 0.8, True)
beats(60.8, 115.2, 1.8, 0.6)
beats(126.3, 170.4, 1.5, 0.7)
beats(170.4, 221.7, 1.1, 0.8, True)
beats(244.0, 279.5, 1.0, 0.8)
beats(279.6, 300.6, 0.75, 1.0, True)
beats(312.3, 331.3, 0.8, 1.0, True)
beats(345.8, 360.6, 0.9, 0.9, True)
shimmer = bp(rng.standard_normal(N), 2200, 2600, 2) * 0.2 * shape([(0, 0.5), (16.3, 0), (60.7, 0.3), (221.8, 0.6), (221.9, 0), (244, 0.4), (331.4, 0.8), (331.5, 0), (345.8, 0.5), (360.7, 0), (TOTAL, 0)])


def riser(a, b):
    r = shape([(0, 0), (a, 0), (b, 1), (b + 0.02, 0), (TOTAL, 0)]) ** 2
    return lp(bp(rng.standard_normal(N), 300, 5000, 2) * 0.3 * r + saw(130.8 * (1 + 0.5 * np.clip((t - a) / (b - a), 0, 1))) * 0.12 * r, 4000)


rises = riser(47.5, 52.05) + riser(274.3, 279.55) + riser(326.5, 331.4) + riser(361.0, 365.3)
vote = lp(saw(65.41) + saw(65.41 * 1.189) * 0.6, 300) * 0.5 * shape([(0, 0), (365.3, 0), (366.2, 1), (TOTAL - 1.4, 1), (TOTAL, 0)])
music = drone * drone_lvl + warm * warm_lvl * 0.9 + sad * sad_lvl * 0.9 + shimmer + pulse * 0.9 + rises + vote
music = lp(music, 8000)
hop = 1200
frames = N // hop
venv = np.array([np.sqrt(np.mean(voice[i * hop : (i + 1) * hop] ** 2)) for i in range(frames)])
g = np.convolve((venv > 10 ** ((vr - 20) / 20)).astype(float), np.ones(8) / 8, mode="same")
music *= 10 ** (np.interp(np.arange(N), (np.arange(frames) + 0.5) * hop, -3.0 * g) / 20)
mr = db(music[: int(365 * SR)])
music *= 10 ** ((vr - 21 - mr) / 20)
sf.write(f"{OUT}/music.wav", np.stack([music, np.roll(music, int(0.012 * SR))], 1).astype(np.float32), SR, subtype="FLOAT")
print(f"voice rms {vr:.1f} dB, music {db(music):.1f} dB")

# ── SFX ──────────────────────────────────────────────────────────────────────
sfx = np.zeros(N)


def put(x, at, rel, dur=None, fade=0.03):
    if dur is not None:
        x = x[: int(dur * SR)].copy()
        x *= env(len(x), 0, min(fade, len(x) / SR))
    i = int(at * SR)
    n = min(len(x), N - i)
    sfx[i : i + n] += x[:n] * 10 ** ((vr + rel - db(x)) / 20)


L = {}


def lib(name):
    if name not in L:
        L[name] = load(f"public/sfx/{name}.wav")
    return L[name]


def burst_ring(a, b, gap=2.3, rel=-15):
    p = a
    while p < b - 0.4:
        put(lib("ring-loud"), p, rel, dur=min(1.6, b - p), fade=0.2)
        p += gap


# ambience: winter wind outside / room tone inside
wind = bp(rng.standard_normal(N), 150, 1400, 2) * (0.7 + 0.3 * np.sin(2 * np.pi * t / 5.3) * np.sin(2 * np.pi * t / 2.1))
outside = [(18.4, 29.5), (52.0, 60.7), (78.8, 84.6), (94.6, 104.5), (243.8, 268.6), (345.7, 352.5)]
we = np.full(N, 0.18)
for a, b in outside:
    we[int(a * SR) : int(b * SR)] = 1.0
we = np.convolve(we, np.ones(int(0.3 * SR)) / int(0.3 * SR), mode="same")
put(wind * we, 0, -28 + (db(wind) - db(wind * we)))
# cold open
put(lib("low-boom"), 0.25, -12)
put(lib("spoon-clink"), 5.3, -20)
burst_ring(11.7, 13.9, rel=-17)
for k in range(6):
    put(lib("tail-thump"), 14.2 + k * 0.17, -18)
put(lib("smash-hit"), 16.75, -8)
# setup
put(lib("paper-slide"), 21.2, -20)
put(lib("chomp"), 27.4, -16)
put(lib("hand-whoosh"), 28.3, -20)
for k in (30.6, 30.85, 31.1):
    put(lp(lib("knock"), 4000), k, -12, dur=0.3)
put(lib("paper-slide"), 31.6, -20)
for k in (39.6, 40.1, 41.3):
    put(lib("tick"), k, -18)
put(lib("jingle"), 46.3, -16)
put(lib("paper-slide"), 47.4, -18)
put(lib("whoosh"), 51.9, -14)
put(lib("low-boom"), 52.1, -10)
# the note
for at in (63.2, 66.5, 70.7, 73.9):
    put(lib("pen-scratch"), at, -22)
for at in (63.2, 66.5, 70.7):
    put(lib("stamp"), at, -20)
for at in (75.8, 76.6, 77.6):
    put(lib("stamp"), at, -22)
put(lib("door-creak"), 83.0, -16)
put(lib("radio-click"), 85.6, -16)
for at in (88.0, 88.6, 89.1, 89.5):
    put(hp(lib("thud"), 300), at, -16)
for k in range(8):
    put(lib("footstep"), 94.8 + k * 0.33, -24)
put(lib("stamp"), 102.9, -20)
# night 1
put(lib("bowl-clink"), 106.6, -16)
put(lib("tick-tock"), 109.4, -24, dur=3.0)
for k in range(3):
    put(lib("tick-tock"), 115.4 + k * 2.0, -24, dur=2.0)
for at in [117.45, 117.95, 118.45]:
    put(lp(lib("knock"), 3500), at, -6, dur=0.3)
put(lib("low-boom"), 119.6, -14)
put(lib("stamp"), 124.3, -16)
# night 2 phone
burst_ring(127.2, 134.7)
put(lib("radio-click"), 133.6, -12)
m = int(0.45 * SR)
beep = np.sin(2 * np.pi * 1000 * np.arange(m) / SR) * env(m, 0.005, 0.02) * 0.5
put(beep, 134.5, -16)
put(lib("stamp"), 143.0, -14)
for k in range(5):
    put(lib("page-flip"), 146.2 + k * 0.28, -22)
put(lib("paper-slide"), 153.0, -20)
put(lib("paper-slide"), 162.9, -18)
put(lib("low-boom"), 167.8, -10)
# night 3
for at in [172.38, 172.62, 172.86]:
    put(lp(lib("knock"), 3500), at, -6, dur=0.3)
put(lib("heartbeat"), 184.1, -14)
burst_ring(188.1, 197.6)
# night 4
for k in range(14):
    put(lib("footstep"), 199.6 + k * 0.38, -26)
put(lib("door-scratch"), 205.6, -20)
for k in range(10):
    put(lib("tail-thump"), 206.9 + k * 0.17, -16)
# the cost
put(hp(lib("thud"), 300), 223.3, -16)
put(lp(lib("knock"), 3000), 225.6, -14, dur=0.3)
put(lib("stamp"), 233.0, -22)
# twist
put(lib("engine-rev"), 245.0, -14, dur=2.4, fade=0.8)
put(lib("thud"), 247.7, -16)
put(lib("paper-slide"), 260.8, -18)
put(lib("stamp"), 261.5, -14)
put(lib("low-boom"), 274.3, -12)
put(lib("whoosh"), 277.3, -16)
put(lib("stamp"), 278.6, -14)
put(lib("sub-drop"), 279.55, -10)
for at in (281.3, 283.2, 285.1, 287.6):
    put(lib("stamp"), at, -16)
put(lib("low-boom"), 291.3, -12)
put(lib("low-boom"), 299.6, -10)
# payoff
put(lib("radio-click"), 313.5, -12)
put(lib("stamp"), 314.2, -14)
for k, f in enumerate((1336 + 852, 1336 + 697, 1336 + 697)):  # 9-1-1 tones
    n = int(0.18 * SR)
    tt = np.arange(n) / SR
    tone = (np.sin(2 * np.pi * 852 * tt) + np.sin(2 * np.pi * 1477 * tt)) if k == 0 else (np.sin(2 * np.pi * 697 * tt) + np.sin(2 * np.pi * 1209 * tt))
    put(tone * env(n, 0.005, 0.02) * 0.3, 315.0 + k * 0.3, -20)
put(lib("stamp"), 318.6, -14)
for k in range(5):
    put(lib("footstep"), 317.6 + k * 0.38, -24)
put(lib("spoon-clink"), 320.7, -18)
put(lib("whip"), 322.9, -14)
put(lib("thud"), 322.95, -10)
for k in range(8):
    put(lib("footstep"), 324.8 + k * 0.55, -24)
put(lib("low-boom"), 331.45, -16)
# reunion
put(lib("tail-thump"), 335.5, -18)
# sirens (synth wail, distant)
sw = 900 + 300 * np.sin(2 * np.pi * t / 1.6)
siren = np.sin(2 * np.pi * np.cumsum(sw) / SR) * shape([(0, 0), (345.7, 0), (346.5, 1), (352.4, 0.7), (352.6, 0.25), (360.6, 0.25), (361, 0), (TOTAL, 0)])
put(lp(siren, 2500), 0, -24 + 0)
put(lib("low-boom"), 351.6, -12)
burst_ring(354.5, 360.5)
put(lib("radio-click"), 360.5, -12)
put(lib("sub-drop"), 364.7, -8)
for at in (367.0, 370.9, 376.0):
    put(lib("stamp"), at, -12)
sf.write(f"{OUT}/sfx.wav", np.stack([sfx, sfx], 1).astype(np.float32), SR, subtype="FLOAT")
print("sfx written", round(TOTAL, 2), "s")
