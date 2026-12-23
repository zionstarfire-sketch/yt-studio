# Build programme: the next 14 videos (started 23 Dec 2026)

Owner's request (23 Dec 2026): while the owner records the voiceovers and makes the Flow clips, Claude builds
**everything else** for the next videos: scripts, 3D, 2D edit (scenes.js), sound, Shorts, question banks, free
retention PDFs, and the first web-app versions, so a video only needs the owner's recording to be finished.
Nothing may stop this: the hourly scheduled task "Production blitz: hourly resume" wakes the session, restarts
`tools/queue/run.sh` and carries on with the first unticked box below. **Tick boxes and commit + push after every
finished item** (the container can be reclaimed at any time; uncommitted work is lost, `renders/` survives restarts
but is not committed).

## Subject styles (owner's rule, 23 Dec 2026)
- **Physiology = in-depth understanding** (mechanism chains, "what happens if", graphs, worked numbers).
- **Anatomy = memorisation and knowledge accumulation** (mnemonics, repetition, rapid-fire recall rounds, picture-term pairing, clinical "if you cut this…").
- **Biochemistry = clear explanation and strong analogies** (one running analogy per pathway, then the real names).
Details: `guides/script-style.md` → "Subject styles".

## The videos (production order)
| # | Folder | Subject | Script | 3D | 2D edit | Shorts | Bank | PDF |
|---|---|---|---|---|---|---|---|---|
| 1 | phys-01-08-09-11-transport-2-active | Phys | done | done | done | rendering | done | done |
| 2 | phys-01-10-18-water-osmosis | Phys | done | done | done | rendering | done | done |
| 3 | bcm-04-01-03-bioenergetics-1 | BCM | done | done | done | scripts | done | done |
| 4 | phys-01-12-13-14-junctions-signalling | Phys | done | done | done | scripts | done | done |
| 5 | ana-01-01-04-terminology | Anat | done | done | done | scripts | done | done |
| 6 | phys-01-15-16-17-membrane-potentials | Phys | done | done | done | scripts | done | done |
| 7 | phys-02-02-03-04-action-potential | Phys | done | done | done | scripts | done | done |
| 8 | bcm-04-04-06-pdh-krebs | BCM | done | done | done | scripts | done | done |
| 9 | phys-02-01-05-08-nerve-conduction | Phys | done | done | done | scripts | done | done |
| 10 | ana-01-05-08-skin-skeleton-joints-muscles | Anat | done | done | done | scripts | done | done |
| 11 | phys-02-09-11-synapse | Phys | done | done | done | scripts | done | done |
| 12 | phys-02-12-14-neurotransmitters-nmj | Phys | done | done | done | scripts | done | done |
| 13 | bcm-04-07-09-etc-atp-synthase | BCM | done | done | done | scripts | done | done |
| 14 | phys-02-15-17-muscle-contraction | Phys | done | done | done | scripts | done | done |

Per video, "done" means:
- **Script**: script.md (+ voice/RECORD.md), shotlist.md (Flow prompts from `plans/flow-prompts-next-12.md` + Claude's 3D list), hooks-and-captions.md, thumbnail.md, upload.md.
- **3D**: edit/3d.html + edit/render3d.sh, preview frames checked, render job in `tools/queue/jobs.txt`.
- **2D edit**: edit/scene.html + edit/scenes.js; `node tools/check.js` clean against placeholder timings (`voice/PLACEHOLDER`, made by `tools/tts/fake_timing.py`). Final timing comes from the owner's recording via align.py.
- **Shorts**: shorts.md (3 Shorts; 2 in AI voice B built now, 1 cut from the owner's recording later).
- **Bank**: questions.md + `questions/<subject>/<folder>.json` (MCQs + viva questions with marking points for the app's oral drill).
- **PDF**: retention.md → `downloads/<folder>.pdf` (free mnemonic / quick-retention sheet).

## Also
- [ ] Mock exam: General & Cell Physiology (~50 Qs from videos 1–7 banks), voice B, after the banks are reviewed.
- [x] Web app v0 (waitlist + free sample mock + free PDF downloads) and v1 (course map, lessons, quizzes, timed mock, progress on device) in `web/`. Built 23 Dec: see web/README.md for going live (Cloudflare Pages, domain, form endpoint).
- [ ] Owner hand-off list: what the owner must check (fact lists, banks `reviewed: true`) and set up (domain, hosting, form).

## Log
- 23 Dec: programme started.
