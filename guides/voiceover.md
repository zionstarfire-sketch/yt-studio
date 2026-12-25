# Voiceover

**From video 4 on (owner's decision, 21 Dec 2026): the main videos use the owner's real recorded voice.**
Mock exams and the 6 Shorts use the standard AI voice "voice B" (Kokoro bm_fable 0.9, calm): about 6 minutes per exam instead of ~110 with the clone, same 25 questions (21 Dec 2026), and about 2 minutes for all 6 Shorts instead of ~47 (22 Dec 2026). The cloned voice is no longer used for new videos.
Videos 1–3 stay as they are.

## What you do (about 25 minutes per video)
1. Claude sends you the **reading sheet**: `voice/RECORD.md` in the video folder (only the words to say, numbered, one line per breath; made by `python3 tools/tts/readout.py videos/<folder>`). Open it on your laptop or print it.
2. Record on your phone's voice recorder. Upload the files to the video's Google Drive folder (or GitHub) as:
   - `vo01.m4a`, `vo02.m4a` … one file per section (best), **or**
   - `take1.m4a`, `take2.m4a` … long takes straight through the sheet, in order.
3. That's it. Claude cuts the pauses and mistakes, matches every line to the script and builds the edit.

## Recording with the teleprompter page (recommended, from 24 Dec 2026)
Fewer stutters and no hunting for retakes: the phone shows one line at a time and records each line as its own file.
1. On your phone open **`https://YOUR-SITE/record/`** (private page, not linked anywhere; add it to the home screen). It needs the live https site; plain-http addresses can't use the mic.
2. Pick the video, do the **7-second sound check** (stay silent, then say one sentence). Fix anything it warns about: too noisy, too quiet, or clipping.
3. Tap the big yellow button and read the line. It stops by itself a moment after you finish (or tap to stop) and plays it back. **Keep · next** if it's good, **Redo** if you stumbled. Highlighted words show how to say them.
4. You can stop any time: takes stay on the phone and it reopens at the same line.
5. **Export** → save the zip to the video's Google Drive folder (on Android it downloads the zip; upload it from Downloads, or use "Share audio files"). Then tell Claude.
6. If a recording needs fixes, the video moves to **Record again** at the top of the page, with only the lines Claude asks for and why. Record those and export again. (To redo other lines: **Choose other lines to redo**.) Empty or cut-off takes are now caught before you can keep them.

**File contract:** the files are `voNN-LL.<ext>` (section, line number in that section counting spoken lines only, from 1; `webm` on Android, `m4a` on iPhone) plus `manifest.json`. They go in `videos/<folder>/voice/raw/lines/`; Claude unzips them there and runs `python3 tools/tts/align.py videos/<folder>` as usual. Recording whole sections into `vo01.m4a`… still works if you prefer it.

## How to sound good on a phone
1. **Room:** small and soft. A wardrobe full of clothes, or sitting on your bed with a duvet over your head and the phone, is the best free studio. Fans and AC off, door shut.
2. **Phone:** 15–20 cm from your mouth (a hand-span), a little to the side so your breath doesn't pop. Same distance every day so the videos match.
3. **Mistakes:** don't stop the recording. Pause, then say the **whole line** again from its start. The edit keeps the last take.
4. **Delivery:** explain it the way you'd explain it to a friend the night before an exam. Not reading, telling. Slow down on numbers and key terms; it's fine to smile.
5. **Warm up:** read one paragraph out loud before you start, and keep water nearby.
6. **Directions in [brackets]** are not read. For checkpoint pauses just carry on: the silence is added in the edit.
7. **Record a whole video in one sitting** if you can, so your voice sounds the same all the way through.

## What Claude does with it
`python3 tools/tts/align.py videos/<folder>` (Whisper word timing; set up a fresh container once with `bash tools/tts/setup_align.sh`, which installs faster-whisper, downloads the Whisper model `large-v3-turbo` and the RNNoise noise-removal model; `--model small.en` is the old, faster, less accurate model):
- recordings from the teleprompter page arrive as one file per line, `voice/raw/lines/vo05-03.webm` (section 5, line 3) + `manifest.json`: each file is used for its own line (silence trimmed, pauses/uh/um/repeats tidied), the newest file wins, and lines with no file come from long takes or fix files;
- finds every script line in your recording, keeps the last take of anything you repeated, drops stumbles and long pauses;
- joins the lines with natural breathing gaps and polishes the sound (rumble filter, speech-trained noise removal (RNNoise, then a light FFT pass), de-ess, gentle compression, YouTube loudness);
- writes `voice/vo01.mp3`… plus the timing files the edit uses, so all on-screen notes still land on your words;
- lists anything it couldn't find in `voice/align-report.md`. Re-record only those lines as `fix-vo05.m4a` (section number) and Claude re-runs it.

If you change a word while reading, that's fine: the match is fuzzy. If you add whole new sentences, tell Claude so the script (and the on-screen notes) can be updated.

## Description wording
With your real voice on the main video, the description no longer needs the voice-cloning line for that video.
- Shorts and mock exams (standard AI voice): say "Narrated with an AI text-to-speech voice. Questions written and reviewed by an MBBS medical student." It is not a real person's voice, so it is not the realistic-likeness case the altered-content box is for, but we say it openly anyway.

## AI voice (Shorts and exams)
- `python3 tools/tts/voice.py videos/<folder>/shorts/sN` and `videos/<folder>/exam` (Kokoro "voice B", the default). `--engine clone` (owner's cloned voice) still works for videos 1–3 re-edits.
- If a word is said wrong, it goes into `tools/tts/pronounce.txt` and stays fixed for every future video.
