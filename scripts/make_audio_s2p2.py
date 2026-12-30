"""Shorts S2 "Texts From Tomorrow" Part 2: voice bus, free synthesised score and SFX stem (48 kHz float WAV, lossless).
Same chain as make_audio_s1p1.py. Then: bash scripts/mix_s2p1.sh 0
  voice : narrator dry; "Me · Tomorrow" close and cold (light band-limit + small room); "Me · The Day After" the same voice,
          breaking up (1% battery: band-limit, grit, short dropouts)
  music : D-minor drone, slow pulse that tightens, total silence in the power cut, rise into the question; 20 dB under, 3 dB duck
  sfx   : rain, phone buzzes + a pitched-down text tone, glass smash, phone ring, fridge hum / power cut / back on, growl, stings
Run: .venv-tools/bin/python scripts/make_audio_s2p2.py
"""
import json
from math import gcd
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000
OUT = "out/s2"
rng = np.random.default_rng(11)


def load(path):
    x, sr = sf.read(path, always_2d=True)
    x = x.mean(1)
    if sr != SR:
        g = gcd(SR, sr)
        x = resample_poly(x, SR // g, sr // g)
    return x


def bp(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def lp(x, hz, order=4):
    return sosfilt(butter(order, hz, "lowpass", fs=SR, output="sos"), x)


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


words = json.load(open("public/s2/p2.words.json"))
TOTAL = words["total"] + 1.6
N = int(TOTAL * SR)
t = np.arange(N) / SR

# ── voice bus ────────────────────────────────────────────────────────────────
narr = load("public/s2/p2-narrator.wav")
tom = load("public/s2/p2-tomorrow.wav")
day = load("public/s2/p2-dayafter.wav")
sam = load("public/s2/p2-sam.wav")
vr = db(narr)


def room(x, taps=((0.031, 0.18), (0.047, 0.12), (0.067, 0.08))):
    y = x.copy()
    for d, g in taps:
        k = int(d * SR)
        y[k:] += x[:-k] * g
    return y


tom_v = room(bp(tom, 160, 7000, 2))
day_v = bp(day, 300, 4500)
day_v = np.tanh(day_v * 4.0) / 4.0
gate = np.ones(len(day_v))
nz = np.where(np.abs(day) > 1e-3)[0]
for k in rng.uniform(nz[0] / SR + 0.6, nz[-1] / SR - 0.4, 5):
    i = int(k * SR)
    gate[i : i + int(rng.uniform(0.03, 0.06) * SR)] = 0.15
gate = np.convolve(gate, np.ones(96) / 96, mode="same")
day_v = room(day_v * gate)
sam_v = room(bp(sam, 90, 12000, 2), ((0.012, 0.15), (0.023, 0.1)))  # in the bus, right next to you


def match(x, target):
    return x * 10 ** ((target - db(x)) / 20)


tom_v = match(tom_v, vr - 1.0)
day_v = match(day_v, vr - 1.0)
sam_v = match(sam_v, vr - 0.5)
voice = np.zeros(N)
for x in (narr, tom_v, day_v, sam_v):
    voice[: len(x)] += x[:N]
sf.write(f"{OUT}/p2-voice.wav", voice.astype(np.float32), SR, subtype="FLOAT")

# ── music ────────────────────────────────────────────────────────────────────


def saw(f):
    return 2 * ((t * f) % 1) - 1


drone = sum(saw(f * (1 + d)) for f in (73.42, 110.0) for d in (-0.003, 0.0, 0.004)) / 6  # D2 + A2
drone = lp(drone, 380) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 8) ** 2)
pulse = np.zeros(N)


def thump(at, g=1.0):
    n = int(0.45 * SR)
    tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 10) * g
    i = int(at * SR)
    m = max(0, min(n, N - i))
    pulse[i : i + m] += s[:m]


p = 10.6
while p < 77.5:
    if not (47.6 <= p < 53.9):
        thump(p, 0.8 if p < 26.8 else 1.0)
    p += 1.4 if p < 26.8 else 0.9 if p < 36.4 else 1.2 if p < 57 else 0.75
shimmer = bp(rng.standard_normal(N), 2500, 2900, 2) * 0.22
sh_env = np.interp(t, [0, 10.6, 20.4, 26.2, 34.3, 38.7, 47.7, 54, 57, 66, 74, 77.6, TOTAL], [0.2, 0.4, 0.8, 0.5, 1.0, 0.6, 1.0, 0.3, 0.6, 0.9, 0.6, 0.4, 0.2])
rise = np.interp(t, [0, 47.7, 50.8, 50.85, 66.0, 77.55, 77.6, TOTAL], [0, 0, 1, 0, 0, 1, 0, 0])
riser = lp(bp(rng.standard_normal(N), 300, 5000, 2) * 0.3 * rise ** 2 + saw(146.8 * (1 + 0.4 * rise)) * 0.15 * rise ** 2, 4000)
vote_env = np.interp(t, [0, 77.6, 78.5, TOTAL - 1.4, TOTAL], [0, 0, 1, 1, 0])
vote_bed = lp(saw(73.42) + saw(73.42 * 1.189) * 0.6, 300) * 0.5 * vote_env
lvl = np.interp(t, [0, 2, 4.4, 50.8, 50.9, 53.9, 54.6, 77.55, 77.6, TOTAL], [0.5, 0.6, 0.5, 0.9, 0.0, 0.0, 0.8, 1.0, 0.0, 0.0])
music = drone * lvl + shimmer * sh_env * 0.5 * (lvl > 0) + pulse * 0.9 + riser + vote_bed
music = lp(music, 8000)
hop = 1200
frames = N // hop
venv = np.array([np.sqrt(np.mean(voice[i * hop : (i + 1) * hop] ** 2)) for i in range(frames)])
g = np.convolve((venv > 10 ** ((vr - 20) / 20)).astype(float), np.ones(8) / 8, mode="same")
music *= 10 ** (np.interp(np.arange(N), (np.arange(frames) + 0.5) * hop, -3.0 * g) / 20)
mr = db(music[: int(77.5 * SR)])
music *= 10 ** ((vr - 20 - mr) / 20)
sf.write(f"{OUT}/p2-music.wav", np.stack([music, np.roll(music, int(0.012 * SR))], 1).astype(np.float32), SR, subtype="FLOAT")
print(f"voice rms {vr:.1f} dB, music {db(music):.1f} dB")

# ── SFX ──────────────────────────────────────────────────────────────────────
sfx = np.zeros(N)


def put(x, at, g_db, dur=None, fade=0.03):
    if dur is not None:
        x = x[: int(dur * SR)].copy()
        x *= env(len(x), 0, min(fade, len(x) / SR))
    i = int(at * SR)
    n = min(len(x), N - i)
    sfx[i : i + n] += x[:n] * 10 ** (g_db / 20)


def lib(name):
    return load(f"public/sfx/{name}.wav")


def loop(x, n):
    return np.tile(x, n // len(x) + 1)[:n]


# poll card tick, DAY 2 stamp
put(lib("stamp"), 2.0, vr - 18 - db(lib("stamp")))
put(lib("stamp"), 2.84, vr - 16 - db(lib("stamp")))
# bus arrives, doors hiss
put(lib("bus-pass"), 4.5, vr - 14 - db(lib("bus-pass")), dur=1.6, fade=0.4)
put(lib("slide-door"), 6.0, vr - 14 - db(lib("slide-door")))
# engine rumble inside the bus (stops at Maple, rolls again after the doors close)
idle = loop(lib("bus-idle"), N)
idle *= np.interp(t, [0, 7.5, 7.7, 10.5, 10.7, 26.5, 26.7, 77.5, 77.7, TOTAL], [0, 0, 1, 1, 0.25, 0.25, 1, 1, 0, 0])
put(idle, 0, vr - 27 - db(idle[int(8 * SR) : int(10 * SR)]))
# phone buzz + a pitched-down text tone (same as Part 1)
n = int(0.5 * SR)
tt = np.arange(n) / SR
buzz = np.sign(np.sin(2 * np.pi * 150 * tt)) * (np.sin(2 * np.pi * 4 * tt) > -0.2) * 0.5
buzz = lp(buzz, 900) * env(n, 0.01, 0.05)
m = int(0.6 * SR)
tm = np.arange(m) / SR
tone = (np.sin(2 * np.pi * 740 * tm) * np.exp(-tm * 9) + np.sin(2 * np.pi * 554 * tm) * np.exp(-(tm - 0.12).clip(0) * 9) * (tm > 0.12)) * 0.6
for at in (10.74, 57.18):
    put(buzz, at, vr - 16 - db(buzz))
    put(tone, at + 0.1, vr - 17 - db(tone))
for at in (17.35, 61.52):
    put(buzz, at, vr - 15 - db(buzz))
    put(resample_poly(tone, 4, 3), at + 0.1, vr - 16 - db(tone))
# stop chimes 1..7 (the counter)
ding = lib("ding")
for at in (26.88, 27.98, 29.4, 30.9, 32.26, 33.42):
    put(ding, at, vr - 22 - db(ding), dur=0.5, fade=0.2)
put(ding, 34.34, vr - 16 - db(ding), dur=0.8, fade=0.3)
put(lib("low-boom"), 34.34, vr - 14 - db(lib("low-boom")))
# "Stay."
put(lib("stamp"), 40.99, vr - 16 - db(lib("stamp")))
# doors close, bus pulls away
put(lib("slide-door"), 44.95, vr - 15 - db(lib("slide-door")))
put(lib("engine-rev"), 46.2, vr - 18 - db(lib("engine-rev")), dur=1.6, fade=0.5)
# the truck: horn + pass + boom, then silence
put(lib("bus-horn"), 49.9, vr - 12 - db(lib("bus-horn")), dur=1.2, fade=0.3)
put(lib("bus-pass"), 50.6, vr - 9 - db(lib("bus-pass")), dur=1.6, fade=0.4)
put(lib("sub-drop"), 51.0, vr - 9 - db(lib("sub-drop")))
put(lib("heartbeat"), 54.2, vr - 16 - db(lib("heartbeat")))
put(lib("heartbeat"), 55.2, vr - 16 - db(lib("heartbeat")))
# "too late", rule 2, the cut to the question, VOTE
put(lib("low-boom"), 65.99, vr - 12 - db(lib("low-boom")))
put(lib("stamp"), 74.72, vr - 12 - db(lib("stamp")))
put(lib("sub-drop"), 77.6, vr - 8 - db(lib("sub-drop")))
put(lib("stamp"), 81.52, vr - 12 - db(lib("stamp")))
sf.write(f"{OUT}/p2-sfx.wav", np.stack([sfx, sfx], 1).astype(np.float32), SR, subtype="FLOAT")
print("sfx written", round(TOTAL, 2), "s")
