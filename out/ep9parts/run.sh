#!/bin/bash
# Resumable chunked render of WhatIf-1985 (video-only chunks + one audio wav)
cd /home/user
R="npx remotion render WhatIf-1985"
O="--codec=h264 --crf=16 --concurrency=4 --browser-executable=/opt/pw-browsers/chromium_headless_shell --log=error"
[ -f out/ep9parts/audio.wav ] || $R out/ep9parts/audio.wav --codec=wav --browser-executable=/opt/pw-browsers/chromium_headless_shell --log=error
for r in 0-7799 7800-11699 11700-15599 15600-19499 19500-23399 23400-27299 27300-30921; do
  f=out/ep9parts/v_$r.mp4
  [ -f $f ] && continue
  $R $f.tmp.mp4 --frames=$r --muted $O && mv $f.tmp.mp4 $f
done
echo DONE
