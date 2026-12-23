# Shorts: Bioenergetics I

Three vertical Shorts (1080×1920, under 60 s). #1 and #2 are voiced now in the standard Kokoro voice B (`python3 tools/tts/voice.py videos/bcm-04-01-03-bioenergetics-1/shorts/sN`) and built from this video's Flow clips and 3D: `bash tools/build-shorts.sh videos/bcm-04-01-03-bioenergetics-1 renders/<id>-shorts 1 2` (scripts in `shorts/sN/script.md`). #3 is cut from the owner's recorded main video after recording. Titles, hooks, captions and hashtags: `hooks-and-captions.md`. Each Short links the long video with YouTube's "Related video".

| # | Short (search title) | Type | Voice | Source | Ending |
|---|---|---|---|---|---|
| 1 | Why Does ATP Hydrolysis Release Energy? (The "High-Energy Bond" Myth) | explainer | AI voice B (build now) | `shorts/s1/script.md` · 3D A (ATP, 30–45 s: water attacks γ-phosphate, charges relax, hydration shell), K.trap card, "crowded → calmer + wetter" mnemonic | "Full video on the channel." |
| 2 | Creatine Phosphate: The First 10 Seconds of a Sprint | 3-second quiz | AI voice B (build now) | `shorts/s2/script.md` · Flow 04 (sprinter), creatine kinase K.chain, sprint timeline bar, CK / creatinine lab cards | "Follow for more exam questions." |
| 3 | NAD vs NADP vs FAD: Electron Carriers Explained | cut | owner's recording | **VO22** trimmed (≈ 55 s): 3D B (NAD⁺ → NADH, FAD inset), van doodles, vitamin and pellagra cards; build after `voice/vo22.mp3` exists | add end card "Full video on the channel" |

**Why VO22 for #3:** it targets the "NAD vs FAD / NADH vs NADPH" search phrase that the main title doesn't use, it has the strongest visual (3D B), it carries its own mnemonics (P = production, N for Niacin, F for Flavin) and a clinical hook (pellagra). Cut three lines: "Now the vans." (so it opens on "NAD plus is the empty van"), "NAD drives freely between enzymes…" and "In your exam, write…". That leaves ≈ 55 s on the estimated timings (the full section is ≈ 72 s); if the owner's real take runs over 58 s, also drop the pellagra line. The van analogy explains itself in the first sentence, so no callback is needed.

**Posting order:** 2, 1, 3, one a day after the main video (2 first: the sprint and creatinine door reaches nursing and sports-science viewers too).
