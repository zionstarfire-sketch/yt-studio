# Shot list: Nerve conduction · neurons and glia, how the impulse travels, myelin and saltatory conduction, nerve fibre types, nerve injury (Nerve & Muscle topics 1, 5, 6, 7, 8)

> **Out of date since 27 Dec 2026:** the script was rewritten as a lecture, so the VO numbers, chapters and in-video questions below belong to the old version. Claude redoes this file with the edit, once the recording is in.

All clips **16:9** (Cinema template). Paste each prompt in full. Name them `shot01.mp4`…`shot05.mp4` in one Drive folder (or upload to `clips/`).
Quality for shot 01, Fast for the rest. Read `guides/flow.md` first: every shot is self-contained, nothing has to match between shots. If a shot fails its check twice, skip it and tell Claude, who will cover it with a diagram or 3D.

Look line: *Deep forest green and moss tones with dappled golden-green light, calm and alive.*

**Shot 01 · A glowing signal racing along a nerve fibre** (Quality, hook). Check: one long smooth fibre, a pulse of light jumping forward in steps along it; no text, no brain-like blob.
```
Cinematic photorealistic 3D microscopic world, 16:9, fast tracking shot along the length of the subject, shallow depth of field, no text, no labels. A long smooth nerve fibre wrapped in glossy pale sleeves with small regular gaps between them stretches into the distance, and a bright pulse of light leaps from gap to gap down the fibre in quick even jumps. Deep forest green and moss tones with dappled golden-green light, calm and alive. No text, no labels, no logos.
```

**Shot 02 · A neuron in the dark** (structure: branches, cell body, long axon). Check: one star-shaped cell body with many short branches and one long tail; nothing else in frame.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow orbit around the subject, shallow depth of field, no text, no labels. A single nerve cell floats in dark fluid: a rounded cell body with many fine branching arms on one side and one long thin tail stretching away on the other, faint sparks of light flickering along the branches. Deep forest green and moss tones with dappled golden-green light, calm and alive. No text, no labels, no logos.
```

**Shot 03 · Testing the sole of a foot with a thin filament** (diabetic neuropathy hits nerve fibres: why fibre types matter). Check: only a bare foot and a gloved hand pressing a thin nylon filament until it bends; no face, no text.
```
Cinematic photorealistic footage, 16:9, slow close-up, shallow depth of field, no text, no labels. In a bright clean clinic, a gloved hand presses the tip of a thin flexible nylon filament against the sole of a bare foot until the filament bends into a gentle curve, then lifts it away. Only the foot and the gloved hand are visible. Deep forest green and moss tones with dappled golden-green light, calm and alive. No text, no labels, no logos.
```

**Shot 04 · A foot "falling asleep"** (pressure blocks the big fibres first). Check: a bare foot and lower leg only, person sitting cross-legged on a wooden floor, slowly flexing the toes; no face.
```
Cinematic photorealistic footage, 16:9, slow push-in, shallow depth of field, no text, no labels. A person sitting cross-legged on a wooden floor, seen only from the knees down, slowly stretches out one bare foot and gently flexes and wiggles the toes as if pins and needles are fading. No face visible. Deep forest green and moss tones with dappled golden-green light, calm and alive. No text, no labels, no logos.
```

**Shot 05 · A cable bundle cut in cross-section** (a nerve = many fibres of different sizes). Check: a cut bundle showing many round strands of different thicknesses, some with thick shiny coats; no text on any sheath.
```
Cinematic photorealistic macro footage, 16:9, slow push-in on the cut face, shallow depth of field, no text, no labels. The freshly cut end of a soft round bundle made of many smaller round strands of different thicknesses, the larger strands wrapped in thick glossy pale coats and the smallest ones bare, lit gently from the side. Deep forest green and moss tones with dappled golden-green light, calm and alive. No text, no labels, no logos.
```
♻ Shots 01 and 02 are reusable for later neuro videos.


**Where each clip is used:** 01 hook (VO01) · 02 neuron (VO04) · 03 monofilament (VO21) · 04 foot asleep (VO21) · 05 cut bundle (VO19).

---

## Claude's three.js 3D scenes (no Flow needed)
- **A · Local circuit currents on a bare axon (≈ 40 s; VO08 0–25 s, VO10 25–40 s).** Translucent unmyelinated axon (cylinder, length ≈ 12 units, diameter 1 unit) in dark fluid. Active zone (2 units) glows yellow, "+" inside / "−" outside sprites. Current = streams of small white particles: forward inside the axon, outward across the membrane 1–3 units ahead (count fades exponentially with distance), back outside to the active zone, closing the loop. The patch ahead reaches threshold and lights; the zone advances at a constant ≈ 1 unit/s; the patch behind turns grey for ≈ 2 s ("refractory") and does not re-fire. Second take: diameter doubled, wider/denser internal stream, outward crossings reach further, zone moves ≈ 1.4× faster (√d). Exact: inward current at the active zone, outward ahead; continuous conduction (no jumping); refractory behind.
- **B · Myelinated axon, saltatory conduction, demyelination (≈ 55 s; VO13 0–15 s, VO14 15–35 s, VO15 35–55 s, still frame in VO17).** Same axon wrapped in glossy pale internode sleeves with narrow bare nodes; Na⁺ channels as yellow dots densely packed at nodes, almost none under myelin; tag "not to scale: internode ≈ 1 mm, node ≈ 1 µm". Particles run forward under the myelin with almost no leak, cross out only at the next node, which flashes and fires; internodes glow faintly (passive, not dark). Split-screen race (8 s) vs a bare axon of the same diameter: myelinated wins by ≈ 10× on screen, label "5–50× faster". Demyelination: two sleeves dissolve (2 s), particles leak through the bare stretch, next node fires dimmer and 1.5 s late; second run it fails ("conduction block").
- **C · Nerve injury and regeneration (≈ 40 s; VO25 0–30 s, VO26 30–40 s).** One peripheral axon with Schwann cells inside a transparent endoneurial tube. Cut through the axon only; day counter 0 → 14 in 6 s: distal axon fragments, myelin breaks into ovoids, round macrophages engulf debris, Schwann cells line up in a column (bands of Büngner); proximal stump sprouts, a growth cone enters the tube and advances (counter "≈ 1 mm/day"). Ends with three side-by-side states (6 s): neurapraxia (axon intact, one damaged myelin patch, signal stops there), axonotmesis (axon cut, tube intact), neurotmesis (whole nerve cut, tube ends apart, sprouts misdirected). Exact: degeneration only distal; cell body intact; regrowth from the proximal stump guided by Schwann cells.

## Claude's 2D diagrams (Notebook, hand-drawn layer)
- Neuron map building left to right (dendrites → soma → axon hillock → axon → terminals) + three shapes: multipolar (motor neuron), bipolar (retina), pseudounipolar (DRG). VO04.
- Glia page: five doodles, K.mnemonic "Some Old Men Eat Apples", K.compare oligodendrocyte (octopus) vs Schwann (single), last row (MS / GBS) fills in at VO15. VO05, VO15.
- Trap doodle: one Schwann cell holding 4 unmyelinated axons vs one wrapping a single axon. VO06.
- Leaky hose → leaky-cable circuit (ri, rm, cm); voltage-vs-distance curve with 37 % line (λ) and voltage-vs-time curve with 63 % line (τ) drawn on. VO09; myelin version (tape, ↑ rm, ↓ cm) VO13; recap.
- Lab vs body: axon stimulated in the middle, arrows both ways; grey refractory blocks. VO10. Squid doodle.
- MS and GBS case cards. VO15.
- Fibre-type table filling row by row (Aα, Aβ, Aγ, Aδ, B, C: myelin, diameter, speed, job) + Lloyd–Hunt column (Ia, Ib, II, III, IV); K.mnemonic "Action · Brush · Gauge · Dagger · Before · Crawl"; toe timeline "sharp = Aδ · ache = C". VO19–VO20.
- Susceptibility arrows (pressure → A, hypoxia → B, local anaesthetic → C/Aδ) + K.mnemonic "Pressure picks the plump · Anaesthetic likes the little · Hypoxia hits B"; stocking outline on a foot. VO21.
- K.worked nerve conduction study: arm, stimulation at wrist and elbow, two CMAP traces (3.5 ms, 7.5 ms), 240 mm ÷ 4.0 ms = 60 m/s; 8 ms → 30 m/s. VO22.
- Seddon table + K.mnemonic "Pause · Axon · Total" + mini K.worked 250 mm ÷ 1 mm/day. VO26.
- K.recall, five K.trap and five K.mcq cards, viva card (VO18), recap page, end screen.
