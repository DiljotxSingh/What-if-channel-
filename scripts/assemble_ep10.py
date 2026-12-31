"""Ep 10 "The Three Rules": lossless assembly of narrator (2 halves) + character clips into per-voice stems.
Writes public/ep10/{narr,hale,bas,phone,gary,garyph,ruthie}.wav, public/ep10/ep10.words.json, src/ep10/words.ts.
Run: .venv-tools/bin/python scripts/assemble_ep10.py"""
import json, re
import numpy as np, soundfile as sf

SR = 48000
V = "episodes/ep10-three-rules/voice"


def load(p):
    x, sr = sf.read(p, always_2d=True)
    assert sr == SR
    return x.mean(1)


def norm(w):
    return re.sub(r"[^a-z0-9']", "", w.lower())


def trim(x, a, b, th=-45):
    x = x[int(a * SR) : int(b * SR)]
    lv = 10 ** (th / 20)
    idx = np.where(np.abs(x) > lv)[0]
    x = x[max(0, idx[0] - int(0.02 * SR)) : idx[-1] + int(0.06 * SR)].copy()
    f = int(0.01 * SR)
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    return x


def find(words, phrase, after=0.0):
    ph = [norm(p) for p in phrase.split()]
    for i in range(len(words) - len(ph) + 1):
        if words[i]["start"] >= after and all(norm(words[i + k]["word"]) == ph[k] for k in range(len(ph))):
            return i + len(ph) - 1
    raise SystemExit(f"not found: {phrase}")


def silence_after(x, t, maxs=1.2):
    """mid-point of the quiet stretch right after time t (cut point)."""
    i0 = int(t * SR)
    seg = np.abs(x[i0 : i0 + int(maxs * SR)])
    win = int(0.02 * SR)
    e = np.convolve(seg, np.ones(win) / win, mode="same")
    q = np.where(e < 10 ** (-48 / 20))[0]
    if len(q) == 0:
        return t + 0.08
    # longest run start
    runs = np.split(q, np.where(np.diff(q) > 1)[0] + 1)
    long = [r for r in runs if len(r) >= int(0.1 * SR)]
    r = long[0] if long else max(runs, key=len)  # first real pause, never one after the next word
    return t + (r[0] + len(r) * 0.5) / SR


halves = []
for n in ("narr1", "narr2"):
    halves.append((load(f"{V}/{n}.wav"), json.load(open(f"{V}/{n}.aligned.json"))["words"]))
hale, gary, ruth, phone = (load(f"{V}/{n}.wav") for n in ("hale", "gary", "ruthie", "phone"))
CL = {
    "HALE1": ("hale", trim(hale, 0.0, 5.5)),
    "HALE2": ("hale", trim(hale, 5.6, 8.2)),
    "PHONE": ("phone", trim(phone, 0, 6.08)),
    "BASEMENT": ("bas", trim(hale, 8.3, 14.15)),
    "GARY1": ("gary", trim(gary, 0.0, 8.0)),
    "GARY2": ("gary", trim(gary, 8.1, 13.95)),
    "RUTHIE": ("ruthie", trim(ruth, 0, 7.28)),
    "HALE3": ("hale", trim(hale, 14.2, 17.6)),
    "GARY3": ("garyph", trim(gary, 14.1, 18.24)),
}
# (half, phrase ending the narrator segment, then: clip name or ("gap", seconds))
EVENTS = [
    (0, "wagging his tail", ("gap", 1.6)),  # smash cut + SEVEN DAYS EARLIER card
    (0, "you're not worried", "HALE1"),
    (0, "a folded note", "HALE2"),
    (0, "cost someone everything", ("gap", 1.2)),  # title card
    (0, "answering machine clicks on", "PHONE"),
    (0, "Different hands", ("gap", 0.9)),
    (1, "Weak. Muffled.", "BASEMENT"),
    (1, "muddy work boots", "GARY1"),
    (1, "For sale.", "GARY2"),
    (1, "Ruthie. The sister.", "RUTHIE"),
    (1, "Mrs. Hale looks up", "HALE3"),
    (1, "right next to you", "GARY3"),
]
PRE, POST = 0.4, 0.5
stems = {k: [] for k in ("narr", "hale", "bas", "phone", "gary", "garyph", "ruthie")}
out_words = []
pos = 0.0  # timeline seconds
pieces = []  # (stem, start_sec, array)


def place(stem, at, arr):
    pieces.append((stem, at, arr))


for h, (x, words) in enumerate(halves):
    seg_start = 0.0 if h == 0 else max(0.0, words[0]["start"] - 0.15)
    evs = [e for e in EVENTS if e[0] == h]
    cursor_word = 0
    for _, phrase, what in evs + [(h, None, None)]:
        if phrase is None:
            end_i = len(words) - 1
            cut = min(len(x) / SR, words[-1]["end"] + 0.4)
        else:
            end_i = find(words, phrase, words[cursor_word]["start"] if cursor_word < len(words) else 0)
            cut = silence_after(x, words[end_i]["end"])
        seg = x[int(seg_start * SR) : int(cut * SR)].copy()
        f = int(0.008 * SR)
        seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        place("narr", pos, seg)
        for w in words[cursor_word : end_i + 1]:
            out_words.append([w["word"], round(pos + w["start"] - seg_start, 3), round(pos + w["end"] - seg_start, 3)])
        pos += len(seg) / SR
        cursor_word = end_i + 1
        if what is None:
            break
        if isinstance(what, tuple):
            pos += what[1]
        else:
            stem, clip = CL[what]
            pos += PRE
            place(stem, pos, clip)
            out_words.append([f"[{what}]", round(pos, 3), round(pos + len(clip) / SR, 3)])
            pos += len(clip) / SR + POST
        seg_start = cut
    if h == 0:
        pos += 0.3

TOTAL = pos + 0.5
N = int(TOTAL * SR) + SR
for stem in stems:
    y = np.zeros(N)
    for s, at, arr in pieces:
        if s == stem:
            i = int(at * SR)
            y[i : i + len(arr)] += arr
    sf.write(f"public/ep10/{stem}.wav", y[: int(TOTAL * SR)], SR, subtype="PCM_24")
json.dump({"total": round(TOTAL, 3), "words": out_words}, open("public/ep10/ep10.words.json", "w"))
with open("src/ep10/words.ts", "w") as f:
    f.write("// generated by scripts/assemble_ep10.py\n")
    f.write(f"export const TOTAL10 = {TOTAL:.3f};\n")
    f.write("export const WORDS10: [string, number, number][] = " + json.dumps(out_words) + ";\n")
print("total", round(TOTAL, 2))
for w in out_words:
    if w[0].startswith("["):
        print(w)
