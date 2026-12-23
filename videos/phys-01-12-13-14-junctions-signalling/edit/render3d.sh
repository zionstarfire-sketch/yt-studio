#!/bin/bash
# Renders the four 3D frame sets for video 7 (junctions + signalling) into renders/p01121314/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A three junctions (30 s) · c02 = B G-protein switch (25 s) · c03 = C Gq pathway (23 s) · c04 = D cholera variant of B (16 s)
# Queue job:  bash videos/phys-01-12-13-14-junctions-signalling/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/phys-01-12-13-14-junctions-signalling/edit/3d.html; O=renders/p01121314/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2/$4 ; }
# A 720 frames, B 600, C 552, D 384 (chunks of <=250, at most 3 at once)
r A 01 30 0 240 & r A 01 30 240 480 & r A 01 30 480 720 & wait
r B 02 25 0 200 & r B 02 25 200 400 & r B 02 25 400 600 & wait
r C 03 23 0 184 & r C 03 23 184 368 & r C 03 23 368 552 & wait
r D 04 16 0 192 & r D 04 16 192 384 & wait
python3 - <<'PY'
import os, json, shutil
O='renders/p01121314/3d'; counts={}
for n in ['01','02','03','04']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted((int(f[:-4]), os.path.join(src,d,f)) for d in os.listdir(src) for f in os.listdir(os.path.join(src,d)))
    for i,(_,f) in enumerate(fs): os.replace(f, f'{dst}/{i+1:04d}.jpg')
    shutil.rmtree(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
