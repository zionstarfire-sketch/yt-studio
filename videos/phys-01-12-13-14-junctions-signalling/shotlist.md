# Shot list: Video 6 · Junctions and signalling (topics 12–14)

> **25 Dec 2026:** the script is now one 14-section lecture, so the VO numbers below are from the old version. Clips and 3D are unchanged; what appears where is in `edit/scenes.js`.

All clips **16:9** (Cinema template). Paste each prompt in full. Name them `shot01.mp4`…`shot05.mp4` in one Drive folder (or upload to `clips/`).
Quality for shot 01, Fast for the rest. Read `guides/flow.md` first: every shot is self-contained, nothing needs to match between shots. If a shot fails its check twice, skip it and tell Claude.

Look line: *Soft lavender and dusty rose with pearl-white highlights, gentle diffused evening light, calm and quiet.*

**Shot 01 · Hands filling a cup from a cloudy stream** (Quality, hook: cholera). Check: only hands, the water looks slightly cloudy, no faces, no text.
```
Cinematic photorealistic footage, 16:9, slow push-in, shallow depth of field, no text, no labels. Close-up of two hands dipping a plain metal cup into a slow, slightly cloudy stream between muddy banks and lifting it out full, drops falling back into the water, reeds soft and out of focus behind. Only hands visible. Soft lavender and dusty rose with pearl-white highlights, gentle diffused evening light, calm and quiet. No text, no labels, no logos.
```

**Shot 02 · A cobblestone sheet of cells with glowing seams** (VO04: one layer of epithelium, sealed). Check: a single layer of tightly packed rounded cells, thin bright lines along the seams between them; no gaps, no creatures, no text.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow gliding camera low across the surface, shallow depth of field, no text, no labels. A single smooth sheet of tightly packed rounded cells fitted together like cobblestones, the thin seams between neighbouring cells glowing softly as if sealed, the surface gently rippling. Soft lavender and dusty rose with pearl-white highlights, gentle diffused evening light, calm and quiet. No text, no labels, no logos.
```

**Shot 03 · Tiny tunnels joining two cells** (VO08: gap junctions). Check: two cell surfaces pressed close, a cluster of small tube-like channels bridging the narrow gap, glowing particles passing through the tubes from one cell into the other; no text.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow orbiting camera, shallow depth of field, no text, no labels. Two smooth cell surfaces almost touching across a very narrow gap, a small cluster of short ring-shaped tubes bridges the gap between them, and tiny glowing particles stream through the tubes from one cell into the other. Soft lavender and dusty rose with pearl-white highlights, gentle diffused evening light, calm and quiet. No text, no labels, no logos.
```

**Shot 04 · One receptor, a signal multiplying inside** (VO14: amplification). Check: one protein in a membrane; a glowing molecule docks on the outside; inside, light spreads and multiplies into many sparks; no faces, no text.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow push-in, shallow depth of field, no text, no labels. A single protein set into a glistening cell membrane, a small glowing molecule drifts in and docks on its outer surface, and on the inner side a pulse of light spreads out and splits into more and more tiny sparks that fill the inside of the cell. Soft lavender and dusty rose with pearl-white highlights, gentle diffused evening light, calm and quiet. No text, no labels, no logos.
```

**Shot 05 · A radio mast broadcasting at dusk** (VO12: endocrine = a radio broadcast, analogy). Check: a real lattice mast on a hill, soft blinking light at the top, no writing, no people.
```
Cinematic photorealistic footage, 16:9, slow aerial orbit, shallow depth of field, no text, no labels. A tall steel lattice radio mast standing alone on a grassy hill at dusk, a small red light blinking at its top, faint mist drifting over the valley below and scattered house lights in the far distance. No people. Soft lavender and dusty rose with pearl-white highlights, gentle diffused evening light, calm and quiet. No text, no labels, no logos.
```

(The junctions themselves, the G-protein switch and the Gq pathway are drawn by Claude in 3D: Flow can't get that detail right.)

## Claude's 3D scenes (three.js)
- **A · Three junctions.** Two neighbouring epithelial cells; the camera visits a tight junction (claudin strands zipping near the top), a desmosome (two plaques, cadherin threads across, intermediate filaments fanning inside) and a gap junction (6 connexins → 1 connexon, 2 connexons → channel, ions passing). Used in VO04, VO05, VO07, VO08.
- **B · The G-protein switch.** Seven-pass receptor; α β γ with GDP; hormone binds → GDP swapped for GTP → α slides to adenylyl cyclase → cAMP multiplies → α's timer cuts GTP → off. Cholera variant: the timer is jammed and α stays lit. Used in VO18, VO23.
- **C · The Gq pathway.** Phospholipase C splits PIP2 into IP3 and DAG; IP3 drifts to the ER and calcium bursts out; DAG + calcium switch on PKC. Used in VO19.
