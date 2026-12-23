#!/bin/bash
# Extract Flow clips to JPEG frames (540x960 vertical, 1280x720 landscape) for tools/kit.js, and write counts.json.
# Usage: bash tools/clipframes.sh <clips dir> <renders/<id>> [WxH]   (shotNN.mp4 -> <out>/cNN/0001.jpg ...; 720:1280 for Shorts -> <id>/hi)
set -e
src=$1; out=$2; size=${3:-540:960}; mkdir -p "$out"
for f in "$src"/shot*.mp4; do
  n=$(basename "$f" .mp4); n=${n#shot}; d="$out/c$n"; mkdir -p "$d"
  sz=$size
  if [ -z "$3" ]; then  # default keeps the clip's orientation: landscape clips -> 1280x720, vertical -> 540x960
    wh=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$f"); [ "${wh%,*}" -gt "${wh#*,}" ] && sz=1280:720
  fi
  [ -f "$d/0001.jpg" ] || ffmpeg -nostdin -loglevel error -i "$f" -vf scale=$sz -q:v 3 "$d/%04d.jpg"
done
python3 - "$out" <<'PY'
import sys, json, os
o = sys.argv[1]
c = {d[1:]: len(os.listdir(os.path.join(o, d))) for d in sorted(os.listdir(o)) if d.startswith('c') and os.path.isdir(os.path.join(o, d))}
json.dump(c, open(os.path.join(o, 'counts.json'), 'w')); print(c)
PY
