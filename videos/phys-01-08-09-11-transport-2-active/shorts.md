# Shorts: Membrane Transport II

Three vertical Shorts (1080×1920, under 60 s). #1 and #2 are voiced now in the standard Kokoro voice B (`python3 tools/tts/voice.py videos/phys-01-08-09-11-transport-2-active/shorts/sN`) and built from this video's Flow clips and 3D: `bash tools/build-shorts.sh videos/phys-01-08-09-11-transport-2-active renders/<id>-shorts 1 2` (scripts in `shorts/sN/script.md`). #3 is cut from the owner's recorded main video after recording. Titles, hooks, captions and hashtags: `hooks-and-captions.md`. Each Short links the long video with YouTube's "Related video".

| # | Short (search title) | Type | Voice | Source | Ending |
|---|---|---|---|---|---|
| 1 | How Digoxin Works (Sodium-Potassium Pump) | explainer | AI voice B (build now) | `shorts/s1/script.md` · Flow 02, 3D A, digoxin K.chain | "Full video on the channel." |
| 2 | Why Oral Rehydration Solution Has Sugar | 3-second quiz | AI voice B (build now) | `shorts/s2/script.md` · Flow 03, 3D B | "Follow for more exam questions." |
| 3 | Phagocytosis vs Pinocytosis vs Receptor-Mediated Endocytosis | cut | owner's recording | **VO18** (≈ 45 s: eat, drink, order + Flow 04 white cell engulfing bacteria), optionally the last two lines of VO19 skipped; build after `voice/vo18.mp3` exists | add end card "Full video on the channel" |

**Why VO18 for #3:** it is self-contained (no callbacks to earlier parts), has the strongest visual (Flow 04), carries its own mnemonic, and targets the endocytosis search phrase that the main title doesn't use. Trim the first line ("Part three. Vesicles.") so the hook is "A bacterium is far too big for any channel or carrier."

**Posting order:** 2, 1, 3, one a day after the main video (2 first: the clinical/curiosity door reaches the widest audience).
