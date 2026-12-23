#!/bin/bash
# Renders the seven 3D frame sets for the nerve-conduction video into renders/phys-02-01-05-08-nerve-conduction/3d/cNN (24 fps, 1280x720) + counts.json.
# c01 = A (25 s) · c02 = B (15 s) · c03 = C (15 s) · c04 = D (20 s) · c05 = E (20 s) · c06 = F (28 s) · c07 = G (14 s)   (script 3D A = c01+c02, 3D B = c03–c05, 3D C = c06+c07)
# Queue job:  bash videos/phys-02-01-05-08-nerve-conduction/edit/render3d.sh   (chunks of ≤ 250 frames, at most 3 renders at once; finished scenes are skipped on a rerun)
set -e; cd /home/user/yt-studio
H3=videos/phys-02-01-05-08-nerve-conduction/edit/3d.html; O=renders/phys-02-01-05-08-nerve-conduction/3d; mkdir -p $O
# scene  nn  dur  frames
SCENES="A 01 25 600
B 02 15 360
C 03 15 360
D 04 20 480
E 05 20 480
F 06 28 672
G 07 14 336"
JOBS=$(echo "$SCENES" | while read s n d f; do
  if [ -d $O/c$n ] && [ "$(ls $O/c$n | wc -l)" -eq "$f" ]; then continue; fi
  k=$(( (f + 249) / 250 )); step=$(( (f + k - 1) / k ))
  for ((a = 0; a < f; a += step)); do b=$((a + step)); [ $b -gt $f ] && b=$f; echo "$s $n $d $a $b"; done
done)
[ -n "$JOBS" ] && echo "$JOBS" | xargs -P 3 -L 1 bash -c 'W=1280 H=720 FPS=24 DUR=$2 FROM=$3 TO=$4 node tools/render.js "'"$H3"'?s=$0" '"$O"'/raw$1 > /dev/null && echo "chunk $0 $3-$4 done"'
python3 - <<'PY'
import os, json
O='renders/phys-02-01-05-08-nerve-conduction/3d'; counts={}
for n in ['01','02','03','04','05','06','07']:
    src=f'{O}/raw{n}'; dst=f'{O}/c{n}'
    if os.path.isdir(src):
        os.makedirs(dst,exist_ok=True)
        for f in os.listdir(dst): os.remove(f'{dst}/{f}')
        fs=sorted(os.listdir(src))
        for i,f in enumerate(fs): os.replace(f'{src}/{f}', f'{dst}/{i+1:04d}.jpg')
        os.rmdir(src)
    counts[n]=len(os.listdir(dst)) if os.path.isdir(dst) else 0
json.dump(counts,open(f'{O}/counts.json','w'))
print('DONE',counts)
PY
