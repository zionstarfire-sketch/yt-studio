#!/bin/bash
# Renders the six 3D frame sets for the anatomy toolkit video into renders/ana-01-05-08-skin-skeleton-joints-muscles/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A1 joints 1-3 (21 s) · c02 = A2 joints 4-6 (23 s) · c03 = B1 long bone (25 s) · c04 = B2 periosteum + blood supply (22 s)
# c05 = C1 skin cube (20 s) · c06 = C2 mid-leg compartments (20 s). Beat timelines: header of edit/3d.html.
# Chunks of <= 250 frames, at most 3 renders at once.  Queue job:  bash videos/ana-01-05-08-skin-skeleton-joints-muscles/edit/render3d.sh
set -e; cd /home/user/yt-studio
H3=videos/ana-01-05-08-skin-skeleton-joints-muscles/edit/3d.html; O=renders/ana-01-05-08-skin-skeleton-joints-muscles/3d; mkdir -p $O
r(){ W=1280 H=720 FPS=24 DUR=$3 FROM=$4 TO=$5 node tools/render.js "$H3?s=$1" $O/raw$2 ; }
SCENES="A1:01:21 A2:02:23 B1:03:25 B2:04:22 C1:05:20 C2:06:20"; JOBS=()
for sc in $SCENES; do IFS=: read s n d <<< "$sc"; N=$((d*24)); K=$(( (N+249)/250 )); C=$(( (N+K-1)/K ))
  for ((f=0; f<N; f+=C)); do JOBS+=("$s $n $d $f $(( f+C<N ? f+C : N ))"); done; done
running=0
for j in "${JOBS[@]}"; do r $j & running=$((running+1)); if [ $running -ge 3 ]; then wait -n; running=$((running-1)); fi; done
wait
python3 - <<'PY'
import os, json
O='renders/ana-01-05-08-skin-skeleton-joints-muscles/3d'; counts={}
for n in ['01','02','03','04','05','06']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'; os.makedirs(dst,exist_ok=True)
    fs=sorted(os.listdir(src))
    for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
    os.rmdir(src); counts[n]=len(fs)
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
