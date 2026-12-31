#!/bin/bash
# Shorts S2 Part 3 final audio (same chain as mix_s2p2.sh): voice bus + music + SFX from make_audio_s2p3.py.
#   voice dry, HPF 80 Hz, ~3:1 compression, up front; music ~20 dB under, 3 dB duck; SFX 12-15 dB under the voice.
#   Master: two-pass loudnorm to -14 LUFS, true peak under -3 dBTP.
# Usage: bash scripts/mix_s2p3.sh a|b [sfx_gain_db]
set -e
cd "$(dirname "$0")/.."
V=${1:-a}
SFXG=${2:-0}
P=out/s2
R="aresample=48000:resampler=soxr:precision=28"
ffmpeg -v error -y -i $P/p3$V-voice.wav -i $P/p3$V-music.wav -i $P/p3$V-sfx.wav -filter_complex "\
[0:a]$R,aformat=sample_fmts=fltp:channel_layouts=mono,highpass=f=80,acompressor=threshold=-24dB:ratio=3:attack=6:release=120:knee=6:makeup=1,pan=stereo|c0=c0|c1=c0[v];\
[1:a]$R,aformat=sample_fmts=fltp:channel_layouts=stereo[m];\
[2:a]$R,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=${SFXG}dB[s];\
[v][m][s]amix=inputs=3:normalize=0:duration=longest[x]" -map "[x]" -c:a pcm_f32le $P/p3$V-mix.wav
J=$(ffmpeg -i $P/p3$V-mix.wav -af loudnorm=I=-14:TP=-3:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $P/p3$V-mix.wav -af "loudnorm=I=-14:TP=-3:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset),$R" -c:a pcm_f32le $P/p3$V-master.wav
I=$(ffmpeg -i $P/p3$V-master.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
T=$(python3 -c "print(round(-14.0-($I),2))")
ffmpeg -v error -y -i $P/p3$V-master.wav -af volume=${T}dB -c:a aac -b:a 320k $P/p3$V-master.m4a
ffmpeg -i $P/p3$V-master.m4a -af ebur128=peak=true -f null - 2>&1 | tail -12 | grep -E "I:|Peak:"
