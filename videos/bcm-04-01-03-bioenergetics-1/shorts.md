# Shorts: Bioenergetics I

Three vertical Shorts (1080×1920, under 60 s). #1 and #2 are voiced now in the standard Kokoro voice B (`python3 tools/tts/voice.py videos/bcm-04-01-03-bioenergetics-1/shorts/sN`) and built from this video's Flow clips and 3D: `bash tools/build-shorts.sh videos/bcm-04-01-03-bioenergetics-1 renders/<id>-shorts 1 2` (scripts in `shorts/sN/script.md`). #3 is cut from the owner's recorded main video after recording. Titles, hooks, captions and hashtags: `hooks-and-captions.md`. Each Short links the long video with YouTube's "Related video".

| # | Short (search title) | Type | Voice | Source | Ending |
|---|---|---|---|---|---|
| 1 | Why Does ATP Hydrolysis Release Energy? (The "High-Energy Bond" Myth) | explainer | AI voice B (build now) | `shorts/s1/script.md` · 3D A (ATP, 30–45 s: water attacks γ-phosphate, charges relax, hydration shell), K.trap card, "crowded → calmer + wetter" mnemonic | "Full video on the channel." |
| 2 | Creatine Phosphate: The First 10 Seconds of a Sprint | 3-second quiz | AI voice B (build now) | `shorts/s2/script.md` · Flow 04 (sprinter), creatine kinase K.chain, sprint timeline bar, CK / creatinine lab cards | "Follow for more exam questions." |
| 3 | NAD and NADH Explained: The Electron Taxi | cut | owner's recording | **VO09** (≈ 55 s) from "The main carrier is called NAD": taxi drawing, 3D B, pellagra; build after `voice/vo09.mp3` exists | add end card "Full video on the channel" |

**Why VO09 for #3:** the taxi explains itself with no setup, it targets the "NAD / NADH" search phrase, and it ends on a clinical payoff (pellagra). Leave out the FAD line, the dehydrogenase line and "And look at what hasn't happened…" to stay under 58 s.

**Posting order:** 2, 1, 3, one a day after the main video (2 first: the sprint and creatinine door reaches nursing and sports-science viewers too).
