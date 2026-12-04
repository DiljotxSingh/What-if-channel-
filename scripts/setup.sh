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

echo "Setup done. Models for whisperX download on first transcription."
