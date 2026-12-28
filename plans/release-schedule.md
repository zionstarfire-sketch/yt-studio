# Release strategy (owner's decision, 21 Dec 2026)

**Blitz the production, schedule the posting.** Never 2+ main videos a day: that is the "inauthentic /
mass-produced" pattern the monetisation review looks for, it squeezes the owner's MBBS fact-check, and it splits
each video's early audience.

## Update 22 Dec 2026 (owner's decision): fast production, measured posting, so it never reads as a content farm
YouTube sees only what is posted, not how fast it's made. The risk is the *mix*: too many templated, AI-voiced uploads.
- **Production:** up to 3 main videos a day (owner's real voice; Shorts and exams in AI voice B). Keeps a buffer for the owner's own exam periods.
- **Mock exams: one per sub-course, not per video.** E.g. "General & Cell Physiology: Full Mock Exam", about 50 questions drawn from all the sub-course's videos, posted after its last video. Per-video question banks are still written and checked: they feed the sub-course exam and the web app.
- **Shorts: 3 per main video (was 6)**, at least one cut straight from the owner's recorded main video (real voice), the others AI voice B.
- **Posting: 5 main videos a week** (50 videos ≈ 10 weeks), about 3 Shorts a day, plus each sub-course mock exam when that sub-course is complete.
- **Human signals:** reply to comments in the first hours, pinned comment in the owner's words, community posts, occasional real hands/textbook shots.
- **Variety:** rotate the three templates (Notebook, Cinema, Case file), vary hook styles and title patterns, every thumbnail its own design.
- **Watch:** if retention or impressions fall sharply or YouTube sends a monetisation review notice, slow down and change formats.

## Subject mix (owner's decision, 22 Dec 2026): physiology + biochemistry + anatomy from now
A small library on one subject only catches one subject's searches. So every posting week mixes all three:
**Mon, Tue, Thu = physiology (in course order) · Wed = biochemistry · Fri = anatomy.** Each subject keeps its own playlist in its own order, so learners can still follow a course straight through.
- **Physiology** stays the backbone, in strict course order (General & Cell → Nerve & Muscle → …).
- **Biochemistry** starts with Bioenergetics (pairs with Nerve & Muscle: ATP), then Carbohydrate metabolism (glycolysis, TCA: very high search), then the rest. Bioenergetics I = free energy, ATP, redox (Flow prompts ready).
- **Anatomy** starts with Introduction & Anatomical Terminology (planes, positions, movements: searched by every first-year medicine, nursing and A&P student, and quick to make with 2D drawings), then Thorax (pairs with the cardiovascular and respiratory physiology blocks), Upper limb (brachial plexus), etc. Anatomy precision comes from Claude's 3D/2D, Flow only for real-world shots (3 Flow clips per anatomy video).
- Review after ~15 videos are live: shift the 3:1:1 ratio towards the subject with the best impressions and watch time.
- Other courses (pharmacology, pathology, histology…) join only after this data, as the owner chooses.

Production order (scripts): Phys 4 Transport II · Phys 5 Water · BCM 1 Bioenergetics I · Phys 6 Junctions · ANA 1 Anatomical terminology · Phys 7 Membrane potentials · Phys 8 Action potential · BCM 2 Bioenergetics II (PDH, TCA) · Phys 9 Nerve conduction · ANA 2 Skin, skeleton, joints, muscles (anatomy intro 5–8) · Phys 10 Synapse (N&M 9–11) · Phys 11 Neurotransmitters & NMJ (N&M 12–14) · BCM 3 Mitochondria, ETC, ATP synthase · Phys 12 Muscle contraction (N&M 15–17) · …
Flow prompts for all of these: `plans/flow-prompts-next-12.md`. Video 9 (nerve conduction) also takes N&M topic 8, nerve injury.

## Production (as fast as the pipeline allows)
- Claude scripts 2–3 videos ahead so the owner can record several in one sitting; the owner batches Flow clips, thumbnails and fact-checks.
- Every heavy step runs through the production queue (`tools/queue/jobs.txt`, `bash tools/queue/run.sh`): one job at a
  time, resumable, pushed to GitHub as it finishes, restarted hourly by a scheduled task.

## Posting (YouTube scheduled publishing, same time every day)
| Day | Post |
|---|---|
| Mon–Fri | Main video |
| Sat | Sub-course mock exam when one is ready (otherwise a community post) |
| Sun | Rest; schedule next week's uploads |
| Daily | About 3 Shorts |

Videos 2–3's per-video practice exams are already made: hold them back, or post them as bonus practice later. They are not part of the weekly rhythm.

## Production queue
| # | Video | Topics | Script | Flow clips | Voice | Edit |
|---|---|---|---|---|---|---|
| 1 | Foundations | 1–3 | done | done | done | delivered |
| 2 | Cell & membrane | 4–5 | done (owner fact-check pending) | done | done | main, 6 Shorts, practice exam delivered (exam reviewed) |
| 3 | Transport I: diffusion, Fick, channels & carriers | 6–7 | done (owner fact-check pending) | done | done | main delivered (15:38) · Shorts + exam in the queue |
| 4 | Transport II: pumps, secondary active, vesicles | 8, 9, 11 | done (Lecture v2; owner fact-check pending) | done | recorded | delivered |
| 5 | Water: osmosis, tonicity, cell volume | 10, 18 | done (Lecture v2; owner fact-check pending) | done | recorded 25 Dec, redos in; rendered 25 Dec with 3 Shorts, Spotify episode and captions | — |
| 6 | Biochemistry 1 · Bioenergetics I: free energy, ATP, redox | BCM 4: 1–3 | rewritten as a lecture 25 Dec (owner fact-check pending) | in `clips/` | **recorded 28 Dec** (77/77 lines) | main rendered 28 Dec (14:18) · Shorts on hold (owner) |
| 7 | Junctions, signalling, receptors, Nernst, resting potential (**first five-topic video**) | 12–16 | rewritten 28 Dec: 5 topics, one patient, 5 core points (owner fact-check pending) | in `clips/` | owner to record | new 2D-heavy edit, placeholder timings |
| 8 | Anatomy 1 · Terminology | ANA 1: 1–4 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 9 | On hold: topics 15–16 moved to video 7; topic 17 to be regrouped | 17 | to be rebuilt | in `clips/` | don't record yet | — |
| 10 | Nerve & Muscle 1: the action potential | N&M 2–4 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 11 | Biochemistry 2 · PDH and the Krebs cycle | BCM 4: 4–6 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 12 | Nerve & Muscle 2: nerve conduction, myelin, fibre types, injury | N&M 1, 5–8 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 13 | Anatomy 2 · Skin, skeleton, joints, muscles | ANA 1: 5–8 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 14 | Nerve & Muscle 3: the synapse | N&M 9–11 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 15 | Nerve & Muscle 4: neurotransmitters and the NMJ | N&M 12–14 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 16 | Biochemistry 3 · ETC and ATP synthase | BCM 4: 7–9 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |
| 17 | Nerve & Muscle 5: muscle contraction | N&M 15–17 | rewritten as a lecture 27 Dec (owner fact-check pending) | in `clips/` | owner to record | redo from the new script |

Flow prompts: `plans/flow-prompts-next-12.md`.
