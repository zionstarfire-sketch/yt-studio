# Script: Bioenergetics I · free energy (delta G) and coupled reactions, ATP and high-energy compounds, biological oxidation and redox (topics 1, 2, 3)

**Course:** Biochemistry → Bioenergetics and Oxidative Phosphorylation → topics 1–3 (Free energy and thermodynamics · ATP and high-energy compounds · Biological oxidation and redox) · **Target:** ~15–16 min
**Style:** Lecture v2 (WHY → PICTURE → HOW → NAME → USE; quick recall; one exam trap and one checkpoint per part; worked calculation; one viva) + **Biochemistry style**: one running analogy per part, introduced before any molecule name and swapped for the real names on screen. Part 1 = **a hill with a waterfall and a water wheel** · Part 2 = **cash** · Part 3 = **delivery vans** (electrons are the parcels).
**Voice:** the owner records it (read from `voice/RECORD.md`).
**Templates:** main = **Notebook** (signature element: ONE hand-drawn energy diagram, "reactants high → products low", that starts in Part 1, gets ATP's step marked on it in Part 2 and turns into the electron staircase in Part 3), breaks = **Cinema** (Flow clips + 3D) and **Case file**. Never more than ~90 s on one look.
*Italic lines in brackets* are directions, not spoken. **On screen** notes are for Claude's edit.
**Flow clips (16:9, in `clips/`):** 01 a match flaring in slow motion (hook) · 02 a waterfall turning a water wheel · 03 mitochondria glowing inside a cell · 04 a sprinter exploding off the blocks · 05 an iron bolt rusting (time-lapse).
**Claude's 3D (three.js):** A the ATP molecule: adenine, ribose, three phosphates (alpha, beta, gamma), the crowded negative charges, the gamma phosphate leaving with water, then recharged · B NAD⁺ becomes NADH (hydride onto the nicotinamide ring, one proton to solution), with an FAD inset taking two hydrogens · C the electron staircase: an electron pair stepping down from NADH (−0.32 V) to oxygen (+0.82 V), energy released at each step.
**Claude's 2D (Notebook):** the delta G hill (exergonic vs endergonic) · the coupling sum (K.worked) · the "tenfold = 5.7" line · the high-energy ladder with ATP in the middle · the ATP–ADP cycle · OIL RIG pair diagram · dehydrogenase vs oxidase compare page · redox potential scale.

---

## VO01 · Hook: a match and a cell  [Cinema]
> Strike a match. A sliver of wood meets oxygen, and its energy comes out all at once, as heat and light.
> Your cells burn glucose with oxygen too. Same total energy.
> But if they let it out like a match, you'd cook. So they release it in small steps, and catch a lot of it in one molecule. Today is about how.

**On screen:** Flow 01 (match flaring, slow motion) full screen · white ink "glucose + O₂ → CO₂ + H₂O" writes under the flame · split: left "match: all at once → heat" / right "cell: small steps → ATP" · Theo (hook pose) bottom right on "Today is about how".

## VO02 · What you'll be able to do  [Notebook]
> This is the channel's first biochemistry video. From now on, biochemistry videos join the physiology ones, in the same format.
> By the end of this one you'll be able to do three things.
> Use delta G to say whether a reaction will go, and add two reactions to show how ATP pays for one that won't.
> Explain why ATP carries so much energy, and rank the high-energy compounds above and below it.
> And follow electrons onto NAD and FAD, then read a redox potential.
> Three parts, a checkpoint after each.

**On screen:** small tag "NEW: Biochemistry" next to the channel logo · three numbered lines write on · roadmap: 1 Free energy · 2 ATP · 3 Redox.

## VO03 · Quick recall  [Notebook]
> Quick recall first, from the active transport video.
> One. One turn of the sodium–potassium pump. How many sodium out, how many potassium in, and how many ATP?
> Two. SGLT1 pulls glucose into a gut cell uphill, without touching ATP. So where does its energy come from?
> Three. Roughly what share of a typical cell's ATP does the pump use?
> *(pause 3 seconds)*
> One. Three sodium out, two potassium in, one ATP.
> Two. From the sodium gradient, which the pump built with ATP.
> Three. About a quarter. In neurons, well over half.
> Every answer ends in ATP. So what is it, and why does splitting it pay for work?

**On screen:** K.recall card, three questions, countdown, answers tick in · last line: the three answers each draw an arrow into one word "ATP" circled in yellow.

## VO04 · Part 1: will it go on its own?  [Cinema]
> Part one. Free energy.
> Some reactions run by themselves. Others need something to pay for them. One number tells them apart.
> Picture a hill. This is an analogy. Water at the top runs down on its own. Water at the bottom never climbs up on its own.
> Reactions are the same. If the products sit lower in energy than the reactants, the reaction runs downhill. If they sit higher, it's uphill and needs a push.
> The height difference between the start and the end has a name. Delta G.

**On screen:** Flow 02 (waterfall, wheel out of frame first) 4 s → Notebook: the signature energy diagram draws on: y-axis "free energy", a ball high on the left "reactants", lower on the right "products", arrow down labelled "ΔG" · tag "analogy: water on a hill".

## VO05 · Delta G, exergonic and endergonic  [Notebook]
> Free energy is the part of a reaction's energy that can do work. Delta G is the change in it.
> If delta G is negative, the products are lower. Energy is released. The reaction can happen on its own. That's exergonic.
> If delta G is positive, the products are higher. Energy must be put in. That's endergonic.
> And if delta G is zero, nothing is changing overall. The reaction is at equilibrium.
> Memory trick. EXergonic, energy EXits. ENdergonic, energy ENters.
> In your exam, write: a reaction with a negative delta G is exergonic and spontaneous. A reaction with a positive delta G is endergonic and needs an input of energy.

**On screen:** diagram splits into two panels: left downhill "ΔG < 0 · EXergonic · releases energy · spontaneous" / right uphill "ΔG > 0 · ENdergonic · needs energy" · small flat line "ΔG = 0 → equilibrium" · tiny note "ΔG = ΔH − TΔS" · K.mnemonic "EX = energy EXits · EN = energy ENters" · exam line on a sticky.

## VO06 · Standard delta G and the equilibrium constant  [Notebook]
> One complication. The real delta G depends on how much of each chemical is around.
> So to compare reactions fairly, we use standard conditions. One molar of everything, twenty-five degrees, pH seven. That gives delta G nought prime.
> It's linked to the equilibrium constant. Delta G nought prime equals minus R T, times the natural log of K.
> Here's the useful version. At twenty-five degrees, every tenfold in K is worth about five point seven kilojoules per mole.
> So K of ten gives minus five point seven. K of one gives zero. K of a tenth, plus five point seven.
> Now the part examiners love. Cells aren't standard. If products are removed fast, the real delta G can be negative even when delta G nought prime is positive.

**On screen:** K.worked mini: "ΔG°′ = −RT ln K′eq" · "RT ≈ 2.48 kJ/mol at 25 °C (298 K)" · "× ln 10 (2.303) → ≈ 5.7 kJ/mol per tenfold" · three-row table builds: K′eq 10 → −5.7 · 1 → 0 · 0.1 → +5.7 · then the real formula small: "ΔG = ΔG°′ + RT ln ([products]/[reactants])" with a yellow arrow "remove products → ΔG goes negative".

## VO07 · Coupling: the water wheel  [Cinema]
> So how does a cell make an uphill reaction go? It couples it to a bigger downhill one.
> Back to the analogy. A waterfall turns a wheel, and the wheel lifts a bucket uphill. It works as long as the fall is bigger than the lift.
> In a cell, the waterfall is usually ATP being split. The bucket is the reaction that wouldn't go alone.
> In your exam, write: an endergonic reaction is driven by coupling it to an exergonic one, usually ATP hydrolysis, so that the overall delta G is negative.

**On screen:** Flow 02 (waterfall turning the wheel) full screen with white ink: "falling water = ATP → ADP" · "bucket lifted = uphill reaction" · then Notebook: two stacked arrows, a big one down, a small one up, sum arrow "net ↓ = runs" · exam line on a sticky.

## VO08 · Worked example: glucose gets a phosphate  [Notebook]
> The classic example. The first step of glycolysis.
> Glucose plus phosphate makes glucose six-phosphate. Delta G nought prime is plus thirteen point eight kilojoules per mole. Uphill. On its own, it barely happens.
> ATP to ADP plus phosphate. Minus thirty point five. Downhill.
> Add them. Plus thirteen point eight, minus thirty point five. Minus sixteen point seven.
> So glucose plus ATP gives glucose six-phosphate plus ADP, at minus sixteen point seven. It runs.
> One catch. The numbers only add if one enzyme really links the two. Here, hexokinase hands the phosphate straight from ATP to glucose.

**On screen:** K.worked: line 1 "glucose + Pᵢ → G6P · ΔG°′ = +13.8 kJ/mol" · line 2 "ATP + H₂O → ADP + Pᵢ · −30.5" · ruled line · "glucose + ATP → G6P + ADP · +13.8 − 30.5 = −16.7 kJ/mol ✓" · yellow circle on −16.7 · small card "enzyme: hexokinase (links the two)".

## VO09 · Exam trap 1  [Notebook]
> Exam trap. A big negative delta G means a fast reaction. It's tempting. It's wrong.
> Delta G tells you whether a reaction can go, and how much energy it releases. Not how fast.
> Glucose in air has a huge negative delta G for burning, and it still doesn't catch fire. It needs a push over the activation energy first. In the cell, enzymes give that push.
> And enzymes change the speed, never delta G.

**On screen:** K.trap: "ΔG very negative → fast" crossed out · sticky "ΔG = IF it can go and how much energy · rate = activation energy (enzymes)" · energy diagram gets a hump between reactants and products, labelled "activation energy", then a lower dashed hump "with enzyme" · ΔG arrow unchanged, label "same ΔG".

## VO10 · Checkpoint 1  [Notebook]
> Checkpoint one. Pause and answer.
> A reaction in the cell has a delta G nought prime of plus five kilojoules per mole, yet it runs forward. What's the best explanation? A: the enzyme makes delta G nought prime negative. B: its products are removed quickly, so the actual delta G is negative. C: positive delta G reactions always run slowly forward. D: the reaction is at equilibrium.
> *(pause 3 seconds)*
> It's B. Delta G nought prime is only for standard conditions. Keep the products low, and the real delta G drops below zero. A is wrong, because enzymes never change delta G.

**On screen:** K.mcq card, countdown, B circled · tiny formula "ΔG = ΔG°′ + RT ln (P/R)" with "P ↓" in yellow.

## VO11 · Part 2: the cell's cash  [Cinema]
> Part two. ATP.
> Your muscles don't run on glucose or fat directly. They're paid in ATP.
> Here's the analogy for this part. Think of money. Fat and glycogen are your savings account. Big, but slow to get at. ATP is the cash in your hand. Small, spent in seconds, and constantly topped up.
> The cell earns cash by breaking down food, and spends it on contraction, pumps and building molecules.

**On screen:** Flow 03 (mitochondria glowing inside a cell) 4 s → Notebook: three icons draw on: "savings = fat, glycogen (slow, big)" · "cash = ATP (small, fast)" · "spending = contraction · pumps · building molecules" · tag "analogy: money".

## VO12 · What ATP looks like  [Cinema]
> Let's see the note itself.
> ATP is adenosine triphosphate. A base, adenine. A sugar, ribose. And a chain of three phosphate groups, called alpha, beta and gamma, starting from the sugar.
> The first phosphate is joined to the sugar by an ester bond. The other two are joined phosphate to phosphate. Those are phosphoanhydride bonds. ATP has two of them.
> At pH seven, that phosphate tail carries about four negative charges, packed close together. In the cell, ATP usually sits with a magnesium ion bound to it.

**On screen:** 3D A (0–30 s): ATP builds piece by piece as each part is named: adenine (double ring) → ribose → α, β, γ phosphates · labels "phosphoester (ribose–α)" · "phosphoanhydride (α–β)" · "phosphoanhydride (β–γ)" · four small red "−" charges glow on the tail and visibly push apart · Mg²⁺ fades in between β and γ.

## VO13 · Why splitting it releases so much  [Notebook]
> When water splits off the last phosphate, ATP becomes ADP plus phosphate. Delta G nought prime is minus thirty point five kilojoules per mole. In a real cell it's bigger, around minus fifty or more, because ATP is kept high and ADP low.
> Why so much? Because the products are happier than ATP.
> Before, four negative charges are crowded together and repel. Splitting relieves that.
> After, the free phosphate can spread its charge over several shapes. That's resonance, and it makes it more stable.
> And the products hold water around them better than ATP did.
> Memory trick. Crowded before. Calmer and wetter after.

**On screen:** 3D A (30–45 s): water molecule approaches γ phosphate, it pops off, ADP and Pᵢ drift apart, the repelling "−" charges relax · Notebook: "ATP + H₂O → ADP + Pᵢ · ΔG°′ = −30.5 kJ/mol (−7.3 kcal) · in cells ≈ −50 or more" · K.mnemonic "Crowded before · Calmer (resonance) + Wetter (hydration) after" · the signature energy diagram gets a step marked "ATP → ADP".

## VO14 · The ATP–ADP cycle  [Notebook]
> The cash keeps moving. ATP is spent and becomes ADP. Energy from food rebuilds ATP from ADP and phosphate. Over and over.
> You hold only a small amount of ATP at any moment. But a resting adult recycles roughly their own body weight of it every day.
> In your exam, write: ATP is the cell's energy currency, not an energy store. It is constantly regenerated from ADP and phosphate.
> Sometimes the cell splits ATP to AMP and pyrophosphate, then splits the pyrophosphate too. Two phosphates spent, and the reaction becomes practically one-way. Fatty acid activation and DNA copying do this.

**On screen:** K.chain loop: "ATP → (work) → ADP + Pᵢ → (energy from food) → ATP" spins once · note "turnover ≈ body weight per day · stock = small" · second line: "ATP → AMP + PPᵢ → 2 Pᵢ (2 high-energy bonds, one-way)" with small tags "fatty acid activation · DNA synthesis".

## VO15 · The high-energy ladder  [Notebook]
> ATP isn't the richest phosphate compound in the cell. And that's the point.
> Line them up by how much energy they release when their phosphate comes off. Top of the list is phosphoenolpyruvate, or PEP. Then one, three-bisphosphoglycerate. Then creatine phosphate. Then ATP, level with thioesters like acetyl-CoA.
> Below ATP sit the low-energy ones, like glucose six-phosphate.
> ATP is in the middle. Like a mid-sized note, it can be made by breaking a bigger one, and spent on smaller things.
> So PEP and one, three-bisphosphoglycerate can hand their phosphate straight to ADP and make ATP. No oxygen needed. That's substrate-level phosphorylation. You'll meet both in glycolysis.
> Memory trick, from the top. Pretty Big Cash Tips. PEP, bisphosphoglycerate, creatine phosphate, thioesters.

**On screen:** vertical ladder draws on with values (ΔG°′ of hydrolysis, kJ/mol): "PEP −61.9" · "1,3-BPG −49.3" · "creatine phosphate −43.0" · "acetyl-CoA (thioester) −31.4" · "ATP → ADP −30.5" (yellow box, "the middle") · dashed line · "glucose-6-P −13.8" · arrows: from PEP and 1,3-BPG down into "ADP → ATP" labelled "substrate-level phosphorylation" · arrow from ATP down to glucose "→ G6P" · K.mnemonic "Pretty Big Cash Tips".

## VO16 · Case file: the first seconds of a sprint  [Case file]
> A sprinter leaves the blocks. The muscles suddenly need ATP far faster.
> The ATP already in muscle lasts about three seconds at full effort.
> So the muscle breaks its emergency note. Creatine phosphate. The enzyme creatine kinase moves its phosphate onto ADP and remakes ATP almost instantly. Together, ATP and creatine phosphate fuel roughly the first eight to ten seconds. After that, glycolysis and oxidation take over.
> Two lab tests come from this. Creatine kinase leaks into the blood when muscle is damaged. And creatine breaks down steadily into creatinine, which the kidneys clear. So serum creatinine helps estimate kidney function.

**On screen:** Flow 04 (sprinter off the blocks) 4 s → case card "Sprinter · 0–10 s" · K.chain: "creatine phosphate + ADP —creatine kinase→ creatine + ATP" · timeline bar: "stored ATP ≈ 3 s" · "+ creatine phosphate ≈ 8–10 s" · "then glycolysis → aerobic" · two lab cards: "CK ↑ = muscle damage" · "creatine → creatinine → kidney function".

## VO17 · Exam trap 2  [Notebook]
> Exam trap. "ATP stores energy in its high-energy bonds, and breaking the bond releases it."
> Breaking any bond takes energy. It never releases it.
> The energy comes from the whole reaction. The products, ADP and phosphate, are much more stable than ATP and water. The difference is what you get. Crowded before, calmer and wetter after.
> "High-energy bond" is just shorthand for a phosphate with a large negative delta G of hydrolysis. That's why it's written with a squiggle.

**On screen:** K.trap: "energy stored IN the bond, released when it breaks" crossed out · sticky "energy = difference between reactants and products (ΔG of hydrolysis)" · symbol "~P" with label "squiggle = high group-transfer potential".

## VO18 · Checkpoint 2  [Notebook]
> Checkpoint two. Pause and answer.
> Which compound can transfer its phosphate to ADP to make ATP, in a reaction with a negative delta G? A: glucose six-phosphate. B: glycerol three-phosphate. C: phosphoenolpyruvate. D: AMP.
> *(pause 3 seconds)*
> It's C. PEP sits above ATP on the ladder, at about minus sixty-two. Handing its phosphate down to ADP is downhill. Glucose six-phosphate and glycerol three-phosphate sit below ATP, so they can't. Pretty Big Cash Tips.

**On screen:** K.mcq card, countdown, C circled · the ladder slides back in with a yellow arrow from PEP down to ATP.

## VO19 · Viva  [Notebook]
> Viva question. Answer out loud before I do. What is a high-energy compound? Give two examples.
> *(pause 5 seconds)*
> Three marking points.
> One. Its hydrolysis has a large negative delta G nought prime, about ATP's minus thirty kilojoules per mole, or bigger.
> Two. The energy isn't stored in one bond. It comes from the products being more stable, through less charge repulsion, resonance and better hydration.
> Three. Examples: PEP, one, three-bisphosphoglycerate, creatine phosphate, acetyl-CoA, and ATP itself.

**On screen:** Theo (exam-tip pose) beside a viva card "What is a high-energy compound?" · 5-s countdown · three marking points tick in: "① large −ΔG°′ of hydrolysis (≈ ATP's or more)" · "② products more stable (repulsion · resonance · hydration)" · "③ PEP · 1,3-BPG · creatine-P · acetyl-CoA · ATP" · small tag "in the app: viva mode".

## VO20 · Part 3: oxidation without fire  [Cinema]
> Part three. Biological oxidation.
> Where does the energy to rebuild ATP come from? Electrons. Food is full of them, oxygen wants them, and the cell moves them across in small steps.
> A rusting bolt is iron losing electrons to oxygen. Slow and useless. Your cells do the same kind of chemistry, but they catch the energy.
> The analogy for this part. Delivery vans. Electrons are the parcels. Vans pick them up from food molecules and drive them to the mitochondria, where they're finally handed to oxygen.

**On screen:** Flow 05 (iron bolt rusting, time-lapse) 4 s with white ink "Fe loses electrons → oxidised" → Notebook: doodle of a van, "parcels = electrons" · pickup "food molecules" → drop-off "mitochondria → O₂" · tag "analogy: delivery vans" · Flow 03 (mitochondria) 3-s cutaway on "mitochondria".

## VO21 · OIL RIG  [Notebook]
> First, the words. Oxidation is losing electrons. Reduction is gaining them.
> Memory trick. OIL RIG. Oxidation Is Loss. Reduction Is Gain.
> They always happen together. If one molecule loses electrons, another must take them. That pair is a redox reaction.
> The molecule that gives electrons is the reducing agent. It gets oxidised. The one that takes them is the oxidising agent. It gets reduced.
> In biology, electrons often travel with hydrogen. Taking hydrogens off oxidises a molecule.
> In your exam, write: oxidation is the loss of electrons, often as hydrogen, and reduction is the gain of electrons. The two are always coupled.

**On screen:** K.mnemonic "OIL RIG · Oxidation Is Loss · Reduction Is Gain" · pair diagram: molecule A hands "2e⁻" to molecule B; A labelled "oxidised = reducing agent", B "reduced = oxidising agent" · "− H = oxidised · + H = reduced" · exam line on a sticky.

## VO22 · The vans: NAD, NADP, FAD and FMN  [Cinema]
> Now the vans.
> NAD plus is the empty van. It takes two electrons and one hydrogen, together as a hydride ion. That's NADH, the loaded van. The other hydrogen goes into the water as a proton. That's why you'll see "NADH plus H plus".
> NAD drives freely between enzymes, mostly carrying electrons from food toward ATP.
> NADP is NAD with one extra phosphate. NADPH is used for building molecules and for antioxidant defence. Memory trick: the P is for production.
> FAD takes two electrons and two hydrogens, becoming FADH two. FMN does the same. These stay bound to their enzyme. A van that never leaves its depot.
> The vans are built from vitamins. NAD and NADP from niacin, B three. FAD and FMN from riboflavin, B two. N for niacin, F for flavin.
> In your exam, write: NAD and FAD are coenzymes that carry electrons, as hydrogen, from oxidised substrates.
> Run short of niacin, and you run short of vans. That's pellagra. Dermatitis, diarrhoea, and dementia.

**On screen:** 3D B (0–25 s): NAD⁺ nicotinamide ring with "+" on its nitrogen · a hydride "H⁻ (2e⁻ + H)" lands on the ring carbon opposite the nitrogen, the "+" fades → "NADH" · a separate "H⁺" floats off into water · inset (25–35 s): FAD's flat three-ring flavin takes "2H" → "FADH₂", shown attached to an enzyme surface · Notebook cards: "NADH → catabolism → ATP" · "NADPH → building + antioxidant · P = production" · "FAD, FMN: bound to the enzyme" · K.mnemonic "N for Niacin (B3) → NAD, NADP · F for Flavin (riboflavin B2) → FAD, FMN" · small case card "Niacin ↓ → pellagra: dermatitis · diarrhoea · dementia".

## VO23 · Dehydrogenases and oxidases  [Notebook]
> Two kinds of enzyme load the parcels, and the exam likes the difference.
> Dehydrogenases take hydrogens, meaning electrons, off a molecule and hand them to a carrier like NAD or FAD. Lactate dehydrogenase uses NAD. Succinate dehydrogenase uses FAD.
> Oxidases hand electrons straight to oxygen. Cytochrome c oxidase, at the end of the chain, turns oxygen into water. Some other oxidases make hydrogen peroxide instead.
> Memory trick. Dehydrogenase, to the driver. Oxidase, to oxygen.

**On screen:** K.compare two columns DEHYDROGENASE | OXIDASE: "acceptor: NAD⁺ / FAD (a van)" | "acceptor: O₂" · "e.g. lactate DH (NAD⁺), succinate DH (FAD)" | "e.g. cytochrome c oxidase → H₂O · some → H₂O₂" · K.mnemonic "Dehydrogenase → the Driver · Oxidase → Oxygen".

## VO24 · Redox potential: the electron staircase  [Cinema → Notebook]
> Last idea. How hard a molecule pulls on electrons is its redox potential, E nought prime.
> More negative, it gives electrons away easily. More positive, it pulls them in.
> NADH sits near the top, at minus nought point three two volts. Oxygen sits at the bottom, at plus nought point eight two. So electrons flow from NADH down to oxygen, one step at a time.
> And the drop in voltage tells you the energy. Delta G nought prime equals minus n, times F, times the change in E nought prime.
> Two electrons, a drop of one point one four volts, F of ninety-six point five. About minus two hundred and twenty kilojoules per mole of NADH. Enough for several ATP, which is the electron transport chain video.

**On screen:** 3D C (0–25 s): a staircase in warm light, top step "NAD⁺/NADH −0.32 V", bottom step "O₂/H₂O +0.82 V", unlabelled steps between · a glowing pair of electrons steps down, each step giving off a small burst of light · the Notebook signature diagram turns into the same staircase · K.worked: "ΔE°′ = +0.82 − (−0.32) = 1.14 V" · "ΔG°′ = −nFΔE°′ = −2 × 96.5 × 1.14" · "≈ −220 kJ/mol" circled · arrow "→ ATP (ETC video)".

## VO25 · Exam trap 3  [Notebook]
> Exam trap. "Oxidation means adding oxygen." For biochemistry, that's the wrong definition.
> Oxidation is losing electrons. Most oxidations in your cells never touch oxygen. A dehydrogenase pulls the electrons off, and NAD or FAD carries them away.
> Oxygen only appears at the very end, as the last acceptor.

**On screen:** K.trap: "oxidation = adding oxygen" crossed out · sticky "oxidation = LOSS of electrons (often as H) · O₂ only at the end" · tiny van doodle driving to "O₂ (last stop)".

## VO26 · Checkpoint 3  [Notebook]
> Checkpoint three. Pause and answer.
> In the reaction lactate plus NAD plus gives pyruvate plus NADH plus H plus, which statement is correct? A: lactate is reduced. B: NAD plus is the reducing agent. C: lactate is oxidised, and NAD plus is the oxidising agent. D: no electrons are transferred.
> *(pause 3 seconds)*
> It's C. Lactate loses two hydrogens, so it loses electrons. It's oxidised. NAD plus takes them and gets reduced, which makes it the oxidising agent. OIL RIG.

**On screen:** K.mcq card with the equation, countdown, C circled · arrows: "lactate −2H → oxidised" · "NAD⁺ +H⁻ → reduced".

## VO27 · Recap  [Notebook]
> Let's recap on one page.
> Negative delta G is downhill and exergonic. Positive is uphill and endergonic. Every tenfold in K is about five point seven kilojoules. Coupling adds the numbers: plus thirteen point eight, minus thirty point five, gives minus sixteen point seven.
> ATP is cash. Minus thirty point five when it loses a phosphate, because the products are calmer and wetter. Pretty Big Cash Tips sit above it. Creatine phosphate covers the first few seconds of a sprint.
> OIL RIG. NADH carries electrons toward ATP, NADPH is for production. Dehydrogenase to the driver, oxidase to oxygen. Electrons fall from NADH to oxygen.
> The full mnemonic sheet for this video is free. Link in the description.

**On screen:** recap page (screenshot-ready): the signature energy diagram turned staircase · stickies "EX exits · EN enters" · "+13.8 − 30.5 = −16.7" · "×10 in K ≈ 5.7 kJ/mol" · "Crowded → Calmer + Wetter" · "Pretty Big Cash Tips" · "OIL RIG" · "P = production" · "Driver vs Oxygen" · "−0.32 V → +0.82 V ≈ −220 kJ/mol" · footer "Free retention sheet: link in description".

## VO28 · Final question and next video  [Notebook]
> Final question for the comments. A reaction has a delta G nought prime of plus twenty kilojoules per mole. Give two different ways a cell can still make it run forward.
> Next time, we fill the vans. Pyruvate dehydrogenase and the Krebs cycle, where most of your NADH gets loaded.
> See you there.

**On screen:** final question card · end screen: next video "Pyruvate dehydrogenase & the Krebs cycle" · subscribe · free practice questions link · Theo (end-screen pose) waves · credit line "Written & reviewed by an MBBS medical student" + sources.

---

## Sources
- Lehninger, Principles of Biochemistry, 8th ed., ch. 13 (Introduction to Metabolism / Bioenergetics: ΔG, ΔG′° and K′eq, additive free-energy changes and coupling, the glucose + ATP example, ATP hydrolysis and its causes, table of standard free energies of hydrolysis, biological oxidation-reduction, standard reduction potentials, NAD/NADP and flavin nucleotides)
- Harper's Illustrated Biochemistry, 32nd ed., ch. 11 (Bioenergetics: The Role of ATP: high-energy phosphates, ~P, creatine phosphate) and ch. 12 (Biologic Oxidation: redox potential, oxidases, dehydrogenases, NAD/FAD/FMN)
- Lippincott Illustrated Reviews: Biochemistry, 8th ed., ch. 6 (Bioenergetics and Oxidative Phosphorylation: free energy, ΔG°, coupling, ATP, redox potential, ΔG°′ = −nFΔE°′) and ch. 28 (Vitamins: niacin and pellagra, riboflavin)
- Guyton & Hall, Textbook of Medical Physiology, 14th ed., ch. 85 (Sports Physiology: phosphagen system, ATP and phosphocreatine durations)

## For the owner to check (MBBS)
- VO01: complete oxidation of glucose releases the same total free energy in a flame as in the cell (ΔG°′ ≈ −2,840 kJ/mol Lehninger; −686 kcal ≈ −2,870 kJ/mol Lippincott/Harper). No number spoken.
- VO03: pump 3 Na⁺ out / 2 K⁺ in / 1 ATP; SGLT1 = secondary active (Na⁺ gradient); pump uses ~¼ of a typical cell's ATP, over half in neurons. All from the transport video's script; please confirm they match the published video.
- VO05: free energy = energy available to do work; ΔG = ΔH − TΔS (on screen only); ΔG = 0 at equilibrium.
- VO06: standard conditions for ΔG°′: 1 M, 25 °C (298 K), pH 7 (also 1 atm; water at 55.5 M taken as constant). RT = 8.315 × 10⁻³ × 298 ≈ 2.48 kJ/mol; × 2.303 ≈ 5.7 kJ/mol per tenfold change in K′eq. ΔG = ΔG°′ + RT ln Q.
- VO08: glucose + Pᵢ → G6P +13.8; ATP hydrolysis −30.5; glucose + ATP → G6P + ADP −16.7 kJ/mol (Lehninger). Enzyme hexokinase (glucokinase in liver).
- VO09: enzymes lower activation energy, don't change ΔG or K′eq.
- VO10: illustrative +5 kJ/mol.
- VO12: ATP ≈ 4 negative charges at pH 7 (ATP⁴⁻), mostly as Mg-ATP in cells; one phosphoester (ribose–α) and two phosphoanhydride bonds (α–β, β–γ).
- VO13: ΔG°′ ATP → ADP + Pᵢ = −30.5 kJ/mol (−7.3 kcal/mol); in cells ≈ −50 to −65 kJ/mol (Lehninger: ≈ −52 in erythrocytes). I said "around minus fifty or more". Reasons: charge repulsion relieved, resonance stabilisation of Pᵢ, greater hydration of products (plus ionisation of ADP; not spoken). Mnemonic "crowded / calmer / wetter" is ours.
- VO14: "a resting adult recycles roughly their own body weight of ATP each day" (commonly cited ~40 kg/day at rest, Lehninger/Boron-type estimates); "small amount at any moment" kept vague on purpose. ATP → AMP + PPᵢ (−45.6) then pyrophosphatase (−19.2): fatty acid activation (acyl-CoA synthetase) and DNA/RNA synthesis.
- VO15: ΔG°′ of hydrolysis (Lehninger table, kJ/mol): PEP −61.9, 1,3-BPG −49.3, phosphocreatine −43.0, acetyl-CoA −31.4, ATP → ADP −30.5, glucose 6-phosphate −13.8, glycerol 3-phosphate −9.2. Harper uses slightly different values (PEP −61.9, carbamoyl phosphate −51.4, 1,3-BPG −49.3, creatine phosphate −43.1). Substrate-level phosphorylation in glycolysis: phosphoglycerate kinase (1,3-BPG) and pyruvate kinase (PEP); succinyl-CoA (thioester) → GTP in the TCA cycle not mentioned.
- VO16: stored ATP ≈ 3 s of maximal effort; ATP + phosphocreatine ≈ 8–10 s (Guyton ch. 85). Creatine kinase reaction; CK ↑ in muscle damage; creatinine formed from creatine/creatine phosphate at a roughly constant rate (≈ 1.5–2 %/day), proportional to muscle mass, used for eGFR. No doses, no advice.
- VO19 viva: "high-energy" threshold given as "about as big as ATP's, around −30 kJ/mol or bigger" (Harper: compounds above ATP are "high-energy", ATP itself has an intermediate group-transfer potential; Lippincott/Lehninger use ~−25 to −30). Please match your lecturers' cut-off; I listed ATP as an example, which most viva examiners accept.
- VO21: OIL RIG; reducing agent is oxidised, oxidising agent is reduced; dehydrogenation = oxidation.
- VO22: NAD⁺ accepts a hydride ion (2e⁻ + 1H⁺) at C4 of the nicotinamide ring, other H⁺ released; FAD/FMN accept 2e⁻ + 2H⁺ (FADH₂, FMNH₂) and are tightly/covalently bound (prosthetic groups); NAD⁺ is a loosely bound co-substrate. NADP⁺ = NAD⁺ + 2′-phosphate on the adenosine ribose; NADPH for reductive biosynthesis and glutathione-based antioxidant defence. NAD/NADP from niacin (B3, also partly from tryptophan); FAD/FMN from riboflavin (B2). Pellagra = dermatitis, diarrhoea, dementia (the fourth D, death, not said). FMN mainly in complex I.
- VO23: lactate DH (NAD⁺), succinate DH (FAD); cytochrome c oxidase reduces O₂ → H₂O; other oxidases (e.g. monoamine oxidase, xanthine oxidase, L-amino acid oxidase) produce H₂O₂.
- VO24: E°′ NAD⁺/NADH = −0.32 V; O₂/H₂O = +0.82 V (+0.816); ΔE°′ 1.14 V; F = 96.5 kJ/(V·mol); ΔG°′ = −2 × 96.5 × 1.14 ≈ −220 kJ/mol (Lehninger −220; Lippincott −52.6 kcal). "Several ATP" left vague on purpose (≈ 2.5 per NADH, next videos).
- VO26: lactate DH reaction direction lactate → pyruvate with NAD⁺ → NADH + H⁺ (reversible).
