# YouTube "What If" channel workspace

**Read `CHANNEL-BIBLE.md` first.** It holds the voice, characters, visual style, script DNA,
thumbnail formula and the full production pipeline. Every new episode must reuse them.

**Thumbnails: make ONE vidIQ generate call using the one-shot recipe in bible §7. The first thumbnail must be the best. Never waste vidIQ credits on refines, variants or re-scores.**

**Music/mix: the voice is the star. Music ≥20 dB under the voice, final −14 LUFS, no vidIQ AI music unless the creator OKs it, and send a 30 s mix preview for approval before the full render. See bible §7b.**

- Script rules: `script-rules.md`. Episode ideas: `ideas.md`.
- Fresh container? Run `bash scripts/setup.sh` (npm install, whisperX venv, NLTK data, sound effects).

## Tools
- **Remotion** project at the root (`src/`, `public/`). Studio: `npm run dev` (port 3000).
  Render with `--browser-executable=/opt/pw-browsers/chromium_headless_shell`.
- Official Remotion skills live in `.agents/skills` (linked as `.claude/skills`). Start with `remotion-best-practices`.
- YouTube skill pack (MIT, github.com/Jakeschincariol/youtube-agent-skill) also in `.agents/skills/yt-*`:
  /yt-script /yt-package /yt-retention /yt-audit /yt-seo /yt-chapters /yt-shorts /yt-comment /yt-plan /yt-viral /yt-edit.
  They read `voice.md` (copied to `~/.claude/youtube/voice.md` by setup.sh). Our own CHANNEL-BIBLE.md rules win if they conflict.
- Second YouTube pack (MIT, github.com/pedrambuilds/youtube-agent-skill), also in `.agents/skills`:
  /yt-hook /yt-human /yt-ideas /yt-reply /yt-stats /yt-thumb /yt-title, plus five whose names clashed with the pack above,
  installed with a `-pb` suffix: /yt-script-pb /yt-seo-pb /yt-shorts-pb /yt-retention-pb /yt-plan-pb.
  /yt-reply, /yt-stats, /yt-retention-pb, /yt-plan-pb and /yt-ideas need the Claude in Chrome connector (signed in to YouTube Studio).
  /yt-thumb makes free frame-grab thumbnails for Studio's Test & compare; the main thumbnail still follows bible §7 (one vidIQ call).
- Extra skills (Dec 2026, from the "7 free GitHub repos" video): /lemo-opuscar (99 film styles made in code; its setup
  clones the library to ~/lemo-opuscar), /video-shotcraft (124 Remotion shot recipes + SFX; cloned by setup.sh, not in Git),
  /pixelfx (244 pixel-art effects; clones github.com/patch-gg/pixelfx when used).
- Extra libraries: `.venv-tools` has librosa (beat detection) and ManimGL (`xvfb-run -a .venv-tools/bin/manimgl file.py Scene -w`;
  no LaTeX installed, so use Text not Tex). npm has @remotion/three + @react-three/fiber + @react-three/rapier (3D physics).
  Blender MCP is NOT installed: it needs the Blender desktop app running on the user's own computer.
- Sound skills (Dec 2026): /earshot (renders a sound from words: `.venv-tools/bin/earshot make "slot machine jackpot"`;
  listening/judging needs torch, not installed yet), /real-sfx (Clipwing; places real recorded SFX on exact frames;
  no library configured yet, only its CC0 UI pack), /real-sound (earshot's real-recordings soundtrack workflow),
  /efectos-de-sonido (Spanish; Openverse API search + Earshot + Real SFX; written for a Mac, so adapt its ~/ paths).
  Openverse (api.openverse.org) and Freesound (cdn.freesound.org) must be allowed in the environment's network.
- **Listening (Dec 2026):** /listen-audio (digituvacom/claude-listen-audio, MIT): `.venv-tools/bin/python .agents/skills/listen-audio/scripts/listen.py <file> --mode analyze --out <dir>`
  gives loudness, pitch, silences and a spectrogram PNG to Read. Naturalness score (UTMOSv2, MIT, 1–5, CPU):
  `.venv-mos/bin/python -I -c "import utmosv2;m=utmosv2.create_model(pretrained=True,device='cpu');print(m.predict(input_path='x.wav',device='cpu',num_workers=0))"` (16 kHz mono wav).
  Narrator (Christian) sits ~113 Hz median pitch; a take far above that sounds like a different, shouting voice.
- /ffmpeg-skill (kajisho5/ffmpeg-skill 4.40.43, MIT): 41 local FFmpeg tools, `python3 .agents/skills/ffmpeg-skill/scripts/<tool>.py`
  (probe, cut, join, caption, loudness, export, check, verify...). Stdlib only.
- /graphify (Graphify-Labs, Apache-2.0): CLI at `.venv-tools/bin/graphify` (turns this repo into a queryable knowledge graph in graphify-out/).
- Day-trading pack (MIT, github.com/Jakeschincariol/day-trader-skill @ 3d0f4ef), in `.agents/skills/trader-*`, not part of the video pipeline:
  /trader-scanner /trader-news /trader-entry /trader-exit /trader-timemachine /trader-budget /trader-risk /trader-broker
  /trader-alerts /trader-analyst /trader-pelosi. Python stdlib only. No broker is connected; paper trading is the default.
  Its files go in `trader/` (git-ignored: personal money data). Live data needs these hosts allowed in the environment's network:
  query1/query2/feeds.finance.yahoo.com, www.nasdaqtrader.com, www.sec.gov, data.sec.gov, disclosures-clerk.house.gov, stooq.com.
- yt-dlp: `.venv-tools/bin/yt-dlp`. YouTube needs www.youtube.com allowed; the video streams themselves come from
  *.googlevideo.com, which an exact-host allowlist can't cover, so full YouTube downloads need unrestricted network.
- **whisperX** lives in `.venv-whisperx` (Python 3.12):
  `.venv-whisperx/bin/python scripts/transcribe.py <audio> [--model small|medium|large-v3]`
  → `<audio>.words.json` (word start/end in seconds), copied into `public/`.
  Whispered lines are often missed — check gaps with ffmpeg `silencedetect` and patch them in.
  Better (since Ep 4): `scripts/force_align.py <audio> <script.md> <whisper.words.json> <out.words.json>`
  aligns the exact script text (every word kept), using whisper only as anchors; fix any leftover squeezed lines with silencedetect.
  Note: transcribe.py overwrites `public/voiceover.words.json` (Ep 1) — run `git checkout public/voiceover.words.json` after.
- Cues: `python3 scripts/make_cues.py` turns the word timings into `src/full/cues.ts` (frame per named moment).
- Sound effects: `scripts/make_sfx.py` (+ `make_sfx5.py` for Ep 5's set) → `public/sfx/`.
- Free music: `scripts/make_music5.py` synthesises a score from the cue sheet and ducks it under the voice (needs `pip install scipy`).
- QA: `node scripts/qa_stills.mjs <compId> <outDir> <f1,f2,...> [scale]` renders stills into one contact sheet.
- ffmpeg is at `/usr/bin/ffmpeg`.

## Code map
- `src/demo/Kid.tsx`, `src/demo/Dog.tsx` — the main characters (never change their look between episodes).
- `src/full/kit.tsx` (BigText, Stage, Glow, Heart, Bubble), `src/full/scene-kit.tsx` (useScene, Sfx, Room, Outdoors, Window, Card, Cross),
  `src/full/props.tsx` (all props), `src/full/act1-3.tsx` (Ep 1 scenes), `src/full/WhatIfVanished.tsx` (Ep 1 timeline),
  `src/full/Thumbnails.tsx` (thumbnail stills).
- `src/tests/` — early style tests (not used).
