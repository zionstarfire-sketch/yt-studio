#!/bin/bash
# Renders the 3D frame sets for "How muscle contracts" into renders/p021517/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A sarcomere (20 s) · c02 = B triad + calcium switch (32 s) · c03 = C cross-bridge cycle (30 s) · c04 = D malignant-hyperthermia variant (6 s)
# Queue job:  bash videos/phys-02-15-17-muscle-contraction/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/phys-02-15-17-muscle-contraction/edit/3d.html; O=renders/p021517/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 20 0 240 & r A 01 20 240 480 & r D 04 6 0 144 & wait
r B 02 32 0 256 & r B 02 32 256 512 & r B 02 32 512 768 & wait
r C 03 30 0 240 & r C 03 30 240 480 & r C 03 30 480 720 & wait
python3 - <<'PY'
import os, json
O='renders/p021517/3d'; counts={}
for n in ['01','02','03','04']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
