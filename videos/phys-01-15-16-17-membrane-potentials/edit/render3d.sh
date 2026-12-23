#!/bin/bash
# Renders the three 3D frame sets for "Membrane potentials" (topics 15–17) into renders/p01151617/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A potassium box (30 s) · c02 = B Gibbs-Donnan chamber (30 s) · c03 = C hyperkalaemia re-run (18 s). Beat timelines: header of 3d.html.
# Queue job:  bash videos/phys-01-15-16-17-membrane-potentials/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/phys-01-15-16-17-membrane-potentials/edit/3d.html; O=renders/p01151617/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 30 0 240 & r A 01 30 240 480 & r A 01 30 480 720 & wait
r B 02 30 0 240 & r B 02 30 240 480 & r B 02 30 480 720 & wait
r C 03 18 0 216 & r C 03 18 216 432 & wait
python3 - <<'PY'
import os, json
O='renders/p01151617/3d'; counts={}
for n in ['01','02','03']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
