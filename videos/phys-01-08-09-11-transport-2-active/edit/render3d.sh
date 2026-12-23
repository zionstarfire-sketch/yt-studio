#!/bin/bash
# Renders the three 3D frame sets for video 4 (Transport II) into renders/phys-01-08-09-11-transport-2-active/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A pump cycle (30 s) · c02 = B gut cell (30 s) · c03 = C LDL endocytosis (30 s). 720 frames each, 3 chunks of 240, 3 renders at once.
# Queue job:  bash videos/phys-01-08-09-11-transport-2-active/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/phys-01-08-09-11-transport-2-active/edit/3d.html; O=renders/phys-01-08-09-11-transport-2-active/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
for pair in "A 01" "B 02" "C 03"; do set -- $pair
  r $1 $2 30 0 240 & r $1 $2 30 240 480 & r $1 $2 30 480 720 & wait
done
python3 - <<'PY'
import os, json
O='renders/phys-01-08-09-11-transport-2-active/3d'; counts={}
for n in ['01','02','03']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
