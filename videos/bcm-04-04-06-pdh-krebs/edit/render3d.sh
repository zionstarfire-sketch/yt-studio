#!/bin/bash
# Renders the six 3D frame sets for the PDH + Krebs video into renders/bcm-04-04-06-pdh-krebs/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A PDH workshop (38 s) · c02 = A2 phosphate padlock (12 s) · c03 = A3 arsenite (10 s) · c04 = B Krebs roundabout (60 s)
# c05 = B2 fluoroacetate (12 s) · c06 = C lights, exits, slip road (40 s). Beat timelines: header of edit/3d.html.
# Queue job:  bash videos/bcm-04-04-06-pdh-krebs/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/bcm-04-04-06-pdh-krebs/edit/3d.html; O=renders/bcm-04-04-06-pdh-krebs/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 38 0 228 & r A 01 38 228 456 & r A 01 38 456 684 & wait
r A 01 38 684 912 & r A2 02 12 0 288 & r A3 03 10 0 240 & wait
r B 04 60 0 240 & r B 04 60 240 480 & r B 04 60 480 720 & wait
r B 04 60 720 960 & r B 04 60 960 1200 & r B 04 60 1200 1440 & wait
r B2 05 12 0 288 & r C 06 40 0 240 & r C 06 40 240 480 & wait
r C 06 40 480 720 & r C 06 40 720 960 & wait
python3 - <<'PY'
import os, json
O='renders/bcm-04-04-06-pdh-krebs/3d'; counts={}
for n in ['01','02','03','04','05','06']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
