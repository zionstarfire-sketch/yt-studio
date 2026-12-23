#!/bin/bash
# Render a long video end to end (resumable): frames in 4 parallel chunks, mix, encode.
# Usage: bash tools/build-main.sh <video folder> <out dir> <file name.mp4>
# Finished frames are kept, so a rerun after a session cut only renders what is missing.
set -e; cd "$(dirname "$0")/.."
V=$1; O=$2; NAME=$3; mkdir -p $O/frames
[ -f $V/voice/PLACEHOLDER ] && { echo "$V still has placeholder timings: run align.py on the owner's recording first"; exit 1; }
node tools/check.js $V/edit/scene.html | tee $O/check.txt | head -3
END=$(grep -o '^END [0-9.]*' $O/check.txt | cut -d' ' -f2); N=$(python3 -c "print(round($END*30))"); Q=$(( (N + 3) / 4 ))
chunk() { local a=$1 b=$2; [ $b -gt $N ] && b=$N
  local span=$(python3 -c "import os;m=[i for i in range($a,$b) if not os.path.exists('$O/frames/%05d.jpg'%i)];print(f'{m[0]} {m[-1]+1}' if m else '')")
  [ -z "$span" ] && return 0; set -- $span
  DUR=$END FROM=$1 TO=$2 TIMELINE=$O/timeline.json node tools/render.js $V/edit/scene.html $O/frames > $O/r$a.log 2>&1; }
for i in 0 1 2 3; do chunk $((i * Q)) $(((i + 1) * Q)) & done; wait
[ -f $O/timeline.json ] || DUR=1 TIMELINE=$O/timeline.json node tools/render.js $V/edit/scene.html $O/tl 0 >/dev/null
python3 tools/mix.py $V $O/timeline.json $O/mix.wav
ffmpeg -nostdin -loglevel error -y -framerate 30 -i $O/frames/%05d.jpg -i $O/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 \
  -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/$NAME
ls -la $O/$NAME
