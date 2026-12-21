#!/bin/bash
# Renders the four 3D frame sets for video 2 into renders/p010405/3d/cNN (24 fps, 1280x720) + counts.json.
# Run after the voice build (both are CPU-heavy):  bash videos/phys-01-04-05-cell-and-membrane/edit/render3d.sh
cd /home/user/yt-studio
H3=videos/phys-01-04-05-cell-and-membrane/edit/3d.html; O=renders/p010405/3d
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 30 0 360 & r A 01 30 360 720 & r B 02 14 0 336 & wait
r C 03 18 0 432 & r D 04 10 0 240 & wait
python3 - <<'PY'
import os, json
O='renders/p010405/3d'; counts={}
for n in ['01','02','03','04']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
