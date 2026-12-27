# Shot list: The synapse · chemical synapse, EPSPs and IPSPs, properties of synapses (Nerve & Muscle topics 9–11)

> **Out of date since 27 Dec 2026:** the script was rewritten as a lecture, so the VO numbers, chapters and in-video questions below belong to the old version. Claude redoes this file with the edit, once the recording is in.

All clips **16:9** (Cinema template). Paste each prompt in full. Name them `shot01.mp4`…`shot05.mp4` in one Drive folder (or upload to `clips/`).
Quality for shot 01, Fast for the rest. Read `guides/flow.md` first: every shot is self-contained, nothing has to match between shots. If a shot fails its check twice, skip it and tell Claude, who will cover it with a diagram or 3D.

Look line: *Midnight blue and teal-cyan bioluminescence, like a deep-sea glow, mysterious and calm.*
Also reuse video 4's shot 05 (a nerve ending releasing vesicles) if it came out well.

**Shot 01 · City light trails converging at night** (Quality, hook: many inputs, one decision (integration)). Check: a real city time-lapse, light streams flowing into one junction, no readable signs.
```
Cinematic photorealistic aerial time-lapse footage, 16:9, slow overhead drift, shallow depth of field, no text, no labels. At night, streams of car lights flow in from many streets and merge into one large junction, then leave along a single bright road. Midnight blue and teal-cyan bioluminescence, like a deep-sea glow, mysterious and calm. No text, no signs, no logos.
```

**Shot 02 · Particles crossing a narrow gap** (the synaptic cleft). Check: two smooth surfaces with a narrow gap, glowing particles drift across and dock on the far side.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow side-on tracking, shallow depth of field, no text, no labels. A rounded nerve ending sits across a narrow gap from the smooth surface of another cell, tiny glowing particles drift across the gap and settle into small cup-shaped docks on the far surface, which light up as they land. Midnight blue and teal-cyan bioluminescence, like a deep-sea glow, mysterious and calm. No text, no labels, no logos.
```

**Shot 03 · A gate opening as a molecule docks** (ionotropic receptor). Check: one ring-shaped protein in a membrane opens when a glowing molecule binds; beads flow through.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow orbiting camera, shallow depth of field, no text, no labels. A ring-shaped protein sits closed in a glistening membrane, a small glowing molecule docks on its top and the ring twists open, letting a stream of small bright beads pour through. Midnight blue and teal-cyan bioluminescence, like a deep-sea glow, mysterious and calm. No text, no labels, no logos.
```

**Shot 04 · Many branches touching one cell body** (convergence and summation). Check: one cell body covered with small knob-like endings from many fibres; sparks add up into one bright flash at its base.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow push-in, shallow depth of field, no text, no labels. A single nerve cell body is dotted with dozens of small knob-like endings arriving from many thin fibres, little sparks flicker at each knob and build up until a single bright flash shoots out from the base of the cell. Midnight blue and teal-cyan bioluminescence, like a deep-sea glow, mysterious and calm. No text, no labels, no logos.
```

**Shot 05 · Particles chopped and cleared from a gap** (ending the signal: enzymes and reuptake). Check: glowing particles in a gap being broken into smaller dim pieces and drawn back; no creatures.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow drifting camera, shallow depth of field, no text, no labels. In a narrow gap between two cell surfaces, small glowing particles are split into dimmer fragments by drifting rounded proteins, and the fragments are drawn back into the surface they came from until the gap is dark again. Midnight blue and teal-cyan bioluminescence, like a deep-sea glow, mysterious and calm. No text, no labels, no logos.
```

---

## Claude's three.js 3D scenes (no Flow needed)
Colours match the look line (midnight blue background, teal-cyan glow); ONE yellow accent `#FFD45C` for the thing the voice is naming. Labels are added in the hand-drawn layer, not in 3D.

- **A · The presynaptic terminal, release step by step (~15 s + 6 s toxin variant + 3 s trap frame).** A cut-away bouton (rounded terminal, membrane as a translucent shell) facing a postsynaptic membrane slab across a cleft; 5–6 vesicles (spheres, ~40 nm scale, i.e. vesicle diameter ≈ 1.5–2 × cleft width) packed with glowing transmitter dots, 2 of them docked at the active zone next to a cluster of 3 calcium channels. 0–3 s: a bright ring (the action potential) travels down the axon into the terminal. 3–6 s: calcium channels open (pore dilates), calcium beads (yellow) stream in only at the active zone. 6–8 s: calcium binds a small sensor knob (synaptotagmin) on the docked vesicle. 8–12 s: SNARE zipper: one helix from the vesicle (synaptobrevin) and three from the membrane (one syntaxin + two from SNAP-25) twist into a 4-helix bundle from the far end towards the membranes, pulling them together. 12–15 s: fusion pore opens, the vesicle flattens into the membrane, transmitter dots spread across the cleft (cleft ≈ 20–30 nm; vesicle must fuse, not "pop" or burst) and land on receptors on the far side. **Toxin variant (VO07, 6 s):** a pair of scissors snips the vesicle helix (synaptobrevin) before zipping; the vesicle stays docked, calcium still enters, nothing is released. **Trap frame (VO11, 3 s):** action potential arrives, calcium channels stay shut (blocked, greyed), vesicles stay put. Scientifically exact: calcium enters at the active zone; SNARE stoichiometry 1 synaptobrevin + 1 syntaxin + SNAP-25 (2 helices); calcium triggers fusion via synaptotagmin; diffusion across the cleft. Used in VO05, VO06, VO07, VO11.
- **B · Ionotropic vs metabotropic, side by side (~12 s).** Split screen, same membrane slab. Left: a pentameric channel (5 subunits in a ring). 0–1 s transmitter binds two sites at the top; 1–2 s the ring twists open and ion beads pour through; closes at 4 s. A clock icon area above it (label added in 2D: "≈ 1 ms"). Right: a seven-pass receptor (7 helices weaving through the membrane) with a 3-part G protein (alpha, beta, gamma) underneath; 0–2 s transmitter binds; 2–4 s alpha releases GDP and takes GTP (colour change), detaches; 4–8 s alpha drifts along the inside of the membrane to a separate channel; 8–9 s that channel opens; stays open to 12 s (longer than the left). Scientifically exact: on the left the receptor IS the channel; on the right the receptor and the channel are separate proteins. Used in VO08.
- **C · The integrating neuron (~32 s).** A motor-neuron-like cell: soma, 5 branching dendrites, a cone-shaped axon hillock and the start of the axon. ~20 synaptic knobs: teal (excitatory) on dendrites and soma, 4 dim violet-grey (inhibitory) on the soma near the hillock. A thin meter at the hillock with a yellow threshold line. 0–4 s: one distant dendritic knob fires, a teal glow spreads toward the soma and shrinks on the way (decremental), the meter barely moves. 4–9 s: a knob near the soma fires 3 times fast; glows stack, the meter climbs in steps but falls back below the line (temporal summation, label later). 9–14 s: 5 knobs fire together; the meter crosses the line → a bright ring leaves down the axon (spatial summation, fire). 14–20 s: same 5 knobs + 2 inhibitory knobs fire; dark dips cancel part of it, meter stays below the line, no ring. 20–32 s (presynaptic inhibition): a small knob arrives on the axon terminal of ONE excitatory input; that terminal's glow dims, the other inputs stay bright; the meter rises less. Scientifically exact: EPSPs fade with distance; the trigger is at the hillock, not the soma; graded glows add up, the ring (action potential) is all-or-none, always the same size. Used in VO15, VO17.
- Optional reuse: the junctions-and-signalling video's 3D A gap-junction tunnel (connexons) as a 3-s inset in VO10.

## Claude's 2D diagrams (Notebook, hand-drawn layer)
- **The live EPSP/IPSP graph** (signature): axes first (mV up, ms along), rest −70 line, dashed yellow threshold −55; an EPSP bump drawn on (rise, ~15 ms decay), then an IPSP dip (VO13–VO14); reused for temporal and spatial summation and the worked example (VO16: steps 1–5, "illustrative values"), the shunting-inhibition mini graph (VO18) and checkpoint 2 (VO19).
- Synapse labels on Flow 02: presynaptic terminal · cleft 20–30 nm · postsynaptic membrane; note-in-a-bottle doodle (analogy) (VO04).
- Calcium card "Ca²⁺ out ≈ 10,000 × in", "No Ca²⁺, no release", what-if card Ca²⁺ ↓ / Mg²⁺ ↑ (VO05).
- SNARE sketch "V = VAMP (vesicle) · S = syntaxin, SNAP-25 (surface)", zip doodle (VO06).
- Tetanus case card + chain; botulinum card; "brakes vs accelerator" (VO07).
- K.compare ionotropic | metabotropic; "I Get Kinda Nervous" callback (VO08).
- DUE removal diagram on the synapse sketch; SSRI and AChE what-if cards (VO09).
- K.compare electrical | chemical synapse (VO10).
- Bathtub doodle (taps = EPSPs, drain = IPSPs, rim = threshold) (VO15).
- Postsynaptic vs presynaptic inhibition side-by-side sketch + chain (VO17).
- One-way arrows (VO20); release chain with stopwatches + knee-jerk reflex arc (VO21).
- Three bar traces: facilitation, post-tetanic potentiation, fatigue (VO22, VO27).
- Excitability scale acidosis ↔ alkalosis; hypoxia card; tetanus vs strychnine two-column card (VO23).
- Convergence and divergence arrows (VO24).
- K.trap pages (VO11, VO18, VO25), K.mcq pages (VO12, VO19, VO27), viva card (VO26), recap page (VO28).
