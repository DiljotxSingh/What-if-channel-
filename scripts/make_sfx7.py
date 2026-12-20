"""Ep 7 sound effects: slot-machine jackpot (bell arpeggio + ringing bell + coin cascade) -> public/sfx/jackpot.wav"""
import numpy as np, wave
SR = 48000
rng = np.random.default_rng(7)
out = np.zeros(int(SR * 2.2))

def bell(f, dur, amp):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 4.5) * np.minimum(1, t / 0.003)
    # bell partials (bright, metallic)
    s = sum(a * np.sin(2 * np.pi * f * r * t) for r, a in [(1, 1), (2.01, .5), (3.0, .3), (4.17, .2), (5.43, .12)])
    return amp * env * s

def add(sig, at):
    i = int(at * SR); n = min(len(sig), len(out) - i); out[i:i + n] += sig[:n]

# rising "ding-ding-ding" arpeggio (C major up to high C)
for k, f in enumerate([1046.5, 1318.5, 1568.0, 2093.0]):
    add(bell(f, .5, .5), k * .07)
# big ringing jackpot bell, tremolo like an alarm bell
t = np.arange(int(SR * 1.6)) / SR
ring = bell(2093.0, 1.6, .55) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * t))
add(ring, .3)
# coin cascade: many short metallic clinks
for i in range(70):
    at = .3 + rng.random() ** 1.4 * 1.6
    f = rng.uniform(3000, 6500)
    tt = np.arange(int(SR * .09)) / SR
    clink = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 60) + .5 * np.sin(2 * np.pi * f * 1.48 * tt) * np.exp(-tt * 80)
    add(clink * rng.uniform(.08, .2), at)
out *= np.minimum(1, (len(out) - np.arange(len(out))) / (SR * .4))  # fade tail
out = out / np.max(np.abs(out)) * 0.89
pcm = (out * 32767).astype(np.int16)
st = np.stack([pcm, pcm], 1)
with wave.open("public/sfx/jackpot.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print("public/sfx/jackpot.wav", len(out) / SR, "s")
