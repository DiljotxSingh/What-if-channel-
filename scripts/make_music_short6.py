#!/usr/bin/env python3
"""Ep 6 Short #1 score (free, synthesised): reuses the synth helpers from make_music6.py, follows the Short's own
voice timings, and is ducked + calibrated ~22 dB under the Short voice (bible 7b).

  python3 scripts/make_music_short6.py  ->  public/ep06/short1-music.wav
"""
import subprocess
import numpy as np
from scipy.io import wavfile

ROOT = __file__.rsplit("/scripts/", 1)[0]
src = open(f"{ROOT}/scripts/make_music6.py").read()
helpers = src.split("\nc = cues")[0]
g = {"__file__": __file__}
exec(helpers, g)  # SR, L, R, N (sized for the episode — plenty), add, pad, piano, pulse, clock, riser, sub, tom, chords, piano_line, drone, eerie, wobble, impact …
SR, add, pad, piano, pulse, clock, riser, chords, piano_line = (g[k] for k in "SR add pad piano pulse clock riser chords piano_line".split())
drone, eerie, wobble, impact, tick, string_ostinato, env = (g[k] for k in "drone eerie wobble impact tick string_ostinato env".split())
TOTAL = 57.0

Dm = ["D3", "A3", "F4"]; Bb = ["Bb2", "F3", "D4"]; F = ["F3", "C4", "A4"]; Cc = ["C3", "G3", "E4"]; A = ["A2", "E3", "C#4"]; Gm = ["G2", "D3", "Bb3"]

# 0–6.6 3 a.m.: low drone, eerie sine, slow clock
drone(["D1", "A1", "Eb2"], 0.0, 6.8, g=0.9, bright=350, a=0.2)
eerie(0.4, 6.4, f=3900, g=0.022)
clock(0.0, 6.5, bpm=60, g=0.35)
# 6.6–12.5 the bet: dry low plucks, small hit on "you lose"
pl = ["D3", "A3", "F3", "A3"]
t, k = 6.7, 0
while t < 11.5:
    add(piano(pl[k % 4], 0.6, vel=0.5), t, gain=0.22, pan=-0.2)
    t += 60 / 112; k += 1
chords([Dm, Bb, Dm, A], 6.6, 11.6, g=0.32, bright=600)
impact(11.65, g=0.6)
# 12.5–17.3 everyone asleep: almost nothing (the fridge hum is a sound effect)
drone(["D2", "A2"], 12.4, 17.3, g=0.45, bright=300)
# 17.3–28.5 freezing, starving: soft moving pulse
chords([Dm, Gm, Dm, A, F, Cc, Dm, A], 17.3, 28.4, g=0.35, bright=650)
pulse("D1", 17.3, 28.3, 92, g=0.25)
# 28.5–32.8 counting dots: just the ticks (sfx) and a thin pad
drone(["A2", "D3", "E3"], 28.5, 32.8, g=0.4, bright=500)
# 32.8–38.5 the microwave: dark drone, eerie, riser → silence → hit on "Just"
drone(["D1", "A1", "Eb2"], 32.8, 38.3, g=0.9, bright=380)
eerie(33.0, 38.2, f=4400, g=0.025)
add(riser(2.4, 300, 5000) * 0.2, 35.9)
impact(39.35, g=0.9)
add(pad(["D1", "A1", "Eb2"], 2.0, bright=500, a=0.02, r=1.2) * 0.8, 39.35, width=0.012)
# 41.3–52.4 the choice: ticking clock + pulse
clock(41.3, 52.3, bpm=100, g=0.45)
pulse("D1", 41.3, 52.3, 100, g=0.35)
chords([Dm, Bb, Gm, A, Dm, Bb, Gm, A], 41.3, 52.3, g=0.38, bright=800)
# 52.4 comment A or B → open, unresolved end (to be continued)
add(pad(["D2", "A2", "D3", "E3", "A3"], TOTAL - 52.4, bright=1000, a=0.3, r=1.5) * 0.9, 52.4, width=0.015)
impact(53.85, g=0.5)

L, R = g["L"], g["R"]
n = int(TOTAL * SR)
mix = np.stack([L[:n], R[:n]], 1)
mix = g["hp"](mix.T, 35).T
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.7

tmp = "/tmp/claude-0/ep6s1_voice_tmp.wav"
subprocess.run(["mkdir", "-p", "/tmp/claude-0"])
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{ROOT}/public/ep06/short1v2-voice.mp3", "-ac", "1", "-ar", str(SR), tmp], check=True)
_, v = wavfile.read(tmp)
v = v.astype(np.float64) / 32768
v = np.pad(v, (0, max(0, n - len(v))))[:n]
hop = int(0.01 * SR)
fr = len(v) // hop
rms = np.sqrt(np.mean(v[: fr * hop].reshape(fr, hop) ** 2, axis=1) + 1e-12)
active = (20 * np.log10(rms) > -45).astype(float)
act = np.maximum(np.concatenate([active[6:], np.zeros(6)]), active)
gg = np.zeros(fr); cur = 0.0
for i in range(fr):
    cur += (act[i] - cur) * (0.33 if act[i] > cur else 0.02)
    gg[i] = cur
gain = np.repeat(10 ** (-9 * gg / 20), hop)
gain = np.pad(gain, (0, n - len(gain)), constant_values=gain[-1])[:n]
ducked = mix * gain[:, None]
sp = np.pad(np.repeat(active, hop) > 0.5, (0, n))[:n]
vr = 20 * np.log10(np.sqrt(np.mean(v[sp] ** 2)))
mr = 20 * np.log10(np.sqrt(np.mean(ducked[sp].mean(1) ** 2)) + 1e-12)
ducked *= 10 ** ((vr - 22 - mr) / 20)
wavfile.write(f"{ROOT}/public/ep06/short1-music.wav", SR, (np.clip(ducked, -1, 1) * 32767).astype(np.int16))
print("wrote public/ep06/short1-music.wav", TOTAL, "s; music under speech", round(vr - 22, 1), "dB")
