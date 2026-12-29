#!/usr/bin/env python3
"""Ep 9 sound-effects stem, built in Python from SoundFx in src/ep09/actC.tsx + src/ep09/cues.ts.
Same placement and volumes Remotion used (at/dur in 30 fps units), but mixed at full quality.
Usage: .venv-tools/bin/python scripts/sfx_stem9.py out/ep9parts/sfx.wav"""
import re, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
ROOT = "/home/user"; SR = 48000; TOTAL = 30922 / 60
cue = dict(re.findall(r"^\s+(\w+): (\d+),", open(f"{ROOT}/src/ep09/cues.ts").read(), re.M))
cue = {k: int(v) for k, v in cue.items()}
src = open(f"{ROOT}/src/ep09/actC.tsx").read()
body = src[src.index("export const SoundFx"):]
body = body[: body.index("\n);")]
events = []
for m in re.finditer(r'<Sfx name="([^"]+)" at=\{K\.(\w+)(?: ([+-]) (\d+))?\} vol=\{([\d.]+)\}(?: dur=\{(\d+)\})? />', body):
    name, key, sign, off, vol, dur = m.groups()
    at = cue[key] + (int(off) * (1 if sign == "+" else -1) if off else 0)
    events.append((name, at, float(vol), int(dur) if dur else None))
# the four .map() loops, written out by hand
events += [("footstep", cue["run"] + i * 8, 0.3, None) for i in range(12)]
events += [("pen-scratch", cue["noFamily"] + d + 10, 0.35, None) for d in (0, 14, 30)]
events += [("thud", t + 9, 0.3, None) for t in (cue["photos"], cue["photos"] + 24, cue["map1"], cue["notes"])]
events += [("page-flip", cue["classic"] + i * 6, 0.25, None) for i in range(8)]
n_tags = body.count("<Sfx ")
print(f"{len(events)} events ({n_tags} Sfx tags in source, 4 of them inside loops)")
out = np.zeros((int(TOTAL * SR) + SR, 2))
cache = {}
for name, at, vol, dur in events:
    if name not in cache:
        x, sr = sf.read(f"{ROOT}/public/sfx/{name}.wav", always_2d=True)
        if x.shape[1] == 1: x = np.repeat(x, 2, 1)
        if sr != SR: x = resample_poly(x, SR // np.gcd(SR, sr), sr // np.gcd(SR, sr), axis=0)
        cache[name] = x
    x = cache[name] * vol
    if dur:
        x = x[: int(dur / 30 * SR)].copy()
        f = min(len(x), int(0.03 * SR)); x[-f:] *= np.linspace(1, 0, f)[:, None]
    i = int(round(max(0, at) / 30 * SR)); j = min(len(out), i + len(x))
    out[i:j] += x[: j - i]
sf.write(sys.argv[1], out[: int(TOTAL * SR)].astype(np.float32), SR, subtype="FLOAT")
print("wrote", sys.argv[1])
