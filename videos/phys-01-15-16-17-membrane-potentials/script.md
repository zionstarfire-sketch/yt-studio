# Script: Membrane potentials · diffusion potential, the Nernst equation, the resting membrane potential and Gibbs-Donnan (topics 15–17)

**Course:** Physiology → General & Cell Physiology → topics 15–17 (Diffusion potential and the Nernst equation · The resting membrane potential · Gibbs-Donnan equilibrium) · last video of the sub-course · **Target:** ~15–17 min
**Style:** Lecture v2 (WHY → PICTURE → HOW → NAME → USE, quick recall, one exam trap per part, checkpoint after each part, worked calculation), delivered **calm and conversational**.
**Voice:** the owner records it (read from `voice/RECORD.md`).
**Templates:** main = **Notebook** (equation- and graph-heavy), breaks = **Cinema** (Flow clips + 3D) and **Case file** (the hyperkalaemia patient). Never more than ~90 s on one look.
**Nernst constant used throughout:** **61 mV** at body temperature (Guyton's value, for a single-charge ion). Some books use 61.5; the answers differ by less than one millivolt.
*Italic lines in brackets* are directions, not spoken. **On screen** notes are for Claude's edit.
**Flow clips (16:9, in `clips/`):** 01 dialysis tubing on a roller pump (hook) · 02 glowing particles leaking out through pores in a membrane · 03 a resting nerve cell with a faint shimmer along its surface · 04 a round cell slowly swelling with water · 05 heart muscle fibres pulsing, then flickering out of rhythm.
**Claude's 3D (three.js):** A the potassium box (leak channels, potassium leaving, negative proteins left behind, voltmeter needle settling at minus ninety-four) · B the Donnan chamber (trapped proteins, potassium and chloride redistributing, water moving in, pump switching on) · C scene A re-run with outside potassium doubled (needle settles at minus seventy-six).

---

## VO01 · Hook: too much of a normal salt  [Case file]
> A man with kidney failure misses two dialysis sessions. He feels weak. His heart tracing shows tall, pointed T waves.
> His blood potassium is seven and a half. Normal is about three and a half to five.
> That's a few extra millimoles of an ordinary salt. And it can stop his heart. Why?

**On screen:** Flow 01 (dialysis tubing) 4 s → case card "Case · kidney failure · missed dialysis · weak · ECG: tall peaked T waves" · stamp "K⁺ 7.5 mmol/L (normal ≈ 3.5–5.0)" · question in Kalam: "Why can a few extra mmol stop the heart?" · Theo (thinking pose) bottom right.

## VO02 · What you'll be able to do  [Notebook]
> By the end of this video you'll be able to do three things.
> Work out any ion's equilibrium potential with the Nernst equation.
> Explain where the resting membrane potential comes from, and why potassium controls it.
> And explain why a cell full of trapped proteins would swell and burst without its pump.
> Three parts. Diffusion potentials and Nernst. The resting membrane potential. And Gibbs-Donnan.

**On screen:** three numbered lines draw on: "1 Calculate an equilibrium potential (Nernst)" · "2 Explain the RMP (why K⁺ rules)" · "3 Explain Gibbs-Donnan (why cells need the pump)" · roadmap tabs underneath · Theo points at the list.

## VO03 · Quick recall  [Notebook]
> Quick recall first. Three questions from earlier videos.
> One. Which junction lets ions flow straight from one heart muscle cell to the next, so they beat together?
> Two. The potassium channel lets potassium through but blocks sodium. Sodium is the smaller ion. So why can't it get through?
> Three. How many sodium and potassium ions does the sodium–potassium pump move per ATP, and why is it called electrogenic?
> *(pause 3 seconds)*
> One. Gap junctions.
> Two. The pore is shaped to hold a potassium ion once its water is stripped off. Sodium doesn't fit that shape.
> Three. Three sodium out, two potassium in. That's one extra positive charge out every cycle, so the pump itself makes a small voltage. Keep that one in mind. It comes back today.

**On screen:** K.recall card with three questions, 3-second countdown, answers fill in: "gap junctions (connexons)" · "K⁺ pore fits dehydrated K⁺, not Na⁺" · "3 Na⁺ out · 2 K⁺ in · net +1 out = electrogenic" · small tags "video 6" · "video 3" · "video 4".

## VO04 · Part 1: where does a voltage come from?  [Cinema]
> Part one. Diffusion potentials.
> Every cell in your body is slightly negative inside. You need two things to make that happen.
> First, a concentration gradient. Potassium is about one hundred and forty millimoles per litre inside the cell, and only about four outside.
> Second, a membrane that lets only one ion through. At rest, the membrane is full of potassium leak channels. They're open all the time.
> Gradient plus a selective door. That's all a battery needs.

**On screen:** Flow 02 (particles leaking through pores) 4 s → 3D A builds: membrane in the middle, K⁺ crowded inside "140 mmol/L", sparse outside "4 mmol/L", leak channels glow · ink labels "1 gradient" · "2 selective permeability" · "= battery".

## VO05 · Tug of war  [Cinema → Notebook]
> Watch what happens. Potassium starts leaking out, down its gradient.
> Each potassium ion carries a positive charge with it. But the big negative proteins inside can't follow. So every ion that leaves makes the inside a little more negative.
> Now the negative inside starts pulling potassium back.
> Think of it as a tug of war. That's an analogy. On one side, the concentration gradient pushes potassium out. On the other, the voltage pulls it back in.
> The voltage keeps growing until the two pulls are exactly equal. Then the net movement stops.

**On screen:** 3D A: K⁺ beads leave through channels, negative protein blobs stay inside, a "− − −" layer builds on the inner face, voltmeter needle swings negative · Notebook: two arrows drawn on a K⁺ ion: "chemical push → OUT" (thick) vs "electrical pull ← IN" (grows until equal) · "equal → net flow = 0".

## VO06 · Name it  [Notebook]
> The voltage made this way is a diffusion potential.
> The voltage at which the two pulls balance is that ion's equilibrium potential, also called its Nernst potential.
> And here's the part that surprises people. Very few ions have to move to make it. Far less than one in ten thousand of the potassium ions inside. The concentrations don't measurably change.
> In your exam, write: the equilibrium potential is the membrane potential at which the electrical force exactly balances the concentration gradient, so there is no net movement of that ion.

**On screen:** two terms written on: "diffusion potential" · "equilibrium (Nernst) potential = no NET flow" · sticky "ions moved: ≪ 1 in 10,000 · concentrations ~unchanged" · exam sentence on a yellow sticky.

## VO07 · The Nernst equation  [Notebook]
> So how big is that voltage? The Nernst equation tells you.
> At body temperature, for an ion with one charge, it's sixty-one, times the log of the concentration outside, divided by the concentration inside. The answer is in millivolts, and it's the voltage inside the cell.
> For a positive ion with a double charge, like calcium, divide sixty-one by two. For a negative ion, like chloride, flip the sign.
> Two inputs. The gradient and the charge. That's it.

**On screen:** formula builds term by term: **E = (61 / z) × log ( [out] / [in] ) mV** · labels "37 °C" · "z = charge" · "answer = inside voltage" · small notes "Ca²⁺: 61 ÷ 2" · "Cl⁻: flip the sign" · footnote "(some books: 61.5, same answer within 1 mV)".

## VO08 · Worked example: potassium  [Notebook]
> Let's work out potassium.
> Outside, four. Inside, one hundred and forty.
> Four divided by one forty is about one thirty-fifth.
> The log of one thirty-fifth is about minus one point five four.
> Times sixty-one. That's about minus ninety-four millivolts.
> So if potassium were the only ion that could move, the inside of the cell would sit at minus ninety-four.

**On screen:** K.worked page, each line writes on with the voice: "E_K = 61 × log (4 / 140)" → "4 / 140 ≈ 1/35" → "log (1/35) ≈ −1.54" → "61 × −1.54 ≈ **−94 mV**" · box around −94 · voltmeter doodle.

## VO09 · The tenfold shortcut and sodium  [Notebook]
> Here's a shortcut that saves you a calculator. A tenfold gradient gives sixty-one millivolts. A hundredfold gives a hundred and twenty-two.
> Sodium is the mirror image of potassium. It's about one hundred and forty-two outside and fourteen inside. That's tenfold.
> And sodium wants to come in, so the inside would go positive. Plus sixty-one millivolts.
> Use it. If sodium were the only ion that could move, the inside of the cell would be positive. Remember that for the next video.

**On screen:** ladder: "×10 → 61 mV" · "×100 → 122 mV" · Na⁺ box: "out 142 · in 14 = ×10" → "E_Na ≈ **+61 mV**" · arrow "Na⁺ IN → inside +".

## VO10 · Chloride, calcium and the order  [Notebook]
> Two more. Chloride is high outside and low inside, but it's negative, so its equilibrium potential is negative. Somewhere between about minus seventy and minus ninety, depending on the cell. In many cells it sits close to the resting potential.
> Calcium has the biggest gradient of all. Inside a resting cell it's about ten thousand times lower than outside. Even after dividing by two for its double charge, its equilibrium potential is over plus one hundred and twenty.
> Now line them up from the bottom. Potassium, about minus ninety-four. Chloride, just above. Sodium, plus sixty-one. Calcium at the top.
> Memory trick, climbing up: Keep CLimbing, Never CAve. K, Cl, Na, Ca.

**On screen:** vertical voltage scale (0 line in the middle) with markers placed as they're named: E_K ≈ −94 · E_Cl ≈ −70 to −90 (cell-dependent) · E_Na ≈ +61 · E_Ca ≈ +120 or more · climbing arrow up the scale · mnemonic "**K**eep **Cl**imbing, **N**ever **Ca**ve" (K · Cl · Na · Ca) with letters on yellow marker.

## VO11 · Exam trap 1  [Notebook]
> Exam trap. "At the equilibrium potential, the potassium gradient has disappeared." Tempting. Wrong.
> The gradient is still there. One forty inside, four outside. It's just balanced by the voltage.
> And potassium hasn't stopped moving. Ions still cross both ways. The inflow equals the outflow, so the net flow is zero.

**On screen:** K.trap: the wrong statement crossed out in ink · sticky "gradient still there · balanced by voltage · flow both ways, NET = 0" · two equal arrows across the membrane.

## VO12 · Checkpoint 1  [Notebook]
> Checkpoint one. Pause and answer.
> A membrane is permeable only to sodium. Sodium is ten times higher outside than inside. At equilibrium, what's the voltage inside? A: minus sixty-one. B: zero. C: plus sixty-one. D: plus one hundred and twenty-two.
> *(pause 3 seconds)*
> It's C. Tenfold gradient, sixty-one millivolts. Sodium moves in and carries positive charge with it, so the inside goes positive. D would need a hundredfold gradient.

**On screen:** K.mcq card, countdown, C circled · why lines "×10 = 61 mV" · "Na⁺ in → inside +".

## VO13 · Part 2: the resting membrane potential  [Cinema]
> Part two. The resting membrane potential.
> This is the voltage every nerve and muscle cell starts from. In a typical neuron, it's about minus seventy millivolts. In skeletal muscle and large nerve fibres, about minus ninety.
> Look at those numbers next to the ladder. Minus ninety is very close to potassium's minus ninety-four. Nowhere near sodium's plus sixty-one.
> So potassium is clearly in charge. The question is why it isn't exactly minus ninety-four.

**On screen:** Flow 03 (resting nerve cell) 4 s with ink "RMP" · Notebook: the voltage ladder from VO10 returns · two markers added: "neuron ≈ −70" · "skeletal muscle / large fibres ≈ −90" · circle around −90 sitting next to E_K −94.

## VO14 · The Goldman idea: a weighted vote  [Notebook]
> The answer is that sodium can leak a little too. At rest, the membrane is roughly a hundred times more permeable to potassium than to sodium. A hundred times, not infinitely.
> Picture a vote. That's an analogy. Each ion pulls the membrane towards its own equilibrium potential. But each ion's vote is weighted by how easily it crosses the membrane.
> Potassium has almost all the votes, so the result lands near minus ninety-four. Sodium's few votes drag it up a little.
> The equation that does this sum is the Goldman equation, or Goldman-Hodgkin-Katz. You don't need to solve it. You need the idea.
> In your exam, write: the resting membrane potential is set by the concentration gradients and the relative permeabilities of the ions, and lies closest to the equilibrium potential of potassium because the resting membrane is most permeable to potassium.

**On screen:** a voltage slider drawn along the ladder · K⁺ pulls towards −94 with a thick rope (label "high permeability"), Na⁺ pulls towards +61 with a thin thread ("~1/100") · slider stops just above −94 · ink "Goldman-Hodgkin-Katz = weighted vote" · exam sentence on a sticky.

## VO15 · Building minus ninety, and the pump's real job  [Notebook → Cinema]
> Here's how Guyton builds it for a large nerve fibre.
> Potassium leak alone gives minus ninety-four.
> Add the small sodium leak, and it rises to about minus eighty-six.
> Add the pump's own electrogenic effect, one extra positive charge out every cycle, and you get about another minus four. Total, about minus ninety.
> In a typical neuron, sodium leaks a bit more, so the resting potential sits higher, nearer minus seventy.
> Memory trick: K sets it, Na nudges it, the pump tops it up.
> So the pump adds only about four millivolts directly. Its real job is slower and bigger.
> Every second, a little potassium leaks out and a little sodium leaks in. The pump puts them back. It keeps the gradients there.
> Use it. Block the pump with a drug like ouabain. The voltage doesn't collapse instantly. It drops by those few millivolts, then fades slowly as the gradients run down.

**On screen:** K.chain as a stacking bar: "K⁺ leak → −94" · "+ Na⁺ leak → ≈ −86" · "+ pump (electrogenic) → ≈ −4 more" · "= ≈ −90 mV" · side note "neuron: more Na⁺ leak → ≈ −70" · mnemonic "K sets it · Na nudges it · the pump tops it up" → Cinema: 3D A: the pump (from video 4) cycling next to the leak channels, 3 Na⁺ out / 2 K⁺ in · ink "direct: ≈ −4 mV" · "real job: keeps the gradients" · mini graph: pump blocked → small step, then slow drift towards 0 (labelled "minutes to hours").

## VO16 · Use it: raise the outside potassium  [Notebook]
> Now back to our patient. What happens when the potassium outside the cell goes up?
> Run Nernst again. Double outside potassium, from four to eight.
> Eight over one forty is about one over seventeen and a half. The log is about minus one point two four. Times sixty-one, about minus seventy-six.
> Potassium's equilibrium potential has moved from minus ninety-four to minus seventy-six. And because the resting potential follows potassium, the cell depolarises by nearly twenty millivolts.
> The reason is simple. With less of a gradient, less potassium wants to leave. So less positive charge leaves, and the inside stays less negative.

**On screen:** 3D C (scene A re-run, outside K⁺ doubled: fewer beads leave, needle settles at −76) · K.worked second page: "E_K = 61 × log (8 / 140)" → "≈ 61 × −1.24" → "≈ **−76 mV**" · ladder arrow −94 → −76 labelled "depolarised ≈ 18 mV".

## VO17 · Case: why the heart stops  [Case file]
> Your kidneys get rid of most of the potassium you eat. When they fail, potassium builds up in the blood.
> At first, depolarised heart cells sit closer to threshold. They're more excitable.
> But if the membrane stays depolarised, the voltage-gated sodium channels get stuck in a shut state called inactivation. We'll meet it properly next video.
> Fewer working sodium channels means the signal spreads slowly through the heart. The ECG changes in order: tall peaked T waves, then a widening QRS. Then dangerous rhythms, ventricular fibrillation or the heart stopping.
> That's why a potassium of six and a half or more is treated as an emergency. Intravenous calcium is given first. It doesn't lower potassium. It steadies the heart cell membrane while other treatments push potassium back into cells.

**On screen:** Flow 05 (heart muscle fibres flickering) 4 s → case card returns: chain draws on "kidney failure → K⁺ out ↑ → RMP less negative → Na⁺ channels inactivated → slow conduction → arrhythmia" · hand-drawn ECG strip in three stages: "peaked T" → "wide QRS" → "VF / asystole" · sticky "K⁺ ≥ 6.5 = emergency · IV calcium protects the membrane first" · small note "mechanism only, not treatment advice".

## VO18 · Exam trap 2  [Notebook]
> Exam trap. "More positive potassium outside makes the inside relatively more negative, so hyperkalaemia hyperpolarises." It sounds logical. It's wrong.
> What sets the voltage is how much potassium leaves the cell. A smaller gradient means less potassium leaves. So the inside becomes less negative.
> Hyperkalaemia depolarises. Hypokalaemia goes the other way, and hyperpolarises.

**On screen:** K.trap: "hyperkalaemia → hyperpolarises" crossed out · sticky "K⁺ out ↑ → gradient ↓ → less K⁺ leaves → RMP less negative = DEPOLARISED" · small pair: "hyper-K → depolarise" · "hypo-K → hyperpolarise".

## VO19 · Checkpoint 2  [Notebook]
> Checkpoint two. Pause and answer.
> Why is the resting membrane potential of a nerve cell much closer to potassium's equilibrium potential than to sodium's? A: the pump moves more potassium than sodium. B: there's more potassium than sodium in the body. C: at rest the membrane is far more permeable to potassium. D: sodium has no concentration gradient.
> *(pause 3 seconds)*
> It's C. The resting membrane has many open potassium leak channels and very few routes for sodium. In the Goldman vote, potassium has most of the votes. A is true, but the pump only adds about four millivolts directly.

**On screen:** K.mcq card, countdown, C circled · mini weighted-vote rope doodle · note on A: "true, but only ≈ −4 mV".

## VO20 · Part 3: Gibbs-Donnan, the trapped proteins  [Cinema]
> Part three. Gibbs-Donnan.
> Inside every cell are big negative molecules that can't leave. Mostly proteins, plus organic phosphates like ATP.
> Picture a party where some guests are glued to their chairs. That's an analogy. They can't leave, and they change who else stays in the room.
> Because the trapped proteins are negative, they hold extra positive ions inside, like potassium. And they push negative ions that can move, like chloride, out.
> So even at equilibrium, the ions that can cross end up unevenly spread. More potassium inside. Less chloride inside.

**On screen:** 3D B: chamber split by a membrane, large negative protein blobs fixed on the left, K⁺ and Cl⁻ beads move until settled: more K⁺ left, less Cl⁻ left · ink "impermeant anions (proteins, organic phosphates)" · "→ diffusible ions unevenly spread".

## VO21 · The Donnan rule  [Notebook]
> There's one rule that tells you where it settles.
> Potassium inside times chloride inside equals potassium outside times chloride outside.
> The products are equal. The concentrations are not.
> And there's a catch. Add it all up, and the side with the proteins has more particles in total. The diffusible ions are uneven, and the proteins are on top of that.
> More particles inside means water moves in by osmosis. You saw that in video five.

**On screen:** formula on paper: **[K⁺]in × [Cl⁻]in = [K⁺]out × [Cl⁻]out** · underline "products equal, concentrations NOT" · worked illustration (on screen only, labelled "textbook example"): start KPr 100 | KCl 100 → end: K⁺ 133, Cl⁻ 33, Pr⁻ 100 | K⁺ 67, Cl⁻ 67 · particle totals circled "more inside" · water arrows inwards.

## VO22 · Why cells need the pump  [Cinema]
> Left alone, that would never stop. Water comes in, the cell swells, and eventually bursts.
> So what saves it? The sodium–potassium pump.
> Sodium leaks in slowly, but the pump throws it straight back out. So sodium behaves as if it can't get in. It's trapped outside, just like the proteins are trapped inside. The two balance, and the cell keeps its volume.
> Use it. When a cell runs out of ATP, in a stroke or a heart attack for example, the pump stops. Sodium, chloride and water flow in, and the cell swells. Doctors call that cytotoxic oedema.
> Memory trick: Proteins trapped, Particles pile up, Pump to the rescue.

**On screen:** Flow 04 (cell swelling) 4 s → 3D B: water flows in, the cell outline swells · pump switches on: Na⁺ thrown out, a dashed "Na⁺ effectively outside" wall appears, swelling stops · ink "pump makes Na⁺ act impermeant" · mini case tag "no ATP (ischaemia) → pump stops → Na⁺, Cl⁻, water in → cell swells (cytotoxic oedema)" · mnemonic "Proteins trapped · Particles pile up · Pump to the rescue".

## VO23 · Exam trap 3  [Notebook]
> Exam trap. "At Donnan equilibrium, each diffusible ion has the same concentration on both sides." Tempting. Wrong.
> It's the products that are equal, not the concentrations. Potassium is higher on the protein side. Chloride is lower.
> And that small imbalance of charge adds a few millivolts of its own. The Donnan potential.

**On screen:** K.trap: wrong statement crossed out · sticky "PRODUCTS equal: [K⁺]in·[Cl⁻]in = [K⁺]out·[Cl⁻]out" · "K⁺ in > out · Cl⁻ in < out" · small "→ small Donnan potential".

## VO24 · Checkpoint 3  [Notebook]
> Checkpoint three. Pause and answer.
> A cell's sodium–potassium pump is blocked with ouabain. What happens to the cell's volume over the next hour? A: it shrinks. B: it swells. C: it stays the same. D: it bursts within seconds.
> *(pause 3 seconds)*
> It's B. Without the pump, sodium is no longer kept out. Sodium and chloride enter, the trapped proteins stay, so there are more particles inside, and water follows. It swells over minutes to hours, not seconds.

**On screen:** K.mcq card with a mini cell outline, countdown, B circled · why chain "pump off → Na⁺ + Cl⁻ in → particles ↑ → water in → swells (slowly)".

## VO25 · Recap and final question  [Notebook]
> Let's recap.
> A gradient plus a selective membrane makes a diffusion potential. Where the electrical pull balances the gradient, that's the equilibrium potential.
> Nernst: sixty-one, times the log of outside over inside, divided by the charge. Potassium, minus ninety-four. Sodium, plus sixty-one. Keep CLimbing, Never CAve.
> The resting potential is a weighted vote. It sits near potassium because the membrane leaks potassium most. K sets it, Na nudges it, the pump tops it up.
> Hyperkalaemia depolarises, and that's what makes it dangerous for the heart.
> Trapped proteins make Gibbs-Donnan. The pump stops the cell swelling.
> Final question for the comments. A patient's blood potassium falls to two and a half. Does the resting potential get more negative or less negative, and why? Write your answer below.

**On screen:** recap page: formula "E = (61/z) log(out/in)" · ladder K −94 · Cl ≈ −70 to −90 · Na +61 · Ca > +120 · RMP: neuron ≈ −70, muscle ≈ −90 · stickies "Keep Climbing, Never Cave" · "K sets it, Na nudges it, the pump tops it up" · "hyper-K → depolarise" · "Proteins trapped · Particles pile up · Pump to the rescue" · final question card.

## VO26 · Next: the mock exam and the action potential  [Notebook]
> That's the end of General and Cell Physiology.
> The full mock exam for this sub-course is linked here. About fifty questions from all seven videos.
> Then Nerve and Muscle starts with the action potential. Today sodium mostly waited outside. Next time it finally rushes in.
> See you there.

**On screen:** end screen: two cards "Mock exam · General & Cell Physiology (~50 Qs)" and "Next: Nerve & Muscle 1 · The action potential" · subscribe · Theo waves · credit line "Written & reviewed by an MBBS medical student" + sources.

---

## Sources
- Guyton & Hall, Textbook of Medical Physiology, 14th ed., ch. 5 (Membrane Potentials and Action Potentials: diffusion potentials, Nernst and Goldman equations, origin of the resting membrane potential) and ch. 4 (Na⁺/K⁺ pump, electrogenic effect).
- Ganong's Review of Medical Physiology, 26th ed., ch. 2 and ch. 4 (Donnan effect, ion distribution, resting membrane potential, equilibrium potentials table).
- Boron & Boulpaep, Medical Physiology, 3rd ed., ch. 5–6 (Gibbs-Donnan equilibrium, pump-leak model and cell volume, GHK equation).
- UK Kidney Association, Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults (2020; severe ≥ 6.5 mmol/L, IV calcium for cardiac membrane protection).

## For the owner to check (MBBS)
- **Constant:** 61 mV used throughout (Guyton). 2.303RT/F at 37 °C ≈ 61.5 mV; brief said state it — the script says "some books use 61.5" on screen (VO07 footnote). Your lecturer may use 61.5: answers change by < 1 mV.
- **Sign convention:** script uses E = 61 log(out/in) for cations (inside voltage). Guyton writes it as −61 log(in/out); same result. Check your faculty's preferred form.
- VO01: normal serum K⁺ ≈ 3.5–5.0 mmol/L (some labs 5.3); patient K⁺ 7.5; peaked T waves.
- VO04/VO08: K⁺ inside 140, outside 4 mmol/L (Guyton fig. 5-1/5-2). E_K = 61 × log(4/140) = 61 × (−1.544) ≈ −94 mV (with 61.5: ≈ −95).
- VO06: fraction of K⁺ that must leave to set the potential: "far less than one in ten thousand" (my estimate for a 10 µm cell ≈ 1 in 25,000; smaller for bigger cells). Conservative wording; flag if your source gives a figure.
- VO09: Na⁺ out 142, in 14 → E_Na ≈ +61 mV (Guyton). Tenfold = 61 mV, hundredfold = 122 mV.
- VO10: E_Cl "about −70 to −90 depending on the cell" (Guyton's nerve figures: Cl⁻ out 103, in 4 → ≈ −86; many neurons ≈ −70 to −80; in many cells Cl⁻ is passively distributed near RMP). **Flag: cell-dependent.** E_Ca "over +120" (free Ca²⁺ ≈ 10⁻⁴ mM inside vs ≈ 1.2 mM ionised outside → ≈ +125; "≈ 10,000-fold gradient" is the round figure; total ECF Ca²⁺ 2.4 mM).
- VO13: RMP ≈ −70 mV typical neuron; ≈ −90 mV skeletal muscle and large myelinated nerve fibres (Guyton uses −90 for large fibres). Cardiac ventricular muscle is also ≈ −85 to −90 (not stated).
- VO14: resting K⁺:Na⁺ permeability ≈ 100:1 (Guyton: "about 100 times as permeable to K⁺ as to Na⁺"). Other books quote 1:0.01–0.05.
- VO15: Guyton's breakdown: K⁺ alone −94 → with Na⁺ leak (GHK) −86 → pump ≈ −4 → net ≈ −90 mV (large nerve fibre).
- VO15: ouabain blocks the pump; immediate loss of only the electrogenic few mV, then slow run-down of gradients over minutes–hours (time course is cell-dependent; stated loosely).
- VO16: E_K with K⁺ out 8: 61 × log(8/140) = 61 × (−1.243) ≈ −76 mV (≈ 18 mV depolarisation). Simplification: real RMP shifts somewhat less than E_K at near-normal K⁺ because of the Na⁺ term.
- VO17: kidneys excrete most (~90%) of daily K⁺ intake; initial ↑ excitability then Na⁺-channel inactivation → slowed conduction; ECG order peaked T → (PR prolongation, P flattening, not mentioned) → wide QRS → sine wave / VF / asystole; severe hyperkalaemia ≥ 6.5 mmol/L (UKKA 2020); IV calcium (gluconate or chloride) stabilises the myocardial membrane and doesn't lower K⁺; insulin-glucose and salbutamol shift K⁺ into cells ("other treatments"). Kept as mechanism, not advice; no doses given.
- VO20–VO21: Donnan product rule [K⁺]i[Cl⁻]i = [K⁺]o[Cl⁻]o; on-screen textbook example (100 mM KPr | 100 mM KCl → 133/33/100 | 67/67) assumes monovalent protein and fixed volumes — labelled "textbook example".
- VO22: pump-leak / "double Donnan": Na⁺ effectively impermeant; ischaemia → pump failure → Na⁺, Cl⁻, water in → cytotoxic oedema (e.g. stroke, myocardial infarction).
- VO23: Donnan potential is small (a few mV); wording "a few millivolts".
- VO24: ouabain → cell swelling over minutes–hours (classic experiment; time course cell-dependent).
- Quick recall answers assume video 6 covers gap junctions in cardiac muscle (connexons) and video 4 covers 3 Na⁺ out / 2 K⁺ in, electrogenic. Check against the final scripts of videos 4 and 6.
