# Voiceover

**Default: Claude makes it with a free AI voice** (Kokoro, open source, Apache-2.0 licence, so it's fine on a monetised channel). You don't record anything. Claude runs `tools/tts/voice.py` on the script and the files land in the video's `voice/` folder.
- If a word is said wrong, tell Claude; it goes into `tools/tts/pronounce.txt` and stays fixed for every future video.
- Plan B: CapCut Pro's text-to-speech (you already pay for it). Paste each VO section, export as MP3, upload as `vo01.mp3`, `vo02.mp3` …

## If you ever record it yourself
1. **Phone is fine.** Use the voice recorder app. Record in a small room with soft things (clothes, curtains, bed); a wardrobe full of clothes is the best free studio. Fans and AC off.
2. **Hold the phone about a hand-span (15–20 cm) from your mouth**, slightly to the side so your breath doesn't hit it.
3. **One file per section:** `vo01`, `vo02`, … matching the headings in `script.md`. If you mess up a sentence, pause for two seconds and say the sentence again; Claude cuts the bad take, no need to restart.
4. **Smile while you talk.** It sounds friendlier, and the scripts are meant to be fun. Read the jokes like you'd tell them to a friend, not like an announcer.
5. **Pace:** natural and relaxed. Leave a breath between paragraphs.
6. **Lines in *(italic brackets)* are directions**, don't read them.
7. **Export as MP3** (or M4A, Claude converts it) and upload to the video's `voice/` folder.
