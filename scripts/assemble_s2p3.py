"""Shorts S2 "Texts From Tomorrow" Part 3, both vote outcomes (A: tell Sam, B: lie + delete).
Lossless assembly of the narrator take + character clips into per-voice stems:
public/s2/p3{a,b}-{narr,tom,day,sam,me}.wav, public/s2/p3{a,b}.words.json, src/shorts-s2/words3{a,b}.ts.
The narration said "Our bus is the fourteen"; Parts 1-2 show Route 12, so that sentence is replaced by a pickup take.
Run: .venv-tools/bin/python scripts/assemble_s2p3.py"""
import json, re, sys
import numpy as np, soundfile as sf

sys.path.insert(0, "scripts")
SR = 48000
V = "episodes/shorts-s2-texts"


def load(p):
    x, sr = sf.read(p, always_2d=True)
    assert sr == SR
    return x.mean(1)


def norm(w):
    return re.sub(r"[^a-z0-9']", "", w.lower())


def trim(x, a, b, th=-45):
    x = x[int(a * SR) : int(b * SR)]
    idx = np.where(np.abs(x) > 10 ** (th / 20))[0]
    x = x[max(0, idx[0] - int(0.02 * SR)) : idx[-1] + int(0.06 * SR)].copy()
    f = int(0.01 * SR)
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    return x


def find(words, phrase, i0=0):
    ph = [norm(p) for p in phrase.split()]
    for i in range(i0, len(words) - len(ph) + 1):
        if all(norm(words[i + k]["word"]) == ph[k] for k in range(len(ph))):
            return i + len(ph) - 1
    raise SystemExit(f"not found: {phrase}")


def silence_after(x, t, maxs=1.2):
    i0 = int(t * SR)
    seg = np.abs(x[i0 : i0 + int(maxs * SR)])
    win = int(0.02 * SR)
    e = np.convolve(seg, np.ones(win) / win, mode="same")
    q = np.where(e < 10 ** (-48 / 20))[0]
    if len(q) == 0:
        return t + 0.08
    runs = np.split(q, np.where(np.diff(q) > 1)[0] + 1)
    long = [r for r in runs if len(r) >= int(0.1 * SR)]
    r = long[0] if long else max(runs, key=len)
    return t + (r[0] + len(r) * 0.5) / SR


me, sam, fix = (load(f"{V}/p3-{n}.wav") for n in ("me", "sam", "fix"))
CL = {
    "TM": ("tom", trim(me, 0.28, 2.62)),  # You told. Now it changes.
    "DA_A": ("day", trim(me, 3.44, 5.8)),  # Ask Sam... about Sam's phone.
    "LIE": ("me", trim(me, 6.82, 9.5)),  # It's a prank app. It texts you fake stuff.
    "DA_B": ("day", trim(me, 9.67, 12.64)),  # You deleted the photo. Look at the bus number.
    "SAM_A1": ("sam", trim(sam, 0.62, 3.5)),  # It says I don't come home. Which day?
    "SAM_A2": ("sam", trim(sam, 4.07, 6.1)),  # Don't trust what their phone says.
    "SAM_A3": ("sam", trim(sam, 6.39, 9.75)),  # I got mine three days ago. I didn't tell you either.
    "SAM_B1": ("sam", trim(sam, 9.99, 12.1)),  # ...Okay. Weird app.
    "SAM_B2": ("sam", trim(sam, 12.31, 13.44)),  # Why did you lie to me?
    "FIX": ("narr", trim(fix, 3.56, 5.44)),  # Our bus is the twelve.
}
# (phrase ending a narrator segment, [clips or ("gap", s)], optional phrase whose words are dropped and replaced)
VERSIONS = {
    "a": [
        ("Then stops laughing.", ["SAM_A1"]),
        ("Buzz. Tomorrow.", ["TM"]),
        ("One percent battery.", ["DA_A"]),
        ("Dated: tomorrow.", ["SAM_A2", ("gap", 0.5), "SAM_A3"]),
        ("says forty.", ["FIX"], "Our bus is the fourteen."),
    ],
    "b": [
        ("So you lie.", ["LIE", ("gap", 0.2), "SAM_B1"]),
        ("Dated: tomorrow.", ["SAM_B2"]),
        ("The day after. One percent.", ["DA_B"]),
        ("says forty.", ["FIX"], "Our bus is the fourteen."),
    ],
}
PRE, POST = 0.35, 0.45
STEMS = ("narr", "tom", "day", "sam", "me")

for v, events in VERSIONS.items():
    x = load(f"{V}/p3{v}-narrator.wav")
    words = json.load(open(f"{V}/p3{v}-narrator.aligned.json"))["words"]
    pieces, out_words, clips = [], [], {}
    pos, seg_start, cur = 0.0, max(0.0, words[0]["start"] - 0.15), 0

    def add_seg(a, b, wi0, wi1):
        global pos
        seg = x[int(a * SR) : int(b * SR)].copy()
        f = int(0.008 * SR)
        seg[:f] *= np.linspace(0, 1, f)
        seg[-f:] *= np.linspace(1, 0, f)
        pieces.append(("narr", pos, seg))
        for w in words[wi0:wi1]:
            out_words.append([w["word"], round(pos + w["start"] - a, 3), round(pos + w["end"] - a, 3)])
        pos += len(seg) / SR

    for ev in events + [None]:
        if ev is None:
            add_seg(seg_start, min(len(x) / SR, words[-1]["end"] + 0.4), cur, len(words))
            break
        end_i = find(words, ev[0], cur)
        cut = silence_after(x, words[end_i]["end"])
        add_seg(seg_start, cut, cur, end_i + 1)
        cur, seg_start = end_i + 1, cut
        for c in ev[1]:
            if isinstance(c, tuple):
                pos += c[1]
                continue
            stem, clip = CL[c]
            pos += PRE if c != "FIX" else 0.05
            pieces.append((stem, pos, clip))
            if c == "FIX":  # it is narration: its words join the caption track
                for w, a, b in (("Our", 0.0, 0.16), ("bus", 0.24, 0.48), ("is", 0.64, 0.72), ("the", 0.8, 0.88), ("twelve.", 0.96, 1.68)):
                    out_words.append([w, round(pos + a + 0.02, 3), round(pos + b + 0.02, 3)])
            else:
                clips[c] = [round(pos, 3), round(pos + len(clip) / SR, 3)]
            pos += len(clip) / SR + (POST if c != "FIX" else 0.3)
        if len(ev) > 2:  # drop the replaced sentence
            skip_i = find(words, ev[2], cur)
            seg_start = silence_after(x, words[skip_i]["end"])
            cur = skip_i + 1

    TOTAL = pos + 0.4
    N = int(TOTAL * SR)
    for stem in STEMS:
        y = np.zeros(N + SR)
        for s, at, arr in pieces:
            if s == stem:
                i = int(at * SR)
                y[i : i + len(arr)] += arr
        sf.write(f"public/s2/p3{v}-{stem}.wav", y[:N], SR, subtype="PCM_24")
    json.dump({"total": round(TOTAL, 3), "clips": clips, "words": out_words}, open(f"public/s2/p3{v}.words.json", "w"), indent=0)
    U = v.upper()
    with open(f"src/shorts-s2/words3{v}.ts", "w") as f:
        f.write(f"// generated by scripts/assemble_s2p3.py (Part 3{U}). Clip windows are seconds on the assembled timeline.\n")
        f.write(f"export const TOTAL3{U} = {TOTAL:.3f};\n")
        f.write(f"export const CLIPS3{U}: Record<string, [number, number]> = {json.dumps(clips)};\n")
        f.write(f"export const WORDS3{U}: [string, number, number][] = " + json.dumps(out_words) + ";\n")
    print(v, "total", round(TOTAL, 2), clips)
