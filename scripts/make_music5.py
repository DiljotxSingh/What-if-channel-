#!/usr/bin/env python3
"""Ep5 score, synthesised locally (free, no credits): dark pads, sub pulses, a ticking clock,
felt piano, low string ostinato, risers. Sections follow the cue sheet (src/ep05/cues.ts).
Then it is side-chain ducked under the voiceover so the voice always stays on top (bible §7b).

  python3 scripts/make_music5.py  ->  public/ep05/music.wav  (+ music-raw.wav, unducked)
"""
import json, re, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
ROOT = __file__.rsplit("/scripts/", 1)[0]
cues = dict((n, int(v) / 30) for n, v in re.findall(r"  (\w+): (\d+),", open(f"{ROOT}/src/ep05/cues.ts").read()))
TOTAL = int(re.search(r"VIDEO_FRAMES = (\d+)", open(f"{ROOT}/src/ep05/cues.ts").read()).group(1)) / 30
N = int(TOTAL * SR) + SR
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(5)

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

c = cues
Dm = ["D3", "A3", "F4"]; Bb = ["Bb2", "F3", "D4"]; F = ["F3", "C4", "A4"]; Cc = ["C3", "G3", "E4"]; Am = ["A2", "E3", "C4"]; Gm = ["G2", "D3", "Bb3"]; A = ["A2", "E3", "C#4"]

# S0 opening: a reversed pad swell rising into the black/smash at 4.05 s
sw = pad(["D2", "A2", "D3", "F3"], 4.0, bright=1600, a=3.5, r=0.02)
add(sw * 1.6, 0.05, width=0.015)
add(riser(3.4, 300, 3000) * 0.25, 0.65)
# 4.05 – 5.05: nothing (smash carries it)

# S1 hook (5.05 – earlier): tense sub pulse + clock + dark pad
H0, H1 = 5.1, c["earlier"] - 0.15
pulse("D1", H0, H1, 100, g=0.55)
clock(H0, H1, bpm=100, g=0.5)
chords([["D2", "A2", "F3"], ["Bb1", "F2", "D3"], ["D2", "A2", "F3"], ["A1", "E2", "C#3"]], H0, H1, g=0.9, bright=700)
add(riser(1.2, 400, 4000) * 0.2, H1 - 1.2)

# S2 breakfast → normal (gentle piano, sparse)
S2a, S2b = c["breakfast"], c["title"] - 0.1
chords([Dm, Bb, F, Cc, Dm, Bb, Gm, A], S2a, S2b, g=0.45, bright=600)
piano_line(["A4", None, "F4", None, "D5", None, None, None, "Bb4", None, "F4", None, "D4", None, None, None] * 2, S2a + 1.0, (S2b - S2a - 2) / 32, g=0.35)

# S3 title hit
add(sub("D1", 3.0, decay=1.2) * 0.9, c["title"])
add(pad(["D2", "A2", "D3", "F3", "A3"], 3.2, bright=1800, a=0.05, r=2.0) * 1.2, c["title"], width=0.015)

# S4 rules / limit / ringing / ten seconds: the time theme (clock + slow arpeggio)
S4a, S4b = c["howWorks"], c["firstPeriod"] - 0.2
clock(S4a, S4b, bpm=60, g=0.35)
chords([Dm, Dm, Bb, Bb, F, F, Cc, A] * 2, S4a, S4b, g=0.4, bright=650)
arp = ["D4", "F4", "A4", "F4"]
st = 60 / 90
tt = S4a
k = 0
while tt < S4b - 1:
    add(piano(arp[k % 4], 2.0, vel=0.6), tt, gain=0.25, pan=0.2)
    tt += st
    k += 1
add(riser(2.0, 300, 3000) * 0.12, c["oneSmall"] - 2.0)

# S5 school day: muted plucks in F major, a little warmer (not cute: low register, no bells)
S5a, S5b = c["firstPeriod"], c["night"] - 0.2
chords([F, Cc, Dm, Bb] * 4, S5a, S5b, g=0.38, bright=700)
pl = ["F3", "C4", "A3", "C4", "F3", "C4", "G3", "C4"]
st = 60 / 100 / 2
tt = S5a + 0.5
k = 0
while tt < S5b - 0.5:
    add(piano(pl[k % len(pl)], 0.6, vel=0.5), tt, gain=0.22, pan=-0.2)
    tt += st * 2
    k += 1
# RPS: a light rhythmic lift while he keeps winning
pulse("F1", c["afterSchool"] + 1.5, c["chance"] if "chance" in c else c["afterSchool"] + 7, 120, g=0.3)

# S6 night: dark pad, eerie high sine near "louder"
S6a, S6b = c["night"], c["dayTwo"] - 0.3
chords([Dm, Gm, Dm, A], S6a, S6b, g=0.45, bright=500)
n = int((S6b - c["louder"] + 0.5) * SR)
tt_ = np.arange(n) / SR
add(np.sin(2 * np.pi * 4200 * tt_) * env(n, 1.5, 0.6) * 0.04, c["louder"] - 0.5, width=0.01)

# S7 day two, Nora: felt piano, open and curious
S7a, S7b = c["dayTwo"], c["final"] - 0.2
chords([Am, F, Cc, ["G2", "D3", "B3"]] * 2, S7a, S7b, g=0.4, bright=600)
piano_line(["E5", None, "C5", None, "A4", None, "B4", None, "C5", None, None, None, "G4", None, None, None] * 2, S7a + 0.8, (S7b - S7a - 2) / 32, g=0.3)

# S8 penalties: toms build to the chant, then everything goes muffled ("you don't feel anything")
S8a = c["final"]
st = 60 / 110
tt = c["penalties"] if "penalties" in c else S8a + 2
k = 0
while tt < c["dontFeel"]:
    if k % 2 == 0 or tt > c["fiveSaves"]:
        add(tom(65 if k % 4 == 0 else 85, g=0.5 if tt < c["fiveSaves"] else 0.75), tt)
    tt += st
    k += 1
chords([Dm, Bb, F, Cc, Dm, Bb, F, A], S8a, c["dontFeel"], g=0.42, bright=900)
muff = pad(["D2", "A2", "F3"], c["dayThree"] - c["dontFeel"] + 0.5, bright=250, a=0.5, r=1.0)
add(muff * 1.0, c["dontFeel"])
n = int((c["twoSixFive"] - c["ringBack"]) * SR)
tt_ = np.arange(n) / SR
add(np.sin(2 * np.pi * 5200 * tt_) * env(n, 0.8, 0.3) * 0.035, c["ringBack"], width=0.01)

# S9 climax: driving ostinato 120 bpm, build to the scream; try 47 calm; riser into the bus; cut to silence
S9a = c["dayThree"]
string_ostinato(["D3", "D3", "F3", "D3", "A3", "D3", "Bb3", "A3"], c["busNot"] - 0.5, c["scream"] + 1.0, 120, g=1.0)
pulse("D1", c["busNot"] - 0.5, c["scream"] + 1.0, 120, g=0.55)
chords([Dm, Bb, Gm, A], S9a, c["busNot"], g=0.35, bright=600)
chords([Dm, Bb, Gm, A, Dm, Bb, Gm, A], c["busNot"], c["scream"] + 1.0, g=0.45, bright=1100)
add(riser(c["scream"] - c["rwRwRw"] if "rwRwRw" in c else 3, 300, 4000) * 0.15, c.get("rwRwRw", c["scream"] - 3))
# try 47: a heartbeat-slow sub, held breath
pulse("D1", c["try47"] + 0.5, c["kick"], 50, g=0.45, div=1)
add(pad(["D2", "A2"], c["roars"] - c["try47"], bright=350, a=1.5, r=0.05) * 0.9, c["try47"])
add(riser(c["roars"] - c["kick"] + 0.3, 200, 5000) * 0.3, c["kick"])
# total silence from oneStep until Nora speaks; then felt piano
S10a = c["silence"] + 2.6

# S10 reveal + S11 sketchbook: piano, minor, slow
chords([Dm, Bb, F, A, Dm, Bb, Gm, A], S10a, c["opensBook"], g=0.35, bright=550)
piano_line(["D4+A4", None, None, "F4", None, None, "Bb3+F4", None, None, "D4", None, None, "F3+C4", None, None, "A3", None, None, "A3+E4", None, None, None, None, None], S10a, (c["opensBook"] - S10a) / 24, g=0.32)
chords([Dm, Bb, F, Cc, Dm, Bb, A, A], c["opensBook"], c["soDoesHe"], g=0.35, bright=550)
piano_line(["A4", None, "F4", None, "D4", None, None, None, "G4", None, "E4", None, "C#4", None, None, None] * 2, c["opensBook"] + 0.5, (c["soDoesHe"] - c["opensBook"] - 1) / 32, g=0.28)

# S12 frozen brother: drone + riser → 0.7 s silence → impact at "That wasn't you"
add(pad(["D1", "A1", "Eb2"], c["ring"] - c["points2"] + 0.2, bright=400, a=1.0, r=0.05) * 1.0, c["points2"])
add(riser(2.2, 300, 4000) * 0.22, c["ring"] - 2.2)
add(sub("D1", 3.5, decay=1.0) * 0.9, c["wasntYou"] - 0.05)
add(pad(["D1", "A1", "Eb2"], c["whatDo"] - c["wasntYou"] + 0.8, bright=500, a=0.02, r=0.8) * 0.9, c["wasntYou"])

# S13 choice: ticking + pulse
pulse("D1", c["whatDo"] + 0.3, c["like"] - 0.2, 100, g=0.4)
clock(c["whatDo"] + 0.3, c["like"] - 0.2, bpm=100, g=0.4)
chords([Dm, Bb, Gm, A], c["whatDo"], c["like"], g=0.4, bright=800)

# S14 outro: resolve
add(pad(["D3", "F3", "A3", "D4"], TOTAL - c["like"] + 0.5, bright=900, a=0.6, r=2.5) * 0.8, c["like"], width=0.015)

# ── master the raw score
mix = np.stack([L, R], 1)
mix = hp(mix.T, 35).T
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.7

# ── side-chain duck under the voice
sr_v, v = None, None
tmpwav = "/tmp/claude-0/ep5_voice_tmp.wav"
subprocess.run(["mkdir", "-p", "/tmp/claude-0"])
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{ROOT}/public/ep05/voiceover.mp3", "-ac", "1", "-ar", str(SR), tmpwav], check=True)
sr_v, v = wavfile.read(tmpwav)
v = v.astype(np.float64) / 32768
v = np.pad(v, (0, max(0, N - len(v))))[:N]
hop_ = int(0.01 * SR)
frames = len(v) // hop_
rms = np.sqrt(np.mean(v[: frames * hop_].reshape(frames, hop_) ** 2, axis=1) + 1e-12)
db = 20 * np.log10(rms)
active = (db > -42).astype(float)
# attack fast (30 ms), release slow (450 ms), look ahead 60 ms
g = np.zeros(frames)
cur = 0.0
la = 6
act = np.concatenate([active[la:], np.zeros(la)])
act = np.maximum(act, active)
for i in range(frames):
    tgt = act[i]
    k = 0.33 if tgt > cur else 0.022
    cur += (tgt - cur) * k
    g[i] = cur
DUCK_DB = 9.0
gain_db = -DUCK_DB * g
gain = 10 ** (gain_db / 20)
gain = np.repeat(gain, hop_)
gain = np.pad(gain, (0, N - len(gain)), constant_values=gain[-1])[:N]
ducked = mix * gain[:, None]

def write(path, x):
    wavfile.write(path, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))

write(f"{ROOT}/public/ep05/music-raw.wav", mix[: int(TOTAL * SR)])
write(f"{ROOT}/public/ep05/music.wav", ducked[: int(TOTAL * SR)])
print("wrote public/ep05/music.wav", TOTAL, "s")
