# Physiology production plan

## How much one video covers
- **One topic per long video**, 6–10 minutes. One topic = one row in `courses/02-physiology/`. That's what students search for ("action potential explained", "RAAS explained"), and it keeps every video focused.
- **Merge two topics** only when each is too thin alone (for example "Classification of nerve fibres" + "Nerve injury").
- **Split one topic** when it's too big for 10 minutes (for example "The cardiac cycle" → pressures, then the Wiggers diagram).
- Result: Physiology's 281 topics ≈ **230–250 long videos**, plus **3–4 Shorts from each** ≈ 800+ Shorts.

## Time per long video (after the first few)

| Step | Who | Time |
|---|---|---|
| Script, shot list, prompts, questions, upload text | Claude | ~20 min |
| Review the script for accuracy | You | 10–15 min |
| AI voiceover (Kokoro, free) | Claude | ~3 min of computer time |
| Generate the Google Flow clips (incl. re-rolls) | You | 45–90 min |
| Thumbnail in ChatGPT | You | 10–15 min |
| Upload files to GitHub | You | 5–10 min |
| Edit, sound design, hand-drawn layer, Theo, render | Claude | 1–2 h of computer time (you don't wait) |
| Shorts cut + render | Claude | ~30 min of computer time |
| Final watch + YouTube upload | You | 15–20 min |
| **Your total** | | **≈ 1.5–2.5 hours per video** |

## The real limits (in order)
1. **Your Google Flow credits.** This is the real cap. Each 8-second clip costs credits, more for the "Quality" model than "Fast". Before we scale up, check in Flow: (a) your monthly credit balance and (b) the credits per clip for the model you use. Divide (a) by (b): that's your clips per month. A long video needs about 15 new clips at first.
2. **Your time.** 1.5–2.5 hours per video (no recording needed any more).
3. **Not a limit:** Claude's scripting and rendering. I can script 10 videos in a day; rendering runs in the background.

## How to stretch Flow credits
- **Reusable B-roll library (`broll/`).** Many shots repeat across videos: a neuron firing, blood vessels, a beating heart, alveoli, kidney nephrons. Every clip you generate goes into `broll/` with a clear name and gets reused. After about 10 videos, a new video needs only **6–10 new clips** instead of 15.
- **Hand-drawn diagrams carry the teaching.** Graphs, pathways and step-by-step mechanisms are drawn by Claude, which is more accurate than AI video and costs no credits.
- **Slow motion.** An 8-second Flow clip slowed to 50% gives 16 seconds of footage and still looks cinematic.
- **Use "Fast" for B-roll** and save "Quality" for hero shots (the hook).

## Realistic output

| Mode | Long videos | Shorts | Physiology done in |
|---|---|---|---|
| School term (your ~8–10 h/week) | 2–3 / week | 8–12 / week | ~2 years |
| Holidays (~3–4 h/day) | 1 / day | 3–4 / day | ~8 months |
| Absolute max (full-time, enough credits) | 2 / day | 6–8 / day | ~4 months |

**Recommendation:** start at **3 long videos a week** (for example Mon/Wed/Fri) plus a Short every day. Consistency beats bursts for the algorithm.

## Batching (saves the most time)
Work in weekly batches instead of one video at a time:
1. **Claude** scripts the week's 3 videos at once.
2. **You** do one Flow session (all clips for 3 videos) and one recording session (all 3 voiceovers). Being in the same "mode" is faster.
3. **Claude** edits all 3 and the Shorts.
4. You schedule them on YouTube for the week.

## Release order: the course, from the beginning

**Update (Dec 2026): ~20-minute videos, 2–4 topics each.** General & Cell Physiology becomes 7 videos:
1. Foundations (topics 1–3) · `videos/phys-01-01-03-foundations/`
2. Cell and membrane (4–5)
3. Transport I (6–7)
4. Transport II (8, 9, 11)
5. Water (10, 18)
6. Junctions and signalling (12–14)
7. Membrane potentials (15–17)

The 6-min `phys-01-01-what-is-physiology` is replaced by Foundations (its clips are reused); `phys-01-02-homeostasis` is folded into it.

We follow the course exactly in the learning order (`courses/02-physiology/README.md`), topic 1 first, so the channel doubles as a complete physiology course and each video builds on the last. Every sub-course becomes a YouTube playlist.

Video folders are named `videos/phys-<sub-course>-<topic>-<slug>/`, for example `phys-01-01-what-is-physiology`.

**Sub-course 1 · General and Cell Physiology (18 videos ≈ 6 weeks at 3 a week)**

| Week | Videos |
|---|---|
| 1 | 1 What is physiology? Levels of organisation **(test video)** · 2 Homeostasis explained · 3 Negative and positive feedback |
| 2 | 4 The cell and its organelles · 5 The cell membrane · 6 Simple diffusion and Fick's law |
| 3 | 7 Facilitated diffusion · 8 The Na⁺/K⁺ ATPase · 9 Secondary active transport |
| 4 | 10 Osmosis and tonicity · 11 Endocytosis and exocytosis · 12 Intercellular connections |
| 5 | 13 Cell signalling · 14 Receptors and second messengers · 15 Nernst equation |
| 6 | 16 Resting membrane potential · 17 Gibbs–Donnan equilibrium · 18 Cell volume regulation |

Then sub-course 2, Nerve and Muscle (its topic 3, the action potential, is already scripted in `videos/phys-02-03-action-potential/`), then Blood, CVS, and so on.

## Designing around Google Flow's weak consistency
Flow does not keep things the same from one clip to the next: a cell, a heart or a person will look different in every generation, ion colours change, counts are random, and it sometimes adds fake text. So we **never ask Flow for consistency**. Full rules are in `guides/flow.md`; the short version:

1. **One shot = one self-contained idea.** No shot needs to match another shot. We never ask for "the same cell as before".
2. **Precision lives in Claude's hand-drawn layer**, never in Flow: labels, numbers, arrows, which ion goes which way, graphs, counts. Flow only supplies the mood and the "real thing".
3. **One look line per video**, pasted word for word into every prompt, so the colour world matches even when the details don't. Claude also colour-grades every clip the same way in the edit.
4. **Short on-screen time.** Each clip is shown for 3–6 seconds and cut on motion with a whoosh or a drawn transition, so viewers never stare long enough to notice a mismatch.
5. **No recurring people or faces in Flow.** Theo is the only recurring character, and he always comes from your PNGs, never from Flow.
6. **When continuity is unavoidable**, use Flow's image-to-video (start from a frame) with a still Claude exports for you, or Claude renders that part in 3D.
7. **Accuracy check on every clip** before upload: the shot list says what must be right (for example "red cells are biconcave discs with no nucleus"). If it's wrong, re-roll or skip it; Claude can cover it with a diagram.

Claude marks each topic's Status in `courses/` as it moves: idea → scripted → recorded → published.
