#!/bin/bash
# Renders the seven 3D frame sets for the anatomy terminology video into renders/ana-01-01-04-terminology/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A1 (22 s) · c02 = A2 (18 s) · c03 = A3 (16 s) · c04 = B1 (28 s) · c05 = B2 (26 s) · c06 = B3 (20 s) · c07 = C (20 s)   (timelines: header of 3d.html)
# Queue job:  bash videos/ana-01-01-04-terminology/edit/render3d.sh      (chunks of <= 264 frames, at most 3 renders at once; resumable per chunk)
set -e; cd /home/user/yt-studio
H3=videos/ana-01-01-04-terminology/edit/3d.html; O=renders/ana-01-01-04-terminology/3d; mkdir -p $O
# scene  dir  seconds  chunks
JOBS=""
for spec in "A1 01 22 2" "A2 02 18 2" "A3 03 16 2" "B1 04 28 3" "B2 05 26 3" "B3 06 20 2" "C 07 20 2"; do
  set -- $spec; N=$(( $3 * 24 )); STEP=$(( (N + $4 - 1) / $4 ))
  for ((a=0; a<N; a+=STEP)); do b=$(( a + STEP < N ? a + STEP : N )); JOBS+="$1 $2 $3 $a $b"$'\n'; done
done
export H3 O
printf '%s' "$JOBS" | xargs -P 3 -L 1 bash -c '
  s=$0; n=$1; dur=$2; from=$3; to=$4; done_f=$O/raw$n/.chunk$from
  [ -f "$done_f" ] && exit 0; mkdir -p $O/raw$n
  W=1280 H=720 FPS=24 DUR=$dur FROM=$from TO=$to node tools/render.js "$H3?s=$s" $O/raw$n && touch "$done_f"'
python3 - <<'PY'
import os, json
O='renders/ana-01-01-04-terminology/3d'; counts={}
for n in ['01','02','03','04','05','06','07']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(f for f in os.listdir(src) if f.endswith('.jpg'))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    for f in os.listdir(src): os.remove(f'{src}/{f}')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
