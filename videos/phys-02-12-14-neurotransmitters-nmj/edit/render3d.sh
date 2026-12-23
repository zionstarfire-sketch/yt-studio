#!/bin/bash
# Renders the three 3D frame sets for the neurotransmitters / NMJ video into renders/phys-02-12-14-neurotransmitters-nmj/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A NMJ cross-section (22 s, 528 f) · c02 = B nicotinic receptor (30 s, 720 f) · c03 = C presynaptic sabotage (24 s, 576 f). Max 3 renders at once.
# Queue job:  bash videos/phys-02-12-14-neurotransmitters-nmj/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/phys-02-12-14-neurotransmitters-nmj/edit/3d.html; O=renders/phys-02-12-14-neurotransmitters-nmj/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 22 0 264 & r A 01 22 264 528 & r B 02 30 0 240 & wait
r B 02 30 240 480 & r B 02 30 480 720 & r C 03 24 0 288 & wait
r C 03 24 288 576 & wait
python3 - <<'PY'
import os, json
O='renders/phys-02-12-14-neurotransmitters-nmj/3d'; counts={}
for n in ['01','02','03']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
