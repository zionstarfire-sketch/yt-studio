# Script: Transport I · Diffusion, Fick's law, channels and carriers (topics 6–7)

**Course:** Physiology → General & Cell Physiology → topics 6–7 (Simple diffusion and Fick's law · Facilitated diffusion: channels and carriers) · **Target:** ~18 min
**Style:** house style (clear lecture: mnemonics, real exam facts, checkpoint after each part), delivered **calm and conversational**.
**Voice:** the owner's cloned voice (voice E, `tools/tts/voice.py --engine clone`).
**Templates:** main = **Notebook** (this one is formula- and graph-heavy), breaks = Cinema (Flow clips + 3D) and Case file. Never more than ~90 s on one look.
*Italic lines in brackets* are directions, not spoken. **On screen** notes are for Claude's edit.
**Flow clips (16:9, in `clips/`):** 01 ink drop in water · 02 white powder dissolving in a glass (stands in for sugar) · 03 alveolus + capillary · 04 ring-shaped pore in a membrane (8 s) · 05 runner from behind, breathing hard.
**Claude's 3D (three.js):** A diffusion box (particles spread through a membrane until even) · B channel vs carrier side by side · C GLUT4 vesicles moving to the membrane when insulin binds.

---

## VO01 · Hook: nobody pushes the ink  [Cinema]
> Watch this drop of ink. Nobody stirs it. Nobody pushes it. And yet, in a few minutes, it's everywhere.
> Your lungs use exactly that lazy process to move about two hundred and fifty millilitres of oxygen into your blood every minute, at rest. No pump. No energy.
> So why does a patient with damaged lungs feel fine sitting down, and get breathless the moment they climb the stairs? By the end of this video you'll be able to explain it with one equation.
> Three parts today. How diffusion works, and Fick's law. The channels that let ions through. And the carriers that move glucose. With a checkpoint after each one.

**On screen:** Flow 01 (ink drop) full screen · white ink title "Nobody pushes the [ink]" · "≈ 250 mL O₂ / min · no pump" · Theo on the roadmap page: 1 Diffusion + Fick's law · 2 Channels · 3 Carriers.

## VO02 · Part 1: what diffusion is  [Cinema]
> Part one. Diffusion.
> Every molecule in your body is moving all the time, bumping into its neighbours at random. That's just heat.
> Now put lots of molecules on one side and only a few on the other. Each one moves at random, but there are more of them on the crowded side to move across. So more cross from crowded to empty than the other way.
> That net movement, from high concentration to low, is simple diffusion. It needs no energy and no protein. It just keeps going until the concentration is the same everywhere.
> In your exam, write: diffusion is the net movement of molecules down their concentration gradient, by random thermal motion.

**On screen:** Flow 02 (powder dissolving) → 3D A (diffusion box: crowded side → even) · labels "random thermal motion" · "high → low" · "no energy · no protein" · exam line on a sticky.

## VO03 · Distance is everything  [Notebook]
> Here's the catch. Diffusion is fast over tiny distances and hopeless over long ones.
> The time it takes goes up with the square of the distance. Twice as far takes four times as long. Ten times as far takes a hundred times as long.
> For oxygen in water, crossing ten micrometres, about the width of a cell, takes a few hundredths of a second.
> Crossing one centimetre takes around seven hours.
> That's why you need a heart and blood vessels. Diffusion handles the last few micrometres. Blood flow handles everything else.

**On screen:** "time ∝ distance²" · ladder: 2× distance → 4× time · 10× → 100× · two rows: "10 µm → ~0.03 s" · "1 cm → ~7 hours" · underline "diffusion = last few µm · blood flow = the rest".

## VO04 · Fick's law  [Cinema → Notebook]
> So what decides how fast something diffuses across a membrane? Adolf Fick worked it out in eighteen fifty-five.
> The rate goes up with the surface area, and with the concentration difference across the membrane.
> It goes down with the thickness of the membrane.
> And it depends on how easily the molecule gets through, which is its permeability. Small molecules and fat-soluble molecules have a high permeability.
> In your exam, write it like this. Rate of diffusion equals permeability, times area, times the concentration difference, divided by thickness.

**On screen:** Flow 01 (ink, later part) with white ink "Adolf Fick, 1855" → Notebook: formula builds term by term: **rate = P × A × (C₁ − C₂) / thickness** · arrows: A ↑ → faster · ΔC ↑ → faster · thickness ↑ → slower · "P: small + fat-soluble = high".

## VO05 · The five factors: STAGS  [Notebook]
> Five factors. One word to remember them: STAGS.
> S, size. Smaller molecules diffuse faster.
> T, thickness. A thinner membrane is faster.
> A, area. More surface, faster.
> G, gradient. A steeper concentration difference, faster.
> S, solubility. The more fat-soluble the molecule, the faster it gets through the lipid bilayer.
> Temperature speeds things up too, but in your body it barely changes, so examiners rarely ask.

**On screen:** mnemonic STAGS (first letters on yellow marker), each with ↑/↓ arrow: Size ↓ · Thickness ↓ · Area ↑ · Gradient ↑ · Solubility ↑ · small note "(temperature: constant in the body)".

## VO06 · The lungs are built for Fick  [Cinema]
> Now look at your lungs with Fick's law in mind. Every design choice makes diffusion faster.
> The total surface area of the alveoli is about seventy square metres. Roughly the floor of a small flat.
> The barrier between air and blood is very thin, on average about half a micrometre.
> And one more detail examiners love. Carbon dioxide is a bigger molecule than oxygen, yet it diffuses about twenty times faster. Why? Because it's far more soluble. Solubility wins.

**On screen:** Flow 03 (alveolus + capillary) full screen · white ink: "area ≈ 70 m²" · "barrier ≈ 0.5 µm" · "CO₂ diffuses ~20× faster than O₂ → solubility wins".

## VO07 · Case 1: breathless on the stairs  [Case file]
> Back to the question from the start.
> A sixty-year-old who smoked for forty years feels fine sitting down. Climbing one flight of stairs, he's breathless, and his oxygen level drops.
> He has emphysema. Smoking destroyed the walls between his alveoli, so many small air sacs merged into a few big ones. That means far less surface area.
> A different patient has pulmonary fibrosis. Scar tissue makes the barrier thicker. Same result, slower diffusion. Fluid in the lungs, pulmonary oedema, does the same thing.
> At rest, blood spends about three quarters of a second in a lung capillary, and oxygen normally finishes loading in the first third of that. So there's time to spare, even with a damaged barrier.
> During exercise, blood rushes through in about a quarter of a second. That spare time disappears. Oxygen can't keep up, and the level falls.
> The test that measures this is called the diffusing capacity, or DLCO. It's low in both emphysema and fibrosis.

**On screen:** case card "Case 1 · 60 y · 40 years of smoking · fine at rest · breathless on stairs · O₂ ↓ on exertion" · two mini panels: "emphysema → area ↓" · "fibrosis / oedema → thickness ↑" · timeline bar 0.75 s (rest) with O₂ loaded by 0.25 s · bar 0.25 s (exercise) · stamp "DLCO ↓".

## VO08 · Why healthy people cope with exercise  [Cinema]
> So why doesn't a healthy runner run out of oxygen?
> Because exercise changes the numbers in Fick's law in their favour. Capillaries at the top of the lungs that were closed at rest open up, so the surface area goes up.
> And working muscle uses more oxygen, so the blood coming back to the lungs carries less. That makes the gradient steeper.
> More area, steeper gradient. Same equation, faster diffusion.

**On screen:** Flow 05 (runner from behind) full screen · white ink: "A ↑ (closed capillaries open)" · "ΔC ↑ (returning blood has less O₂)" · "= faster diffusion".

## VO09 · Checkpoint 1  [Notebook]
> Checkpoint one. Pause and answer.
> In pulmonary fibrosis, which part of Fick's law is changed? A: the surface area falls. B: the membrane gets thicker. C: oxygen becomes less soluble. D: the gradient disappears.
> *(pause 3 seconds)*
> It's B. Scar tissue thickens the barrier between air and blood, and diffusion rate is divided by thickness. In emphysema, it's the area that falls.

**On screen:** MCQ card, countdown, B circled · why lines.

## VO10 · Part 2: why we need proteins  [Notebook]
> Part two. Channels.
> At the end of the last video we said small and greasy gets through the membrane on its own. Ions don't. Glucose doesn't. Water barely does.
> So the membrane has transport proteins. There are two kinds that let things move downhill, without spending energy.
> A channel is a tunnel. When it's open, ions flood straight through.
> A carrier is a revolving door. It grabs one molecule, turns, and lets it out on the other side.
> Both are passive. The molecule still moves from high to low concentration. The protein just gives it a route.

**On screen:** "small + greasy ✓ · ions ✗ · glucose ✗" · 3D B in the card (channel left, carrier right) · compare: CHANNEL = tunnel · CARRIER = revolving door · underline "both passive: still high → low".

## VO11 · How channels work  [Cinema]
> A channel is a protein with a water-filled pore running through it.
> It's selective. The size of the pore and the charges lining it decide which ion fits. The classic example is the potassium channel. It lets potassium through and blocks sodium, even though sodium is the smaller ion. The pore is shaped to hold a potassium ion exactly once its water is stripped off. Sodium doesn't fit that shape.
> Channels are also fast. One open channel can pass up to about ten million ions per second.

**On screen:** Flow 04 (pore in a membrane) full screen · white ink: "water-filled pore" · "selective: size + charge" · "K⁺ channel: K⁺ yes, Na⁺ no" · "up to ~10⁷ ions / s".

## VO12 · Gates  [Notebook]
> Most channels have a gate, so they open only when they get the right signal. There are three main kinds of signal.
> Voltage-gated channels open when the voltage across the membrane changes. The sodium channels that fire a nerve impulse are voltage-gated.
> Ligand-gated channels open when a chemical binds to them. At the junction between nerve and muscle, acetylcholine binds to its receptor, which is itself a channel, and it opens.
> Mechanically gated channels open when the membrane is stretched or bent. That's how the hair cells in your inner ear turn sound into signals, and how touch receptors in your skin work.
> And some channels have no gate at all. Potassium leak channels are open all the time. They set the resting membrane potential, which we'll meet in a later video.
> Memory trick: volts, keys and pokes. Voltage, ligand, mechanical.

**On screen:** three columns: VOLTAGE (nerve Na⁺ channels) · LIGAND (ACh receptor, nerve–muscle junction) · MECHANICAL (inner ear hair cells, touch) · small doodles: lightning bolt, key, finger poke · "+ leak channels (always open): K⁺ → resting potential" · mnemonic "Volts, Keys and Pokes".

## VO13 · Case 2: the salty kiss  [Case file]
> Here's what happens when one channel is faulty.
> A two-year-old keeps getting chest infections. He's not gaining weight, his stools are greasy, and his parents say he tastes salty when they kiss him.
> He has cystic fibrosis. The faulty protein is called CFTR, and it's a chloride channel.
> In the airways, CFTR normally lets chloride out onto the surface, and water follows. When it fails, the mucus stays thick and sticky. Bacteria get trapped, so the infections keep coming. The same thick secretions block the pancreas, so fat isn't digested.
> In the sweat duct, the problem runs the other way. CFTR normally takes chloride back from sweat. Without it, salt stays in the sweat. That's the salty taste.
> And that gives you the diagnostic test. A sweat chloride of sixty millimoles per litre or more points to cystic fibrosis.
> It's autosomal recessive, and the most common mutation is called F508del.

**On screen:** case card "Case 2 · 2 y · chest infections · poor weight gain · greasy stools · tastes salty" · stamp "CFTR = Cl⁻ channel" · two mini drawings: airway (Cl⁻ out → water follows → thin mucus; no CFTR → thick mucus) and sweat duct (Cl⁻ reabsorbed; no CFTR → salty sweat) · sticky "sweat Cl⁻ ≥ 60 mmol/L" · "autosomal recessive · F508del".

## VO14 · Checkpoint 2  [Notebook]
> Checkpoint two. Pause and answer.
> Acetylcholine binds to its receptor at the nerve–muscle junction and the channel opens. What type of channel is this? A: voltage-gated. B: ligand-gated. C: mechanically gated. D: a leak channel.
> *(pause 3 seconds)*
> It's B, ligand-gated. A chemical, acetylcholine, is the key that opens it. Volts, keys and pokes.

**On screen:** MCQ card, countdown, B circled.

## VO15 · Part 3: carriers  [Cinema]
> Part three. Carriers.
> A carrier works like a revolving door. The molecule binds to a site on one side. The protein changes shape, so the site now faces the other side. The molecule lets go.
> When the molecule moves down its gradient this way, with no energy used, it's called facilitated diffusion. Glucose gets into most of your cells like this.
> Because the protein has to change shape for every single molecule, carriers are much slower than channels. Hundreds to a few thousand molecules per second, compared with millions.

**On screen:** 3D B (carrier rocking: binds glucose outside, flips, releases inside) full screen · white ink: "bind → change shape → release" · "facilitated diffusion = carrier + downhill + no energy" · "channel ~10⁷/s · carrier ~10²–10⁴/s".

## VO16 · Saturation, Vmax and Km  [Notebook]
> Carriers have one big difference from simple diffusion, and it's a favourite in exams. They saturate.
> With simple diffusion, double the concentration and you double the rate. On a graph, that's a straight line.
> With a carrier, the rate rises at first, then levels off. Once every carrier is busy, adding more glucose doesn't help. That ceiling is called the maximum rate, or Vmax.
> The concentration that gives half of Vmax is called Km. It tells you how tightly the carrier grabs its molecule. A low Km means it grabs tightly, even when there's very little around.
> Memory trick: low Km, keen. High Km, can't be bothered until there's plenty.

**On screen:** graph: x = concentration, y = rate · straight line "simple diffusion" · curve that flattens "carrier" · dashed line "Vmax" · half-height dashed → "Km" · sticky "low Km = keen (high affinity)".

## VO17 · Specificity and competition  [Notebook → Case file]
> Two more carrier rules.
> Specificity. The binding site fits one shape. The glucose carrier takes D-glucose, the form in your food, and ignores its mirror image, L-glucose.
> Competition. Molecules with a similar shape can compete for the same carrier, so a lot of one slows the transport of the other.
> And saturation has a clinical side. In the kidney, glucose is taken back from the urine by carriers. When blood glucose rises above about ten millimoles per litre, roughly one hundred and eighty milligrams per decilitre, those carriers are full. The extra glucose spills into the urine. That's why untreated diabetes gives glucose in the urine. The kidney's carriers are a slightly different kind, which we'll meet in the next video, but they saturate the same way.

**On screen:** "specific: D-glucose ✓ · L-glucose ✗" (mirror sketch) · "competition: look-alikes share the carrier" · case-file mini card: "Kidney · blood glucose > ~10 mmol/L (180 mg/dL) · carriers saturated → glucose in urine" · note "(kidney carriers: next video)".

## VO18 · The GLUT family and insulin  [Cinema → Notebook]
> The carriers that move glucose by facilitated diffusion are called GLUTs. Learn four.
> GLUT1 is in red cells and the blood-brain barrier. It brings in glucose all the time.
> GLUT2 is in the liver and the beta cells of the pancreas. It has a high Km, so it only works hard when glucose is high, which is exactly what a glucose sensor needs.
> GLUT3 is in neurons. It has a low Km, so the brain keeps getting glucose even when blood levels dip.
> GLUT4 is in muscle and fat, and it's the one that needs insulin. At rest, GLUT4 sits inside the cell in little vesicles. When insulin binds, those vesicles move to the membrane and fuse, and glucose rushes in.
> Here's the exam fact. Exercise also moves GLUT4 to the membrane, without insulin. That's one reason exercise lowers blood glucose in type 2 diabetes.
> Memory trick: one for blood, two for the liver, three for the brain, four for insulin.

**On screen:** 3D C (insulin binds → GLUT4 vesicles move to the membrane and fuse) full screen · white ink "insulin → GLUT4 to the membrane" · Notebook table GLUT | WHERE | KEY FACT: 1 · RBC, blood-brain barrier · always on / 2 · liver, β-cells · high Km = sensor / 3 · neurons · low Km / 4 · muscle, fat · insulin (and exercise) · mnemonic "1 blood · 2 liver · 3 brain · 4 insulin".

## VO19 · One table for the whole video  [Notebook]
> Let's put all three on one page.
> Simple diffusion. No protein, no energy, no saturation. Oxygen and carbon dioxide.
> Channels. A protein tunnel, no energy, very fast, usually gated. Ions.
> Carriers. A protein revolving door, no energy for facilitated diffusion, slower, and they saturate. Glucose through GLUTs.
> If the question mentions Vmax, Km or saturation, it's talking about a carrier.

**On screen:** table: | SIMPLE | CHANNEL | CARRIER | rows: protein? · energy? · speed · saturates? · example · sticky "Vmax / Km / saturation → carrier".

## VO20 · Checkpoint 3  [Notebook]
> Checkpoint three. Pause and answer.
> On a graph, the rate of glucose uptake rises and then levels off as glucose concentration increases. Why? A: the membrane gets thicker. B: the carriers are saturated. C: glucose becomes less soluble. D: the channels close.
> *(pause 3 seconds)*
> It's B. Every carrier is busy, so the rate can't go any higher. That plateau is Vmax. Simple diffusion would keep rising in a straight line.

**On screen:** MCQ card with a mini saturation curve, countdown, B circled.

## VO21 · Recap and final question  [Notebook]
> Let's recap.
> Diffusion is random movement from high to low concentration. It's fast over micrometres and useless over centimetres, which is why you have a circulation.
> Fick's law: rate equals permeability, times area, times gradient, over thickness. Remember STAGS. Size, thickness, area, gradient, solubility.
> Emphysema cuts the area. Fibrosis thickens the barrier. Exercise exposes both.
> Channels are fast tunnels with gates. Volts, keys and pokes. A faulty chloride channel gives cystic fibrosis.
> Carriers are revolving doors. They saturate, with a Vmax and a Km. GLUT4 needs insulin, or exercise.
> Final question for the comments. Why can a patient with mild lung fibrosis have a normal oxygen level at rest, but not during exercise? Write your answer below.

**On screen:** recap page with stickies: STAGS · formula · "Volts, Keys and Pokes" · "low Km = keen" · "1 blood · 2 liver · 3 brain · 4 insulin" · final question card.

## VO22 · Next video  [Notebook]
> Next time, we go uphill. The sodium–potassium pump, the transporters that hitch a ride on sodium, and how cells swallow and spit out whole packages.
> See you there.

**On screen:** end screen: next video "Transport II · pumps, cotransport & vesicles" · subscribe · Theo waves · credit line + sources.

---

## Sources
- Guyton & Hall, Textbook of Medical Physiology, 14th ed., ch. 4 (Transport of Substances Through Cell Membranes) and ch. 40 (Physical Principles of Gas Exchange; Diffusion of O₂ and CO₂ Through the Respiratory Membrane)
- Boron & Boulpaep, Medical Physiology, 3rd ed. (diffusion time and distance, channel and carrier rates)
- Cystic Fibrosis Foundation diagnostic consensus guidelines (Farrell et al., J Pediatr 2017): sweat chloride ≥ 60 mmol/L

## For the owner to check (MBBS)
- VO01 ~250 mL O₂/min at rest (Guyton: resting O₂ consumption ~250 mL/min).
- VO03 diffusion times: O₂ in water (D ≈ 2 × 10⁻⁹ m²/s, t ≈ x²/2D): 10 µm ≈ 0.03 s, 1 cm ≈ 7 h. Rounded on purpose.
- VO04 Fick 1855; rate = P·A·ΔC / thickness (P here already includes solubility and diffusion coefficient).
- VO06 alveolar area ~70 m² (Guyton), average barrier ~0.5–0.6 µm (Guyton says 0.2–0.6 µm, average ~0.6), CO₂ ~20× faster than O₂.
- VO07 capillary transit ~0.75 s at rest, O₂ equilibrates in the first ~1/3 (~0.25 s); ~0.25 s in heavy exercise. DLCO ↓ in emphysema and fibrosis.
- VO11 K⁺ channel selectivity (Na⁺ excluded despite smaller size); up to ~10⁷–10⁸ ions/s per channel.
- VO13 CF: sweat chloride ≥ 60 mmol/L diagnostic; F508del commonest; autosomal recessive; airway CFTR secretes Cl⁻, sweat-duct CFTR reabsorbs Cl⁻.
- VO15 carrier turnover ~10²–10⁴ /s.
- VO17 renal threshold for glucose ~10 mmol/L (180 mg/dL); reabsorption there is by SGLT (secondary active), stated as "a slightly different kind".
- VO18 GLUT1 RBC/BBB · GLUT2 liver, β-cells (high Km) · GLUT3 neurons (low Km) · GLUT4 muscle/fat, insulin-dependent; exercise translocates GLUT4 independently of insulin.
