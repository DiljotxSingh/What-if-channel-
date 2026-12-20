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
  VIRTUAL_ENV="$PWD/.venv-tools" uv pip install librosa manimgl "setuptools<81"
fi
# Video ShotCraft skill (~100 MB of shot recipes and demos, kept out of Git, pinned commit)
if [ ! -d .agents/skills/video-shotcraft ]; then
  git clone -q https://github.com/Vincentwei1021/video-shotcraft .agents/skills/video-shotcraft
  git -C .agents/skills/video-shotcraft checkout -q 94b1378
fi

echo "Setup done. Models for whisperX download on first transcription."
