"""Transcribe a voiceover with whisperX and save word-level timestamps.

Usage:
  .venv-whisperx/bin/python scripts/transcribe.py voiceovers/my-voiceover.wav [--model small] [--language en]

Writes <audio>.words.json next to the audio (and copies it into public/ for Remotion):
  {"text": "...", "language": "en",
   "segments": [{"start", "end", "text"}],
   "words": [{"word", "start", "end", "score"}]}
"""

import os

os.environ.setdefault("PYANNOTE_METRICS_ENABLED", "0")  # no telemetry calls home

import argparse
import json
import shutil
from pathlib import Path

import torch
import whisperx


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("audio")
    p.add_argument("--model", default="small", help="tiny, base, small, medium, large-v3")
    p.add_argument("--language", default="en")
    p.add_argument("--batch-size", type=int, default=8)
    args = p.parse_args()

    device = "cuda" if torch.cuda.is_available() else "cpu"
    compute_type = "float16" if device == "cuda" else "int8"

    audio = whisperx.load_audio(args.audio)
    model = whisperx.load_model(args.model, device, compute_type=compute_type, language=args.language)
    result = model.transcribe(audio, batch_size=args.batch_size, language=args.language)

    align_model, metadata = whisperx.load_align_model(language_code=args.language, device=device)
    aligned = whisperx.align(result["segments"], align_model, metadata, audio, device, return_char_alignments=False)

    words = []
    for seg in aligned["segments"]:
        for w in seg.get("words", []):
            # Words like numbers can lack alignment; skip timing-less ones but keep the text visible in segments.
            if "start" in w and "end" in w:
                words.append({"word": w["word"], "start": round(w["start"], 3), "end": round(w["end"], 3),
                              "score": round(w.get("score", 0.0), 3)})

    out = {
        "text": " ".join(s["text"].strip() for s in aligned["segments"]),
        "language": args.language,
        "segments": [{"start": round(s["start"], 3), "end": round(s["end"], 3), "text": s["text"].strip()}
                     for s in aligned["segments"]],
        "words": words,
    }

    audio_path = Path(args.audio)
    out_path = audio_path.with_suffix(".words.json")
    out_path.write_text(json.dumps(out, indent=2))
    public = Path(__file__).resolve().parent.parent / "public"
    if public.is_dir():
        shutil.copy(out_path, public / out_path.name)
    print(f"Saved {len(words)} words to {out_path}")


if __name__ == "__main__":
    main()
