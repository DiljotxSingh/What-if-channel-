#!/bin/bash
# Shorts S2 Part 2 final audio (same chain as mix_ep9.sh): voice bus + music + SFX from make_audio_s2p2.py.
# on the voice above 6 kHz). Voice + music come straight from their files; Remotion
# only supplies the sound-effects stem (render with --props '{"withAudio":false}').
# Mix follows the reference-video analysis (research/style-ref-audio.md):
#   voice dry, HPF 80 Hz, ~3:1 compression, up front; music ~20 dB under, 3 dB duck;
#   SFX hits ~12-15 dB under the voice. Master: two-pass loudnorm to -14 LUFS, no hard limiter.
# Usage: bash scripts/mix_ep9.sh [sfx_gain_db]
set -e
cd /home/user
SFXG=${1:-0}
P=out/s2
R="aresample=48000:resampler=soxr:precision=28"
ffmpeg -v error -y -i $P/p2-voice.wav -i $P/p2-music.wav -i $P/p2-sfx.wav -filter_complex "\
[0:a]$R,aformat=sample_fmts=fltp:channel_layouts=mono,highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=6:release=120:knee=6:makeup=1,pan=stereo|c0=c0|c1=c0[v];\
[1:a]$R,aformat=sample_fmts=fltp:channel_layouts=stereo[m];\
[2:a]$R,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=${SFXG}dB[s];\
[v][m][s]amix=inputs=3:normalize=0:duration=longest[x]" -map "[x]" -c:a pcm_f32le $P/p2-mix.wav
J=$(ffmpeg -i $P/p2-mix.wav -af loudnorm=I=-14:TP=-3:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $P/p2-mix.wav -af "loudnorm=I=-14:TP=-3:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset),$R" -c:a pcm_f32le $P/p2-master.wav
# loudnorm lands a little under target: trim to -14.0
I=$(ffmpeg -i $P/p2-master.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
T=$(python3 -c "print(round(-14.0-($I),2))")
ffmpeg -v error -y -i $P/p2-master.wav -af volume=${T}dB -c:a aac -b:a 320k $P/p2-master.m4a
ffmpeg -i $P/p2-master.m4a -af ebur128=peak=true -f null - 2>&1 | tail -12 | grep -E "I:|Peak:"
