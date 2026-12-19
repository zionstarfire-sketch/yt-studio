#!/bin/bash
# Full render of a kit.js long video: 4 parallel chunks -> mix -> encode.
# Usage: bash tools/build-long.sh <video folder> <out dir> [fps]
set -e
V=$1; O=$2; FPS=${3:-30}
mkdir -p $O/f; rm -f $O/f/*.jpg
DUR=$(node -e "
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');const root=process.cwd();
const s=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':q.url.endsWith('.js')?'text/javascript':q.url.endsWith('.html')?'text/html':''});r.end(d)})).listen(0,async()=>{
const b=await chromium.launch();const p=await b.newPage();await p.goto('http://localhost:'+s.address().port+'/$V/edit/scene.html');await p.waitForFunction('window.ready===true');
console.log(await p.evaluate(()=>window.timeline.END));await b.close();s.close();});")
N=$(python3 -c "import math;print(math.ceil($FPS*$DUR))"); Q=$(( (N+3)/4 ))
for i in 0 1 2 3; do
  FPS=$FPS DUR=$DUR FROM=$((i*Q)) TO=$(( (i+1)*Q < N ? (i+1)*Q : N )) TIMELINE=$O/timeline.json \
    node tools/render.js $V/edit/scene.html $O/f > $O/r$i.log 2>&1 &
done
wait
python3 tools/mix.py $V $O/timeline.json $O/mix.wav
ffmpeg -nostdin -loglevel error -y -framerate $FPS -i $O/f/%05d.jpg -i $O/mix.wav -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/video.mp4
rm -rf $O/f
ls -la $O/video.mp4
