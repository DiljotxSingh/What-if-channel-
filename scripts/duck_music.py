#!/usr/bin/env python3
"""Duck a finished music track under a voiceover and calibrate it to the bible §7b mix rule.

  python3 scripts/duck_music.py <music> <voice> <out.wav> [--under 20] [--duck 9] [--fade 1.5]

Music under speech sits `--under` dB below the voice (RMS while the voice talks); in pauses it comes
back up by `--duck` dB. Fast attack (30 ms), slow release, 60 ms look-ahead. Fades out over `--fade` s
at the end of the voice + 1 s.
"""
import argparse, subprocess, tempfile, os
import numpy as np
from scipy.io import wavfile

ap = argparse.ArgumentParser()
ap.add_argument("music"); ap.add_argument("voice"); ap.add_argument("out")
ap.add_argument("--under", type=float, default=20.0)
ap.add_argument("--duck", type=float, default=9.0)
ap.add_argument("--fade", type=float, default=1.5)
a = ap.parse_args()
SR = 48000
tmp = tempfile.mkdtemp()
def load(p, ch):
    o = os.path.join(tmp, f"{ch}.wav")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", p, "-ac", str(ch), "-ar", str(SR), o], check=True)
    x = wavfile.read(o)[1].astype(np.float64) / 32768
    return x if x.ndim > 1 else x[:, None]
m = load(a.music, 2)
v = load(a.voice, 1)[:, 0]
n = len(m)
v = np.pad(v, (0, max(0, n - len(v))))[:n]
hop = int(0.01 * SR)
fr = n // hop
rms = np.sqrt(np.mean(v[: fr * hop].reshape(fr, hop) ** 2, axis=1) + 1e-12)
active = (20 * np.log10(rms) > -45).astype(float)
act = np.maximum(np.concatenate([active[6:], np.zeros(6)]), active)
g = np.zeros(fr); cur = 0.0
for i in range(fr):
    cur += (act[i] - cur) * (0.33 if act[i] > cur else 0.02)
    g[i] = cur
gain = np.repeat(10 ** (-a.duck * g / 20), hop)
gain = np.pad(gain, (0, n - len(gain)), constant_values=gain[-1])[:n]
out = m * gain[:, None]
sp = np.pad(np.repeat(active, hop) > 0.5, (0, n))[:n]
vr = 20 * np.log10(np.sqrt(np.mean(v[sp] ** 2)))
mr = 20 * np.log10(np.sqrt(np.mean(out[sp].mean(1) ** 2)) + 1e-12)
out *= 10 ** ((vr - a.under - mr) / 20)
# fade after the voice ends
last = np.nonzero(np.repeat(active, hop))[0]
end = (last[-1] if len(last) else n) + SR
fade = np.ones(n)
fs = int(a.fade * SR)
if end < n:
    fade[end:end + fs] = np.linspace(1, 0, min(fs, n - end))
    fade[end + fs:] = 0
out *= fade[:, None]
wavfile.write(a.out, SR, (np.clip(out, -1, 1) * 32767).astype(np.int16))
print(f"voice {vr:.1f} dB RMS, music under speech {vr - a.under:.1f} dB, pauses up to {vr - a.under + a.duck:.1f} dB -> {a.out}")
