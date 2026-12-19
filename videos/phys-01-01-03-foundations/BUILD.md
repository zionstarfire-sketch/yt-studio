# Build plan: Foundations (token-light order)

Goal: ship the 20-min main video first, then Shorts, then exam videos. Each stage = its own fresh Claude session (a short context costs far fewer tokens than one long chat).

## Rules that save tokens
- **Data, not code.** Write a small reusable diagram kit once (`tools/kit.js`: title card, table, loop diagram, two-column compare, MCQ card with countdown, mnemonic sticky, ladder, clip card, Theo). Each section of a video is then a few lines of data in `edit/scenes.js`.
- **2D only.** No new three.js scenes for this video. Use v1's 18 clips, the 6 new Flow clips and 2D diagrams.
- **Few checks.** Check one low-res frame per section, not full renders. Render the full video once at the end.
- Rendering, voice and mixing run in the background and cost almost no tokens.

## Stage 1 · Main video (start now, no need to wait for Flow clips)
1. Build `tools/kit.js` from the builders in `videos/phys-01-01-what-is-physiology/edit/scene.html`.
2. Write `edit/scenes.js`: one entry per VO01–VO24 using the **On screen** notes in `script.md` and line timings from `voice/voNN.json`.
3. New Flow shots 01–06 go in as **placeholder cards** ("shot 03 hypothalamus") until the clips arrive.
4. Render a low-res preview, then fix layouts.
**Done (19 Dec 2026).** `tools/kit.js` + `edit/scene.html` + `edit/scenes.js` (60 pages, 16.8 min). Shots 01–06 show as dashed placeholder cards. Check without rendering: `node tools/check.js videos/phys-01-01-03-foundations/edit/scene.html` (missed cues, text off the page or overlapping). Reused v1 clip frames: `bash tools/clipframes.sh videos/phys-01-01-what-is-physiology/clips renders/p0101`.
## Stage 2 · Drop in the Flow clips (when the Drive link arrives)
gdown → `clips/shot01–06.mp4` → `bash tools/clipframes.sh videos/phys-01-01-03-foundations/clips renders/p010103` (placeholders switch to the clips by themselves) → final render → mix → encode → send. Fill chapters in `upload.md`.
## Stage 3 · Shorts (6 + 2 quiz)
`edit/short.html` configs only; voice the `shorts/sN/script.md` files.
## Stage 4 · Exam videos
Finish the 40-question bank in `questions/physiology/phys-01-01-03-foundations.json` → `edit/exam.html` built from the kit → exam mode and practice mode renders.
