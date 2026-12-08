"""Force-align the exact script text to a voiceover, using a whisperX transcript only as anchors.

Whisper often drops whispered lines. This keeps every script word: each script paragraph gets a
time window bounded by the nearest words whisper did hear, then wav2vec2 aligns the real text.

Usage:
  .venv-whisperx/bin/python scripts/force_align.py <audio> <script.md> <whisper.words.json> <out.words.json>
"""

import os

os.environ.setdefault("PYANNOTE_METRICS_ENABLED", "0")

import difflib
import json
import re
import sys

import whisperx

NUM = {"one": "1", "two": "2", "three": "3", "four": "4", "seven": "7", "eight": "8", "nine": "9", "ten": "10",
       "twelve": "12", "fourteen": "14", "sixteen": "16", "eighteen": "18", "twenty": "20", "forty": "40",
       "twentyfour": "24", "twentytwo": "22", "twentythree": "23", "fortyone": "41", "eightynine": "89",
       "seventyfour": "74", "sixthousand": "6000", "twothousand": "2000", "thirty": "30"}


def norm(w: str) -> str:
    w = re.sub(r"[^a-z0-9]", "", w.lower().replace("-", ""))
    return NUM.get(w, w)


def main() -> None:
    audio_path, script_path, whisper_path, out_path = sys.argv[1:5]
    paras = [re.sub(r"\s+", " ", p).strip() for p in open(script_path).read().split("\n\n") if p.strip()]
    sw, pid = [], []
    for i, p in enumerate(paras):
        for t in p.split(" "):
            sw.append(t)
            pid.append(i)
    ww = json.load(open(whisper_path))["words"]
    a = [norm(t) for t in sw]
    b = [norm(x["word"]) for x in ww]
    match = {}
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            match[blk.a + k] = blk.b + k
    audio = whisperx.load_audio(audio_path)
    dur = len(audio) / 16000
    segs = []
    prev_end = 0.0
    for i, p in enumerate(paras):
        idx = [k for k in range(len(sw)) if pid[k] == i]
        first, last = idx[0], idx[-1]
        before = [match[k] for k in range(first) if k in match]
        after = [match[k] for k in range(last + 1, len(sw)) if k in match]
        st = ww[before[-1]]["end"] if before else 0.0
        if first in match:
            st = max(st, ww[match[first]]["start"] - 0.15)
        en = ww[after[0]]["start"] if after else dur
        if last in match:
            en = min(en, ww[match[last]]["end"] + 0.25)
        st = max(st, prev_end)
        en = max(en, st + 0.3)
        segs.append({"start": st, "end": en, "text": p})
        prev_end = en
    # Windows squeezed by missing anchors: merge with neighbours until each has room for its words.
    changed = True
    while changed:
        changed = False
        for i, s in enumerate(segs):
            n = len(s["text"].split(" "))
            if s["end"] - s["start"] < 0.15 * n and len(segs) > 1:
                j = i - 1 if i > 0 and (i == len(segs) - 1 or segs[i - 1]["end"] - segs[i - 1]["start"] < segs[i + 1]["end"] - segs[i + 1]["start"]) else i + 1
                a_, b_ = sorted((i, j))
                segs[a_] = {"start": segs[a_]["start"], "end": segs[b_]["end"], "text": segs[a_]["text"] + " " + segs[b_]["text"]}
                del segs[b_]
                changed = True
                break
    model, meta = whisperx.load_align_model(language_code="en", device="cpu")
    words = []
    for s in segs:
        toks = s["text"].split(" ")
        got = []
        for pad in (0.0, 0.6):
            one = [{"start": max(0.0, s["start"] - pad), "end": min(dur, s["end"] + pad), "text": s["text"]}]
            try:
                al = whisperx.align(one, model, meta, audio, "cpu", return_char_alignments=False)
                got = al.get("word_segments") or []
            except Exception:
                got = []
            if len(got) == len(toks) and sum(1 for w in got if "start" in w) >= len(toks) * 0.6:
                break
            got = []
        if not got:
            print(f"evenly spread: {s['text'][:60]}")
            L = sum(len(x) + 1 for x in toks)
            pos = s["start"]
            for x in toks:
                d = (s["end"] - s["start"]) * (len(x) + 1) / L
                words.append({"word": x, "start": pos, "end": pos + d * 0.9, "seg": (s["start"], s["end"])})
                pos += d
            continue
        for x, w in zip(toks, got):
            words.append({"word": x, "start": w.get("start"), "end": w.get("end"), "seg": (s["start"], s["end"])})
    # fill missing timings by interpolation inside the segment
    for i, w in enumerate(words):
        if w["start"] is None:
            pv = next((words[k]["end"] for k in range(i - 1, -1, -1) if words[k]["end"] is not None), w["seg"][0])
            nx = next((words[k]["start"] for k in range(i + 1, len(words)) if words[k]["start"] is not None), w["seg"][1])
            w["start"], w["end"] = pv + 0.02, max(pv + 0.1, nx - 0.02)
            w["fill"] = True
    out = {"text": " ".join(paras), "language": "en",
           "segments": [{"start": round(s["start"], 3), "end": round(s["end"], 3), "text": s["text"]} for s in segs],
           "words": [{"word": w["word"], "start": round(w["start"], 3), "end": round(w["end"], 3)} for w in words]}
    json.dump(out, open(out_path, "w"), indent=1)
    print(f"{len(words)} words, {sum(1 for w in words if w.get('fill'))} interpolated, {len(match)} anchors")


if __name__ == "__main__":
    main()
