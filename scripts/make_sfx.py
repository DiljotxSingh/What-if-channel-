"""Synthesize the sound effects used by the style test clips.

Run: .venv-whisperx/bin/python scripts/make_sfx.py
Writes 44.1 kHz mono WAVs to public/sfx/.
"""

from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 44100
OUT = Path(__file__).resolve().parent.parent / "public" / "sfx"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)


def t(sec):
    return np.arange(int(sec * SR)) / SR


def env(n, attack=0.005, release=0.05):
    e = np.ones(n)
    a, r = int(attack * SR), int(release * SR)
    if a:
        e[:a] = np.linspace(0, 1, a)
    if r:
        e[-r:] *= np.linspace(1, 0, r)
    return e


def band(x, lo, hi, order=4):
    return sosfilt(butter(order, [lo, hi], btype="band", fs=SR, output="sos"), x)


def low(x, f, order=4):
    return sosfilt(butter(order, f, btype="low", fs=SR, output="sos"), x)


def high(x, f, order=4):
    return sosfilt(butter(order, f, btype="high", fs=SR, output="sos"), x)


def save(name, x, peak=0.8):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    wavfile.write(OUT / f"{name}.wav", SR, (x * 32767).astype(np.int16))
    print(f"{name}.wav  {len(x) / SR:.2f}s")


def silence(sec):
    return np.zeros(int(sec * SR))


# Classic digital alarm: 4 quick beeps, pause, repeated.
beep = np.sign(np.sin(2 * np.pi * 2048 * t(0.07))) * 0.5 * env(int(0.07 * SR), 0.002, 0.01)
group = np.concatenate([np.concatenate([beep, silence(0.05)]) for _ in range(4)] + [silence(0.35)])
save("alarm-digital", low(np.tile(group, 3), 6000), 0.55)

# Old bell alarm: hammering a metal bell (inharmonic partials + fast tremolo).
tt = t(1.9)
bell = sum(a * np.sin(2 * np.pi * f * tt) for f, a in [(1180, 1), (2950, 0.5), (4400, 0.3), (6100, 0.15)])
save("alarm-bell", bell * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 22 * tt))) * env(len(tt), 0.01, 0.3), 0.5)

# Snooze button: plastic click (short filtered noise burst + body thump).
n = int(0.06 * SR)
click = band(rng.standard_normal(n), 1800, 7000) * np.exp(-np.arange(n) / (0.006 * SR))
thump = np.sin(2 * np.pi * 160 * t(0.06)) * np.exp(-np.arange(n) / (0.012 * SR)) * 0.6
save("snooze-click", click + thump, 0.7)

# Notification pop: two rising soft tones.
def tone(f, d, decay):
    tt = t(d)
    return np.sin(2 * np.pi * f * tt) * np.exp(-tt / decay) * env(len(tt), 0.003, 0.02)

save("notify-pop", np.concatenate([tone(880, 0.09, 0.05), tone(1320, 0.22, 0.08)]), 0.45)

# "Empty" phone: a single low, dull tick (nothing arrives).
save("empty-tick", tone(420, 0.25, 0.06) + 0.3 * tone(210, 0.25, 0.08), 0.35)

# Coffee pour: band-passed noise with a slowly rising "fill" pitch + gurgle.
tt = t(2.4)
noise = rng.standard_normal(len(tt))
pour = np.zeros_like(noise)
for i, (lo, hi) in enumerate([(600, 1500), (900, 2200), (1300, 3000)]):
    seg = slice(i * len(tt) // 3, (i + 1) * len(tt) // 3)
    pour[seg] = band(noise, lo, hi)[seg]
gurgle = 1 + 0.5 * np.sin(2 * np.pi * (9 + 4 * np.sin(2 * np.pi * 0.7 * tt)) * tt)
save("coffee-pour", pour * gurgle * env(len(tt), 0.15, 0.4), 0.45)

# Mug set on table: ceramic clink.
tt = t(0.5)
clink = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, a, d in [(2300, 1, 0.08), (3700, 0.6, 0.05), (5200, 0.3, 0.03)])
save("mug-clink", clink + 0.4 * band(rng.standard_normal(len(tt)), 100, 400) * np.exp(-tt / 0.02), 0.45)

# Whoosh: noise through a sweeping band-pass, swelling in and out.
tt = t(0.7)
noise = rng.standard_normal(len(tt))
w = np.zeros_like(noise)
steps = 40
for i in range(steps):
    seg = slice(i * len(tt) // steps, (i + 1) * len(tt) // steps)
    fc = 300 + 2500 * np.sin(np.pi * i / steps)
    w[seg] = band(noise, fc * 0.6, fc * 1.6, 2)[seg]
save("whoosh", w * np.sin(np.pi * tt / tt[-1]) ** 2, 0.55)

# Bus idle: low diesel rumble with engine-rate amplitude flutter.
tt = t(4.0)
rumble = low(rng.standard_normal(len(tt)), 140) * (1 + 0.6 * np.sin(2 * np.pi * 14 * tt))
rumble += 0.5 * np.sin(2 * np.pi * 42 * tt) * (1 + 0.3 * np.sin(2 * np.pi * 7 * tt))
save("bus-idle", rumble * env(len(tt), 0.6, 0.8), 0.6)

# Quiet empty-city wind bed.
tt = t(16.0)
wind = low(rng.standard_normal(len(tt)), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * tt + 1))
save("city-wind", wind * env(len(tt), 1.5, 1.5), 0.25)

# Paper rustle / slide (for the cut-out style transitions).
tt = t(0.45)
rustle = high(rng.standard_normal(len(tt)), 2500) * (rng.random(len(tt)) > 0.55) * np.sin(np.pi * tt / tt[-1])
save("paper-slide", band(rustle, 2500, 9000), 0.5)

# Pen scratch (for the blueprint line-drawing style).
tt = t(0.9)
scratch = band(rng.standard_normal(len(tt)), 3000, 8000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 11 * tt)))
save("pen-scratch", scratch * env(len(tt), 0.03, 0.15), 0.3)

# Synth zap / neon flicker on (for the neon style).
tt = t(0.35)
f = 1600 * np.exp(-tt * 9) + 120
zap = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt / 0.12)
save("neon-zap", low(zap, 5000), 0.35)

# Neon buzz bed: 120 Hz mains hum with harmonics.
tt = t(16.0)
hum = sum(a * np.sin(2 * np.pi * f * tt) for f, a in [(120, 1), (240, 0.5), (360, 0.3), (480, 0.15)])
save("neon-hum", hum * env(len(tt), 0.5, 1.0), 0.12)

# Low "boom" impact for the big reveal words.
tt = t(1.2)
boom = np.sin(2 * np.pi * (55 * np.exp(-tt * 1.5) + 30) * tt) * np.exp(-tt / 0.35)
save("low-boom", boom + 0.2 * low(rng.standard_normal(len(tt)), 300) * np.exp(-tt / 0.08), 0.8)


# ---------- Character demo (Biscuit scene) ----------

# Soft sock footstep on a wooden floor.
tt = t(0.18)
step = low(rng.standard_normal(len(tt)), 600) * np.exp(-tt / 0.03) + 0.6 * np.sin(2 * np.pi * 90 * tt) * np.exp(-tt / 0.04)
save("footstep", step, 0.5)

# Dog scratching at a door: bursts of claw-on-wood scrapes.
burst = lambda d: band(rng.standard_normal(int(d * SR)), 1500, 6000) * np.hanning(int(d * SR))
scr = np.concatenate([np.concatenate([burst(0.09), silence(0.05)]) for _ in range(14)])
save("door-scratch", scr * (0.6 + 0.4 * np.sin(np.linspace(0, 9, len(scr)))), 0.45)

# Door creak: slow sawtooth with wobbling pitch through a resonant band.
tt = t(1.1)
f = 180 + 70 * np.sin(2 * np.pi * 1.3 * tt) + 40 * rng.standard_normal(len(tt)).cumsum() / SR * 30
creak = ((np.cumsum(f) / SR) % 1.0) * 2 - 1
save("door-creak", band(creak, 400, 2500) * env(len(tt), 0.05, 0.25), 0.4)

# Dog whine: high sine glide with vibrato.
tt = t(0.9)
f = 900 + 350 * np.sin(np.pi * tt / tt[-1]) + 25 * np.sin(2 * np.pi * 7 * tt)
whine = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
save("dog-whine", whine * np.sin(np.pi * tt / tt[-1]) ** 1.5, 0.3)

# Metal dog bowl nudged: bright ringing partials.
tt = t(1.0)
bowl = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, a, d in [(1250, 1, 0.35), (2710, 0.6, 0.25), (4480, 0.35, 0.15)])
save("bowl-clink", bowl + 0.5 * band(rng.standard_normal(len(tt)), 2000, 8000) * np.exp(-tt / 0.01), 0.45)

# Tag / leash jingle: several tiny bells at random offsets.
out = silence(0.7)
for k in range(6):
    o = int(rng.uniform(0, 0.35) * SR)
    tt = t(0.3)
    fr = rng.uniform(3200, 5200)
    out[o:o + len(tt)] += np.sin(2 * np.pi * fr * tt) * np.exp(-tt / 0.06) * rng.uniform(0.5, 1)
save("jingle", out, 0.35)

# Can lid pop.
tt = t(0.25)
save("can-pop", band(rng.standard_normal(len(tt)), 800, 5000) * np.exp(-tt / 0.015) + 0.5 * np.sin(2 * np.pi * 600 * tt) * np.exp(-tt / 0.03), 0.6)

# Chomp: wet chewing burst.
tt = t(0.16)
save("chomp", low(rng.standard_normal(len(tt)), 1800) * np.hanning(len(tt)) * (1 + np.sign(np.sin(2 * np.pi * 30 * tt))), 0.4)

# Tail thump on the floor.
tt = t(0.2)
save("tail-thump", np.sin(2 * np.pi * 70 * tt) * np.exp(-tt / 0.05) + 0.3 * low(rng.standard_normal(len(tt)), 400) * np.exp(-tt / 0.02), 0.6)

# Text pop: quick upward blip.
tt = t(0.12)
save("text-pop", np.sin(2 * np.pi * np.cumsum(500 + 2500 * tt / tt[-1]) / SR) * np.exp(-tt / 0.05), 0.4)

# Cartoon boing (floppy ear).
tt = t(0.6)
f = 220 + 160 * np.exp(-tt * 4) * np.sin(2 * np.pi * 9 * tt)
save("boing", np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.25), 0.4)

# Sparkle (hearts / excited eyes): rising bell arpeggio.
out = silence(0.8)
for k, fr in enumerate([1568, 2093, 2637, 3136]):
    tt = t(0.4)
    o = int(k * 0.08 * SR)
    out[o:o + len(tt)] += np.sin(2 * np.pi * fr * tt) * np.exp(-tt / 0.12)
save("sparkle", out, 0.3)

# Warm room tone for indoor scenes.
tt = t(26.0)
save("room-tone", low(rng.standard_normal(len(tt)), 250) * env(len(tt), 1.0, 1.0), 0.12)


# ---------- Full video extras ----------

# Knock: two wooden knocks.
def knock1():
    tt = t(0.12)
    return band(rng.standard_normal(len(tt)), 150, 1200) * np.exp(-tt / 0.018) + 0.8 * np.sin(2 * np.pi * 180 * tt) * np.exp(-tt / 0.03)
save("knock", np.concatenate([knock1(), silence(0.12), knock1(), silence(0.12), knock1()]), 0.7)

# Glass smash: noisy crash + many tinkles.
tt = t(1.4)
crash = high(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / 0.08)
for k in range(40):
    o = int(rng.uniform(0.02, 1.0) * SR); d = t(0.12); fr = rng.uniform(3000, 9000)
    seg = np.sin(2 * np.pi * fr * d) * np.exp(-d / 0.03) * rng.uniform(0.2, 0.6)
    crash[o:o + len(seg)] += seg[: len(crash) - o]
save("glass-smash", crash, 0.6)

# Radio static (hiss with crackles).
tt = t(2.0)
st = band(rng.standard_normal(len(tt)), 800, 7000) * 0.5 + (rng.random(len(tt)) > 0.9985) * rng.standard_normal(len(tt)) * 4
save("static", st * env(len(tt), 0.05, 0.2), 0.35)

# Small dog bark: two yaps (pitched noise + tone with quick drop).
def yap():
    tt = t(0.14)
    f = 900 * np.exp(-tt * 6) + 350
    return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.5 + band(rng.standard_normal(len(tt)), 500, 3000) * 0.4) * np.hanning(len(tt))
save("bark", low(np.concatenate([yap(), silence(0.12), yap()]), 4000), 0.55)

# Car engine rev: rising rumble.
tt = t(1.6)
f = 40 + 110 * (tt / tt[-1]) ** 1.5
eng = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) + 0.5 * low(rng.standard_normal(len(tt)), 400)
save("engine-rev", low(eng, 1500) * env(len(tt), 0.05, 0.3), 0.6)

# Clock tick-tock (4 ticks).
def tick(fr):
    tt = t(0.05)
    return band(rng.standard_normal(len(tt)), fr, fr * 2.5) * np.exp(-tt / 0.006)
tk = np.concatenate([np.concatenate([tick(2500), silence(0.45), tick(1800), silence(0.45)]) for _ in range(2)])
save("tick-tock", tk, 0.5)

# Power down: falling hum.
tt = t(1.2)
f = 120 * np.exp(-tt * 2.2) + 20
save("power-down", (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * env(len(tt), 0.01, 0.3), 0.5)

# Electrical buzz/flicker.
tt = t(0.8)
bz = np.sign(np.sin(2 * np.pi * 120 * tt)) * (rng.random(len(tt)) > 0.3) * band(np.ones(len(tt)), 100, 2000)
save("flicker", low(np.sign(np.sin(2 * np.pi * 120 * tt)), 3000) * ((np.sin(2 * np.pi * 9 * tt) > 0).astype(float)) * env(len(tt), 0.01, 0.1), 0.3)

# Lion roar: noisy low growl swelling.
tt = t(1.5)
roar = band(rng.standard_normal(len(tt)), 80, 900) * (1 + 0.6 * np.sin(2 * np.pi * 28 * tt)) + 0.6 * np.sin(2 * np.pi * (90 + 30 * np.sin(np.pi * tt / tt[-1])) * tt)
save("roar", roar * np.sin(np.pi * tt / tt[-1]) ** 0.7, 0.7)

# Radio push-to-talk click + chirp.
tt = t(0.2)
save("radio-click", np.concatenate([band(rng.standard_normal(int(0.02 * SR)), 1000, 6000), np.sin(2 * np.pi * 1800 * tt) * np.exp(-tt / 0.05) * 0.4]), 0.5)

# Sliding shop doors: soft pneumatic whoosh.
tt = t(0.8)
save("slide-door", band(rng.standard_normal(len(tt)), 300, 2500) * np.sin(np.pi * tt / tt[-1]) ** 2, 0.35)

# Bed spring boing (pitched, shorter).
tt = t(0.35)
f = 330 + 200 * np.exp(-tt * 8) * np.sin(2 * np.pi * 14 * tt)
save("spring", np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.15), 0.4)

# Fly buzz for the smell gag.
tt = t(1.5)
f = 210 + 30 * np.sin(2 * np.pi * 3 * tt)
save("fly-buzz", np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.3 * tt)) * env(len(tt), 0.2, 0.3), 0.15)

# Ocean wash.
tt = t(4.0)
save("ocean", low(rng.standard_normal(len(tt)), 900) * (0.4 + 0.6 * np.sin(np.pi * tt / 2) ** 2) * env(len(tt), 0.6, 0.8), 0.35)

# Soft riser for big reveals.
tt = t(1.6)
f = 200 + 900 * (tt / tt[-1]) ** 2
save("riser", (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + band(rng.standard_normal(len(tt)), 1000, 6000) * 0.3) * (tt / tt[-1]) ** 2, 0.4)
