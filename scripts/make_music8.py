#!/usr/bin/env python3
"""Ep8 score (time travel), synthesised locally (free, no credits): dark pads, sub pulses, a ticking clock,
felt piano, low string ostinato, risers. Sections follow the cue sheet (src/ep08/cues.ts).
Then it is side-chain ducked under the voiceover so the voice always stays on top (bible §7b).

  python3 scripts/make_music6.py  ->  public/ep08/music.wav  (+ music-raw.wav, unducked)
"""
import json, re, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
ROOT = __file__.rsplit("/scripts/", 1)[0]
cues = dict((n, int(v) / 30) for n, v in re.findall(r"  (\w+): (\d+),", open(f"{ROOT}/src/ep08/cues.ts").read()))
TOTAL = int(re.search(r"VIDEO_FRAMES = (\d+)", open(f"{ROOT}/src/ep08/cues.ts").read()).group(1)) / 30
N = int(TOTAL * SR) + SR
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(8)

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
Em = ["E3", "G3", "B3"]; Cm = ["C3", "G3", "Eb4"]; Ab = ["Ab2", "Eb3", "C4"]

# 0 hook: eyes open, mystery drone + high eerie, impact on "...or did you?"
drone(["D1", "A1", "Eb2"], 0.0, c["june"], g=0.8, bright=350, a=0.4)
eerie(0.3, c["june"], f=3900, g=0.022)
impact(c["orDid"], g=0.8)
# calendar flips to June 2019, corporate memory: ticking office clock
add(riser(1.2, 400, 5000) * 0.15, c["june"] - 1.2)
chords([Dm, Bb], c["june"], c["closeEyes"], g=0.35, bright=500)
clock(c["corporate"], c["closeEyes"], bpm=90, g=0.3)
# summer vs christmas, wait, dream: curious low plucks
chords([F, Cc, Dm, Bb], c["closeEyes"], c["wait"], g=0.35, bright=650)
piano_line(["A3", None, "C4", None, "F4", None, "E4", None] * 2, c["summer"], (c["wait"] - c["summer"]) / 16, g=0.2)
impact(c["wait"], g=0.5)
wobble(["D3", "F3", "A3"], c["wait"] + 0.4, c["remember"], g=0.8, depth=0.4)
eerie(c["past"], c["remember"], f=4100, g=0.02)
# 7 years of memories, the phone: steady storytelling piano
chords([Dm, Bb, F, Cc], c["remember"], c["pandemic"], g=0.35, bright=550)
piano_line(["D4+A4", None, None, "F4", None, None, "Bb3+F4", None, None, "D4", None, None], c["remember"] + 0.3, (c["pandemic"] - c["remember"]) / 12, g=0.25)
# pandemic: darkest, low pulse, impact on Wuhan
drone(["D1", "Ab1", "D2"], c["pandemic"], c["pinch"], g=0.75, bright=350)
pulse("D1", c["pandemic"], c["wuhan"] - 0.2, 60, g=0.35, div=1)
impact(c["wuhan"], g=0.8)
wobble(["D3", "Ab3", "C4"], c["bigger"], c["pinch"], g=0.7, depth=0.4)
# pinch -> ouch -> washroom: clock that speeds up -> riser -> silence -> TWIST on "bottom left"
impact(c["ouch"], g=0.45)
drone(["D2", "A2"], c["ouch"], c["fourMin"], g=0.45, bright=320)
clock(c["fourMin"], c["faster"], bpm=80, g=0.35)
clock(c["faster"], c["chipLeft"] - 0.9, bpm=150, g=0.4)
chords([Dm, Gm, Dm, A], c["washroom"], c["chipLeft"] - 0.9, g=0.35, bright=500)
add(riser(c["chipLeft"] - c["nine"] - 0.6, 250, 5000) * 0.2, c["nine"])
impact(c["chipLeft"], g=1.0)
add(pad(["D1", "A1", "Eb2"], c["kitchen"] - c["chipLeft"], bright=480, a=0.02, r=1.2) * 0.9, c["chipLeft"], width=0.012)
# kitchen: everything "normal" (warm, slightly off) -> Biscuit the other way
chords([F, Cc, Dm, Bb], c["kitchen"], c["otherWay"] - 0.3, g=0.33, bright=650)
impact(c["otherWay"], g=0.7)
drone(["D1", "A1", "Eb2"], c["otherWay"], c["breakfast"], g=0.75, bright=380)
# breakfast: warm, then the left hand
chords([F, Am, Bb, Cc, F, Am], c["breakfast"], c["leftHanded"] - 0.3, g=0.33, bright=650)
piano_line(["C4", None, "A3", None, "F3", None, "G3", None] * 3, c["breakfast"] + 0.4, (c["leftHanded"] - c["breakfast"] - 0.5) / 24, g=0.18)
impact(c["leftHanded"], g=0.85)
drone(["D1", "Ab1", "D2"], c["leftHanded"], c["buzz"], g=0.7, bright=350)
# Leo texts: light, a bit of relief
chords([F, Cc, Dm, Bb, F, Cc], c["buzz"], c["sky"], g=0.33, bright=750)
pulse("F1", c["noon"], c["sky"] - 0.4, 100, g=0.22)
# sky darkens -> storm: low string ostinato, pulse, gets heavier until it stops
drone(["D1", "A1", "D2"], c["sky"], c["stops"], g=0.65, bright=330)
string_ostinato(["D3", "D3", "F3", "D3", "A3", "D3", "Bb3", "A3"], c["storm"], c["stops"] - 0.3, 132, g=0.75, bright=1200)
pulse("D1", c["outside"], c["stops"] - 0.3, 132, g=0.3, div=1)
add(riser(c["stops"] - c["again"] - 0.3, 300, 4500) * 0.16, c["again"])
# clear: open bright chord (the delivery)
add(pad(["D3", "A3", "D4", "F#4", "A4"], c["run"] - c["clear"] + 1, bright=1300, a=1.5, r=1.5) * 0.85, c["clear"], width=0.015)
# run, the block, the rock: curious moving plucks
chords([Dm, Bb, F, Cc], c["run"], c["rock"], g=0.33, bright=650)
pl = ["D3", "A3", "F3", "A3"]; st = 60 / 112; tt, k = c["run"] + 0.2, 0
while tt < c["rock"] - 0.3:
    add(piano(pl[k % 4], 0.6, vel=0.5), tt, gain=0.2, pan=0.2); tt += st; k += 1
# the rock: hum, riser -> BOOM -> nothing (silence)
drone(["D1", "A1", "Eb2"], c["rock"], c["boom"], g=0.6, bright=420)
add(riser(c["boom"] - c["pick"], 300, 5000) * 0.2, c["pick"])
impact(c["boom"], g=1.0)
# news + police: tense pulse
pulse("D1", c["vans"], c["home"] - 0.3, 96, g=0.3)
chords([Dm, Gm, Dm, A], c["vans"], c["home"] - 0.2, g=0.33, bright=500)
# home, holiday: warm D major, felt piano (no bells, not cute)
chords([D, G, D, A, D, G, Em, A], c["home"], c["night"], g=0.35, bright=650)
piano_line(["F#4", None, None, "A4", None, None, "D5", None, None, None, None, None, "B4", None, None, "A4", None, None, "F#4", None, None, None, None, None], c["holiday"], (c["night"] - c["holiday"]) / 24, g=0.24)
# night: soft, then out
add(pad(["D3", "F#3", "A3"], c["ship"] - c["night"], bright=500, a=1.0, r=2.0) * 0.6, c["night"], width=0.015)
# spaceship: alien wobble + eerie, sub hit on wake
impact(c["ship"] + 1.2, g=0.7, note="C#1")
wobble(["C#3", "G3", "C4"], c["ship"], c["holding"], g=0.85, depth=0.6)
drone(["C#1", "G1", "C#2"], c["ship"], c["land"], g=0.7, bright=380)
eerie(c["someones"], c["lookDown"], f=4300, g=0.022)
add(riser(2.4, 300, 5000) * 0.18, c["flies"] - 0.3)
# the rock in alien hands: glowing chord
add(pad(["C#3", "G#3", "C4", "D#4"], c["kidnap"] - c["holding"] + 0.5, bright=1100, a=1.5, r=1.0) * 0.6, c["holding"], width=0.016)
eerie(c["glowing"], c["kidnap"], f=4800, g=0.02)
# kidnap -> land: fast ostinato, impact on "back in the present"
string_ostinato(["C#3", "C#3", "E3", "C#3", "G#3", "C#3", "A3", "G#3"], c["kidnap"], c["present"] - 0.2, 140, g=0.7)
impact(c["present"], g=0.8)
# walk to the house, grown-up you: slow, eerie, then riser into the SNAP
drone(["D1", "A1", "Eb2"], c["walkRoad"], c["snap"], g=0.75, bright=380)
piano_line(["D4", None, None, "F4", None, None, "Eb4", None, None, None, None, None], c["grownUp"], (c["snap"] - c["grownUp"]) / 12, g=0.22)
add(riser(c["snap"] - c["press"] - 0.5, 250, 5000) * 0.2, c["press"])
impact(c["snap"], g=1.0)
# not a dream, run: heartbeat pulse, then "get on with it"
pulse("D1", c["wasntDream"] + 0.5, c["getOn"], 84, g=0.45, div=1)
drone(["D1", "Ab1", "D2"], c["wasntDream"], c["getOn"] + 0.5, g=0.6, bright=350)
# wake up in 2026: warm, Christmas-eve feel in D major
chords([D, G, Em, A, D, G], c["wake"], c["allDream"], g=0.36, bright=750)
piano_line(["A4", None, "F#4", None, "D5", None, None, None, "E5", None, "C#5", None, "A4", None, None, None], c["xmas"], (c["allDream"] - c["xmas"]) / 16, g=0.24)
add(pad(["D3", "F#3", "A3", "D4"], c["orWasIt"] - c["allDream"], bright=800, a=0.5, r=0.05) * 0.6, c["allDream"], width=0.015)
# OR WAS IT: impact, then the pillow: riser -> THE ROCK
impact(c["orWasIt"], g=0.9)
drone(["D1", "A1", "Eb2"], c["orWasIt"], c["theRock"], g=0.7, bright=400)
eerie(c["touches"], c["theRock"], f=4500, g=0.022)
add(riser(c["theRock"] - c["pillow"] - 0.4, 250, 5000) * 0.22, c["pillow"])
impact(c["theRock"], g=1.0)
add(pad(["D2", "A2", "D3", "F3", "A3"], 2.5, bright=1500, a=0.05, r=2.0), c["theRock"], width=0.015)
# outro: resolve
chords([Dm, Bb, F, A], c["outro"], TOTAL, g=0.35, bright=800)
add(pad(["D3", "F3", "A3", "D4"], TOTAL - c["shorts"] + 0.5, bright=900, a=0.6, r=2.5) * 0.7, c["shorts"], width=0.015)

# ── master
mix = np.stack([L, R], 1)
mix = hp(mix.T, 35).T
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.7

# ── side-chain duck under the voice
tmpwav = "/tmp/claude-0/ep8_voice_tmp.wav"
subprocess.run(["mkdir", "-p", "/tmp/claude-0"])
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{ROOT}/public/ep08/voice.mp3", "-ac", "1", "-ar", str(SR), tmpwav], check=True)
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

write(f"{ROOT}/public/ep08/music.wav", ducked[: int(TOTAL * SR)])
print("wrote public/ep08/music.wav", TOTAL, "s")
