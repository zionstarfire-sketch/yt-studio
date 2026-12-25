# Shot list: Bioenergetics I · free energy and coupled reactions, ATP and high-energy compounds, biological oxidation and redox (Biochemistry 4, topics 1–3)

> **25 Dec 2026:** the script is now one 13-section lecture, so the VO numbers and the cash/van doodles below are from the old version. The clips and 3D are unchanged; what appears where is in `edit/scenes.js`.

All clips **16:9** (Cinema template). Paste each prompt in full. Name them `shot01.mp4`…`shot05.mp4` in one Drive folder (`P03-BCM1`) or upload to `clips/`.
Quality for shot 01, Fast for the rest. Read `guides/flow.md` first: every shot is self-contained, nothing has to match between shots. If a shot fails its check twice, skip it and tell Claude, who will cover it with a diagram or 3D.

Flow shots copied exactly from `plans/flow-prompts-next-12.md`, section "3 · Biochemistry 1 · Bioenergetics I":

Look line: *Warm copper and ember-orange glow against deep charcoal shadows, like a furnace at night.*

**Shot 01 · A match flaring in slow motion** (Quality, hook: energy released all at once vs the cell's controlled release). Check: one match head igniting in slow motion, no hands needed, no text on the matchbox.
```
Cinematic photorealistic macro footage, 16:9, extreme slow motion, locked-off camera, shallow depth of field, no text, no labels. The head of a single wooden match bursts into flame, sparks and a curl of smoke rising, the flame steadying into a calm teardrop. Warm copper and ember-orange glow against deep charcoal shadows, like a furnace at night. No text, no labels, no logos.
```

**Shot 02 · A waterfall feeding a water wheel** (coupling: a downhill reaction drives an uphill one). Check: an old wooden water wheel turning under falling water; no buildings with signs.
```
Cinematic photorealistic footage, 16:9, slow gliding camera, shallow depth of field, no text, no labels. A small waterfall pours onto an old wooden water wheel beside a stone wall, the wheel turning steadily, spray catching the light. Warm copper and ember-orange glow against deep charcoal shadows, like a furnace at night. No text, no signs, no logos.
```

**Shot 03 · Mitochondria glowing inside a cell** (where most ATP is made). Check: bean-shaped organelles with folded inner ridges drifting in a cell; no labels, no faces in shapes.
```
Cinematic photorealistic 3D microscopic world, 16:9, slow push-in, shallow depth of field, no text, no labels. Inside a living cell, several bean-shaped organelles with folded inner ridges drift gently through glowing fluid, faint pulses of warm light rippling across their surfaces. Warm copper and ember-orange glow against deep charcoal shadows, like a furnace at night. No text, no labels, no logos.
```

**Shot 04 · A sprinter exploding off the blocks** (creatine phosphate: the first seconds of fuel). Check: one runner seen from behind or below the waist, out of focus face or no face, no numbers or logos on clothing.
```
Cinematic photorealistic sports footage, 16:9, slow motion, low tracking camera, shallow depth of field, no text, no labels. A sprinter seen from behind and below the waist explodes off the starting blocks on an empty running track, legs driving hard, dust lifting from the track. Plain clothing with no numbers. Warm copper and ember-orange glow against deep charcoal shadows, like a furnace at night. No text, no logos, no numbers.
```

**Shot 05 · Iron rusting in time-lapse** (oxidation: losing electrons). Check: a plain iron bolt or nail slowly turning orange-brown; no text or brand stamps.
```
Cinematic photorealistic time-lapse macro footage, 16:9, locked-off camera, shallow depth of field, no text, no labels. A plain grey iron bolt resting on a damp stone slowly blooms with orange-brown rust spreading across its surface, tiny droplets of water glinting. Warm copper and ember-orange glow against deep charcoal shadows, like a furnace at night. No text, no stamps, no logos.
```

Claude draws in 3D/2D (Flow gets these wrong): the ATP molecule and its phosphate bonds, the ΔG energy-hill diagram, NAD⁺/NADH carrying electrons, the redox "electron staircase".

Where each clip is used: 01 VO01 (hook) · 02 VO04, VO07 (the waterfall and the water wheel = coupling) · 03 VO11, VO20 (mitochondria) · 04 VO16 (sprinter, creatine phosphate) · 05 VO20 (rusting bolt = oxidation).

---

## Claude's three.js 3D scenes (no Flow needed)
Same warm copper / ember-orange on charcoal palette as the look line; labels are added by the hand-drawn layer, not baked into the 3D.

- **A · The ATP molecule and its hydrolysis (≈ 45 s; VO12, VO13).** Ball-and-stick ATP. 0–6 s adenine (purine: fused 6- and 5-membered rings) fades in; 6–10 s ribose (5-membered furanose ring) joins at adenine N9 → ribose C1′; 10–20 s three tetrahedral phosphates attach in a chain to ribose C5′ one at a time, α (next to ribose), β, γ; bonds highlighted in turn: ribose–O–Pα (phosphoester, white), Pα–O–Pβ and Pβ–O–Pγ (phosphoanhydride, yellow). 20–26 s four small red "−" charge glows appear on the terminal oxygens of the tail (ATP⁴⁻ at pH 7) and jitter/push apart; 26–30 s a Mg²⁺ sphere settles between β and γ. 30–40 s a water molecule approaches Pγ, the Pβ–O–Pγ bond breaks, Pᵢ (HPO₄²⁻) drifts away from ADP; the charge glows spread out and calm (resonance) and a shell of small water molecules gathers around both products (hydration). 40–45 s reverse ("recharge"): Pᵢ rejoins ADP with a warm pulse labelled later as "energy from food". Exact: three phosphates, two anhydride bonds, one ester bond; it is the γ (terminal) phosphate that leaves; adenine is attached to C1′ and the phosphates to C5′.
- **B · NAD⁺ → NADH, with an FAD inset (≈ 35 s; VO22).** 0–8 s the nicotinamide ring of NAD⁺ (pyridine ring with a carboxamide group; the rest of the dinucleotide shown dim) with a glowing "+" on the ring nitrogen. 8–18 s a hydride (one H sphere carrying two small yellow electron dots) arrives and bonds to C4, the ring carbon opposite (para to) the nitrogen; the "+" fades and the ring loses its aromatic glow → NADH. 12–18 s simultaneously a lone proton (bare small sphere, "H⁺") detaches from the substrate side and drifts off into the water. 18–25 s NADH drifts away freely (not tethered: it's a loose co-substrate). 25–35 s inset: the flat three-ring isoalloxazine of FAD sitting in a protein pocket (enzyme surface stays attached) takes two H atoms at N1 and N5 → FADH₂. Exact: NAD⁺ takes 2e⁻ + 1 H⁺ as hydride at C4; the second H⁺ goes to solution; FAD takes 2e⁻ + 2 H⁺ and stays bound.
- **C · The electron staircase (≈ 25 s; VO24, reused at the recap).** A staircase seen at three-quarter view, the vertical axis = E°′ with MORE NEGATIVE at the TOP. Top step labelled later "NAD⁺/NADH −0.32 V", bottom step "O₂/H₂O +0.82 V", about six unlabelled steps between (do not label intermediates; that's the ETC video). 0–5 s camera reveals the stairs; 5–20 s a pair of glowing electron dots steps down one step at a time (~2 s per step), each step giving off a small warm flash (energy released); 20–25 s at the bottom the pair joins one oxygen atom (half of an O₂ molecule) plus two H⁺ and a water molecule forms (½ O₂ + 2e⁻ + 2H⁺ → H₂O). Total drop proportional to 1.14 V.

## Claude's 2D diagrams (Notebook, hand-drawn, built up in sync with the voice)
- **Signature energy diagram** (VO04 → VO05 → VO09 → VO13 → VO24 → recap): free-energy axis, reactants high, products low, ΔG arrow; splits into exergonic/endergonic panels; gets an activation-energy hump with a lower "enzyme" hump (ΔG unchanged); gets an "ATP → ADP" step; becomes the electron staircase.
- **Tenfold table** (VO06): ΔG°′ = −RT ln K′eq, RT ≈ 2.48 kJ/mol, ≈ 5.7 kJ/mol per tenfold; K′eq 10 / 1 / 0.1 → −5.7 / 0 / +5.7; ΔG = ΔG°′ + RT ln Q with "remove products" arrow.
- **Coupling sum** (VO07–VO08, K.worked): +13.8 and −30.5 → −16.7 kJ/mol, hexokinase card; waterfall/wheel labels over Flow 02.
- **Money icons** (VO11): savings = fat, glycogen · cash = ATP · spending = contraction, pumps, building.
- **ATP–ADP cycle** (VO14, K.chain loop) + ATP → AMP + PPᵢ → 2 Pᵢ line.
- **High-energy ladder** (VO15, VO18): PEP −61.9 · 1,3-BPG −49.3 · creatine-P −43.0 · acetyl-CoA −31.4 · ATP −30.5 (yellow box) · G6P −13.8; arrows for substrate-level phosphorylation; mnemonic "Pretty Big Cash Tips".
- **Sprint timeline** (VO16): stored ATP ≈ 3 s · + creatine phosphate ≈ 8–10 s · then glycolysis → aerobic; CK and creatinine lab cards.
- **OIL RIG pair diagram** (VO21, VO26): donor → 2e⁻ → acceptor, "oxidised = reducing agent" / "reduced = oxidising agent".
- **Van doodles** (VO20, VO22, VO25): empty van NAD⁺, loaded van NADH, parked van FAD/FMN at a depot; vitamin cards (niacin B3, riboflavin B2); pellagra card.
- **Dehydrogenase vs oxidase** (VO23, K.compare).
- **Redox worked example** (VO24, K.worked): ΔE°′ = 1.14 V, ΔG°′ = −2 × 96.5 × 1.14 ≈ −220 kJ/mol.
- **K.trap ×3** (VO09, VO17, VO25), **K.mcq ×3** (VO10, VO18, VO26), **viva card** (VO19), **recap page** (VO27).
