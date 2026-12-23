# Script: Mitochondria, the electron transport chain and ATP synthase · chemiosmosis, P/O ratios and the ATP count (topics 7, 8, 9)

**Course:** Biochemistry → Bioenergetics and Oxidative Phosphorylation → topics 7–9 (Mitochondria structure · Electron transport chain · Chemiosmotic theory and ATP synthase) · **Target:** ~15 min
**Style:** Lecture v2 (WHY → PICTURE → HOW → NAME → USE; quick recall; one exam trap and one checkpoint per part; one viva; worked ATP count) + **Biochemistry style**: one running analogy, a hydroelectric dam, introduced before any molecule name and carried through all three parts, each piece swapped for its real name on screen.
**Voice:** the owner records it (read from `voice/RECORD.md`).
**Templates:** main = **Notebook** (the signature element is ONE hand-drawn "dam map" that starts as the analogy in VO04 and has its labels swapped for real names part by part: wall → inner membrane, staircase → electron transport chain, pumps → complexes I, III, IV, reservoir → intermembrane space, turbine → ATP synthase, bottom pool → oxygen), breaks = **Cinema** (Flow clips + 3D) and **Case file**. Never more than ~90 s on one look.
*Italic lines in brackets* are directions, not spoken. **On screen** notes are for Claude's edit.
**Flow clips (16:9, in `clips/`):** 01 water roaring through a dam spillway (hook) · 02 water cascading down rock steps · 03 folded inner membrane up close (cristae) · 04 small metal rotor spinning · 05 candle flame brightening in a breath of air.
**Claude's 3D (three.js):** A mitochondrion cutaway (four compartments, cristae, porins vs a proton-tight inner membrane, circular mtDNA) · B the electron transport chain in the inner membrane (complexes I–IV, ubiquinone and cytochrome c ferrying, protons pumped 4, 0, 4, 2, oxygen to water) · C ATP synthase as a rotary motor (c-ring and central stalk turn, the head stays still, three sites cycle Loose → Tight → Open).
**Claude's 2D:** the dam map · redox staircase (E0′ axis) · proton tally · proton-motive-force gauge · LTO triangle · worked ATP count · recap page.

---

## VO01 · Hook: a dam in every cell  [Cinema]
> Right now, every one of your cells is running something like a hydroelectric dam.
> Together they make roughly your own body weight in ATP every day.
> And one small poison can shut every one of them down in minutes. Today we build the dam.

**On screen:** Flow 01 (dam spillway, 0–6 s) → 3D A slow push into a mitochondrion (6–12 s) · white ink title "A dam in every cell" · circle on the roaring water · Theo (hook pose) bottom right on "Today we build the dam".

## VO02 · What you'll be able to do  [Notebook]
> By the end of this video you'll be able to do three things.
> Draw a mitochondrion and say why its inner membrane matters most.
> Walk an electron from NADH to oxygen, and count the protons pumped on the way.
> And explain how ATP synthase turns that gradient into ATP, then count the ATP from one glucose.
> Three parts. A checkpoint after each.

**On screen:** three numbered lines write on · roadmap: 1 The building · 2 The staircase · 3 The turbine.

## VO03 · Quick recall  [Notebook]
> Quick recall first. Three questions. Pause if you need to.
> One. From the Krebs cycle video: what does one turn of the cycle hand over, per acetyl-CoA?
> Two. Which Krebs cycle enzyme is stuck in the inner mitochondrial membrane, not floating in the matrix?
> Three. From the redox video: which has the more negative redox potential, NADH or oxygen? And which way do electrons flow?
> *(pause 3 seconds)*
> One. Three NADH, one FADH2, one GTP and two carbon dioxide.
> Two. Succinate dehydrogenase. Keep it in mind. Today it gets a second name.
> Three. NADH, at about minus zero point three two volts. Oxygen sits at about plus zero point eight two. Electrons flow from negative to positive. Downhill.
> Today we spend those NADH and that FADH2.

**On screen:** K.recall card, three questions, countdown, answers tick in · the numbers "−0.32 V NADH" and "+0.82 V O₂" stay on the page edge as a short vertical line (it becomes the staircase axis in Part 2).

## VO04 · The big picture: the dam  [Cinema → Notebook]
> Before any names, here's the whole video in one picture. This is an analogy.
> Water falls down a staircase. At three of the big drops, the falling water drives a pump.
> Each pump lifts water up into a reservoir behind a dam wall.
> The wall holds the water back. The only way back down is through a turbine. And the turbine makes the power.
> Two flows, then. Electrons fall down the stairs. Protons are the water pumped up behind the wall.
> Keep this picture. We'll swap each piece for its real name as we go.

**On screen:** Flow 02 (water down rock steps, 3–6 s) · then the hand-drawn dam map builds on the page in sync: staircase on the left with three pumps at the big drops · arrows lifting water into a reservoir · a thick wall · a turbine in the wall with water rushing through · a lightning bolt "power" · pool at the bottom of the stairs · tag "analogy" · two arrows labelled "electrons fall" and "protons pumped up".

## VO05 · Part 1: the building  [Cinema]
> Part one. The mitochondrion.
> Why care about its shape? Because a heart muscle cell is about a third mitochondria by volume. Tissues that work hardest pack the most.
> From outside in, there are four parts. The outer membrane. The intermembrane space. The inner membrane. And the matrix in the middle.
> The two membranes behave very differently. And that difference is the whole trick.

**On screen:** 3D A: zoom cell → mitochondrion (0–4 s) · outer membrane peels back like a lid (4–8 s) · four compartments labelled one by one as they're said: "outer membrane" · "intermembrane space" · "inner membrane" · "matrix" · Flow 03 (folded inner membrane) 3-s cutaway.

## VO06 · Outer open, inner impermeable  [Notebook]
> The outer membrane is leaky on purpose. It's full of channel proteins called porins, so small molecules and ions pass freely.
> The inner membrane is the opposite. It's impermeable to almost everything, protons included. It's rich in an unusual lipid, cardiolipin, which helps keep it tight.
> Anything that crosses it needs its own transporter. ATP out, ADP in, on a carrier called the ATP–ADP translocase.
> Memory trick. Outer is open. Inner is impermeable.
> In the dam picture, the inner membrane is the wall. And that's where the whole chain and the turbine sit.
> It's folded into cristae. More folds, more wall, more machines. Heart muscle has dense cristae.

**On screen:** 3D A: small beads pass straight through porins in the outer membrane (0–4 s); red proton beads bounce off the inner membrane (4–8 s) · K.mnemonic "Outer is Open · Inner is Impermeable" · callout "cardiolipin" · translocase icon with "ATP out ⇄ ADP in" · dam map: label "wall" crossed out, replaced by "INNER MEMBRANE" · close-up of cristae folds with tiny machines dotted along them.

## VO07 · The matrix and its own DNA  [Notebook]
> The matrix is the busy middle.
> It holds pyruvate dehydrogenase, the Krebs cycle enzymes, the enzymes of beta-oxidation of fats, and the first steps of the urea cycle. And it holds the mitochondrion's own DNA.
> Memory trick for the matrix. Please Keep Bringing Up DNA. PDH, Krebs, Beta-oxidation, Urea cycle, DNA.
> That DNA is a small circle. It codes thirteen proteins of the chain and the turbine. The rest come from the nucleus.
> And you inherit it from your mother, because the egg supplies the mitochondria.
> In your exam, write: the inner mitochondrial membrane is impermeable to protons and contains the electron transport chain and ATP synthase. The matrix contains the enzymes of the TCA cycle and beta-oxidation, and mitochondrial DNA.

**On screen:** 3D A: camera inside the matrix, circular DNA loops and ribosomes drift past · K.mnemonic "Please Keep Bringing Up DNA" (P = PDH · K = Krebs · B = β-oxidation · U = urea cycle start · DNA = mtDNA) · small note "mtDNA: circular · 13 proteins · maternal" · tiny family tree: mother → all children shaded, father → none · exam line on a sticky.

## VO08 · Exam trap 1  [Notebook]
> Exam trap. A question says the outer mitochondrial membrane holds the proton gradient. It sounds reasonable. It's the outer layer, after all.
> It's wrong. The outer membrane has porins. Protons would leak straight through it.
> The gradient sits across the inner membrane. Outer is open. Inner is impermeable.

**On screen:** K.trap: "gradient across the OUTER membrane" crossed out · sticky "gradient across the INNER membrane (impermeable to H⁺)" · mini sketch: porins as open doors in the outer membrane.

## VO09 · Checkpoint 1  [Notebook]
> Checkpoint one. Pause and answer.
> Which statement about the inner mitochondrial membrane is correct? A: it's freely permeable to small ions through porins. B: it's impermeable to protons, except through specific proteins such as ATP synthase. C: it contains all the Krebs cycle enzymes. D: it has fewer folds in heart muscle than in less active cells.
> *(pause 3 seconds)*
> It's B. A describes the outer membrane. C is nearly backwards: the Krebs enzymes are in the matrix, and only succinate dehydrogenase sits in the membrane. And D is the wrong way round. Busy cells have more cristae.

**On screen:** K.mcq card, countdown, B circled · "Outer Open · Inner Impermeable" sticky reappears.

## VO10 · Part 2: the staircase  [Cinema → Notebook]
> Part two. The electron transport chain.
> Why does it exist? NADH holds a pair of high-energy electrons. Hand them to oxygen in one go, and most of that energy is lost as heat. A bit like a candle.
> So the cell lets them fall step by step, down carriers with rising redox potential. From NADH at minus zero point three two volts, to oxygen at plus zero point eight two.
> That's our staircase. And at three of the big drops, there's enough energy to pump protons.

**On screen:** Flow 05 (candle flame, 3 s) on "a bit like a candle" · Flow 02 (rock steps, 3 s) · Notebook: the recall line becomes the y-axis "E0′ (volts)" · bottom "−0.32 NADH" · top "+0.82 O₂" (more positive drawn lower, so electrons fall down the page) · a staircase draws between them with three tall drops marked with pump icons · dam map label "staircase" → "ELECTRON TRANSPORT CHAIN".

## VO11 · Complex I and ubiquinone  [Cinema]
> Step one. NADH gives its two electrons to complex one, NADH dehydrogenase. It carries them on FMN and iron–sulphur clusters.
> That's a big drop. Complex one pumps four protons out of the matrix.
> Next, the electrons go to ubiquinone, also called coenzyme Q.
> Q isn't fixed in a complex. It's small and fat-soluble, so it moves freely inside the membrane. It's the first mobile carrier.

**On screen:** 3D B (0–10 s): membrane slab, matrix below, intermembrane space above · NADH docks on the matrix arm of complex I · a glowing electron pair travels up through it · four red proton beads pumped up into the intermembrane space · a yellow Q token picks up the pair and slides sideways *within* the bilayer · labels "Complex I · NADH dehydrogenase · FMN, Fe–S" · counter top right "H⁺ pumped: 4".

## VO12 · Complex II: the side door  [Notebook]
> Now a second way in. Complex two is our old friend succinate dehydrogenase, from the Krebs cycle.
> It turns succinate to fumarate and passes the electrons, through FAD, straight to ubiquinone.
> But it pumps no protons at all. Here's why. Succinate's electrons start much lower on the staircase, very close to Q. The drop is too small to drive a pump.
> In the dam picture, this water joins the staircase below the first pump. It skips it.
> So FADH2 electrons miss complex one's four protons. That's why FADH2 makes less ATP than NADH. Hold that for part three.

**On screen:** 3D B (10–18 s): small complex II sitting on the matrix side, no channel through the membrane · succinate → fumarate · electron pair goes to a second Q token · counter stays "0" · staircase graph: a short side-entry arrow from "succinate/FAD ≈ 0 V" joining just above Q · dam map: a stream joining below the first pump · callout "no pump: drop too small → FADH₂ < NADH".

## VO13 · Complex III, cytochrome c, complex IV  [Cinema]
> Both roads meet at Q. Q carries the electrons to complex three, cytochrome b c one.
> Complex three pumps four more protons.
> Then the second mobile carrier, cytochrome c. It's a small protein that's water-soluble, so it can't sit in the fat. It moves along the outer face of the inner membrane, in the intermembrane space.
> Memory trick for the two mobile carriers. Q in the lipid. C in the space.
> Cytochrome c hands the electrons to complex four, cytochrome c oxidase. It uses copper and haem iron, in cytochromes a and a three. And it pumps two protons.

**On screen:** 3D B (18–34 s): Q delivers to complex III · four more protons up · small cytochrome c sphere picks up the electron on the intermembrane-space surface and skates to complex IV · two protons up · labels "Complex III · cytochrome bc₁" · "cytochrome c (mobile, water-soluble)" · "Complex IV · cytochrome c oxidase · Cu, haem a, a₃" · counter "4 + 4 + 2" · K.mnemonic "Q in the lipid · C in the space".

## VO14 · Oxygen at the bottom  [Cinema → Notebook]
> At the bottom of the staircase is oxygen. It's the final electron acceptor.
> Complex four puts four electrons and four protons onto one oxygen molecule, and makes two water molecules. That's the water of metabolism.
> How much energy fell? From minus zero point three two to plus zero point eight two is a drop of about one point one four volts. For a pair of electrons, that's a delta G of about minus two hundred and twenty kilojoules per mole.
> Making one ATP takes about thirty kilojoules per mole. So there's room for a few ATP per NADH, and the rest leaves as heat.
> In your exam, write: oxygen is the terminal electron acceptor and is reduced to water by cytochrome c oxidase, complex IV.

**On screen:** Flow 05 (candle brightening in a breath of air, 3 s) · 3D B (34–40 s): O₂ at complex IV, matrix protons join, two H₂O drift off · equation writes on: "O₂ + 4e⁻ + 4H⁺ → 2H₂O" · K.worked mini: "ΔE0′ = 0.82 − (−0.32) = 1.14 V" · "ΔG0′ = −nFΔE0′ = −2 × 96.5 × 1.14 ≈ −220 kJ/mol" · "1 ATP ≈ +30.5 kJ/mol" · dam map: bottom pool labelled "OXYGEN → WATER" · exam line on a sticky.

## VO15 · Counting the protons  [Notebook]
> Now count the pumped protons. Complex one, four. Complex two, none. Complex three, four. Complex four, two.
> Four, zero, four, two. Read it like a question and answer. For nothing? For two.
> So a pair of electrons from NADH pumps ten protons. From FADH2, they skip complex one, so six.
> And the direction matters. Out of the matrix, into the intermembrane space. The reservoir is the space between the membranes.

**On screen:** K.chain left to right: "I · 4" → "II · 0" → "III · 4" → "IV · 2" · K.mnemonic "4-0-4-2 = For nothing? For two." · tally boxes: "NADH: 4 + 4 + 2 = 10 H⁺" · "FADH₂: 4 + 2 = 6 H⁺" · 3D B wide shot: proton beads crowded above the membrane · dam map: "reservoir" → "INTERMEMBRANE SPACE".

## VO16 · Exam trap 2  [Notebook]
> Exam trap. Students write that the chain pumps protons into the matrix. It's the wrong way round.
> Protons go out of the matrix, into the intermembrane space. So the matrix ends up alkaline, with fewer protons, and negative inside.
> ATP synthase's head sits in the matrix. The protons have to flow back in to turn it.

**On screen:** K.trap: "H⁺ pumped INTO the matrix" crossed out · sticky "H⁺ pumped OUT of the matrix → intermembrane space · matrix = alkaline, negative" · small membrane sketch with arrows up, signs "+ / acid" above and "− / alkaline" below.

## VO17 · Checkpoint 2  [Notebook]
> Checkpoint two. Pause and answer.
> Electrons from succinate enter the chain where, and how many protons do they pump per pair? A: at complex one, ten. B: at ubiquinone, through complex two, six. C: at cytochrome c, two. D: at complex four, four.
> *(pause 3 seconds)*
> It's B. Complex two hands them to Q, so they skip complex one and its four protons. What's left is complex three's four plus complex four's two. Six.

**On screen:** K.mcq card, countdown, B circled · mini 4-0-4-2 chain with complex I greyed out · "6 H⁺".

## VO18 · Part 3: the reservoir pushes back  [Cinema → Notebook]
> Part three. The turbine.
> For years, biochemists looked for a high-energy molecule that linked the chain to ATP. They never found one. The link is the gradient itself.
> That's the chemiosmotic theory, from Peter Mitchell. The pumped protons build a store of energy across the inner membrane. It's called the proton-motive force.
> It has two parts. A pH gradient, because the matrix has fewer protons. And a voltage, because the matrix is negative. Together that's roughly two hundred millivolts, most of it as voltage.
> So protons want back in. Both pushes point the same way. And there's only one door in the wall.

**On screen:** Flow 01 (dam water, 3 s) · Notebook gauge "PROTON-MOTIVE FORCE" with two bars adding up: "ΔpH (matrix alkaline)" + "Δψ (matrix negative)" ≈ 200 mV · arrows from the reservoir pressing down on the wall · tag "Mitchell · chemiosmotic theory" · dam map: arrow "pressure" on the reservoir.

## VO19 · ATP synthase: F zero and F one  [Cinema]
> That door is ATP synthase. It's two pieces.
> F zero sits in the inner membrane. It's the proton channel, with a ring of small c subunits that turns as protons pass through.
> F one is the knob that sticks into the matrix. Three alpha and three beta subunits around a central stalk. The beta subunits are where ATP is made.
> Memory trick. Zero spins in the wall. One makes the ATP.
> Quick note. It's F O, with the letter O. It's named after oligomycin, a drug that blocks it. Most people say zero anyway.

**On screen:** Flow 04 (small rotor spinning, 3 s) · 3D C (0–12 s): ATP synthase in the membrane, F₀ c-ring in the bilayer, stator stalk on one side, F₁ head (α₃β₃, alternating colours) in the matrix · proton beads enter from the intermembrane space through the half-channel, ride the ring one step, exit into the matrix · labels "F₀ · membrane · H⁺ channel · c-ring" · "F₁ · matrix · α₃β₃ · makes ATP" · K.mnemonic "Zero spins in the wall · One makes the ATP" · dam map: "turbine" → "ATP SYNTHASE".

## VO20 · Rotary catalysis: Let Them Out  [Cinema]
> Here's the clever bit. As protons flow through, the c-ring and the central stalk spin. The head stays still.
> The bent stalk turns inside the head, squeezing each beta subunit into a different shape in turn.
> Each one goes through three states. Loose, it grabs ADP and phosphate. Tight, it makes ATP. Open, it lets the ATP go.
> Memory trick. Loose, Tight, Open. Let Them Out.
> And here's the surprise. Making the ATP bond in the tight site is easy. Most of the energy goes into opening the site to release the ATP.
> One full turn makes three ATP.
> In your exam, write: proton flow through F0 rotates the c-ring and gamma subunit, which drives conformational changes in the beta subunits of F1. This is the binding-change mechanism, or rotary catalysis.

**On screen:** 3D C (12–30 s): camera looks up the axis from the matrix · c-ring and γ stalk rotate in 120° steps, α₃β₃ fixed · the three β sites change shape and colour L → T → O in turn · ADP + Pi enter at L, ATP forms at T, ATP floats out at O · small counter "1 turn = 3 ATP" · 2D LTO triangle with arrows · K.mnemonic "Loose · Tight · Open = Let Them Out" · exam line on a sticky.

## VO21 · P/O ratios: two and a half, one and a half  [Notebook]
> So how many ATP per NADH? We need one more number. Protons per ATP.
> About three protons turn the rotor enough to make one ATP. And one more proton is spent bringing the phosphate into the matrix. So about four protons per ATP.
> NADH pumps ten. Ten divided by four is two and a half.
> FADH2 pumps six. Six divided by four is one and a half.
> That's the P over O ratio. ATP made per oxygen atom reduced, or per pair of electrons. About two point five for NADH, and one point five for FADH2.
> And the dam picture tells you why. FADH2 water joins below the first pump.

**On screen:** K.worked: "≈ 3 H⁺ to turn the rotor + 1 H⁺ to import phosphate = ≈ 4 H⁺ per ATP" · "NADH: 10 ÷ 4 = 2.5" · "FADH₂: 6 ÷ 4 = 1.5" · definition line "P/O = ATP made per O atom reduced (per 2 e⁻)" · dam map: two streams, the FADH₂ stream joining below pump I.

## VO22 · Worked example: count the ATP  [Notebook]
> Let's use it. First, one acetyl-CoA through the Krebs cycle.
> Three NADH, times two and a half, is seven and a half. One FADH2, times one and a half, is one and a half. Plus one GTP. Ten.
> Now a whole glucose, all the way.
> Glycolysis gives two ATP and two NADH. Pyruvate dehydrogenase gives two NADH. Two turns of the Krebs cycle give six NADH, two FADH2 and two GTP.
> That's ten NADH. Ten times two and a half is twenty-five. Two FADH2 is three. Plus four ATP or GTP made directly. Thirty-two.
> One catch. The two NADH from glycolysis are made in the cytoplasm. Depending on how they get in, the total is thirty or thirty-two. That's the next video.

**On screen:** K.worked, two panels. Panel 1 "1 acetyl-CoA": 3 NADH × 2.5 = 7.5 · 1 FADH₂ × 1.5 = 1.5 · 1 GTP = 1 · total = 10 (circled). Panel 2 "1 glucose" table: Glycolysis 2 ATP + 2 NADH · PDH 2 NADH · Krebs ×2: 6 NADH, 2 FADH₂, 2 GTP · sum line "10 NADH × 2.5 = 25 · 2 FADH₂ × 1.5 = 3 · direct 2 + 2 = 4 → 32" · yellow note "cytosolic NADH: shuttle decides → 30–32 (next video)".

## VO23 · Exam trap 3  [Notebook]
> Exam trap. Older books say three ATP per NADH, two per FADH2, and thirty-eight per glucose. You'll still see it in past papers.
> Current textbooks use two and a half, one and a half, and thirty to thirty-two. The old numbers ignored the proton spent importing phosphate, and assumed whole numbers.
> If a question gives you the ratios, use theirs. If not, use the modern ones.

**On screen:** K.trap: "3 · 2 · 38" crossed out · sticky "2.5 · 1.5 · 30–32" · small note "protons per ATP aren't whole numbers · phosphate import costs 1 H⁺".

## VO24 · Viva  [Notebook]
> Viva question. Answer out loud before I do.
> Explain the chemiosmotic theory.
> *(pause 5 seconds)*
> Three marking points.
> One. Electron flow down the chain releases energy, which complexes one, three and four use to pump protons out of the matrix, across the proton-impermeable inner membrane.
> Two. That creates a proton-motive force, made of a pH gradient and a membrane potential, with the matrix alkaline and negative.
> Three. Protons flow back through ATP synthase. That turns F zero, which drives F one to make ATP from ADP and phosphate. So oxidation and phosphorylation are coupled by the gradient.

**On screen:** viva card "Explain the chemiosmotic theory" · 5-s countdown · three marking points tick in one by one with a small "1 mark" tag each · dam map in the corner with each matching piece glowing: pumps → reservoir → turbine.

## VO25 · Checkpoint 3  [Notebook]
> Checkpoint three. Pause and answer.
> A substrate is oxidised and sends two NADH and one FADH2 into the chain. Using modern P over O ratios, how many ATP are made? A: five and a half. B: six and a half. C: eight. D: nine.
> *(pause 3 seconds)*
> It's B. Two NADH times two and a half is five. One FADH2 is one and a half. Six and a half. C is what you'd get with the old three and two.

**On screen:** K.mcq card, countdown, B circled · working "2 × 2.5 + 1 × 1.5 = 6.5" · faint "old: 2 × 3 + 2 = 8" crossed out.

## VO26 · Recap and final question  [Notebook]
> Let's recap on one page.
> Four parts, outside in. Outer is open. Inner is impermeable. The matrix runs PDH, Krebs, beta-oxidation, the urea cycle start, and its own DNA. Please Keep Bringing Up DNA. Mitochondrial DNA comes from your mother.
> NADH enters at complex one. FADH2 enters at complex two and skips the first pump. Q in the lipid, c in the space. Oxygen at the bottom becomes water.
> Protons pumped: four, zero, four, two. For nothing? For two. Ten per NADH, six per FADH2.
> The gradient is the link. Protons flow back through ATP synthase. Zero spins in the wall, one makes the ATP. Loose, Tight, Open. Let Them Out.
> About four protons per ATP. So two and a half and one and a half. Ten ATP per acetyl-CoA. Thirty to thirty-two per glucose.
> The full mnemonic sheet for this video is free. Link in the description.
> Final question for the comments. Imagine the inner membrane springs a leak, and protons can flow back in without going through ATP synthase. What happens to oxygen use, and what happens to ATP? Use the dam.

**On screen:** recap page (screenshot-ready): the finished dam map with every piece wearing its real name · stickies "Outer Open · Inner Impermeable" · "Please Keep Bringing Up DNA" · "Q in the lipid · C in the space" · "4-0-4-2 = For nothing? For two." · "Zero spins in the wall · One makes the ATP" · "Let Them Out" · numbers "10 H⁺ · 6 H⁺ · ≈4 H⁺/ATP · 2.5 · 1.5 · 10 per acetyl-CoA · 30–32 per glucose" · small "free PDF ↓" tag · final question card with a cracked dam wall sketch.

## VO27 · Next video  [Notebook]
> Next time, we break the dam on purpose.
> Cyanide blocks complex four. The blood is full of oxygen, and the cells can't use it.
> We'll also cover the shuttles that bring cytoplasmic NADH in, the other inhibitors, and the uncouplers that turn the dam into a heater.
> See you there.

**On screen:** end screen: next video "Shuttles, inhibitors and uncouplers" · tiny dam map with an X at the bottom step (complex IV) · subscribe · Theo (end-screen pose) waves · credit line + sources · "free practice questions" link line.

---

## Sources
- Lippincott Illustrated Reviews: Biochemistry, 8th ed., ch. 6 (Bioenergetics and Oxidative Phosphorylation: mitochondrial structure, electron transport chain, chemiosmotic hypothesis, ATP synthase, P/O ratios, mitochondrial DNA)
- Harper's Illustrated Biochemistry, 32nd ed., ch. 12 (Biologic Oxidation) and ch. 13 (The Respiratory Chain & Oxidative Phosphorylation)
- Lehninger Principles of Biochemistry, 8th ed., ch. 19 (Oxidative Phosphorylation: complexes I–IV, Q cycle, proton-motive force, binding-change mechanism, stoichiometry of protons per ATP, ATP yield per glucose)
- Guyton & Hall, Textbook of Medical Physiology, 14th ed., ch. 68 (chemiosmotic mechanism, ATP from glucose)

## For the owner to check (MBBS)
- VO01 "roughly your own body weight in ATP every day": widely quoted estimate (Lehninger/Harper give tens of kg per day at rest). Swap for "tens of kilograms" if your lecturers prefer.
- VO03 recall: per acetyl-CoA 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ (course row 5); succinate dehydrogenase = only TCA enzyme in the inner membrane (course Exam favourite). E0′ NAD⁺/NADH −0.32 V, O₂/H₂O +0.82 V. Please check the PDH–Krebs video (being written in parallel) uses the same wording; I didn't have its script.
- VO05 heart muscle ≈ "a third mitochondria by volume" (literature ~30–40% in cardiomyocytes). Conservative wording; flag if your course quotes a different figure.
- VO06 outer membrane porins (VDAC) permeable to small molecules (up to ~5 kDa); inner membrane impermeable to H⁺, rich in cardiolipin; ATP–ADP translocase (ATP out, ADP in).
- VO07 matrix: PDH, TCA (except SDH), β-oxidation, first urea cycle steps (CPS I, ornithine transcarbamoylase), mtDNA. mtDNA circular (16,569 bp, 37 genes), codes 13 polypeptides of complexes I, III, IV and ATP synthase (none of complex II). Maternal inheritance as a one-liner only; disorders are topic 14.
- VO11 complex I = NADH–ubiquinone oxidoreductase (NADH dehydrogenase), FMN + Fe–S; pumps 4 H⁺ per 2 e⁻.
- VO12 complex II = succinate dehydrogenase, FAD + Fe–S, pumps 0 H⁺. Reason given: succinate/fumarate E0′ ≈ +0.03 V, close to Q (≈ +0.045 V), so the free-energy drop is too small to pump. This is the standard textbook explanation.
- VO13 complex III = cytochrome bc₁ (Q cycle not named: not in the course row), 4 H⁺ released to the intermembrane space per 2 e⁻ (strictly 2 pumped + 2 from QH₂ oxidation, counted as 4 in all standard tables); cytochrome c water-soluble, peripheral on the intermembrane-space face; complex IV = cytochrome c oxidase with Cu (CuA, CuB) and haem a, a₃; pumps 2 H⁺ per 2 e⁻.
- VO14 O₂ + 4e⁻ + 4H⁺ → 2H₂O (the 4 H⁺ come from the matrix). ΔE0′ 1.14 V; ΔG0′ = −nFΔE0′ = −2 × 96.5 × 1.14 ≈ −220 kJ/mol (≈ −52.6 kcal/mol); ATP hydrolysis ΔG0′ ≈ −30.5 kJ/mol.
- VO15 4-0-4-2; 10 H⁺ per NADH, 6 per FADH₂ (Lehninger).
- VO18 Mitchell's chemiosmotic theory (Nobel 1978, not mentioned). Proton-motive force: Δψ ≈ 150–200 mV (matrix negative) + ΔpH ≈ 0.75 unit (matrix alkaline); I said "roughly two hundred millivolts in total, most of it as voltage". Values vary between texts.
- VO19 F₀ subscript is the letter "o" (oligomycin-sensitive). I mention oligomycin only as the name origin; inhibitors are next video. c-ring in membrane, α₃β₃ in F₁, catalytic sites on β.
- VO20 Boyer binding-change mechanism: L (loose, binds ADP + Pi), T (tight, forms ATP), O (open, releases ATP); energy used mainly to release ATP; 3 ATP per 360° turn; α₃β₃ held still by the peripheral stalk; c-ring + γ rotate.
- VO21 ≈ 4 H⁺ per ATP: mammalian c-ring has 8 c subunits → 8 H⁺ per 3 ATP ≈ 2.7 H⁺, plus 1 H⁺ for phosphate import (Pi–H⁺ symport) ≈ 3.7, rounded to 4 in Lehninger/Lippincott. "About three protons to turn the rotor" is a simplification of 2.7. P/O 2.5 (NADH) and 1.5 (FADH₂) per the course row.
- VO22 per acetyl-CoA 10 ATP; per glucose 32 (malate–aspartate shuttle) or 30 (glycerol-3-phosphate shuttle), course Exam favourite "30–32". Glycolysis net 2 ATP + 2 NADH; PDH 2 NADH; TCA ×2: 6 NADH, 2 FADH₂, 2 GTP.
- VO23 old values P/O 3 and 2, 36–38 ATP per glucose: still in some regional textbooks and past papers. Check which your university marks as correct.
- VO27 cyanide inhibits complex IV (course Exam favourite); only a teaser here, antidotes and other inhibitors are next video.
