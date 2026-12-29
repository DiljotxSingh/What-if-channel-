#!/usr/bin/env python3
"""Ep9 score (1985 phone), synthesised locally (free, no credits): dark pads, sub pulses, a ticking clock,
felt piano, low string ostinato, risers. Sections follow the cue sheet (src/ep09/cues.ts).
Then it is side-chain ducked under the voiceover so the voice always stays on top (bible §7b).

  python3 scripts/make_music9.py  ->  public/ep09/music.wav  (+ music-raw.wav, unducked)
"""
import json, re, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

SR = 44100
ROOT = __file__.rsplit("/scripts/", 1)[0]
cues = dict((n, int(v) / 30) for n, v in re.findall(r"  (\w+): (\d+),", open(f"{ROOT}/src/ep09/cues.ts").read()))
TOTAL = int(re.search(r"VIDEO_FRAMES = (\d+)", open(f"{ROOT}/src/ep09/cues.ts").read()).group(1)) / 30
N = int(TOTAL * SR) + SR
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(9)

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
    # one-pole low-pass swept per sample (no block edges, so no clicks)
    fc = f0 * (f1 / f0) ** (np.arange(n) / n)
    a = np.exp(-2 * np.pi * fc / SR)
    y = 0.0
    for i in range(n):
        y = (1 - a[i]) * noise[i] + a[i] * y
        out[i] = y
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
Em = ["E3", "G3", "B3"]; C = ["C3", "G3", "E4"]; G = ["G2", "D3", "B3"]; D = ["D3", "F#3", "A3"]; Am = ["A2", "E3", "C4"]
B7 = ["B2", "F#3", "D#4"]; Cm = ["C3", "G3", "Eb4"]; F = ["F3", "C4", "A4"]; Bm = ["B2", "D3", "F#3"]
def T(n): return c[n]

# hook: diner, the phone breaks the room. Low drone + eerie, impacts on the reveals
drone(["E1", "B1", "F2"], 0, T("title"), g=0.75, bright=360, a=0.3)
eerie(0.5, T("cray"), f=4000, g=0.02)
impact(T("glass"), g=0.5, note="E1")
impact(T("nobody1"), g=0.8, note="E1")
pulse("E1", T("cray"), T("title") - 0.6, 92, g=0.3, div=1)
add(riser(T("title") - T("cracked"), 300, 5000) * 0.2, T("cracked"))
impact(T("title"), g=1.0, note="E1")
add(pad(["E2", "B2", "E3", "G3"], 3.5, bright=1200, a=0.02, r=2.5) * 0.7, T("title"), width=0.015)
# wake: wrong, panic. Heartbeat pulse, low ostinato building through the calls
drone(["E1", "Bb1", "E2"], T("earlier"), T("bed"), g=0.6, bright=340)
add(pad(["E3", "G3", "B3", "D4"], T("daylight") - T("bed"), bright=700, a=0.5, r=0.3) * 0.5, T("bed"), width=0.015)
drone(["E1", "B1", "F2"], T("daylight"), T("paper"), g=0.6, bright=380)
pulse("E1", T("pounding"), T("paper"), 108, g=0.35, div=1)
string_ostinato(["E3", "E3", "G3", "E3", "B3", "E3", "C4", "B3"], T("callMom"), T("paper") - 0.3, 120, g=0.55, bright=1100)
impact(T("date"), g=0.8, note="E1")
eerie(T("date"), T("run"), f=4200, g=0.02)
string_ostinato(["E3", "E3", "F3", "E3", "B3", "E3", "C4", "B3"], T("run"), T("house") - 0.4, 150, g=0.6, bright=1300)
pulse("E1", T("run"), T("house") - 0.4, 150, g=0.35, div=1)
add(riser(T("house") - T("run") - 0.4, 300, 5000) * 0.18, T("run"))
impact(T("house"), g=1.0, note="E1")
add(pad(["E1", "B1", "F2"], T("dog") - T("house"), bright=420, a=0.02, r=1.0) * 0.8, T("house"), width=0.012)
# curb, crying: sparse felt piano (sad, not cute)
chords([Em, C, Am, B7], T("curb"), T("soda"), g=0.3, bright=500)
piano_line(["B3", None, None, "G3", None, None, "E3", None, None, None, None, None], T("cry"), (T("soda") - T("cry")) / 12, g=0.2)
# store, counterfeit, police: tension
drone(["E1", "Bb1", "E2"], T("soda"), T("got"), g=0.6, bright=380)
clock(T("printed"), T("leave"), bpm=96, g=0.3)
impact(T("police"), g=0.8, note="E1")
# inventory, battery, rules: steady thinking pulse, rising resolve
chords([Em, C, G, D], T("got"), T("off2"), g=0.32, bright=600)
pulse("E1", T("battery"), T("rules"), 84, g=0.25)
impact(T("noPlug"), g=0.5)
impact(T("three"), g=0.6)
add(pad(["E3", "B3", "E4"], T("what") - T("off2"), bright=600, a=0.4, r=0.6) * 0.5, T("off2"), width=0.015)
# act B: the memory. Curious plucks, a hint of hope
chords([Em, C, G, D, Em, C], T("what"), T("coke"), g=0.32, bright=700)
pl = ["E3", "B3", "G3", "B3"]; st = 60 / 104; tt, k = T("photos"), 0
while tt < T("coke") - 0.3:
    add(piano(pl[k % 4], 0.6, vel=0.5), tt, gain=0.18, pan=0.2); tt += st; k += 1
impact(T("tomorrow"), g=0.8, note="E1")
drone(["E1", "B1", "F2"], T("tomorrow"), T("test1"), g=0.55, bright=380)
# test 1: the bet, laughs, TV proves it: groove that builds, win = open chord
pulse("E1", T("test1"), T("tv"), 100, g=0.3)
chords([Em, Am, Em, B7], T("test1"), T("tv"), g=0.3, bright=650)
clock(T("lose"), T("tv"), bpm=100, g=0.25)
impact(T("tv"), g=0.7)
add(pad(["G3", "B3", "D4", "G4"], T("motel") - T("twenty"), bright=1100, a=0.3, r=1.0) * 0.6, T("twenty"), width=0.015)
chords([G, D, Em, C], T("motel"), T("classic"), g=0.3, bright=650)
string_ostinato(["G3", "G3", "B3", "G3", "D4", "G3", "E4", "D4"], T("double"), T("classic") - 0.2, 112, g=0.45)
impact(T("classic"), g=0.7)
add(pad(["G3", "B3", "D4", "G4"], T("test2") - T("classic"), bright=1200, a=0.2, r=1.0) * 0.55, T("classic"), width=0.015)
# test 2: map of a future not built yet: wonder, eerie wobble
wobble(["E3", "G3", "B3"], T("test2"), T("future"), g=0.6, depth=0.35)
chords([Em, C, G, D], T("openMap"), T("test3"), g=0.3, bright=750)
eerie(T("future"), T("test3"), f=4400, g=0.02)
# test 3: radio, laughs, ocean -> FOUND
drone(["E1", "B1", "E2"], T("test3"), T("found"), g=0.6, bright=360)
pulse("E1", T("radioShow"), T("townLaughs"), 96, g=0.28)
string_ostinato(["E3", "E3", "G3", "E3", "B3", "E3", "C4", "B3"], T("seventy"), T("found") - 0.5, 132, g=0.55)
add(riser(T("found") - T("seventy") - 0.5, 250, 5000) * 0.2, T("seventy"))
impact(T("found"), g=1.0, note="E1")
add(pad(["E2", "B2", "E3", "G#3", "B3"], T("prophet") - T("found") + 1.5, bright=1300, a=0.05, r=1.5) * 0.7, T("found"), width=0.015)
impact(T("prophet"), g=0.7, note="E1")
# act C: grandma. Warm, tender felt piano in C major (no bells)
chords([C, G, Am, F, C, G], T("personal"), T("knock"), g=0.32, bright=600)
piano_line(["E4", None, None, "G4", None, None, "C5", None, None, None, None, None], T("yellow"), (T("knock") - T("yellow")) / 12, g=0.22)
impact(T("fortyFour"), g=0.45, note="C1")
add(pad(["C3", "E3", "G3", "C4"], T("motelNight") - T("door"), bright=800, a=0.8, r=1.0) * 0.55, T("door"), width=0.015)
piano_line(["G4", None, "E4", None, "C4", None, "D4", None, None, None, "E4", None, None, None, None, None], T("honey"), (T("dadWord") - T("honey")) / 16, g=0.2)
impact(T("dadWord"), g=0.5, note="C1")
# motel, her voice: soft, then the battery hit
add(pad(["A2", "E3", "A3", "C4"], T("cost") - T("motelNight"), bright=550, a=1.0, r=0.5) * 0.6, T("motelNight"), width=0.015)
impact(T("eleven"), g=0.6, note="E1")
# the cost: suits. Dark pulse, ostinato, knocks
drone(["E1", "Bb1", "E2"], T("cost"), T("offer"), g=0.7, bright=360)
pulse("E1", T("suits"), T("offer") - 0.3, 88, g=0.35, div=1)
string_ostinato(["E3", "E3", "F3", "E3", "Bb3", "E3", "C4", "Bb3"], T("device"), T("nobodyCal") - 0.4, 120, g=0.5)
impact(T("nobodyCal"), g=0.9, note="E1")
impact(T("offer"), g=0.8, note="E1")
add(pad(["E2", "B2", "E3", "G3"], T("oneDay") - T("offer"), bright=900, a=0.1, r=0.5) * 0.55, T("offer"), width=0.015)
clock(T("oneDay"), T("lastTime"), bpm=60, g=0.35)
# the twist: scroll -> silence -> VANISHES
drone(["E1", "B1", "F2"], T("lastTime"), T("lastLine"), g=0.6, bright=360)
add(riser(T("lastLine") - T("scroll"), 250, 5000) * 0.2, T("scroll"))
impact(T("vanishes"), g=1.0, note="E1")
add(pad(["E1", "Bb1", "E2"], T("areHistory") - T("vanishes"), bright=420, a=0.02, r=0.5) * 0.8, T("vanishes"), width=0.012)
eerie(T("threeTimes"), T("fourDay"), f=4600, g=0.022)
impact(T("areHistory"), g=1.0, note="E1")
wobble(["E3", "Bb3", "D4"], T("areHistory"), T("fourDay"), g=0.6, depth=0.5)
# the choice: tender again, piano + pad, build to the click
chords([Am, F, C, G, Am, F], T("fourDay"), T("click"), g=0.3, bright=600)
piano_line(["A4", None, None, "C5", None, None, "E5", None, None, None, None, None, "D5", None, None, "C5", None, None, "G4", None, None, None, None, None], T("withHer"), (T("click") - T("withHer")) / 24, g=0.22)
add(riser(T("click") - T("twoFaces"), 250, 4500) * 0.14, T("twoFaces"))
impact(T("click"), g=0.6, note="C1")
add(pad(["C3", "E3", "G3", "C4", "E4"], T("black") - T("click"), bright=1300, a=0.05, r=0.3) * 0.6, T("click"), width=0.015)
# black: nothing. Then the mirror, the memory: warm resolve
add(pad(["C3", "G3", "C4", "E4"], T("buzz") - T("keep") + 0.5, bright=800, a=1.2, r=1.5) * 0.6, T("keep"), width=0.015)
# the buzz: dread, message, sub hit on "the other one"
drone(["E1", "B1", "F2"], T("buzz"), T("other"), g=0.65, bright=360)
eerie(T("screenOn"), T("other"), f=4800, g=0.022)
add(riser(T("other") - T("fromYou"), 300, 5000) * 0.2, T("fromYou"))
impact(T("other"), g=1.0, note="E1")
add(pad(["E1", "Bb1", "E2"], T("question") - T("other"), bright=420, a=0.02, r=0.4) * 0.8, T("other"), width=0.012)
# question: driving, open
chords([Em, C, G, D], T("question"), TOTAL, g=0.33, bright=800)
pulse("E1", T("question"), TOTAL - 1, 96, g=0.25)

# ── master
mix = np.stack([L, R], 1)
mix = hp(mix.T, 35).T
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.7

# ── side-chain duck under the voice
tmpwav = "/tmp/claude-0/ep9_voice_tmp.wav"
subprocess.run(["mkdir", "-p", "/tmp/claude-0"])
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{ROOT}/public/ep09/voice-clean.wav", "-ac", "1", "-ar", str(SR), tmpwav], check=True)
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
DUCK_DB = 3.0  # ref video ducks ~3 dB, music stays present (was 9)
# per-sample interpolation of the duck curve (10 ms steps made a zipper under the voice)
gdb = -DUCK_DB * g
gain = 10 ** (np.interp(np.arange(N), (np.arange(frames) + 0.5) * hop_, gdb) / 20)
ducked = mix * gain[:, None]

# ── calibrate: music RMS under speech = voice RMS − 22 dB (bible 7b: ≥20 dB below)
speech = np.repeat(active, hop_)[: N] > 0.5
speech = np.pad(speech, (0, N - len(speech)))
vr = 20 * np.log10(np.sqrt(np.mean(v[speech] ** 2)))
mr = 20 * np.log10(np.sqrt(np.mean(ducked[speech].mean(1) ** 2)) + 1e-12)
ducked = lp(ducked.T, 8000).T  # leave the voice highs free
mr = 20 * np.log10(np.sqrt(np.mean(ducked[speech].mean(1) ** 2)) + 1e-12)
ducked *= 10 ** ((vr - 20 - mr) / 20)  # 20 dB under the voice (ref: 18-22)
print(f"voice rms {vr:.1f} dB, music under speech now {vr-20:.1f} dB")

def write(path, x):
    wavfile.write(path, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))

write(f"{ROOT}/public/ep09/music.wav", ducked[: int(TOTAL * SR)])
print("wrote public/ep09/music.wav", TOTAL, "s")

