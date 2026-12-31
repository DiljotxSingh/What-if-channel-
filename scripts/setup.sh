#!/usr/bin/env bash
# Recreate the tools this project needs in a fresh container. Run from the project root.
set -euo pipefail

# Remotion + project dependencies
npm install

# whisperX in its own Python 3.12 environment
if [ ! -x .venv-whisperx/bin/python ]; then
  uv venv --python 3.12 .venv-whisperx
  VIRTUAL_ENV="$PWD/.venv-whisperx" uv pip install whisperx
fi
# Sentence splitter data whisperX needs (behind a proxy NLTK needs this opt-in)
NLTK_ALLOW_PROXIED_URLOPEN=1 .venv-whisperx/bin/python -c "import nltk; nltk.download('punkt_tab', download_dir='$PWD/.venv-whisperx/nltk_data')"

# Synthesized sound effects
.venv-whisperx/bin/python scripts/make_sfx.py

# Voice profile read by the yt-* skills (.agents/skills/yt-*)
mkdir -p ~/.claude/youtube && cp voice.md ~/.claude/youtube/voice.md

# Extra libraries from the "7 free GitHub repos" list (Dec 2026)
# librosa (beat detection) + ManimGL (3Blue1Brown animation engine) in their own venv.
# ManimGL needs Cairo/Pango to build and a virtual display to render: run it with `xvfb-run -a`.
apt-get install -y -qq libpango1.0-dev libcairo2-dev pkg-config xvfb libgl1-mesa-dri >/dev/null 2>&1 || true
if [ ! -x .venv-tools/bin/python ]; then
  uv venv --python 3.12 .venv-tools
  VIRTUAL_ENV="$PWD/.venv-tools" uv pip install librosa soundfile scipy "setuptools<81"
  # ManimGL needs the Cairo/Pango system libraries; skip it (don't abort setup) when they are missing
  VIRTUAL_ENV="$PWD/.venv-tools" uv pip install manimgl || echo "ManimGL skipped (needs libpango1.0-dev)"
fi
# Video ShotCraft skill (~100 MB of shot recipes and demos, kept out of Git, pinned commit)
if [ ! -d .agents/skills/video-shotcraft ]; then
  git clone -q https://github.com/Vincentwei1021/video-shotcraft .agents/skills/video-shotcraft
  git -C .agents/skills/video-shotcraft checkout -q 94b1378
fi

# Sound skills (Dec 2026): earshot (makes + listens to sounds), real-sfx, real-sound, efectos-de-sonido (Openverse).
# Base earshot makes sounds; listening needs torch (CPU wheel host download-r2.pytorch.org must be allowed).
if [ ! -x .venv-tools/bin/earshot ]; then
  VIRTUAL_ENV="$PWD/.venv-tools" uv pip install "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot@613c867"
fi
VIRTUAL_ENV="$PWD/.venv-tools" uv pip install -q torch --index-url https://download.pytorch.org/whl/cpu 2>/dev/null \
  && VIRTUAL_ENV="$PWD/.venv-tools" uv pip install -q "earshot[listen] @ git+https://github.com/Leonxlnx/earshot@613c867" \
  || echo "earshot listening not installed (torch host blocked); making sounds still works"

# yt-dlp (video downloader) + graphify (codebase knowledge graph, /graphify skill) in .venv-tools
VIRTUAL_ENV="$PWD/.venv-tools" uv pip install -q yt-dlp "graphifyy==0.9.131"

echo "Setup done. Models for whisperX download on first transcription."

# Listening tools (Dec 2026): listen-audio skill deps + UTMOSv2 naturalness score in its own venv
VIRTUAL_ENV="$PWD/.venv-tools" uv pip install -q faster-whisper matplotlib soundfile || true
if [ ! -d .venv-mos ]; then
  uv venv -q --python 3.12 .venv-mos && \
  VIRTUAL_ENV="$PWD/.venv-mos" uv pip install -q torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu && \
  VIRTUAL_ENV="$PWD/.venv-mos" uv pip install -q "utmosv2 @ git+https://github.com/sarulab-speech/UTMOSv2.git@cc2700d" || true
fi
