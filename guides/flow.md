# Google Flow: how we use it

Flow makes beautiful clips but **it doesn't keep things consistent between clips**: the same cell, organ or person comes out different every time, colours drift, counts are random, and it sometimes sneaks in fake text. So we design every video so consistency never matters.

## The 7 rules
1. **One shot = one self-contained idea.** No shot has to match another shot. Never prompt "the same cell as before", because Flow can't remember it.
2. **Precision lives in Claude's hand-drawn layer, not in Flow.** Labels, numbers, arrows, which way ions move, graphs and counts are all drawn by Claude on top. Flow only provides the real-looking "thing" and the mood.
3. **Paste the full prompt every time**, including the style line and the video's look line, exactly as written. Small wording changes = different-looking clips.
4. **Clips are on screen for only 3–6 seconds**, cut on motion with a whoosh or a drawn transition. Viewers don't have time to notice a mismatch. Claude also colour-grades all clips the same way.
5. **No recurring people or faces from Flow.** People only appear as anonymous, out of focus, from behind, or just hands. Theo is the only recurring character, and he always comes from your PNGs.
6. **When we really need continuity** (rare), use Flow's image-to-video / "frames to video" option if your plan has it: Claude exports the start frame as `start-shotNN.png` in the video folder, and you upload it as the first frame. Otherwise Claude renders that part in 3D.
7. **Check accuracy before uploading.** Each shot in `shotlist.md` has an *Accuracy check*. If the clip fails it, re-roll once; if it fails again, skip it and tell Claude, who will cover it with a diagram.

## Practical tips
- Flow usually gives you more than one result per prompt: download only the best.
- Use the **Fast** model for background B-roll and **Quality** only for the hook shot, to save credits.
- Look for **fake text, extra limbs, melting shapes and hard cuts** inside the clip; those are the usual giveaways.
- Name each download `shotNN.mp4` (shot01.mp4, shot02.mp4 …) and upload to the video's `clips/` folder.
- Claude copies good clips into `broll/` so we never pay for the same shot twice. Shots marked **♻ reusable** in a shot list are ones we expect to reuse many times.
- If a shot is marked **♻ in library** it already exists in `broll/`, so skip it.
