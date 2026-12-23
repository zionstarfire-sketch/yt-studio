#!/bin/bash
# Renders the three 3D frame sets for the synapse video into renders/phys-02-09-11-synapse/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A presynaptic terminal (28 s, 672 f) · c02 = B ionotropic vs metabotropic (14 s, 336 f) · c03 = C integrating neuron (32 s, 768 f). Beat timelines: header of 3d.html.
# Queue job:  bash videos/phys-02-09-11-synapse/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/phys-02-09-11-synapse/edit/3d.html; O=renders/phys-02-09-11-synapse/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
r A 01 28 0 224 & r A 01 28 224 448 & r A 01 28 448 672 & wait
r B 02 14 0 168 & r B 02 14 168 336 & r C 03 32 0 256 & wait
r C 03 32 256 512 & r C 03 32 512 768 & wait
python3 - <<'PY'
import os, json
O='renders/phys-02-09-11-synapse/3d'; counts={}
for n in ['01','02','03']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
