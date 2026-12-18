# yt-studio

Production pipeline for the health sciences YouTube channel.

## Who does what

| Step | Who |
|---|---|
| Topic research, thumbnails | You (ChatGPT) |
| Script + shot list with Google Flow prompts | Claude |
| Voiceover, Google Flow clips | You |
| Editing: hand-drawn layer, Theo, sound effects, captions, final render | Claude |
| Final check and upload to YouTube | You |

## Folder layout

```
courses/                Full course outlines: every course, sub-course and topic (video ideas + status)
characters/theo/        Theo's poses (upload once, see the README inside)
music/                  Music tracks you want to use (reusable)
sfx/                    Sound effects: our own synthesized sounds + 2 free libraries (sfx/library), see sfx/README.md
videos/
  _template/            Copied for every new video
  01-<topic>/
    script.md           Written by Claude
    shotlist.md         Written by Claude: one Google Flow prompt per shot
    questions.md        Written by Claude: practice question, pinned comment, quiz Shorts, community post
    shorts.md           Written by Claude: which moments get cut into Shorts / TikToks
    clips/              YOU upload: shot01.mp4, shot02.mp4, ...
    voice/              YOU upload: voiceover.mp3
tools/                  Editing and render code (Claude's side)
```

## How to upload files

1. Open the folder on github.com in a browser. On a phone, switch the browser to "desktop site".
2. Click **Add file → Upload files** and drag the files in.
3. Click **Commit changes**, then tell Claude in chat what you uploaded.

Rules:

- **Name clips by their number in the shot list:** `shot01.mp4`, `shot02.mp4`, … If you re-roll a shot, just upload it again with the same name.
- **Voiceover as MP3, not WAV.** The browser accepts up to 25 MB per file. Too big? Split it: `voiceover-part1.mp3`, `voiceover-part2.mp3`.
- Finished videos are not stored here. Claude sends them to you in chat.
- After a video is published, its `clips/` and `voice/` folders get deleted to keep the repo small.

## Style rules (short version)

- Realistic footage (Google Flow) fills the screen. Every Flow prompt says "no text".
- All words are hand-drawn on top: handwritten font, white ink, one yellow highlighter accent.
- Annotations draw themselves on: rough circles, arrows, underlines, yellow sticky note for exam tips. Lines "boil" slightly.
- Theo (the guide character) appears only for the hook, exam tips and the end screen.
- Every video: hook question → picture it → name it → why it happens → exam tip → practice question.
