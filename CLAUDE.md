# Notes for Claude

This repo is the production pipeline for a faceless educational YouTube channel for university health sciences students. The owner is a health sciences student who records the voiceover, generates realistic clips in Google Flow, and makes thumbnails in ChatGPT. Claude writes scripts and shot lists, then edits and renders the videos.

## Look (agreed with the owner)
- Realistic footage fills the frame (Google Flow clips; Claude's three.js 3D only where precision matters, see `tools/examples/sickle-3d.html`).
- Text and annotations are hand-drawn: Kalam (titles) and Caveat (labels) fonts, white ink, ONE yellow accent `#FFD45C`. Rough circles, arrows, underlines draw on; lines "boil" by cycling SVG turbulence seeds at 8 fps. Exam tips go on a yellow sticky note. Reference: `tools/examples/handdrawn-overlay.html`.
- The owner rejected: dark navy multi-colour UI, crowded tile layouts, flat vector characters. Keep screens clean: one idea and one text block at a time.
- Guide character "Theo": an original male medical student, hand-drawn ink + marker style, poses in `characters/theo/`. Appears only at the hook, exam tips and the end screen. Talking = swap closed/open mouth images.

## Workflow
1. Copy `videos/_template` to `videos/NN-topic/`. Write `script.md` and `shotlist.md` (8-second shots, each with a Flow prompt that starts with the fixed style line and ends with "no text", a medical-accuracy check, and the hand-drawn layer to add).
2. The owner uploads `clips/shotNN.mp4` and `voice/voiceover.mp3`.
3. Edit: cut voice pauses, time annotations to the words, composite with ffmpeg / headless Chromium (`tools/render.js`), add simple sound effects. Deliver the final MP4 to the owner in chat; don't commit rendered videos.
4. Medical accuracy matters: check facts (PubMed connector when available) and flag anything the owner should verify.

## Courses and sound
- `courses/NN-course/NN-subcourse.md` hold the curriculum. Each topic row has a Status column: idea → scripted → recorded → published. Update it when a video moves forward.
- `sfx/` holds the synthesized sound library; regenerate with `python3 tools/sfx/make_sfx.py` (needs numpy, scipy). Ambiences sit about 20–25 dB under the voice.
- `sfx/library/sfx-kit` is CC0. `sfx/library/oculus-pack` is CC BY 4.0: any video using it MUST carry the credit line from `sfx/library/README.md` in its description draft.
- Each video also gets `questions.md` (exam questions generated from that video's script) and `shorts.md` (vertical cuts from the finished video). No separate question bank or shorts folders: both live with their video.

## Tools
- `npm install` at the repo root (three.js + fonts). Chromium and Playwright are preinstalled in the cloud container; ffmpeg is at /usr/bin/ffmpeg.
- `node tools/render.js <scene.html relative to repo root> <out_dir> [comma-separated times]` renders frames by calling `window.renderAt(t)`; env `DUR` sets seconds (default 25). Encode with `ffmpeg -framerate 30 -i out/%04d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p out.mp4`.
