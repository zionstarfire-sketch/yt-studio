#!/bin/bash
# Renders the five 3D frame sets for Bioenergetics I into renders/bcm-04-01-03-bioenergetics-1/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A1 ATP builds (30 s) · c02 = A2 hydrolysis + recharge (20 s) · c03 = B1 NAD⁺ → NADH (25 s) · c04 = B2 FAD inset (12 s) · c05 = C electron staircase (25 s)
# Queue job:  bash videos/bcm-04-01-03-bioenergetics-1/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/bcm-04-01-03-bioenergetics-1/edit/3d.html; O=renders/bcm-04-01-03-bioenergetics-1/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A1 01 30 0 240 & r A1 01 30 240 480 & r A1 01 30 480 720 & wait
r A2 02 20 0 240 & r A2 02 20 240 480 & r B2 04 12 0 288 & wait
r B1 03 25 0 200 & r B1 03 25 200 400 & r B1 03 25 400 600 & wait
r C 05 25 0 200 & r C 05 25 200 400 & r C 05 25 400 600 & wait
python3 - <<'PY'
import os, json
O='renders/bcm-04-01-03-bioenergetics-1/3d'; counts={}
for n in ['01','02','03','04','05']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
