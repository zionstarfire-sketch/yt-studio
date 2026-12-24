# Audiobooks: options and recommendation (24 Dec 2026)

**Owner's decision (24 Dec 2026): publish on Spotify, in the owner's own recorded voice after it's been treated.**

## How each lesson gets to Spotify
1. The owner records once on /record. `align.py` cleans it (noise, pauses, retakes), the same as for the video.
2. `python3 tools/audio/spotify.py videos/<folder>` → `renders/<folder>-audio/episode.mp3` (one even loudness, chapters, tags) + `description.txt` with chapter times. It also lists lines that need the screen. `--skip 3` leaves a section out.
3. The owner uploads it at creators.spotify.com (Claude has no Spotify access). First time only: create the show with a square cover (3000×3000).
4. When a sub-course is complete, the episodes become chapters of one audiobook, uploaded at authors.spotify.com (needs a finished payment profile).

Scripts written with "Teach like a lecturer" (`guides/script-style.md`) work without the screen. Older ones, like video 4, need a few lines re-recorded first.

## Background: options compared
Store rules move fast: re-check each store's own help page before uploading.

## What we already have
- The 7 General & Cell Physiology scripts come to about 18,000 words, or roughly 2 hours of audio at a normal speaking pace.
- The owner's real voice, recorded line by line on the /record page, from video 4 on. Videos 1–3 use AI voices.
- Retention PDFs, which can go with the audio.

**Scripts written before 24 Dec 2026 can't be reused as they are.** They lean on the screen (graphs, "watch the right side", MCQ options, worked sums). An audio version needs its own edit: describe the picture in words, at most three answer options, numbers said twice, no "on screen".

## The options
| | What it is | For | Against |
|---|---|---|---|
| **A. Free revision podcast** | 10–12 min per topic: one mystery, questions with pauses, recap | Fast to make, no book needed, brings listeners to the channel and app | Earns little at the start |
| **B. Audiobook per sub-course** | "General & Cell Physiology, Out Loud", ~2 h + PDF | A real product, sells for years | Needs a full edit, cover, consistent voice and book-style front/back matter |
| **C. Bonus in the web app** | Same audio as a perk or paid pack | No store takes a cut | Only reaches people already on the app |

**Recommendation:** pilot A with one topic (Water), check whether people finish it, then collect the sub-course into B. The podcast edit is most of the work for the audiobook, so little is wasted.

## Whose voice?
**The owner's real voice, for anything we sell.** It keeps every store open. AI voice B is fine for a pilot, and always gets labelled.

| Store | Real voice | AI voice |
|---|---|---|
| Audible / Amazon (ACX) | Yes, but only for residents of the US, UK, Canada or Ireland (address, tax number and bank there) | No, unless Amazon authorises it. Its own AI route (Virtual Voice) runs inside KDP |
| Google Play Books | Yes, upload own files (mp3, wav, flac…) | Yes, must be marked "synthesised voice" |
| Spotify for Authors | Yes | Digital-voice titles accepted from supported sources, and labelled |
| Voices by INaudio (formerly Findaway) | Yes, authors in all countries, 18+; reported 80/20 split; sends to many shops and libraries, not Spotify | Depends on each shop |

## Still to check
- The owner's country (decides Audible).
- ACX's current page: this environment can't open help.acx.com, so the AI rule above comes from search results that cite it.
- Current royalty rates for Google Play and Spotify: not confirmed.
- Whether listeners finish it: no demand data yet.

## Rules for our audio
- Same trust policy: "written and reviewed by an MBBS medical student", sources in the PDF, education not medical advice.
- No CC BY sound effects or anything else that needs a spoken credit; use our own synthesised sounds or none.
- Don't bulk-upload still-image audio to YouTube: it looks mass-produced (see `monetization-checklist.md`).
