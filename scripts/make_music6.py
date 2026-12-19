#!/usr/bin/env python3
"""Ep6 score, synthesised locally (free, no credits): dark pads, sub pulses, a ticking clock,
felt piano, low string ostinato, risers. Sections follow the cue sheet (src/ep06/cues.ts).
Then it is side-chain ducked under the voiceover so the voice always stays on top (bible §7b).

  python3 scripts/make_music6.py  ->  public/ep06/music.wav  (+ music-raw.wav, unducked)
"""
import json, re, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
ROOT = __file__.rsplit("/scripts/", 1)[0]
cues = dict((n, int(v) / 30) for n, v in re.findall(r"  (\w+): (\d+),", open(f"{ROOT}/src/ep06/cues.ts").read()))
TOTAL = int(re.search(r"VIDEO_FRAMES = (\d+)", open(f"{ROOT}/src/ep06/cues.ts").read()).group(1)) / 30
N = int(TOTAL * SR) + SR
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(6)

def hz(note):  # "D2" etc.
    names = {"C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11}
    m = re.match(r"([A-G][b#]?)(-?\d)", note)
    return 440.0 * 2 ** ((names[m.group(1)] + 12 * (int(m.group(2)) + 1) - 69) / 12)

def lp(x, fc, order=2):
    return sosfilt(butter(order, min(fc, SR / 2 - 100) / (SR / 2), "low", output="sos"), x)

def hp(x, fc, order=2):
    return sosfilt(butter(order, fc / (SR / 2), "high", output="sos"), x)

def add(x, t0, gain=1.0, pan=0.0, width=0.0):
    i = int(t0 * SR)
    if i >= N or i + len(x) <= 0:
        return
    if i < 0:
        x = x[-i:]
        i = 0
    x = x[: N - i]
    gl = np.sqrt(0.5 * (1 - pan)) * gain * 1.414
    gr = np.sqrt(0.5 * (1 + pan)) * gain * 1.414
    L[i : i + len(x)] += x * gl
    if width > 0:
        d = int(width * SR)
        xr = np.concatenate([np.zeros(d), x])[: len(x)]
        R[i : i + len(x)] += xr * gr
    else:
        R[i : i + len(x)] += x * gr

def env(n, a, r):
    e = np.ones(n)
    na, nr = min(n, int(a * SR)), min(n, int(r * SR))
    if na: e[:na] = np.linspace(0, 1, na) ** 2
    if nr: e[n - nr :] *= np.linspace(1, 0, nr) ** 2
    return e

def pad(notes, dur, bright=900, a=1.5, r=1.5, det=0.12):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for nt in notes:
        f = hz(nt)
        for d in (-det, 0, det):
            ph = rng.uniform(0, 2 * np.pi)
            ff = f * 2 ** (d / 12)
            # soft saw (few harmonics)
            for k in range(1, 7):
                x += np.sin(2 * np.pi * ff * k * t + ph * k) / k * 0.5
    x = lp(x, bright, 2)
    lfo = 1 + 0.08 * np.sin(2 * np.pi * 0.13 * t)
    return x * env(n, a, r) * lfo / (len(notes) * 6)

def piano(note, dur=3.0, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = hz(note)
    x = np.zeros(n)
    for k, amp in enumerate([1, 0.45, 0.22, 0.12, 0.06], start=1):
        x += amp * np.sin(2 * np.pi * f * k * 1.0007 ** k * t) * np.exp(-t * (1.6 + 0.9 * k))
    x *= np.minimum(1, t / 0.006)
    x = lp(x, 2600)  # felt
    return x * vel * 0.5 * env(n, 0, 0.3)

def sub(note, dur, decay=6.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = hz(note)
    x = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)
    return x * np.exp(-t * decay) * np.minimum(1, t / 0.004)

def tick(acc=False):
    n = int(0.05 * SR)
    x = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 160)
    return hp(x, 3500 if acc else 5000) * (0.5 if acc else 0.3)

def tom(f0=70, dur=0.6, g=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 * (1 + 1.2 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)
    x += 0.2 * lp(rng.standard_normal(n), 1500) * np.exp(-t * 40)
    return x * g

def riser(dur, f0=200, f1=2400):
    n = int(dur * SR)
    t = np.arange(n) / SR
    u = t / dur
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    # sweep a band-ish filter by blocks
    blk = 2048
    for i in range(0, n, blk):
        fc = f0 * (f1 / f0) ** (i / n)
        out[i : i + blk] = lp(noise[i : i + blk], fc, 1)[: len(out[i : i + blk])]
    tone = np.sin(2 * np.pi * np.cumsum(110 * 2 ** (u * 2.5)) / SR) * 0.4
    return (out * 0.6 + tone) * u ** 2.2

def string_ostinato(notes, t0, t1, bpm, g=1.0, bright=1400):
    step = 60 / bpm / 2
    t = t0
    i = 0
    while t < t1:
        nt = notes[i % len(notes)]
        n = int(step * 0.95 * SR)
        tt = np.arange(n) / SR
        f = hz(nt)
        x = sum(np.sin(2 * np.pi * f * k * tt) / k for k in range(1, 8))
        x = lp(x, bright) * env(n, 0.01, 0.06) * (1.0 if i % 4 == 0 else 0.7)
        add(x * 0.18 * g, t, pan=-0.25 if i % 2 else 0.25)
        t += step
        i += 1

def pulse(note, t0, t1, bpm, g=1.0, div=2):
    step = 60 / bpm / div
    t = t0
    i = 0
    while t < t1:
        add(sub(note, step * 1.2, decay=9) * g * (1 if i % div == 0 else 0.6), t)
        t += step
        i += 1

def clock(t0, t1, bpm=60, g=1.0):
    step = 60 / bpm
    t = t0
    i = 0
    while t < t1:
        add(tick(i % 2 == 0) * g, t, pan=0.3 if i % 2 else -0.3)
        t += step
        i += 1

def chords(seq, t0, t1, g=1.0, bright=900):
    # seq: list of note-lists, evenly spread across [t0, t1]
    d = (t1 - t0) / len(seq)
    for i, ch in enumerate(seq):
        add(pad(ch, d + 1.6, bright=bright, a=1.2, r=1.6), t0 + i * d - 0.4, gain=g, width=0.012)

def piano_line(notes, t0, step, g=1.0, pan=0.1):
    for i, nt in enumerate(notes):
        if nt:
            for n1 in nt.split("+"):
                add(piano(n1, 3.5), t0 + i * step, gain=g, pan=pan, width=0.008)

def drone(notes, t0, t1, g=1.0, bright=400, a=1.5, r=1.5):
    add(pad(notes, t1 - t0, bright=bright, a=a, r=r), t0, gain=g, width=0.014)

def eerie(t0, t1, f=3800, g=0.03):
    n = int((t1 - t0) * SR)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 0.4 * t))
    add(x * env(n, 1.2, 1.0) * g, t0, width=0.01)

def wobble(notes, t0, t1, g=1.0, depth=0.35, bright=700):
    # detuned, slowly bending pad: "seeing things"
    n = int((t1 - t0) * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for nt in notes:
        f = hz(nt)
        bend = 2 ** (depth / 12 * np.sin(2 * np.pi * 0.23 * t + rng.uniform(0, 6)))
        ph = 2 * np.pi * np.cumsum(f * bend) / SR
        for k in range(1, 6):
            x += np.sin(k * ph) / k
    x = lp(x, bright) * env(n, 1.5, 1.5) / (len(notes) * 4)
    add(x * g, t0, width=0.016)

def impact(t, g=0.9, note="D1"):
    add(sub(note, 3.0, decay=1.3) * g, t)
    add(tom(55, 1.2, 0.6), t)

def hits(t0, t1, every, g=0.5):
    t = t0
    while t < t1:
        add(tom(70, 0.6, g), t)
        t += every

c = cues
Dm = ["D3", "A3", "F4"]; Bb = ["Bb2", "F3", "D4"]; F = ["F3", "C4", "A4"]; Cc = ["C3", "G3", "E4"]
Am = ["A2", "E3", "C4"]; Gm = ["G2", "D3", "Bb3"]; A = ["A2", "E3", "C#4"]; D = ["D3", "F#3", "A3"]; G = ["G2", "D3", "B3"]
Em = ["E3", "G3", "B3"]

# ── 0 cold open (day 19, pages, "still awake"): low drone + eerie high sine + slow clock; riser → silence → hit on "19 days earlier"
drone(["D1", "A1", "Eb2"], 0.0, c["dontRemember"] + 0.6, g=0.9, bright=350, a=0.6)
eerie(c["hours"], c["dontRemember"], f=3900, g=0.025)
clock(c["hours"], c["dontRemember"], bpm=50, g=0.35)
add(riser(2.6, 300, 4000) * 0.18, c["earlier"] - 3.2)
impact(c["earlier"], g=0.8)

# ── 1 the bet (21–44): dry low pulse + muted plucks, then build into the title
B0, B1 = c["bet"], c["title"] - 0.15
pulse("D1", B0, B1, 104, g=0.35)
pl = ["D3", "A3", "F3", "A3", "D3", "Bb3", "F3", "A3"]
st = 60 / 104
tt, k = B0 + 0.3, 0
while tt < B1 - 0.4:
    add(piano(pl[k % 8], 0.7, vel=0.5), tt, gain=0.22, pan=-0.2)
    tt += st; k += 1
chords([Dm, Bb, Dm, A], B0, B1, g=0.35, bright=600)
add(riser(2.4, 300, 4500) * 0.2, c["title"] - 2.6)
impact(c["title"], g=0.9)
add(pad(["D2", "A2", "D3", "F3", "A3"], 3.0, bright=1600, a=0.05, r=2.2) * 1.1, c["title"], width=0.015)

# ── 2 warning: almost nothing (a held low note)
drone(["D2", "A2"], c["warning"], c["dayOne"] - 0.1, g=0.5, bright=300)

# ── 3 day one → hour 24: light, curious, moving (not cute: low register, no bells)
S0, S1 = c["dayOne"], c["hour18"] - 0.2
chords([F, Cc, Dm, Bb], S0, S1, g=0.35, bright=700)
pl = ["F3", "C4", "A3", "C4"]
st = 60 / 112
tt, k = S0 + 0.2, 0
while tt < S1 - 0.3:
    add(piano(pl[k % 4], 0.5, vel=0.5), tt, gain=0.2, pan=0.2)
    tt += st; k += 1
# hour 18 → midnight: it gets heavier
chords([Dm, Gm, Dm, A], c["hour18"], c["sunUp"] - 0.3, g=0.4, bright=450)
pulse("D1", c["hour18"], c["sunUp"] - 0.5, 60, g=0.3, div=1)
# sunrise: a brighter open chord
add(pad(["D3", "A3", "D4", "F#4", "A4"], c["dayTwo"] - c["sunUp"], bright=1300, a=1.8, r=1.5) * 0.9, c["sunUp"], width=0.015)
piano_line(["A4", None, "F#4", None, "D5", None, None, None, "E5", None, "C#5", None, "A4", None, None, None], c["sunUp"] + 0.5, (c["dayTwo"] - c["sunUp"] - 1.5) / 16, g=0.25)

# ── 4 day two (science, pancake): curious plucks in A minor
chords([Am, F, Cc, G] * 2, c["dayTwo"], c["dayThree"] - 0.2, g=0.35, bright=600)
piano_line(["E4", None, "C4", None, "A3", None, "B3", None] * 4, c["dayTwo"] + 0.4, (c["dayThree"] - c["dayTwo"] - 1) / 32, g=0.22)

# ── 5 day three: headache throb (slow sub), then the room wiggles
pulse("D1", c["pounding"], c["wiggle"], 76, g=0.45, div=1)
drone(["D2", "A2", "F3"], c["dayThree"], c["wiggle"] + 0.5, g=0.6, bright=400)
wobble(["D3", "F3", "A3"], c["wiggle"], c["after3"] - 0.2, g=0.9, depth=0.6)

# ── 6 1964, Randy Gardner: steady, storytelling piano
chords([Dm, Bb, F, Cc], c["after3"], c["dayFour"] - 0.2, g=0.35, bright=550)
piano_line(["D4+A4", None, None, "F4", None, None, "Bb3+F4", None, None, "D4", None, None, "C4+G4", None, None, "E4", None, None], c["after3"] + 0.3, (c["dayFour"] - c["after3"] - 1) / 18, g=0.28)

# ── 7 day four/five: hallucinations (bending pad + eerie sine), the toaster
wobble(["D3", "Ab3", "C4"], c["dayFour"], c["microsleep"] - 0.3, g=0.85, depth=0.5)
eerie(c["toaster"] - 0.5, c["dayFive"], f=4400, g=0.022)
eerie(c["losingTime"], c["noIdea"] + 1, f=3600, g=0.02)

# ── 8 microsleep: a clock that skips beats (lost seconds)
t, k = c["microsleep"], 0
while t < c["daySeven"] - 0.3:
    if k % 7 not in (4, 5):
        add(tick(k % 2 == 0) * 0.45, t, pan=0.3 if k % 2 else -0.3)
    t += 0.6; k += 1
drone(["D2", "A2", "Eb3"], c["microsleep"], c["daySeven"] - 0.1, g=0.5, bright=350)

# ── 9 day seven → nine → the brain wash: soft minor, watery arpeggio at "washes"
chords([Dm, Bb, Gm, A], c["daySeven"], c["washes"], g=0.35, bright=500)
arp = ["D4", "F4", "A4", "D5", "A4", "F4"]
t, k = c["washes"], 0
while t < c["dayEleven"] - 0.5:
    add(piano(arp[k % 6], 1.6, vel=0.45), t, gain=0.18, pan=0.3 if k % 2 else -0.3, width=0.01)
    t += 60 / 140; k += 1
chords([Dm, F, Cc, Am], c["washes"], c["dayEleven"], g=0.3, bright=650)

# ── 10 day 11–12, Leo comes to play cards: warm, almost happy (sets up the twist)
chords([F, Cc, Dm, Bb, F, Cc, Bb, A], c["dayEleven"], c["lookEnd"], g=0.35, bright=650)
piano_line(["A4", None, "C5", None, "F4", None, None, None, "G4", None, "E4", None, "C4", None, None, None] * 2, c["leoComes"], (c["lookEnd"] - c["leoComes"]) / 32, g=0.24)
# TWIST 1 — riser → 0.8 s silence → impact on "never here"
add(pad(["D1", "A1", "Eb2"], c["neverHere"] - c["lookEnd"] - 0.8, bright=450, a=0.8, r=0.05) * 1.0, c["lookEnd"], width=0.012)
add(riser(c["neverHere"] - c["lookEnd"] - 0.8, 250, 5000) * 0.22, c["lookEnd"])
impact(c["neverHere"], g=1.0)
add(pad(["D1", "A1", "Eb2"], c["dayFifteen"] - c["neverHere"], bright=500, a=0.02, r=1.5) * 0.9, c["neverHere"], width=0.012)
piano_line(["D4", None, None, "F4", None, None, "Eb4", None, None, None, None, None], c["stare"], (c["dayFifteen"] - c["stare"]) / 12, g=0.25)

# ── 11 day 15–19: heartbeat, rats, the record — darkest stretch
pulse("D1", c["dayFifteen"], c["dayNineteen"], 54, g=0.45, div=1)
drone(["D2", "A2", "F3"], c["dayFifteen"], c["in1989"], g=0.55, bright=400)
drone(["D1", "Ab1", "D2"], c["in1989"], c["dayNineteen"], g=0.75, bright=350)
chords([Dm, Bb, Gm, A], c["dayNineteen"], c["blur"], g=0.4, bright=700)
# blur → DAY 30: riser, hit, triumphant open chord
add(riser(c["dayThirty"] - c["blur"], 250, 5000) * 0.2, c["blur"])
clock(c["blur"], c["dayThirty"] - 0.2, bpm=150, g=0.4)
impact(c["dayThirty"], g=1.0)
add(pad(["D2", "A2", "D3", "F#3", "A3", "D4"], c["momLaptop"] - c["dayThirty"], bright=1800, a=0.05, r=1.5) * 1.1, c["dayThirty"], width=0.015)
pulse("D2", c["dayThirty"] + 0.5, c["momLaptop"] - 0.5, 120, g=0.3)

# ── 12 the camera: fast-forward build → silence → TWIST 2 on "frozen"
drone(["D2", "A2", "F3"], c["momLaptop"], c["fastForward"], g=0.5, bright=400)
string_ostinato(["D3", "D3", "F3", "D3", "A3", "D3", "Bb3", "A3"], c["fastForward"], c["frozen"] - 0.7, 150, g=0.9)
add(riser(c["frozen"] - c["fastForward"] - 0.7, 300, 5000) * 0.2, c["fastForward"])
impact(c["frozen"], g=1.0)
add(pad(["D1", "A1", "Eb2"], c["neverWin"] - c["frozen"], bright=500, a=0.02, r=1.5) * 0.9, c["frozen"], width=0.012)
t = c["frozen"] + 0.6
k = 0
while t < c["sleptAnyway"]:  # the microsleep counter: a soft tick that keeps adding up
    add(tick(k % 4 == 0) * 0.35, t, pan=0.2)
    t += max(0.18, 0.6 - k * 0.012); k += 1
impact(c["sleptAnyway"], g=0.6)

# ── 13 sleep: soft, warm, slow — D major, felt piano
S0, S1 = c["lieDown"], c["phone"]
chords([D, G, D, A, Em, G, D, D], S0, S1, g=0.38, bright=600)
piano_line(["F#4", None, None, "A4", None, None, "D5", None, None, None, None, None, "B4", None, None, "A4", None, None, "F#4", None, None, None, None, None], S0 + 0.5, (S1 - S0 - 1) / 24, g=0.26)

# ── 14 phone / rematch / outro: light pulse, then resolve
pulse("D2", c["phone"], c["comment"], 112, g=0.28)
chords([D, Bb, F, A], c["phone"], c["comment"], g=0.38, bright=800)
add(pad(["D3", "F#3", "A3", "D4"], TOTAL - c["comment"] + 0.5, bright=900, a=0.6, r=2.5) * 0.8, c["comment"], width=0.015)

# ── master
mix = np.stack([L, R], 1)
mix = hp(mix.T, 35).T
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.7

# ── side-chain duck under the voice
tmpwav = "/tmp/claude-0/ep6_voice_tmp.wav"
subprocess.run(["mkdir", "-p", "/tmp/claude-0"])
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{ROOT}/public/ep06/voiceover.mp3", "-ac", "1", "-ar", str(SR), tmpwav], check=True)
_, v = wavfile.read(tmpwav)
v = v.astype(np.float64) / 32768
v = np.pad(v, (0, max(0, N - len(v))))[:N]
hop_ = int(0.01 * SR)
frames = len(v) // hop_
rms = np.sqrt(np.mean(v[: frames * hop_].reshape(frames, hop_) ** 2, axis=1) + 1e-12)
db = 20 * np.log10(rms)
active = (db > -45).astype(float)
la = 6
act = np.maximum(np.concatenate([active[la:], np.zeros(la)]), active)
g = np.zeros(frames)
cur = 0.0
for i in range(frames):
    cur += (act[i] - cur) * (0.33 if act[i] > cur else 0.02)
    g[i] = cur
DUCK_DB = 9.0
gain = np.repeat(10 ** (-DUCK_DB * g / 20), hop_)
gain = np.pad(gain, (0, N - len(gain)), constant_values=gain[-1])[:N]
ducked = mix * gain[:, None]

# ── calibrate: music RMS under speech = voice RMS − 22 dB (bible 7b: ≥20 dB below)
speech = np.repeat(active, hop_)[: N] > 0.5
speech = np.pad(speech, (0, N - len(speech)))
vr = 20 * np.log10(np.sqrt(np.mean(v[speech] ** 2)))
mr = 20 * np.log10(np.sqrt(np.mean(ducked[speech].mean(1) ** 2)) + 1e-12)
ducked *= 10 ** ((vr - 22 - mr) / 20)
print(f"voice rms {vr:.1f} dB, music under speech now {vr-22:.1f} dB")

def write(path, x):
    wavfile.write(path, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))

write(f"{ROOT}/public/ep06/music.wav", ducked[: int(TOTAL * SR)])
print("wrote public/ep06/music.wav", TOTAL, "s")
