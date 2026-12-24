# Where we stopped (24 Dec 2026)

## Done
- Video 4 · Transport II: owner re-recorded it on the /record teleprompter page (128 line files); voice aligned, main v3 (19:54) and Short 3 rendered and delivered; Shorts 1–2 delivered. Description chapters filled (`tools/chapters.py`), titles/description pasted to the owner.
- Upgrades built: teleprompter page (`web/app/record`, videos numbered Video 4, 5, … via `web/content/record-order.txt`; export = "Prepare zip" then "Save zip", optional parts; Chrome can't share .zip), align.py (per-line files, large-v3-turbo, RNNoise), faster renderer (frame reuse), Drive workflow (`plans/drive.md`), Canva A/B/C thumbnails rule (CLAUDE.md), analytics (`plans/analytics.md`), environment setup script saved on the yt-studio environment.
- Web app is live on Cloudflare Pages at yt-studio-8fo.pages.dev (production branch `claude/hopeful-franklin-dkt2wy`, root `web`).

## Next
1. Next recording: Video 5 · Water (owner records on /record, uploads the zip to Drive "Voice overs"). Then: unzip into `videos/<f>/voice/raw/lines/`, `python3 tools/tts/align.py videos/<f>`, `node tools/check.js`, queue main + Short 3, `python3 tools/chapters.py videos/<f> renders/<f>-main/timeline.json`.
2. Owner will rename the site (new Pages project or custom domain): don't fill app links until then; then set `plans/promo.json` site, run `python3 tools/promo/links.py`, then KV `PROMO` + `STATS_KEY` setup.
3. Update the V4 upload package Doc in Drive "Ready to upload" (still has 0:00 chapters) if the owner wants.
4. Add the new PubMed fact-check sources to Water and Junctions end screens/descriptions.
5. Waiting on the owner: Theo scrubs-only poses (Shorts/main still show lab coat), PDH rice Flow clip (PDH shot 05, PDH Short 2 + main), bank review before the General & Cell Physiology mock exam.
6. Offer to copy the work onto `main` still needs the owner's explicit OK.
