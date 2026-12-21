# Release strategy (owner's decision, 21 Dec 2026)

**Blitz the production, schedule the posting.** Never 2+ main videos a day: that is the "inauthentic /
mass-produced" pattern the monetisation review looks for, it squeezes the owner's MBBS fact-check, and it splits
each video's early audience.

## Production (as fast as the pipeline allows)
- Finish all 7 General & Cell Physiology videos before steady posting starts; then keep a **3–4 week stock**.
- Claude scripts ahead; the owner batches Flow clips (one session per 3 videos), thumbnails and fact-checks.
- Every heavy step runs through the production queue (`tools/queue/jobs.txt`, `bash tools/queue/run.sh`): one job at a
  time, resumable, voice pushed to GitHub as it finishes, restarted hourly by a scheduled task. Shorts and the mock
  exam are built straight after each main video.

## Posting (YouTube scheduled publishing, same time every day)
| Day | Post |
|---|---|
| Mon | Main video |
| Tue | Its mock exam (practice mode) |
| Wed | Main video |
| Thu | Its mock exam |
| Fri | Main video |
| Sat | Its mock exam |
| Daily | 2–3 Shorts (6 per main video) |

Upload the week on Sunday, all scheduled. Raise to 4–5 main videos a week only once the channel has real
viewers and the stock stays above 3 weeks.

## Production queue
| # | Video | Topics | Script | Flow clips | Voice | Edit |
|---|---|---|---|---|---|---|
| 1 | Foundations | 1–3 | done | done | done | delivered |
| 2 | Cell & membrane | 4–5 | done (owner fact-check pending) | done | done | main, 6 Shorts, practice exam delivered (exam reviewed) |
| 3 | Transport I: diffusion, Fick, channels & carriers | 6–7 | done (owner fact-check pending) | done | done | main delivered (15:38) · Shorts + exam in the queue |
| 4 | Transport II: pumps, secondary active, vesicles | 8, 9, 11 | — | done | — | — |
| 5 | Water: osmosis, tonicity, cell volume | 10, 18 | — | done | — | — |
| 6 | Junctions and signalling | 12–14 | — | — | — | — |
| 7 | Membrane potentials | 15–17 | — | — | — | — |
