# Weekly analytics review (K)

Every Sunday the owner exports from YouTube Studio and drops the files in `analytics/YYYY-MM-DD/` (GitHub upload or the Drive "Ready to upload (from Claude)" folder). Claude reads them and writes `analytics/YYYY-MM-DD/review.md`.

## What to export (2 minutes, phone or laptop)
YouTube Studio → **Analytics → Advanced mode** → set the period to **Last 7 days** → top-right **Export current view → Comma-separated values (.csv)**. Do it for these tabs:
1. **Content** (per-video table): views, impressions, impressions CTR, average view duration, average % viewed, subscribers.
2. **Traffic source**: Browse, Suggested, YouTube search, Shorts feed, External.
3. **Traffic source → YouTube search → search terms** (the phrases people typed).
4. **Shorts**: views, engaged views, viewed vs swiped away.
Also a screenshot of the **retention graph** of the newest long video (Analytics of that video → Engagement → "Key moments for audience retention").
Never send passwords or a Studio login: exports only.

## What Claude checks each week
| Question | Metric | Changes it drives |
|---|---|---|
| Is YouTube showing the videos? | impressions per video, first 7 days | low → titles/search phrases, Shorts linking |
| Do people click? | impressions CTR (aim 4–8 %) | low → thumbnail Test & Compare variants |
| Do they stay? | avg % viewed, retention dips | dips → script fixes (hook, pace, part length) for the next scripts |
| Which topics win? | views + watch time per topic cohort | which sub-courses to do sooner |
| Which searches bring them? | search terms | titles, chapters and Short titles ("search doors") |
| Do Shorts feed the long videos? | Shorts "related video" clicks, subs from Shorts | Short hooks |

Compare equal complete windows (this 7 days vs last 7 days), Shorts and long videos separately, and note upload count before blaming a video. A new video needs ~7 days before judging it.

## Output (`review.md`)
KPI table with changes, the 2–3 strongest drivers, and **two concrete actions** (e.g. "swap thumbnail B in on video 3", "next script: hook must show the clinical case in the first 5 s"). Actions that change the house style go into `guides/script-style.md`.
