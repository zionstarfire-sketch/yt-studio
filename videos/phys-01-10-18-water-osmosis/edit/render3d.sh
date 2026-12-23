#!/bin/bash
# Renders the three 3D frame sets for "Water · osmosis, tonicity, cell volume" into renders/phys-01-10-18-water-osmosis/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A osmosis chamber (26 s, 624 frames) · c02 = B red cells in beakers (30 s, 720) · c03 = C pump-leak cell (30 s, 720). Beat timelines: header of edit/3d.html.
# Queue job:  bash videos/phys-01-10-18-water-osmosis/edit/render3d.sh   (chunks of ~240 frames, at most 3 renders at once)
set -e; cd /home/user/yt-studio
H3=videos/phys-01-10-18-water-osmosis/edit/3d.html; O=renders/phys-01-10-18-water-osmosis/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 26 0 208 & r A 01 26 208 416 & r A 01 26 416 624 & wait
r B 02 30 0 240 & r B 02 30 240 480 & r B 02 30 480 720 & wait
r C 03 30 0 240 & r C 03 30 240 480 & r C 03 30 480 720 & wait
python3 - <<'PY'
import os, json
O='renders/phys-01-10-18-water-osmosis/3d'; counts={}
for n in ['01','02','03']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
