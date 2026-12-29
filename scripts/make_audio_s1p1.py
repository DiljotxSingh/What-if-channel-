"""Shorts S1 "The Last Guard" Part 1: voice bus, free synthesised score and SFX stem (all 48 kHz float WAV, lossless).

  voice.wav : narrator (dry) + Leo through an old ceiling PA + Dana through a walkie-talkie
  music.wav : dark suspense score (low drone, slow pulse, rising tension, cut on the question), ~20 dB under the voice, 3 dB duck
  sfx.wav   : mall hum, footsteps, radio clicks/static, gate shutter, growls, escalator motor, the tinny old song, stings

Then: bash scripts/mix_s1p1.sh  (loudnorm two-pass to -14 LUFS, mux).  Bible §7b: no kiddy sounds, voice is the star.
Run: .venv-tools/bin/python scripts/make_audio_s1p1.py
"""
import json
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000
OUT = "out/s1"
rng = np.random.default_rng(7)


def load(path):
    x, sr = sf.read(path, always_2d=True)
    x = x.mean(1)
    if sr != SR:
        from math import gcd
        g = gcd(SR, sr)
        x = resample_poly(x, SR // g, sr // g)
    return x


def bp(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def lp(x, hz, order=4):
    return sosfilt(butter(order, hz, "lowpass", fs=SR, output="sos"), x)


def hp(x, hz, order=2):
    return sosfilt(butter(order, hz, "highpass", fs=SR, output="sos"), x)


def db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)


def env(n, a, r):
    e = np.ones(n)
    a, r = int(a * SR), int(r * SR)
    if a:
        e[:a] = np.linspace(0, 1, a)
    if r:
        e[-r:] *= np.linspace(1, 0, r)
    return e


words = json.load(open("public/s1/p1.words.json"))
TOTAL = words["total"] + 1.2
N = int(TOTAL * SR)

# ── voice bus ────────────────────────────────────────────────────────────────
narr = load("public/s1/p1-narrator.wav")
leo = load("public/s1/p1-leo.wav")
dana = load("public/s1/p1-dana.wav")

# Leo on a 30-year-old ceiling PA: narrow band, a little grit, short slap echo of a big empty hall
leo_pa = bp(leo, 450, 3400)
leo_pa = np.tanh(leo_pa * 3.0) / 3.0
echo = np.zeros_like(leo_pa)
for d, g in [(0.11, 0.35), (0.23, 0.22), (0.41, 0.12)]:
    k = int(d * SR)
    echo[k:] += leo_pa[:-k] * g
leo_pa = leo_pa + lp(echo, 2500)
# Dana on the radio: tighter band, more saturation, a bed of static while she talks
dana_r = bp(dana, 550, 2900)
dana_r = np.tanh(dana_r * 5.0) / 5.0
span = np.abs(dana) > 1e-4
idx = np.where(span)[0]
stat = np.zeros_like(dana)
if len(idx):
    a, b = idx[0], idx[-1]
    stat[a:b] = bp(rng.standard_normal(b - a), 1500, 6000) * env(b - a, 0.05, 0.1)
vr = db(narr[np.abs(narr) > 1e-3])


def match(x, target_db):
    live = x[np.abs(x) > 1e-3]
    return x * 10 ** ((target_db - db(live)) / 20)


leo_pa = match(leo_pa, vr - 1.5)
dana_r = match(dana_r, vr - 2.0)
stat = stat * 10 ** ((vr - 24 - db(stat[np.abs(stat) > 1e-6])) / 20)
voice = np.zeros(N)
for x in (narr, leo_pa, dana_r, stat):
    voice[: len(x)] += x[:N]
sf.write(f"{OUT}/voice.wav", voice.astype(np.float32), SR, subtype="FLOAT")

# ── music: dark, slow, adult. No melody bells / plucks. ──────────────────────
t = np.arange(N) / SR


def saw(f, ph=0.0):
    return 2 * ((t * f + ph) % 1) - 1


# drone: A1 + E2 detuned saws through a slowly breathing low-pass
drone = sum(saw(f * (1 + d)) for f in (55.0, 82.41) for d in (-0.003, 0.0, 0.004)) / 6
drone_f = lp(drone, 420)
drone_f *= 0.6 + 0.4 * np.sin(2 * np.pi * t / 9) ** 2
# minor-second shimmer (high, quiet, filtered noise tone) under the ghost moments
shimmer = bp(rng.standard_normal(N), 2200, 2600, 2) * 0.25
sh_env = np.interp(t, [0, 44, 47, 52, 58, 69, 72, 78, TOTAL], [0, 0, 0.6, 1, 0.4, 0.4, 1, 0.3, 0.2])
# slow pulse (sub thump every 1.6 s → every 0.8 s as it tightens)
pulse = np.zeros(N)
def thump(at, g=1.0):
    n = int(0.5 * SR)
    tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * (48 * tt + 30 * (1 - np.exp(-tt * 30)) / 30)) * np.exp(-tt * 9) * g
    i = int(at * SR)
    pulse[i : i + n] += s[: max(0, min(n, N - i))]
p_at = 14.3
while p_at < 77.7:
    rate = 1.6 if p_at < 42.8 else 1.1 if p_at < 69.9 else 0.75
    thump(p_at, 0.8 if p_at < 42.8 else 1.0)
    p_at += rate
# rising tension 69.9 -> 77.75 (noise + drone climb), then cut; low held note under the vote
rise_env = np.interp(t, [0, 69.9, 77.7, 77.76, TOTAL], [0, 0, 1, 0, 0])
riser = bp(rng.standard_normal(N), 300, 5000, 2) * 0.3 * rise_env ** 2
riser += saw(110 * (1 + 0.5 * np.clip((t - 69.9) / 7.8, 0, 1))) * 0.15 * rise_env ** 2
riser = lp(riser, 4000)
vote_env = np.interp(t, [0, 77.75, 78.6, TOTAL - 1.2, TOTAL], [0, 0, 1, 1, 0])
vote_bed = lp(saw(55.0) + saw(55.0 * 1.189) * 0.6, 300) * 0.5 * vote_env  # A + C: minor third, unresolved

lvl = np.interp(t, [0, 3, 14, 15, 42, 43, 51.8, 52, 77.7, 77.76, TOTAL], [0.15, 0.5, 0.5, 0.75, 0.75, 0.9, 0.9, 0.7, 1, 0.0, 0.0])
music = (drone_f * lvl + shimmer * sh_env * 0.5 + pulse * 0.9 + riser) + vote_bed
music = lp(music, 8000)

# duck 3 dB under any voice, 20 dB under the voice overall
hop = 1200
frames = N // hop
venv = np.array([np.sqrt(np.mean(voice[i * hop : (i + 1) * hop] ** 2)) for i in range(frames)])
g = (venv > 10 ** ((vr - 20) / 20)).astype(float)
g = np.convolve(g, np.ones(8) / 8, mode="same")
gain = 10 ** (np.interp(np.arange(N), (np.arange(frames) + 0.5) * hop, -3.0 * g) / 20)
music *= gain
mr = db(music[: int(77.7 * SR)][np.abs(music[: int(77.7 * SR)]) > 1e-5])
music *= 10 ** ((vr - 20 - mr) / 20)
st = np.stack([music, np.roll(music, int(0.012 * SR))], 1)  # a touch of width
sf.write(f"{OUT}/music.wav", st.astype(np.float32), SR, subtype="FLOAT")
print(f"voice rms {vr:.1f} dB, music {db(music):.1f} dB")

# ── SFX stem ─────────────────────────────────────────────────────────────────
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


# mall hum: low 60 Hz mains + air, the whole short (inside from 7.45)
hum = (np.sin(2 * np.pi * 60 * t) * 0.3 + np.sin(2 * np.pi * 120 * t) * 0.15 + lp(rng.standard_normal(N), 500) * 0.4)
hum *= np.interp(t, [0, 7.3, 7.6, 77.7, 77.8, TOTAL], [0.25, 0.25, 1, 1, 0.5, 0.5])
put(hum, 0, vr - 30 - db(hum))
# outside wind under the opening
wind = bp(rng.standard_normal(N), 200, 1200, 2) * (0.6 + 0.4 * np.sin(2 * np.pi * t / 3.3))
wind *= np.interp(t, [0, 7.3, 7.5, TOTAL], [1, 1, 0, 0])
put(wind, 0, vr - 26 - db(wind[: int(7 * SR)]))
# footsteps walking in
fs = lib("footstep")
for i in range(8):
    put(fs, 0.2 + i * 0.42, vr - 16 - db(fs) - (0 if i % 2 else 1.5))
# neon sign flicker buzz
put(lib("flicker"), 1.0, vr - 20 - db(lib("flicker")))
# Ray's radio: click + short squelch
rc = lib("radio-click")
put(rc, 16.35, vr - 12 - db(rc))
st0 = lib("static")
put(st0, 16.4, vr - 24 - db(st0), dur=1.4)
put(rc, 19.8, vr - 14 - db(rc))
# flashlight on the floor: low boom on the reveal
boom = lib("low-boom")
put(boom, 20.0, vr - 12 - db(boom))
# rule sheet: pen scratch per rule
pen = lib("pen-scratch")
for r in (28.37, 31.39, 35.69):
    put(pen, r, vr - 20 - db(pen), dur=1.4)
# gate shutter rolling down 38.79-39.9 + slam
n = int(1.15 * SR)
tt = np.arange(n) / SR
ratchet = (np.sin(2 * np.pi * 38 * tt) > 0.6).astype(float) * bp(rng.standard_normal(n), 800, 4000)
ratchet += lp(rng.standard_normal(n), 900) * 0.6
put(ratchet * env(n, 0.05, 0.05), 38.79, vr - 15 - db(ratchet))
th = lib("thud")
put(th, 39.9, vr - 9 - db(th))
# Biscuit growls at the dark, then at the radio
gr = lib("growl")
put(gr, 40.35, vr - 11 - db(gr))
put(gr, 64.6, vr - 15 - db(gr))
# escalator motor starts at 44.17: spin-up hum + step clacks, until the PA voice
n = int((51.9 - 44.17) * SR)
tt = np.arange(n) / SR
spin = np.clip(tt / 0.8, 0, 1)
motor = np.sin(2 * np.pi * (70 * tt + 20 * np.cumsum(spin) / SR)) * 0.5 + lp(rng.standard_normal(n), 300) * 0.4
clack = np.zeros(n)
for k in np.arange(0.6, tt[-1], 0.55):
    i = int(k * SR)
    m = int(0.05 * SR)
    clack[i : i + m] += bp(rng.standard_normal(m), 1200, 5000) * np.exp(-np.arange(m) / SR * 80)
esc = (motor * spin + clack * 1.4) * env(n, 0.2, 1.2)
put(esc, 44.17, vr - 15 - db(esc))
# the tinny old song from speakers that aren't there (47.19 -> fades under Leo): slow, detuned, warbling, AM-radio band
n = int((53.0 - 47.19) * SR)
tt = np.arange(n) / SR
notes = [(0.0, 392.0), (0.9, 349.2), (1.8, 311.1), (2.7, 293.7), (3.6, 311.1), (4.5, 261.6)]
song = np.zeros(n)
wob = 1 + 0.012 * np.sin(2 * np.pi * 0.7 * tt)
for st_, f0 in notes:
    i = int(st_ * SR)
    m = min(n - i, int(1.2 * SR))
    ph = np.cumsum(f0 * wob[i : i + m]) / SR
    tone = np.sin(2 * np.pi * ph) + 0.4 * np.sin(4 * np.pi * ph) + 0.2 * np.sin(6 * np.pi * ph)
    song[i : i + m] += tone * np.exp(-np.arange(m) / SR * 1.5)
pad = np.sin(2 * np.pi * np.cumsum(130.8 * wob) / SR) * 0.35 + np.sin(2 * np.pi * np.cumsum(155.6 * wob) / SR) * 0.3
song = bp(song + pad, 400, 2800)
song += bp(rng.standard_normal(n), 2000, 6000) * 0.03  # record hiss
song *= env(n, 0.6, 1.6)
put(song, 47.19, vr - 17 - db(song))
# Dana's radio: click on, static burst, click off
put(rc, 60.44, vr - 10 - db(rc))
put(st0, 60.5, vr - 16 - db(st0), dur=1.0)
put(rc, 69.5, vr - 12 - db(rc))
# battery cover click + sub drop on "empty"
put(rc, 70.6, vr - 12 - db(rc))
sd = lib("sub-drop")
put(sd, 71.66, vr - 8 - db(sd))
# heartbeat under "the boy starts crying / one floor down"
hb = lib("heartbeat")
put(hb, 73.4, vr - 14 - db(hb), dur=4.3, fade=0.6)
# hard cut to the question + VOTE stamp
put(boom, 77.75, vr - 8 - db(boom))
sp = lib("stamp")
put(sp, 81.9, vr - 12 - db(sp))
sf.write(f"{OUT}/sfx.wav", np.stack([sfx, sfx], 1).astype(np.float32), SR, subtype="FLOAT")
print("sfx written", round(TOTAL, 2), "s")
