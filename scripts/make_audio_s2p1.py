"""Shorts S2 "Texts From Tomorrow" Part 1: voice bus, free synthesised score and SFX stem (48 kHz float WAV, lossless).
Same chain as make_audio_s1p1.py. Then: bash scripts/mix_s2p1.sh 0
  voice : narrator dry; "Me · Tomorrow" close and cold (light band-limit + small room); "Me · The Day After" the same voice,
          breaking up (1% battery: band-limit, grit, short dropouts)
  music : D-minor drone, slow pulse that tightens, total silence in the power cut, rise into the question; 20 dB under, 3 dB duck
  sfx   : rain, phone buzzes + a pitched-down text tone, glass smash, phone ring, fridge hum / power cut / back on, growl, stings
Run: .venv-tools/bin/python scripts/make_audio_s2p1.py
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


words = json.load(open("public/s2/p1.words.json"))
TOTAL = words["total"] + 1.6
N = int(TOTAL * SR)
t = np.arange(N) / SR

# ── voice bus ────────────────────────────────────────────────────────────────
narr = load("public/s2/p1-narrator.wav")
tom = load("public/s2/p1-tomorrow.wav")
day = load("public/s2/p1-dayafter.wav")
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
# 1% battery: a few short dropouts
gate = np.ones(len(day_v))
nz = np.where(np.abs(day) > 1e-3)[0]
if len(nz):
    for k in rng.uniform(nz[0] / SR + 0.6, nz[-1] / SR - 0.4, 4):
        i = int(k * SR)
        m = int(rng.uniform(0.03, 0.07) * SR)
        gate[i : i + m] = 0.15
gate = np.convolve(gate, np.ones(96) / 96, mode="same")
day_v = room(day_v * gate)


def match(x, target):
    return x * 10 ** ((target - db(x)) / 20)


tom_v = match(tom_v, vr - 1.0)
day_v = match(day_v, vr - 1.0)
voice = np.zeros(N)
for x in (narr, tom_v, day_v):
    voice[: len(x)] += x[:N]
sf.write(f"{OUT}/voice.wav", voice.astype(np.float32), SR, subtype="FLOAT")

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


p = 8.0
while p < 76.0:
    if not (40.08 <= p < 43.78):
        thump(p, 0.8 if p < 46.7 else 1.0)
    p += 1.5 if p < 46.7 else 1.0 if p < 64.5 else 0.7
shimmer = bp(rng.standard_normal(N), 2500, 2900, 2) * 0.22
sh_env = np.interp(t, [0, 46.7, 50.8, 57.3, 64.5, 70.2, 76.0, TOTAL], [0.2, 0.2, 0.7, 0.4, 1.0, 0.6, 0.4, 0.2])
rise = np.interp(t, [0, 64.5, 76.05, 76.1, TOTAL], [0, 0, 1, 0, 0])
riser = lp(bp(rng.standard_normal(N), 300, 5000, 2) * 0.3 * rise ** 2 + saw(146.8 * (1 + 0.5 * np.clip((t - 64.5) / 11.5, 0, 1))) * 0.15 * rise ** 2, 4000)
vote_env = np.interp(t, [0, 76.1, 77.0, TOTAL - 1.4, TOTAL], [0, 0, 1, 1, 0])
vote_bed = lp(saw(73.42) + saw(73.42 * 1.189) * 0.6, 300) * 0.5 * vote_env
lvl = np.interp(t, [0, 3, 40.0, 40.1, 43.7, 44.5, 76.05, 76.1, TOTAL], [0.3, 0.6, 0.6, 0.0, 0.0, 0.8, 1.0, 0.0, 0.0])
music = drone * lvl + shimmer * sh_env * 0.5 * (lvl > 0) + pulse * 0.9 + riser + vote_bed
music = lp(music, 8000)
hop = 1200
frames = N // hop
venv = np.array([np.sqrt(np.mean(voice[i * hop : (i + 1) * hop] ** 2)) for i in range(frames)])
g = np.convolve((venv > 10 ** ((vr - 20) / 20)).astype(float), np.ones(8) / 8, mode="same")
music *= 10 ** (np.interp(np.arange(N), (np.arange(frames) + 0.5) * hop, -3.0 * g) / 20)
mr = db(music[: int(76 * SR)])
music *= 10 ** ((vr - 20 - mr) / 20)
sf.write(f"{OUT}/music.wav", np.stack([music, np.roll(music, int(0.012 * SR))], 1).astype(np.float32), SR, subtype="FLOAT")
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


# rain in the bedroom scenes
rain = bp(rng.standard_normal(N), 800, 7000, 2) * (0.8 + 0.2 * np.sin(2 * np.pi * t / 2.7))
rain *= np.interp(t, [0, 12.8, 13.1, 46.6, 46.9, 57.2, 57.5, 70.5, 70.8, 76.0, 76.2, TOTAL], [1, 1, 0.3, 0.3, 1, 1, 0.3, 0.3, 1, 1, 0, 0])
put(rain, 0, vr - 30 - db(rain))
# phone buzz (vibration motor) + a text tone pitched DOWN (slightly wrong)
n = int(0.5 * SR)
tt = np.arange(n) / SR
buzz = np.sign(np.sin(2 * np.pi * 150 * tt)) * (np.sin(2 * np.pi * 4 * tt) > -0.2) * 0.5
buzz = lp(buzz, 900) * env(n, 0.01, 0.05)
m = int(0.6 * SR)
tm = np.arange(m) / SR
tone = (np.sin(2 * np.pi * 740 * tm) * np.exp(-tm * 9) + np.sin(2 * np.pi * 554 * tm) * np.exp(-(tm - 0.12).clip(0) * 9) * (tm > 0.12)) * 0.6
for at in (0.3, 8.15, 19.46, 30.75, 37.18, 50.81):
    put(buzz, at - 0.25, vr - 18 - db(buzz))
    put(tone, at - 0.15, vr - 17 - db(tone))
# the second sender: double buzz + the tone lower again
for k in (0, 0.6):
    put(buzz, 57.6 + k, vr - 15 - db(buzz))
put(resample_poly(tone, 4, 3), 60.3, vr - 15 - db(tone))
put(buzz, 64.3, vr - 16 - db(buzz))
# glass knocked off the desk
gs = lib("glass-smash")
put(gs, 16.55, vr - 10 - db(gs))
# mom calling
rs = lib("ring-soft")
put(rs, 33.4, vr - 16 - db(rs), dur=1.2, fade=0.2)
# fridge hum, then power cut and back
hum = (np.sin(2 * np.pi * 60 * t) * 0.3 + np.sin(2 * np.pi * 120 * t) * 0.2 + lp(rng.standard_normal(N), 400) * 0.3)
hum *= np.interp(t, [0, 28.2, 28.4, 40.06, 40.1, 43.78, 44.3, 46.6, 46.8, TOTAL], [0, 0, 1, 1, 0, 0, 1, 1, 0, 0])
put(hum, 0, vr - 27 - db(hum))
pd = lib("power-down")
put(pd, 40.0, vr - 12 - db(pd))
fl = lib("flicker")
put(fl, 43.7, vr - 16 - db(fl))
# clock ticking in the dark (the count)
tk = lib("empty-tick")
for i in range(7):
    put(tk, 40.6 + i * 0.5, vr - 20 - db(tk), dur=0.2)
# checks stamped
st = lib("stamp")
for at in (16.8, 34.56, 44.0):
    put(st, at, vr - 18 - db(st))
# Biscuit growls at the phone
gr = lib("growl")
put(gr, 70.74, vr - 11 - db(gr))
# "the dog" realisation, the cut to the question, VOTE
put(lib("sub-drop"), 74.9, vr - 8 - db(lib("sub-drop")))
put(lib("low-boom"), 76.1, vr - 8 - db(lib("low-boom")))
put(st, 78.84, vr - 12 - db(st))
sf.write(f"{OUT}/sfx.wav", np.stack([sfx, sfx], 1).astype(np.float32), SR, subtype="FLOAT")
print("sfx written", round(TOTAL, 2), "s")
