"""Shorts S2 "Texts From Tomorrow" Part 3 (both versions): voice bus, free synthesised score and SFX stem (48 kHz float WAV).
Same chain as make_audio_s2p2.py. Then: bash scripts/mix_s2p3.sh a|b [preview_start]
  voice : narrator dry; Me·Tomorrow close and cold; Me·The Day After breaking up (1% battery); Sam in the room
          (a text Sam receives from tomorrow is band-limited like the Me texts); "you" out loud dry, small room
  music : D-minor drone + pulse, drops to silence on the key beats, rises into each reveal; 20 dB under the voice, 3 dB duck
  sfx   : rain / bus rumble beds, phone buzz + pitched-down text tone, deletes, midnight, stamps, booms, heartbeat
Run: .venv-tools/bin/python scripts/make_audio_s2p3.py a   (or b)
"""
import json, sys
from math import gcd
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

V = sys.argv[1] if len(sys.argv) > 1 else "a"
SR = 48000
OUT = "out/s2"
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


def room(x, taps=((0.031, 0.18), (0.047, 0.12), (0.067, 0.08))):
    y = x.copy()
    for d, g in taps:
        k = int(d * SR)
        y[k:] += x[:-k] * g
    return y


def match(x, target):
    return x * 10 ** ((target - db(x)) / 20) if np.any(np.abs(x) > 1e-5) else x


meta = json.load(open(f"public/s2/p3{V}.words.json"))
CL = meta["clips"]
TOTAL = meta["total"] + 1.6
N = int(TOTAL * SR)
t = np.arange(N) / SR


def stem(name):
    x = load(f"public/s2/p3{V}-{name}.wav")
    return np.pad(x, (0, max(0, N - len(x))))[:N]


# ── voice bus ────────────────────────────────────────────────────────────────
narr, tom, day, sam, me = (stem(n) for n in ("narr", "tom", "day", "sam", "me"))
vr = db(narr)
tom_v = room(bp(tom, 160, 7000, 2))
day_v = np.tanh(bp(day, 300, 4500) * 4.0) / 4.0
gate = np.ones(N)
nz = np.where(np.abs(day) > 1e-3)[0]
if len(nz):
    for k in rng.uniform(nz[0] / SR + 0.6, nz[-1] / SR - 0.4, 4):
        i = int(k * SR)
        gate[i : i + int(rng.uniform(0.03, 0.06) * SR)] = 0.15
gate = np.convolve(gate, np.ones(96) / 96, mode="same")
day_v = room(day_v * gate)
# Sam: in the room with you; the one line Sam's phone "sends" from tomorrow (B) sounds like the Me texts
textwin = np.zeros(N)
if "SAM_B2" in CL:
    a, b = CL["SAM_B2"]
    textwin[int((a - 0.05) * SR) : int((b + 0.1) * SR)] = 1
sam_room = room(bp(sam, 90, 12000, 2), ((0.012, 0.15), (0.023, 0.1)))
sam_text = room(bp(sam, 200, 6500, 2))
sam_v = match(sam_room * (1 - textwin), vr - 0.5) + match(sam_text * textwin, vr - 1.0)
me_v = room(bp(me, 90, 12000, 2), ((0.012, 0.15), (0.023, 0.1)))
voice = narr + match(tom_v, vr - 1.0) + match(day_v, vr - 1.0) + sam_v + match(me_v, vr - 0.5)
sf.write(f"{OUT}/p3{V}-voice.wav", voice.astype(np.float32), SR, subtype="FLOAT")

# ── per-version cue sheet (seconds on the assembled timeline) ────────────────
if V == "a":
    Q = 68.6  # the question
    PULSE = [(6.0, 1.4), (17.0, 1.1), (29.3, 1.5), (34.6, 1.0), (45.9, 0.85), (49.5, 1.6), (59.5, 0.8), (Q, 0)]
    SILENT = [(16.0, 17.1), (58.7, 59.5)]
    HITS = [(4.3, "stamp", -16), (12.4, "low-boom", -15), (34.7, "low-boom", -13), (46.0, "stamp", -18), (47.14, "stamp", -18), (48.37, "low-boom", -13), (57.15, "low-boom", -12), (66.6, "sub-drop", -10)]
    RISERS = [(8.5, 12.4), (31.5, 34.7), (61.0, 65.9), (Q - 2.4, Q)]
    BUZZ = [(17.2, "tm"), (22.55, "da"), (34.7, "sam"), (59.62, "sam")]
    BEDS = [("rain", 3.0, 29.2, -30), ("bus-idle", 29.3, 45.8, -27), ("rain", 49.5, Q, -32)]
    EXTRA = [(50.95, "text-pop", -20, None), (53.2, "notify-pop", -24, None), (54.2, "tick", -22, None), (55.39, "tick", -22, None), (56.23, "tick", -18, None)]
    VOTE = 71.54
else:
    Q = 67.0
    PULSE = [(4.6, 1.5), (13.2, 0.9), (27.3, 0), (28.5, 1.0), (36.7, 1.6), (46.7, 0.85), (53.7, 0.8), (63.3, 1.4), (Q, 0)]
    SILENT = [(27.2, 28.5), (45.9, 46.8)]
    HITS = [(11.27, "low-boom", -16), (14.77, "stamp", -18), (27.5, "sub-drop", -11), (32.0, "low-boom", -12), (44.2, "low-boom", -13), (61.38, "sub-drop", -10)]
    RISERS = [(22.6, 27.2), (29.6, 32.0), (56.0, 60.7), (Q - 2.4, Q)]
    BUZZ = [(28.55, "sam"), (46.85, "da")]
    BEDS = [("rain", 3.0, 27.2, -30), ("rain", 28.5, Q, -33)]
    EXTRA = [(18.63, "reverse-suck", -22, 0.4), (19.43, "reverse-suck", -22, 0.4), (20.36, "reverse-suck", -22, 0.4), (21.36, "reverse-suck", -20, 0.5), (24.4, "power-down", -24, 1.2),
             (13.47, "tick-tock", -28, 9.0), (40.74, "stamp", -22, None), (63.5, "footstep", -26, None), (64.1, "footstep", -26, None), (64.7, "footstep", -26, None), (65.56, "heartbeat", -18, None), (66.4, "heartbeat", -18, None)]
    VOTE = 71.31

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


silent = np.zeros(N, bool)
for a, b in SILENT:
    silent[int(a * SR) : int(b * SR)] = True
for (a, step), (b, _) in zip(PULSE, PULSE[1:]):
    p = a
    while step and p < b - 0.1:
        if not silent[int(p * SR)]:
            thump(p, 0.75 if step > 1.2 else 1.0)
        p += step
shimmer = bp(rng.standard_normal(N), 2500, 2900, 2) * 0.22
rise = np.zeros(N)
for a, b in RISERS:
    k = (t >= a) & (t < b)
    rise[k] = (t[k] - a) / (b - a)
riser = lp(bp(rng.standard_normal(N), 300, 5000, 2) * 0.3 * rise ** 2, 4000)
riser += lp(np.sin(2 * np.pi * np.cumsum(146.8 * (1 + 0.4 * rise)) / SR), 3000) * 0.12 * rise ** 2
vote_env = np.interp(t, [0, Q, Q + 0.9, TOTAL - 1.4, TOTAL], [0, 0, 1, 1, 0])
vote_bed = lp(saw(73.42) + saw(73.42 * 1.189) * 0.6, 300) * 0.5 * vote_env
lvl = np.interp(t, [0, 2, 5, Q - 0.05, Q, TOTAL], [0.5, 0.6, 0.6, 1.0, 0.0, 0.0])
lvl = lvl * (~silent) * np.convolve((~silent).astype(float), np.ones(2400) / 2400, mode="same")
music = drone * lvl + shimmer * (0.3 + 0.5 * rise) * (lvl > 0) + pulse * 0.9 * (~silent) + riser * (~silent) + vote_bed
music = lp(music, 8000)
hop = 1200
frames = N // hop
venv = np.array([np.sqrt(np.mean(voice[i * hop : (i + 1) * hop] ** 2)) for i in range(frames)])
g = np.convolve((venv > 10 ** ((vr - 20) / 20)).astype(float), np.ones(8) / 8, mode="same")
music *= 10 ** (np.interp(np.arange(N), (np.arange(frames) + 0.5) * hop, -3.0 * g) / 20)
mr = db(music[: int(Q * SR)])
music *= 10 ** ((vr - 20 - mr) / 20)
sf.write(f"{OUT}/p3{V}-music.wav", np.stack([music, np.roll(music, int(0.012 * SR))], 1).astype(np.float32), SR, subtype="FLOAT")
print(f"{V}: voice rms {vr:.1f} dB, music {db(music[: int(Q * SR)]):.1f} dB")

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


put(lib("stamp"), 2.0, vr - 18 - db(lib("stamp")))  # poll tick
put(lib("stamp"), 3.06 if V == "a" else 3.67, vr - 16 - db(lib("stamp")))  # DAY 3
for name, a, b, g_db in BEDS:
    x = loop(lib(name), int((b - a) * SR))
    x *= env(len(x), 0.6, 0.6)
    put(x, a, vr + g_db - db(x))
n = int(0.5 * SR)
tt = np.arange(n) / SR
buzz = lp(np.sign(np.sin(2 * np.pi * 150 * tt)) * (np.sin(2 * np.pi * 4 * tt) > -0.2) * 0.5, 900) * env(n, 0.01, 0.05)
m = int(0.6 * SR)
tm = np.arange(m) / SR
tone = (np.sin(2 * np.pi * 740 * tm) * np.exp(-tm * 9) + np.sin(2 * np.pi * 554 * tm) * np.exp(-(tm - 0.12).clip(0) * 9) * (tm > 0.12)) * 0.6
for at, kind in BUZZ:
    put(buzz, at, vr - 15 - db(buzz))
    tn = resample_poly(tone, 4, 3) if kind == "da" else resample_poly(tone, 5, 6) if kind == "sam" else tone
    put(tn, at + 0.1, vr - 16 - db(tn))
for at, name, g_db in HITS:
    put(lib(name), at, vr + g_db - db(lib(name)))
for at, name, g_db, dur in EXTRA:
    x = lib(name)
    put(x, at, vr + g_db - db(x), dur=dur, fade=0.2 if dur else 0.03)
put(lib("sub-drop"), Q, vr - 8 - db(lib("sub-drop")))
put(lib("stamp"), VOTE, vr - 12 - db(lib("stamp")))
sf.write(f"{OUT}/p3{V}-sfx.wav", np.stack([sfx, sfx], 1).astype(np.float32), SR, subtype="FLOAT")
print(f"{V}: sfx written, {TOTAL:.2f} s")
