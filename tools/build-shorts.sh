#!/bin/bash
# Render the Foundations-style Shorts (edit/short.html?s=N), 4 at a time, then mix + encode.
# Usage: bash tools/build-shorts.sh <video folder> <out dir> 1 2 3 ...
V=$1; O=$2; shift 2
mkdir -p $O
one() { s=$1; d=$O/s$s; rm -rf $d/f; mkdir -p $d/f
  DUR=$(python3 -c "import json;d=json.load(open('$V/shorts/s$s/voice/vo01.json'));print(0.3+d[-1]['end']+1.4)")
  W=1080 H=1920 DUR=$DUR TIMELINE=$d/timeline.json node tools/render.js "$V/edit/short.html?s=$s" $d/f > $d/r.log 2>&1
  python3 tools/mix.py $V/shorts/s$s $d/timeline.json $d/mix.wav >> $d/r.log 2>&1
  ffmpeg -nostdin -loglevel error -y -framerate 30 -i $d/f/%05d.jpg -i $d/mix.wav -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/short$s.mp4
  rm -rf $d/f; echo "short $s done"; }
n=0; for s in "$@"; do one $s & n=$((n+1)); [ $((n%4)) -eq 0 ] && wait; done; wait
