#!/bin/bash
# Renders the three 3D frame sets for video 3 into renders/p010607/3d/cNN (24 fps, 1280x720) + counts.json.
# Queue job (runs after the voice build):  bash videos/phys-01-06-07-transport-1-diffusion/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/phys-01-06-07-transport-1-diffusion/edit/3d.html; O=renders/p010607/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 16 0 384 & r B 02 21 0 252 & r B 02 21 252 504 & wait
r C 03 18 0 216 & r C 03 18 216 432 & wait
python3 - <<'PY'
import os, json
O='renders/p010607/3d'; counts={}
for n in ['01','02','03']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
