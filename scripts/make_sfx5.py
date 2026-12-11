"""Episode 5 sound effects (rewind, smash, ringing, school, football, bus...). All synthesized, free.

Run: .venv-whisperx/bin/python scripts/make_sfx5.py   → public/sfx/*.wav (44.1 kHz mono)
"""

from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
OUT = Path(__file__).resolve().parent.parent / "public" / "sfx"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(55)


def t(sec):
    return np.arange(int(sec * SR)) / SR


def band(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], btype="band", fs=SR, output="sos"), x)


def low(x, f, order=4):
    return sosfilt(butter(order, f, btype="low", fs=SR, output="sos"), x)


def high(x, f, order=4):
    return sosfilt(butter(order, f, btype="high", fs=SR, output="sos"), x)


def noise(sec):
    return rng.standard_normal(int(sec * SR))


def verb(x, sec=1.2, mix=0.25, damp=3000):
    ir = low(rng.standard_normal(int(sec * SR)), damp) * np.exp(-t(sec) / (sec / 5))
    ir /= np.abs(ir).sum() ** 0.5 * 40
    wet = fftconvolve(x, ir)[: len(x) + int(sec * SR)]
    dry = np.concatenate([x, np.zeros(len(wet) - len(x))])
    return dry * (1 - mix) + wet * mix * 6


def chirp(f0, f1, sec, shape=1.0):
    tt = t(sec)
    f = f0 + (f1 - f0) * (tt / sec) ** shape
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def fade(x, a=0.005, r=0.05):
    e = np.ones(len(x))
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return x * e


def save(name, x, peak=0.8):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    wavfile.write(OUT / f"{name}.wav", SR, (x * 32767).astype(np.int16))
    print("saved", name, f"{len(x) / SR:.2f}s")


# ── SMASH: the 1-second black-screen hit (sub drop + crack + glass shards + verb tail)
tt = t(1.6)
sub = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-tt * 2.2) + 28) / SR) * np.exp(-tt / 0.45)
crack = band(noise(1.6), 600, 9000) * np.exp(-tt / 0.035)
body = low(noise(1.6), 400) * np.exp(-tt / 0.12)
shards = np.zeros_like(tt)
for _ in range(60):
    st = int(rng.uniform(0.01, 0.5) * SR)
    n = int(rng.uniform(0.02, 0.12) * SR)
    fr = rng.uniform(2500, 8000)
    tn = np.arange(n) / SR
    seg = np.sin(2 * np.pi * fr * tn) * np.exp(-tn / 0.02) * rng.uniform(0.1, 0.35)
    shards[st : st + n] += seg
save("smash-hit", verb(sub * 1.2 + crack * 0.9 + body * 0.7 + shards * np.exp(-tt / 0.4), 1.4, 0.3), 0.95)

# ── REWIND: VHS tape rewind (fast warbling squeal + motor + reversed whoosh), 1.6 s
tt = t(1.6)
squeal = chirp(900, 2600, 1.6, 0.6) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * tt))
squeal = band(squeal, 500, 5000) * 0.35
motor = band(noise(1.6), 150, 900) * (0.7 + 0.3 * np.sin(2 * np.pi * 47 * tt)) * 0.5
chatter = band(noise(1.6), 2000, 7000) * (np.sin(2 * np.pi * 31 * tt) > 0.6) * 0.25
env = np.minimum(1, tt / 0.08) * np.minimum(1, (1.6 - tt) / 0.25)
rev = (squeal + motor + chatter) * env
save("rewind-tape", verb(rev, 0.6, 0.2), 0.7)
save("rewind-short", fade(rev[: int(0.7 * SR)], 0.01, 0.2), 0.7)

# ── reverse-suck: a reversed impact (whoosh that sucks in), 1.0 s
tt = t(1.0)
hit = band(noise(1.0), 200, 6000) * np.exp(-tt / 0.18)
save("reverse-suck", hit[::-1] * np.minimum(1, (1.0 - tt) / 0.02 + 0.0), 0.6)

# ── RING: tinnitus ring (soft, then loud/harsh versions)
for name, sec, f0, harsh, pk in [("ring-soft", 2.2, 6200, 0.0, 0.25), ("ring-mid", 2.6, 5400, 0.25, 0.4), ("ring-loud", 3.2, 4600, 0.7, 0.6)]:
    tt = t(sec)
    tone = np.sin(2 * np.pi * f0 * tt) + 0.5 * np.sin(2 * np.pi * (f0 * 1.007) * tt)
    tone += harsh * np.sign(np.sin(2 * np.pi * f0 / 2 * tt)) * 0.3
    e = np.minimum(1, tt / 0.3) * np.minimum(1, (sec - tt) / 0.8)
    save(name, low(tone, 9000) * e * (0.85 + 0.15 * np.sin(2 * np.pi * 5 * tt)), pk)

# ── SUB DROP for twists
tt = t(2.2)
save("sub-drop", np.sin(2 * np.pi * np.cumsum(90 * np.exp(-tt * 1.4) + 25) / SR) * np.exp(-tt / 0.9) * np.minimum(1, tt / 0.01), 0.9)

# ── TWIST RISER (tension, 3 s)
tt = t(3.0)
x = sum(np.sin(2 * np.pi * np.cumsum(f * (1 + 0.6 * (tt / 3) ** 2)) / SR) for f in [110, 165.4, 220.8]) / 3
x += band(noise(3.0), 1500, 8000) * 0.35
save("tension-riser", verb(x * (tt / 3) ** 2.2, 0.8, 0.25), 0.6)

# ── MILK SPLASH / BOWL CLATTER / SPOON
tt = t(0.8)
splash = band(noise(0.8), 400, 5000) * np.exp(-tt / 0.12) + band(noise(0.8), 1500, 7000) * np.exp(-tt / 0.3) * (rng.random(len(tt)) > 0.7) * 0.5
save("milk-splash", verb(splash, 0.5, 0.2), 0.6)
tt = t(0.9)
clat = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, d in [(780, 0.15), (1650, 0.1), (2900, 0.06)])
clat = clat + np.concatenate([np.zeros(int(0.12 * SR)), clat[: len(clat) - int(0.12 * SR)] * 0.6])
save("bowl-clatter", clat + 0.3 * band(noise(0.9), 300, 3000) * np.exp(-tt / 0.03), 0.55)
tt = t(0.5)
save("spoon-clink", sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, d in [(3100, 0.12), (4700, 0.08), (6900, 0.05)]), 0.4)

# ── DOG GROWL
tt = t(1.5)
g = band(noise(1.5), 70, 600) * (0.6 + 0.4 * np.sin(2 * np.pi * 26 * tt)) + 0.5 * np.sign(np.sin(2 * np.pi * (85 + 10 * np.sin(2 * np.pi * 2 * tt)) * tt)) * 0.3
save("growl", low(g, 1200) * np.minimum(1, tt / 0.15) * np.minimum(1, (1.5 - tt) / 0.3), 0.55)

# ── CLASS LAUGH (crowd of ha-ha pulses) and murmur
tt = t(2.2)
laugh = np.zeros_like(tt)
for v in range(14):
    f0 = rng.uniform(180, 420)
    rate = rng.uniform(4.5, 7.0)
    ph = rng.uniform(0, 6)
    voiced = np.sign(np.sin(2 * np.pi * f0 * tt)) * 0.4 + np.sin(2 * np.pi * f0 * 2 * tt) * 0.3
    puls = np.maximum(0, np.sin(2 * np.pi * rate * tt + ph)) ** 3
    laugh += band(voiced, 300, 3200) * puls * rng.uniform(0.5, 1)
laugh *= np.minimum(1, tt / 0.1) * np.minimum(1, (2.2 - tt) / 0.7)
save("class-laugh", verb(laugh, 0.8, 0.35), 0.6)
save("laugh-reverse", verb(laugh[::-1], 0.5, 0.3), 0.55)

# ── VOICE CRACK (squeaky creak)
tt = t(0.45)
f = 900 + 900 * np.sin(2 * np.pi * 3 * tt) ** 2
save("voice-crack", np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt / 0.25) * 0.4 + chirp(1400, 2400, 0.45) * 0.3, 0.35)

# ── THUD (body hits floor) / CHAIR SCRAPE
tt = t(0.6)
save("thud", np.sin(2 * np.pi * np.cumsum(120 * np.exp(-tt * 6) + 50) / SR) * np.exp(-tt / 0.12) + low(noise(0.6), 500) * np.exp(-tt / 0.05), 0.8)
tt = t(0.5)
save("chair-scrape", band(noise(0.5), 600, 3000) * (0.5 + 0.5 * np.sin(2 * np.pi * 37 * tt)) * np.sin(np.pi * tt / 0.5), 0.4)

# ── DING (win) / BUZZ (wrong)
tt = t(0.7)
save("ding", verb(np.sin(2 * np.pi * 1568 * tt) * np.exp(-tt / 0.25) + 0.4 * np.sin(2 * np.pi * 2349 * tt) * np.exp(-tt / 0.18), 0.6, 0.25), 0.45)
tt = t(0.5)
save("buzz-wrong", low(np.sign(np.sin(2 * np.pi * 110 * tt)) + np.sign(np.sin(2 * np.pi * 116 * tt)), 2500) * np.minimum(1, (0.5 - tt) / 0.05), 0.35)

# ── HAND WHOOSH (rock paper scissors shake)
tt = t(0.25)
save("hand-whoosh", band(noise(0.25), 500, 4000) * np.sin(np.pi * tt / 0.25) ** 2, 0.4)

# ── BALL POP (lottery) / STAMP / PAGE FLIP / PENCIL DROP
tt = t(0.3)
save("ball-pop", chirp(500, 1200, 0.3) * np.exp(-tt / 0.08) + band(noise(0.3), 1000, 5000) * np.exp(-tt / 0.01), 0.5)
tt = t(0.5)
save("stamp", np.sin(2 * np.pi * np.cumsum(140 * np.exp(-tt * 9) + 60) / SR) * np.exp(-tt / 0.08) + band(noise(0.5), 200, 3000) * np.exp(-tt / 0.02), 0.85)
tt = t(0.55)
save("page-flip", band(noise(0.55), 1500, 8000) * np.sin(np.pi * tt / 0.55) ** 3 * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * tt)), 0.45)
tt = t(0.6)
drop = np.zeros_like(tt)
for i, (at, a) in enumerate([(0, 1), (0.14, 0.55), (0.24, 0.3), (0.31, 0.15)]):
    n = int(0.05 * SR)
    s = int(at * SR)
    tn = np.arange(n) / SR
    drop[s : s + n] += np.sin(2 * np.pi * (2400 - i * 100) * tn) * np.exp(-tn / 0.012) * a
save("pencil-drop", drop, 0.45)

# ── KICK / NET / WHISTLE / CROWD CHEER / CHANT
tt = t(0.4)
save("kick", np.sin(2 * np.pi * np.cumsum(180 * np.exp(-tt * 20) + 70) / SR) * np.exp(-tt / 0.06) + band(noise(0.4), 800, 5000) * np.exp(-tt / 0.008), 0.85)
tt = t(0.8)
save("net-swish", band(noise(0.8), 2000, 9000) * np.exp(-tt / 0.2) * np.minimum(1, tt / 0.02), 0.45)
tt = t(0.9)
wh = np.sin(2 * np.pi * (2800 + 120 * np.sign(np.sin(2 * np.pi * 32 * tt))) * tt) + 0.25 * band(noise(0.9), 2000, 6000)
save("whistle", wh * np.minimum(1, tt / 0.02) * np.minimum(1, (0.9 - tt) / 0.1), 0.35)
tt = t(3.5)
cheer = band(noise(3.5), 300, 4000) * np.minimum(1, tt / 0.4) * np.minimum(1, (3.5 - tt) / 1.2)
for v in range(10):
    f0 = rng.uniform(250, 600)
    cheer += band(np.sign(np.sin(2 * np.pi * f0 * (1 + 0.05 * np.sin(2 * np.pi * 0.7 * tt)) * tt)), 300, 3000) * 0.08 * np.minimum(1, tt / 0.5) * np.minimum(1, (3.5 - tt) / 1.2)
save("crowd-cheer", verb(cheer, 1.0, 0.35), 0.55)

# ── BUS: horn, pass-by roar (doppler), brakes
tt = t(1.1)
horn = (np.sign(np.sin(2 * np.pi * 330 * tt)) + np.sign(np.sin(2 * np.pi * 415 * tt))) * 0.5
save("bus-horn", low(horn, 2200) * np.minimum(1, tt / 0.02) * np.minimum(1, (1.1 - tt) / 0.1), 0.5)
tt = t(2.4)
pitch = 1 + 0.12 * np.tanh((1.2 - tt) * 3)
eng = np.sin(2 * np.pi * np.cumsum(70 * pitch) / SR) + 0.5 * np.sign(np.sin(2 * np.pi * np.cumsum(140 * pitch) / SR))
roar = low(eng * 0.4 + band(noise(2.4), 100, 3000) * 0.9, 3500) * np.exp(-((tt - 1.2) ** 2) / 0.25)
save("bus-pass", roar, 0.85)

# ── HEARTBEAT (two beats)
tt = t(0.9)
nb = int(0.25 * SR)
tb = np.arange(nb) / SR
beat = np.sin(2 * np.pi * 55 * tb) * np.exp(-tb / 0.06)
hb = np.zeros_like(tt)
hb[:nb] += beat
hb[int(0.22 * SR) : int(0.22 * SR) + nb] += beat * 0.7
save("heartbeat", low(hb, 200), 0.8)

# ── SPARKLE-SOFT (memory shimmer) and CLOCK TICK (crisp)
tt = t(1.0)
sh = sum(np.sin(2 * np.pi * f * tt) * np.exp(-((tt - d) ** 2) / 0.01) for f, d in [(2093, 0.1), (2637, 0.25), (3136, 0.4), (4186, 0.55)])
save("shimmer", verb(sh, 0.8, 0.4), 0.3)
tt = t(0.08)
save("tick", band(noise(0.08), 2500, 9000) * np.exp(-tt / 0.006), 0.5)

# ── WHOOSH-FAST (camera whip)
tt = t(0.4)
w = band(noise(0.4), 300, 6000) * np.sin(np.pi * tt / 0.4) ** 2
save("whip", w, 0.5)

# ── SILENCE-TONE: high eerie sine for the frozen boy
tt = t(4.0)
save("eerie", (np.sin(2 * np.pi * 880 * tt) * 0.4 + np.sin(2 * np.pi * 1318.5 * tt) * 0.25 + np.sin(2 * np.pi * 932 * tt) * 0.2) * np.minimum(1, tt / 1.0) * np.minimum(1, (4 - tt) / 1.0), 0.25)
