# Notes for Claude

This repo is the production pipeline for a faceless educational YouTube channel for university health sciences students. The owner is an MBBS medical student (health sciences) who generates realistic clips in Google Flow, and reviews the thumbnails Claude makes in Canva. Claude writes scripts and shot lists, then edits and renders the videos.

## Look (agreed with the owner)
- Realistic footage fills the frame (Google Flow clips; Claude's three.js 3D only where precision matters, see `tools/examples/sickle-3d.html`).
- Text and annotations are hand-drawn: Kalam (titles) and Caveat (labels) fonts, white ink, ONE yellow accent `#FFD45C`. Rough circles, arrows, underlines draw on; lines "boil" by cycling SVG turbulence seeds at 8 fps. Exam tips go on a yellow sticky note. Reference: `tools/examples/handdrawn-overlay.html`.
- The owner rejected: dark navy multi-colour UI, crowded tile layouts, flat vector characters. Keep screens clean: one idea and one text block at a time.
- Guide character "Theo": an original male medical student, hand-drawn ink + marker style, poses in `characters/theo/`. Appears only at the hook, exam tips and the end screen. Talking = swap closed/open mouth images.

## Thumbnails (owner's decision, 24 Dec 2026)
- Claude makes them in Canva through the Canva connector, in the channel template (Canva folder "YT thumbnails (Claude)"; reference `videos/phys-01-08-09-11-transport-2-active/thumbs/`): paper #FAF6EE, dark ink, Kalam title of 2–4 words, Caveat kicker, one yellow #FFD45C highlight, one central hand-drawn-style diagram, small "Physiology"/course tag bottom left. Three variants per video for YouTube Test & Compare: A = search phrase, B = curiosity question, C = big diagram. Export to `videos/<folder>/thumbs/canva-A|B|C.png` + README.md, check each at 320 px, put them in the Drive "Ready to upload (from Claude)" folder (`plans/drive.md`).

## Edit layout (from video 1)
- Flow exports vertical 720x1280 clips. Long videos use an off-white paper page (#FAF6EE) with the clip as a rounded card on the left and dark-ink hand-drawn notes on the right (matches the thumbnails). Template: `videos/phys-01-01-what-is-physiology/edit/scene.html`; notes are cued to words via voice/voNN.json; Theo uses `characters/theo/poses/theo_*_cut.png`.
- Build: extract clip frames to `renders/<id>/cNN/` (540x960), `FROM/TO` chunks of `tools/render.js` in parallel (4 cores ≈ 7 min for 6 min of video), `python3 tools/mix.py <video> <timeline.json> mix.wav`, then ffmpeg encode.

## Trust and AI policy (owner's request, 20 Dec 2026)
- Every video carries the credit line "Written & reviewed by an MBBS medical student" (end screen via `CREDIT` in `tools/kit.js`, and the description). Keep it literally true; never present Theo or the voice as a doctor or expert.
- Every video cites sources: `## Sources` in script.md → end screen `sources` + description footer.
- Teach mechanisms, never personal medical advice.

## Script voice (owner's request)
- **Teach like a real lecturer (owner's request, 24 Dec 2026; comes before the rules below):** one problem solved from start to finish, each section caused by the last, reasoning out loud, no lists of facts, works without the screen. See the top of `guides/script-style.md`. Sample awaiting the owner's OK: `videos/phys-01-10-18-water-osmosis/tests/lecture/script.md`.
- **Spotify (owner's decision, 24 Dec 2026):** every lesson also goes out as audio in the owner's treated voice: `python3 tools/audio/spotify.py videos/<folder>`. Plan: `plans/audiobooks.md`.
- House style is **Test A, clear lecture** (user's pick): fast, one idea per sentence, a mnemonic for every list, real exam facts and numbers, a checkpoint quiz after each part. It must NOT sound like AI. Follow `guides/script-style.md`. Reference script: `videos/phys-01-01-03-foundations/script.md`.
- **Lecture v2 (owner's request, 21 Dec 2026, from video 4):** easy to understand, saves time, illustrations do the teaching, never "reading the textbook". Every concept goes WHY → PICTURE → HOW → NAME → USE; quick recall opener (`K.recall`), one exam trap per part (`K.trap`), a worked calculation where there's a formula (`K.worked`), 12–18 min, no padding. Details in `guides/script-style.md`.

## Hooks and captions (owner's request, 19 Dec 2026)
- Claude writes them for every video: 3 opening-hook options (first 10 s), 3 title options, thumbnail text, the description (first 2 lines searchable, with NCLEX/USMLE/A-level terms for high-paying audiences), hashtags, pinned comment, and a hook + caption + hashtags for every Short. File: `hooks-and-captions.md` in the video folder.
- Videos are now ~20 min and cover 2–4 topics (plan in chat: General & Cell Physiology = 7 videos). Footage: Claude's 3D + 2D first, free stock for real-world shots, about 5 Flow hero clips per video. No Wan/Colab.
- **Search doors (22 Dec 2026):** every topic inside a video gets its own way in from search: title = biggest search phrase (prefer "X vs Y"), chapters written as search phrases, each Short titled with another topic's exact phrase and linked to the long video. See `plans/search-strategy.md`.
- Scripts: multi-voice skits are supported in voice.py (`<!-- cast: NAME=voice@speed -->`, lines `> [NAME] ...`, `> *(beat)*`). Follow `plans/monetization-checklist.md`.

## Google Flow is inconsistent: design around it
- Follow `guides/flow.md`: every shot self-contained, no recurring people, precision only in Claude's hand-drawn layer, one look line per video pasted into every prompt, clips on screen 3–6 s, colour-grade everything the same. Write every prompt in full (never "same as before").

## Workflow
1. Videos follow the course order (`plans/physiology-plan.md`). Copy `videos/_template` to `videos/<course>-<subcourse>-<topic>-<slug>/` (e.g. `phys-01-01-what-is-physiology`). Write `script.md` (sections VO01, VO02…, one voice file each), `shotlist.md`, `thumbs/` (Canva A/B/C thumbnails), `questions.md`, `shorts.md`, `upload.md`. Mark the course topic `scripted`.
2. Voiceover. **From video 4 (owner's decision, 21 Dec 2026) the owner records the main videos in their real voice:** send them `voice/RECORD.md` (`python3 tools/tts/readout.py videos/<folder>`), they upload `voice/raw/vo01.m4a`… or `take1.m4a`… (Drive or GitHub), then `python3 tools/tts/align.py videos/<folder>` (set up a fresh container once with `bash tools/tts/setup_align.sh`; teleprompter per-line files in `voice/raw/lines/voNN-LL.webm` are used line by line) cuts pauses and retakes, polishes the sound and writes `voice/voNN.mp3` + `.json` for the edit; re-record only what `voice/align-report.md` lists (`fix-voNN.m4a`). Guide for the owner: `guides/voiceover.md`. Raw recordings are not committed. Mock exams and the 6 Shorts use the standard Kokoro voice B (`python3 tools/tts/voice.py videos/<folder>/exam` and `.../shorts/sN`; exam ~6 min instead of ~110 min with the clone, Shorts ~2 min instead of ~47; owner's decisions 21–22 Dec 2026, same number of questions). The clone is no longer used for new videos. (Videos 1–3:) the owner didn't record. Claude generates it with the free Kokoro voice: `bash tools/tts/setup.sh` once per container, then `python3 tools/tts/voice.py videos/<folder>` (owner's choice from video 2, 20 Dec 2026: **voice E = the owner's own cloned voice**, `--engine clone`, set up once per container with `bash tools/tts/clone_setup.sh`, needs the yt-studio environment's Hugging Face hosts and `tools/tts/ref/owner.wav` (not committed); fallback "voice B" = default Kokoro bm_fable 0.9 calm. Run long voice builds with `bash tools/tts/voice_bg.sh videos/<folder> --engine clone` (detached, retries, resumes from the line cache; log in renders/logs/). Write calm, conversational lines; tick YouTube's altered-content box and say "the creator's own voice, generated with AI voice cloning" in the description) → `voice/voNN.mp3`. Fix mispronunciations in `tools/tts/pronounce.txt`. The owner shares a Google Drive folder link (anyone with the link) with `shotNN.mp4` and `thumbnail.png`; download it with `pip install gdown && gdown --folder <link> -O <dir>` (drive.google.com is allowed in the environment), or they upload to GitHub.
3. Edit: cut voice pauses and retakes, time annotations to the words, composite with ffmpeg / headless Chromium (`tools/render.js`), add sound. Copy good clips into `broll/` and update `broll/catalogue.md`. Deliver the final MP4 to the owner in chat; don't commit rendered videos.
4. Medical accuracy matters: check facts (PubMed connector when available) and flag anything the owner should verify.

## Courses and sound
- `courses/NN-course/NN-subcourse.md` hold the curriculum. Each topic row has a Status column: idea → scripted → recorded → published. Update it when a video moves forward.
- `sfx/` holds the synthesized sound library; regenerate with `python3 tools/sfx/make_sfx.py` (needs numpy, scipy). Ambiences sit about 20–25 dB under the voice.
- `sfx/library/sfx-kit` is CC0. `sfx/library/oculus-pack` is CC BY 4.0: any video using it MUST carry the credit line from `sfx/library/README.md` in its description draft.
- Each video also gets `questions.md` (exam questions generated from that video's script) and `shorts.md` (vertical cuts from the finished video). **From 22 Dec 2026: 3 Shorts per video (at least one cut from the owner's recorded main video), and ONE mock-exam video per sub-course (~50 questions from all its videos' banks), not per video; post 5 main videos a week.** See `plans/release-schedule.md`. No separate question bank or shorts folders: both live with their video.

## Tools
- `npm install` at the repo root (three.js + fonts). Chromium and Playwright are preinstalled in the cloud container; ffmpeg is at /usr/bin/ffmpeg.
- Long videos from Foundations on: `tools/kit.js` (diagram kit: part titles, tables, loops, chains, compare columns, ladder, stickies, mnemonics, MCQ checkpoints, Theo tip pages, end screen, clip cards with placeholders). A video's `edit/scenes.js` is data only; `node tools/check.js <scene.html>` lists missed cues and text overlaps without rendering; `bash tools/clipframes.sh <clips dir> renders/<id>` extracts clip frames.
- `node tools/render.js <scene.html relative to repo root> <out_dir> [comma-separated times]` renders frames by calling `window.renderAt(t)`; env `DUR` sets seconds (default 25). Encode with `ffmpeg -framerate 30 -i out/%04d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p out.mp4`.

## Production queue (survives session cuts, 21 Dec 2026)
- The cloud container is reclaimed when the session idles, which kills background jobs. Heavy steps (voice clones, 3D and main renders, exams, Shorts) go in `tools/queue/jobs.txt` as `id | command`; `bash tools/queue/run.sh` runs them in order, detached, resuming from `renders/state/<id>.done` (and voice from its line cache). `bash tools/queue/run.sh status` shows progress; log in `renders/logs/queue.log`.
- An hourly scheduled task ("Production blitz: hourly resume") wakes this session to restart the queue and carry on. Work only advances while the container is awake.
