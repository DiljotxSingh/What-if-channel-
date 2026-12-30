"""Shorts S3 "The Three Rules" Part 1: voice bus, free synthesised score and SFX stem (48 kHz float WAV, lossless).
Same chain as make_audio_s2p1.py. Then: bash scripts/mix_s3p1.sh 0
  voice : narrator dry; basement voice muffled behind a wooden door (low-pass + boxy room); phone voice through an
          answering-machine speaker (telephone band + light grit)
  music : low C-minor drone with a slow heartbeat pulse from Night 1, drops out for the knocks, tightens into the question
  sfx   : winter wind, snow crunch, pen scratch on the note, car leaving, cat bowl, hallway clock, three knocks,
          old phone bell, machine click + beep, wagging tail thumps, stings
Run: .venv-tools/bin/python scripts/make_audio_s3p1.py
"""
import json
from math import gcd
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000
OUT = "out/s3"
rng = np.random.default_rng(13)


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


words = json.load(open("public/s3/p1.words.json"))
TOTAL = words["total"] + 1.6
N = int(TOTAL * SR)
t = np.arange(N) / SR

# ── voice bus ────────────────────────────────────────────────────────────────
narr = load("public/s3/p1-narrator.wav")
bas = load("public/s3/p1-basement.wav")
phn = load("public/s3/p1-phone.wav")
vr = db(narr)


def room(x, taps):
    y = x.copy()
    for d, g in taps:
        k = int(d * SR)
        y[k:] += x[:-k] * g
    return y


bas_v = lp(bp(bas, 90, 5000, 2), 1900, 2)  # through a wooden door
bas_v = room(bas_v, ((0.019, 0.35), (0.037, 0.25), (0.061, 0.15), (0.093, 0.08)))  # small concrete basement
phn_v = bp(phn, 320, 3400)
phn_v = np.tanh(phn_v * 3.0) / 3.0
phn_v = room(phn_v, ((0.011, 0.12),))


def match(x, target):
    return x * 10 ** ((target - db(x)) / 20)


bas_v = match(bas_v, vr - 2.0)
phn_v = match(phn_v, vr - 1.5)
voice = np.zeros(N)
for x in (narr, bas_v, phn_v):
    voice[: len(x)] += x[:N]
sf.write(f"{OUT}/voice.wav", voice.astype(np.float32), SR, subtype="FLOAT")

# ── music ────────────────────────────────────────────────────────────────────


def saw(f):
    return 2 * ((t * f) % 1) - 1


drone = sum(saw(f * (1 + d)) for f in (65.41, 98.0, 77.78) for d in (-0.003, 0.0, 0.004)) / 9  # C2, G2, Eb2
drone = lp(drone, 340) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 9) ** 2)
pulse = np.zeros(N)


def thump(at, g=1.0):
    n = int(0.45 * SR)
    tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * 50 * tt) * np.exp(-tt * 10) * g
    i = int(at * SR)
    m = max(0, min(n, N - i))
    pulse[i : i + m] += s[:m]


p = 25.0
while p < 79.8:
    if not (38.2 <= p < 42.0 or 55.6 <= p < 61.0):
        thump(p, 0.8 if p < 51.5 else 1.0)
        if p >= 51.5:
            thump(p + 0.22, 0.6)  # heartbeat after "your heart stops"
    p += 1.6 if p < 51.5 else 1.1 if p < 69.0 else 0.8
shimmer = bp(rng.standard_normal(N), 2200, 2600, 2) * 0.22
sh_env = np.interp(t, [0, 25, 38, 42.1, 50.8, 62.6, 68.5, 74, 79.9, TOTAL], [0.1, 0.2, 0.3, 0.8, 0.5, 0.9, 0.5, 0.7, 0.4, 0.2])
rise = np.interp(t, [0, 69.0, 79.95, 80.0, TOTAL], [0, 0, 1, 0, 0])
riser = lp(bp(rng.standard_normal(N), 300, 5000, 2) * 0.3 * rise ** 2 + saw(130.8 * (1 + 0.5 * np.clip((t - 69) / 11, 0, 1))) * 0.15 * rise ** 2, 4000)
vote_env = np.interp(t, [0, 80.0, 80.9, TOTAL - 1.4, TOTAL], [0, 0, 1, 1, 0])
vote_bed = lp(saw(65.41) + saw(65.41 * 1.189) * 0.6, 300) * 0.5 * vote_env
lvl = np.interp(t, [0, 3, 23, 25, 38.1, 38.2, 41.9, 42.6, 79.95, 80.0, TOTAL], [0.35, 0.5, 0.5, 0.7, 0.7, 0.0, 0.0, 0.9, 1.0, 0.0, 0.0])
music = drone * lvl + shimmer * sh_env * 0.5 * (lvl > 0) + pulse * 0.9 + riser + vote_bed
music = lp(music, 8000)
hop = 1200
frames = N // hop
venv = np.array([np.sqrt(np.mean(voice[i * hop : (i + 1) * hop] ** 2)) for i in range(frames)])
g = np.convolve((venv > 10 ** ((vr - 20) / 20)).astype(float), np.ones(8) / 8, mode="same")
music *= 10 ** (np.interp(np.arange(N), (np.arange(frames) + 0.5) * hop, -3.0 * g) / 20)
mr = db(music[: int(80 * SR)])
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


# winter wind outside (loud outdoors, faint through the walls indoors)
wind = bp(rng.standard_normal(N), 150, 1400, 2) * (0.7 + 0.3 * np.sin(2 * np.pi * t / 5.3) * np.sin(2 * np.pi * t / 2.1))
wind *= np.interp(t, [0, 6.1, 6.3, 23.1, 23.3, 29.4, 29.6, 79.9, 80.1, TOTAL], [1, 1, 0.25, 0.25, 1, 1, 0.2, 0.2, 0, 0])
put(wind, 0, vr - 28 - db(wind))
# envelope + keys + note
put(lib("paper-slide"), 1.6, vr - 18 - db(lib("paper-slide")))
put(lib("jingle"), 6.4, vr - 16 - db(lib("jingle")))
put(lib("paper-slide"), 8.1, vr - 18 - db(lib("paper-slide")))
ps = lib("pen-scratch")
for at in (9.32, 10.2, 13.24, 14.1, 17.97, 18.9, 21.87):
    put(ps, at, vr - 22 - db(ps))
put(lib("stamp"), 13.3, vr - 20 - db(lib("stamp")))
# car pulls away
er = lib("engine-rev")
put(er, 23.3, vr - 14 - db(er), dur=1.6, fade=0.6)
# cat bowl
put(lib("bowl-clink"), 30.6, vr - 16 - db(lib("bowl-clink")))
put(lib("stamp"), 32.4, vr - 20 - db(lib("stamp")))
# hallway clock
tt = lib("tick-tock")
for k in range(int((38.2 - 34.0) / 2) + 1):
    put(tt, 34.0 + k * 2.0, vr - 22 - db(tt), dur=2.0)
# three knocks (dry, close, a little low)
kn = lp(lib("knock"), 3500)
for at in (38.95, 39.27, 39.6):
    put(kn, at, vr - 6 - db(kn), dur=0.3)
put(lib("low-boom"), 41.9, vr - 12 - db(lib("low-boom")))
# heartbeat
hb = lib("heartbeat")
put(hb, 51.6, vr - 14 - db(hb))
# old phone bell: two bursts of a real bell sound
rg = lib("ring-loud")
for at in (55.9, 58.2):
    put(rg, at, vr - 14 - db(rg), dur=1.6, fade=0.2)
# machine: click, beep
put(lib("radio-click"), 61.0, vr - 12 - db(lib("radio-click")))
m = int(0.45 * SR)
tm = np.arange(m) / SR
beep = np.sin(2 * np.pi * 1000 * tm) * env(m, 0.005, 0.02) * 0.5
put(beep, 61.9, vr - 16 - db(beep))
# open line hiss under "the line... is still open"
hiss = bp(rng.standard_normal(N), 400, 3200, 2) * np.interp(t, [0, 68.4, 68.5, 79.9, 80.0, TOTAL], [0, 0, 1, 1, 0, 0])
put(hiss, 0, vr - 34 - db(hiss[int(69 * SR) : int(79 * SR)]))
# "Pepper?" sting, red X
put(lib("stamp"), 70.9, vr - 14 - db(lib("stamp")))
# Biscuit's footsteps, then the tail thumping against the door
fs = lib("footstep")
for k in range(10):
    put(fs, 74.3 + k * 0.33, vr - 24 - db(fs))
th = lib("tail-thump")
for k in range(8):
    put(th, 78.7 + k * 0.17, vr - 16 - db(th))
# the cut to the question, VOTE
put(lib("sub-drop"), 79.9, vr - 8 - db(lib("sub-drop")))
put(lib("stamp"), 82.82, vr - 12 - db(lib("stamp")))
sf.write(f"{OUT}/sfx.wav", np.stack([sfx, sfx], 1).astype(np.float32), SR, subtype="FLOAT")
print("sfx written", round(TOTAL, 2), "s")
