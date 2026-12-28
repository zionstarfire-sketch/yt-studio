#!/usr/bin/env bash
# Voice -> timings -> frames (4 chunks) -> sound mix -> renders/koo-ep01/koo-ep01.mp4
# Fast by default (720p 3D, simple light, 15 frames/s drawn). Best quality: MODE= FPS=30 bash koo/ep01-mosquito/build.sh
FPS=${FPS:-15}; MODE=${MODE-?fast}
set -e
cd "$(dirname "$0")/../.."
ep=koo/ep01-mosquito; out=renders/koo-ep01
ls $ep/voice/vo06.mp3 >/dev/null 2>&1 || python3 tools/tts/voice.py $ep --voice am_puck --speed 1.05 --style lecture
rm -rf $out/frames; mkdir -p $out/frames
python3 - <<'PY'
import json, subprocess
t = [0.0]
for i in range(1, 7):
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'koo/ep01-mosquito/voice/vo{i:02d}.mp3']))
    t.append(round(t[-1] + d + (1.3 if i < 6 else 1.95), 3))
json.dump(t, open('koo/ep01-mosquito/timings.json', 'w'))
PY
dur=$(python3 -c "import json;print(json.load(open('$ep/timings.json'))[-1])")
n=$(python3 -c "print(round($dur*$FPS))"); q=$(( (n+3)/4 ))
for k in 0 1 2 3; do
  to=$(( (k+1)*q )); [ $to -gt $n ] && to=$n
  FPS=$FPS DUR=$dur FROM=$((k*q)) TO=$to node tools/render.js "$ep/scene.html$MODE" $out/frames > $out/chunk$k.log & p[$k]=$!
done
for k in 0 1 2 3; do wait ${p[$k]}; done
python3 $ep/mix.py $out/mix.wav
ffmpeg -y -v error -framerate $FPS -i $out/frames/%05d.jpg -i $out/mix.wav -r 30 -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $out/koo-ep01.mp4
echo "made $out/koo-ep01.mp4"
