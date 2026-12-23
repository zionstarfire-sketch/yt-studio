#!/bin/bash
# Renders the three 3D frame sets for bcm-04-07-09 (mitochondria · ETC · ATP synthase) into renders/bcm-04-07-09-etc-atp-synthase/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A mitochondrion cutaway (40 s, 960 f) · c02 = B electron transport chain (45 s, 1080 f) · c03 = C ATP synthase (30 s, 720 f)
# Queue job:  bash videos/bcm-04-07-09-etc-atp-synthase/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/bcm-04-07-09-etc-atp-synthase/edit/3d.html; O=renders/bcm-04-07-09-etc-atp-synthase/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 40 0 240 & r A 01 40 240 480 & r A 01 40 480 720 & wait
r A 01 40 720 960 & r B 02 45 0 270 & r B 02 45 270 540 & wait
r B 02 45 540 810 & r B 02 45 810 1080 & r C 03 30 0 240 & wait
r C 03 30 240 480 & r C 03 30 480 720 & wait
python3 - <<'PY'
import os, json
O='renders/bcm-04-07-09-etc-atp-synthase/3d'; counts={}
for n in ['01','02','03']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
