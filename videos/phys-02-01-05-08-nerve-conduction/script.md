# Script: Nerve conduction · neurons and glia, how the impulse travels, myelin and saltatory conduction, nerve fibre types, nerve injury (topics 1, 5, 6, 7, 8)

**Course:** Physiology → Nerve & Muscle Physiology → topics 1, 5, 6, 7, 8 (Neurons and glia · Conduction of the nerve impulse · Myelination and saltatory conduction · Classification of nerve fibres · Nerve injury and regeneration) · **Target:** ~16 min
**Style:** Lecture v2 (WHY → PICTURE → HOW → NAME → USE; quick recall; one exam trap and one checkpoint per part; worked example; one viva) + **Physiology = in-depth understanding** (cause → effect chains, "what happens if…", graphs drawn while explained, one worked number, one clinical case that needs the mechanism). Calm and conversational.
**Voice:** the owner records it (read from `voice/RECORD.md`).
**Templates:** main = **Notebook** (the signature element is ONE hand-drawn "leaky cable" diagram of an axon that is built in Part 2, gets wrapped in myelin in Part 3 and is stripped again for MS and Guillain-Barré), breaks = **Cinema** (Flow clips + 3D) and **Case file**. Never more than ~90 s on one look.
*Italic lines in brackets* are directions, not spoken. **On screen** notes are for Claude's edit.
**Flow clips (16:9, in `clips/`):** 01 a pulse of light jumping gap to gap along a sheathed nerve fibre (hook) · 02 a single neuron floating in dark fluid · 03 gloved hand pressing a nylon monofilament on the sole of a foot · 04 a foot "falling asleep", toes flexing (pressure block) · 05 a cut cable bundle: strands of different thickness, some with thick coats.
**Claude's 3D (three.js):**
- **A · Local circuit currents on a bare axon (≈ 40 s, VO08–VO10).** A translucent unmyelinated axon (cylinder, length ≈ 12 units, diameter 1 unit) in dark fluid. An active zone (2 units long) glows yellow (inside +, outside −; small "+"/"−" sprites on each membrane face). Current is drawn as streams of small white particles: inside the axon they flow forward from the active zone; they cross the membrane outward 1–3 units ahead; outside they flow back toward the active zone and re-enter there, closing the loop. Particles crossing out ahead get fewer with distance (exponential fade, so the voltage ahead falls off). The patch just ahead reaches threshold and lights; the zone moves forward steadily at a constant speed (≈ 1 unit per second on screen). The patch behind turns grey for ≈ 2 s on screen ("refractory") and gets no particles crossing back in. Second take (VO10): diameter doubled; the internal particle stream is wider and denser and the outward crossings reach further ahead; the zone moves ≈ 1.4× faster (√2, unmyelinated rule). Must be exact: current flows inward at the active zone, outward ahead of it; loops close outside; behind is refractory; continuous (no jumping) in this scene.
- **B · Myelinated axon, saltatory conduction, and demyelination (≈ 55 s, VO13–VO15).** Same axon wrapped in glossy pale sleeves (internodes) separated by narrow bare gaps (nodes). Sodium channels drawn as small yellow dots: densely packed at each node, almost none under the myelin. Corner tag "not to scale: internode ≈ 1 mm, node ≈ 1 µm". Under the myelin the internal particle stream runs forward with almost no outward leak; only at the next node do particles cross out, that node flashes and fires. The glow appears node, node, node, while the internode lights faintly and passively (it is not dark). Split-screen race (8 s): bare axon of the same diameter vs myelinated; the myelinated pulse wins by a wide margin (show ≈ 10× on screen, label "5–50× faster"). Then demyelination: two internodes lose their sleeve (dissolve, 2 s); particles now leak out through the bare stretch; the next node's glow is dimmer and later (delay, 1.5 s), and in a second run it fails to light at all ("conduction block"). Must be exact: Na⁺ channels clustered at nodes; current flows passively under myelin; AP regenerated only at nodes; demyelinated stretch has few Na⁺ channels, so leak causes slowing or block.
- **C · Nerve injury and regeneration (≈ 40 s, VO26–VO27).** One peripheral axon with its Schwann cells and a thin outer tube (endoneurium, drawn as a transparent sleeve). A cut through the axon only (tube intact). Over "days" (time counter on screen, 0 → 14 days in 6 s) the distal axon breaks into fragments and the myelin into beads (ovoids); small round macrophages arrive and swallow the debris; Schwann cells line up in a column inside the tube (bands of Büngner). The proximal stump grows sprouts; one sprout with a growth cone enters the tube and advances along it at a steady rate (counter: "≈ 1 mm/day"). Ends with three short side-by-side states (6 s): neurapraxia (axon intact, one patch of myelin damaged, signal stops at that patch), axonotmesis (axon cut, tube intact), neurotmesis (whole nerve cut, tube ends apart, sprouts grow in the wrong directions). Must be exact: degeneration is distal to the cut; the cell body is intact; regrowth comes from the proximal stump; Schwann cells guide it.

**Claude's 2D (Notebook):** neuron map (dendrites → soma → hillock → axon → terminals) with the three shapes · glia page with mnemonic · the leaky-cable circuit (rm, ri, cm) · voltage-vs-distance curve (length constant, 37%) and voltage-vs-time curve (time constant, 63%) drawn on · the fibre-type table filling in row by row · susceptibility arrows (pressure / hypoxia / local anaesthetic) · nerve conduction study traces + K.worked · Seddon table · recap page.

---

## VO01 · Hook: two pains from one toe  [Cinema]
> Stub your toe. First you feel a sharp hit. Then, about a second later, the deep ache rolls in.
> Same toe. Same nerve. Two messages, arriving at different times.
> Because inside that nerve are cables of very different speeds. Today you'll see why.

**On screen:** Flow 01 (pulse jumping gap to gap) · white ink "1 toe · 2 pains" · timeline doodle: "sharp" at 0 s, "ache" at ≈ 1 s · Theo (hook pose) bottom right on "different speeds".

## VO02 · What you'll be able to do  [Notebook]
> By the end of this video you'll be able to do three things.
> Explain why myelinated fibres are so much faster than unmyelinated ones, and what goes wrong in multiple sclerosis and Guillain-Barré.
> Rank the nerve fibre types by speed, and say which one pressure, hypoxia or a local anaesthetic knocks out first.
> And calculate a conduction velocity, then grade a nerve injury.
> Five short parts, a checkpoint after each.

**On screen:** three numbered lines write on · roadmap 1 Neurons & glia · 2 Conduction · 3 Myelin · 4 Fibre types · 5 Injury & repair.

## VO03 · Quick recall  [Notebook]
> Quick recall. Three questions. Pause if you need to.
> One. Which ion causes the upstroke of the action potential?
> Two. Why does lidocaine take away pain before it takes away touch?
> Three. From the membrane potentials video. If the potassium outside the cell rises, what happens to the resting potential?
> *(pause 3 seconds)*
> One. Sodium, rushing in through voltage-gated sodium channels.
> Two. Small pain fibres are blocked first. Big touch fibres last. Today you'll see which fibres those are, by name.
> Three. It becomes less negative. The cell is partly depolarised.

**On screen:** K.recall card, three questions, countdown, answers tick in · a small yellow tag "small fibres first → Part 4" stays on the page edge.

## VO04 · Part 1: one neuron, four jobs  [Cinema → Notebook]
> Part one. Neurons and glia.
> A neuron has four jobs. Receive. Add up. Send. Hand over. Each part of the cell does one of them.
> Dendrites receive. The soma, the cell body, makes the proteins. The axon hillock adds up and decides. It's packed with sodium channels, so it has the lowest threshold.
> The axon sends. And the terminals hand over, to the next cell.
> By shape, there are three. Multipolar, like your motor neurons. Bipolar, in the retina. And pseudounipolar, one stalk that splits in two. Those are sensory neurons, in the dorsal root ganglion.
> By job, they're sensory, motor, or interneurons in between.

**On screen:** Flow 02 (neuron in the dark, 4 s) → Notebook neuron map draws left to right, each label appearing on its word: "dendrites: receive" · "soma: keeps it alive" · "axon hillock: adds up, decides (lowest threshold)" · "axon: sends" · "terminals: hand over" · three small shapes: multipolar (motor neuron) · bipolar (retina) · pseudounipolar (DRG) · K.mnemonic "Receive · Add up · Send · Hand over".

## VO05 · Glia: the support team  [Notebook]
> Now the support cells, the glia. Five types matter.
> Astrocytes mop up extra potassium and transmitter, and support the blood-brain barrier.
> Oligodendrocytes make myelin in the brain and spinal cord.
> Schwann cells make myelin in the peripheral nerves.
> Microglia are the brain's immune cells.
> And ependymal cells line the ventricles, and help make cerebrospinal fluid.
> Memory trick for the five. Some Old Men Eat Apples. Schwann, oligodendrocyte, microglia, ependymal, astrocyte.
> And to keep the myelin makers apart. The oligodendrocyte is an octopus. One cell, many arms, many central axons. The Schwann cell is single. One cell, one segment of one peripheral axon.

**On screen:** glia page, one doodle per type as it's named · K.mnemonic "Some Old Men Eat Apples" · K.compare two columns OLIGODENDROCYTE | SCHWANN CELL: where (CNS | PNS) · how many axons (many, "octopus" | one segment of one axon, "single") · disease (multiple sclerosis | Guillain-Barré) · last row greys out until Part 3.

## VO06 · Exam trap 1  [Notebook]
> Exam trap. Unmyelinated means no Schwann cell. Sounds logical. It's wrong.
> Unmyelinated fibres in peripheral nerves still sit in Schwann cells. Several thin axons tuck into grooves in one Schwann cell. It just doesn't wrap them in layers.
> So every peripheral axon has a Schwann cell. Only some get myelin.

**On screen:** K.trap: "unmyelinated = no Schwann cell" crossed out · sticky "unmyelinated = several axons in one Schwann cell, no wrapping" · cross-section doodle: one Schwann cell with 4 small axons in grooves vs one with a thick spiral around a single axon.

## VO07 · Checkpoint 1  [Notebook]
> Checkpoint one. Pause and answer.
> An autoimmune disease destroys myelin in the optic nerve and spinal cord. Which cell is the target? A: Schwann cell. B: oligodendrocyte. C: astrocyte. D: microglia.
> *(pause 3 seconds)*
> It's B. The optic nerve and spinal cord are central nervous system. Central myelin is made by oligodendrocytes, the octopus. That disease is multiple sclerosis, and we'll explain its symptoms in Part 3.

**On screen:** K.mcq card, countdown, B circled · octopus doodle pops in.

## VO08 · Part 2: how the impulse travels  [Cinema]
> Part two. Conduction of the nerve impulse.
> An action potential happens on one patch of membrane. So how does the next patch know to fire?
> At the active patch, sodium has flooded in, so the inside is positive. Just ahead, it's still negative.
> Positive charge flows forward inside the axon. It leaves through the membrane ahead, then loops back outside to the active patch. These loops are local circuit currents.
> That outward current depolarises the next patch to threshold. It fires, and passes the current on.

**On screen:** 3D A 0–25 s: active zone glows, particle loops flow forward inside, out ahead, back outside · the patch ahead lights, the zone moves on · labels "inside +" · "local circuit current" · "next patch → threshold → fires".

## VO09 · The leaky hose: length and time constants  [Notebook]
> Two numbers decide how fast this goes. Picture it like this. This is an analogy.
> An axon is a long leaky garden hose. Water flows along, but some leaks out through holes. And the wall is stretchy, so it has to bulge and fill before the pressure moves on.
> The holes are the membrane resistance. The stretchy wall is the membrane capacitance. It has to charge up before the voltage changes.
> The first number is the length constant. It's the distance a passive voltage travels before it falls to thirty-seven percent. Fewer leaks, or a wider hose, and it travels further.
> The second is the time constant. It's how long the membrane takes to reach sixty-three percent of a voltage change. A less stretchy wall means a shorter time constant, so each patch charges up faster.
> Conduction is fastest with a long length constant and a short time constant. Hold on to that. Myelin does both.
> In your exam, write: conduction velocity increases with a longer length constant and a shorter time constant.

**On screen:** hose doodle with holes and a bulging section, tag "analogy" · the hose turns into the leaky-cable circuit: ri along the inside, rm (resistors) and cm (capacitors) across the wall · graph 1 draws on: y = voltage, x = distance, curve falls, dashed line at 37 % → "λ length constant · ↑ with high rm, low ri" · graph 2: y = voltage, x = time, curve rises, dashed at 63 % → "τ time constant = rm × cm" · sticky with the exam line.

## VO10 · Diameter, and the one-way street  [Cinema → Notebook]
> Now use it. What happens if you double an axon's diameter?
> A wider tube has less internal resistance, so current goes further before leaking away. The length constant gets longer, and conduction gets faster.
> In a bare axon, speed rises with the square root of diameter. Double the width, about one point four times the speed.
> That's why the squid has a giant axon, about half a millimetre wide. Your spinal cord has no room for that. So we use myelin.
> Why only forward? The patch behind is refractory. Current flows back into it, but it can't fire.
> Stimulate an axon in the middle and impulses run both ways. In the body, they start at one end, so they travel one way.

**On screen:** 3D A 25–40 s: diameter doubles, the zone speeds up, label "×2 width → ≈ ×1.4 speed (√d)" · squid doodle "giant axon ≈ 0.5 mm" · Notebook: axon line, stimulus in the middle, two arrows outwards "lab: both ways" · behind each spike a grey block "refractory" · "body: starts at one end → one way".

## VO11 · Exam trap 2  [Notebook]
> Exam trap. Axons can only conduct in one direction. Tempting. Wrong.
> The axon itself can conduct either way. One-way travel in the body comes from the refractory patch behind the impulse, and from where impulses start. And at a synapse, only one side releases transmitter.

**On screen:** K.trap: "axons can only conduct one way" crossed out · sticky "axon can conduct both ways · one-way in vivo = refractory region + start point + synapse".

## VO12 · Checkpoint 2  [Notebook]
> Checkpoint two. Pause and answer.
> Which change would make a bare axon conduct faster? A: more leak channels in the membrane. B: a smaller diameter. C: lower internal resistance. D: higher membrane capacitance.
> *(pause 3 seconds)*
> It's C. Lower internal resistance means a longer length constant. More leaks and a smaller diameter shorten it. Higher capacitance slows charging.

**On screen:** K.mcq card, countdown, C circled · mini leaky-cable circuit, ri shrinking.

## VO13 · Part 3: why myelin makes it fast  [Cinema → Notebook]
> Part three. Myelin and saltatory conduction.
> Myelin is membrane wrapped round the axon many times. Like tape round our leaky hose.
> First, it raises membrane resistance. Far fewer leaks, so current travels further inside. Long length constant.
> Second, it lowers capacitance, because the insulator is thicker. Less charge is needed to change the voltage, so each stretch charges faster.
> Between the sheaths are tiny gaps, the nodes of Ranvier. That's where the sodium channels are packed. There are almost none under the myelin.

**On screen:** 3D B 0–15 s: sleeves wrap on, yellow Na⁺ dots dense at nodes only, tag "not to scale" · Notebook: tape wraps round the hose doodle, tag "analogy" · on the cable circuit rm gets bigger (↑ R) and cm smaller (↓ C) · arrows: "↑ rm → less leak → ↑ λ" · "↓ cm → less charge needed → faster charging" · label "node of Ranvier: Na⁺ channels packed".

## VO14 · Saltatory conduction  [Cinema]
> So the impulse is regenerated only at the nodes. Current flows quickly under the myelin. At the next node it reaches threshold, and fires a fresh action potential.
> It looks like it jumps, node to node. Saltare is Latin for to jump. Saltatory conduction.
> That makes it up to fifty times faster than a bare axon of the same size.
> And cheaper. Ions only cross at the nodes, so the pump has far less to put back.
> In your exam, write: myelin increases membrane resistance and decreases membrane capacitance, so current spreads further and faster, and the action potential is regenerated only at the nodes of Ranvier.

**On screen:** 3D B 15–35 s: node-to-node conduction, internodes faintly lit · split-screen race bare vs myelinated, label "5–50× faster" · coin icon at the nodes only "less pump work = less ATP" · sticky with the exam line.

## VO15 · Case file: strip the myelin  [Case file]
> So what happens if you strip the myelin?
> Current now leaks out through the bare stretch. The next node gets less, and reaches threshold late. Conduction slows. If too much leaks, the node never fires. That's conduction block.
> In multiple sclerosis, the immune system attacks central myelin. Patches in the optic nerve blur vision. Patches in the cord cause weakness or numbness. Heat can make symptoms worse for a while, because it makes conduction block more likely.
> In Guillain-Barré syndrome, the attack hits peripheral myelin, the Schwann cell's. Often a few weeks after an infection. Weakness climbs from the legs upward, and reflexes vanish. If it reaches the breathing muscles, it's an emergency.
> Same mechanism, two addresses.

**On screen:** 3D B 35–55 s: two sleeves dissolve, particles leak out, next node fires late, then fails · stamp "leak → slow → block" · case card 1 "Multiple sclerosis · CNS · oligodendrocyte myelin · optic neuritis · heat worsens (Uhthoff)" · case card 2 "Guillain-Barré · PNS · Schwann cell myelin · ascending weakness · areflexia · watch breathing" · the Part 1 compare table: last row fills in.

## VO16 · Exam trap 3  [Notebook]
> Exam trap. Myelin speeds conduction by increasing capacitance. It's the opposite.
> Myelin decreases capacitance and increases resistance. Less charge needed, less leak. Write both directions the right way round.

**On screen:** K.trap: "myelin ↑ capacitance" crossed out · sticky "myelin: ↓ C, ↑ R" in big yellow arrows.

## VO17 · Checkpoint 3  [Notebook]
> Checkpoint three. Pause and answer.
> In a demyelinated segment, why can conduction fail completely? A: sodium channels under the old myelin are too many. B: current leaks out, so the next node doesn't reach threshold. C: the length constant gets longer. D: the potassium pump stops.
> *(pause 3 seconds)*
> It's B. Without insulation, current escapes before the next node. The length constant gets shorter, not longer. And the bare stretch has few sodium channels to rescue it.

**On screen:** K.mcq card, countdown, B circled · 3D B still: the dim node that failed.

## VO18 · Viva  [Notebook]
> Viva question. Answer out loud before I do.
> Why does myelination increase conduction velocity?
> *(pause 5 seconds)*
> Three marking points. One. Higher membrane resistance, so less leak and a longer length constant. Two. Lower capacitance, so less charge is needed and each segment depolarises faster. Three. Sodium channels sit at the nodes, so the action potential is regenerated only there. Saltatory conduction, which also saves energy.

**On screen:** viva card "Why does myelination increase conduction velocity?" · 5-s timer · three ticks write on: "① ↑ rm → ↑ λ" · "② ↓ cm → faster charging" · "③ Na⁺ at nodes → saltatory, less ATP" · small tag "viva mode in the app".

## VO19 · Part 4: the nerve fibre types  [Cinema → Notebook]
> Part four. Classification of nerve fibres.
> A nerve is a bundle of fibres of different sizes. Bigger and myelinated means faster.
> Erlanger and Gasser named them by letter. Fastest to slowest, it simply follows the alphabet. A alpha, A beta, A gamma, A delta, then B, then C.
> A alpha. The biggest, about seventy to a hundred and twenty metres per second. Muscle position sense, and the motor nerves to skeletal muscle.
> A beta, thirty to seventy. Touch and pressure.
> A gamma, fifteen to thirty. Motor to the muscle spindles.
> A delta, twelve to thirty. Sharp, fast pain and cold. That's your first pain from the toe.
> B, three to fifteen. Preganglionic autonomic fibres.
> And C. No myelin at all. About half a metre to two metres per second. Slow, aching pain, warmth, and postganglionic autonomic fibres. That's your second pain.
> For the jobs, remember: Action, Brush, Gauge, Dagger, Before, Crawl. Action and position. A brush of touch. Gauging the spindle. A dagger of pain. Before the ganglion. And the crawling ache.

**On screen:** Flow 05 (cut cable bundle, 4 s) → K.table fills in row by row as each is spoken: FIBRE · myelin · diameter · speed · job — Aα · yes · 12–20 µm · 70–120 m/s · proprioception, somatic motor | Aβ · yes · 5–12 · 30–70 · touch, pressure | Aγ · yes · 3–6 · 15–30 · motor to spindles | Aδ · yes · 2–5 · 12–30 · fast pain, cold | B · yes (thin) · < 3 · 3–15 · preganglionic autonomic | C · no · 0.4–1.2 · 0.5–2 · slow pain, warmth, postganglionic · K.mnemonic "Action · Brush · Gauge · Dagger · Before · Crawl" · toe timeline from VO01 returns: "sharp = Aδ · ache = C".

## VO20 · The number system  [Notebook]
> There's a second system, only for sensory fibres from muscle and skin. Roman numerals. Lloyd and Hunt.
> One a, from the muscle spindle. One b, from the Golgi tendon organ. Both are A alpha size.
> Two is touch and the secondary spindle endings, A beta size. Three is A delta. Four is C.
> So: letters for any fibre, numbers for sensory ones. One is the fastest, four the slowest.

**On screen:** the table gains a right-hand column "Lloyd–Hunt": Ia spindle · Ib Golgi tendon organ → Aα · II → Aβ · III → Aδ · IV → C · sticky "letters = all fibres · numbers = sensory only".

## VO21 · What blocks which fibre first  [Cinema → Notebook]
> Exam favourite. Which fibres fail first?
> Sit cross-legged too long, and your foot falls asleep. Pressure blocks the biggest fibres first, the A fibres. Position sense and touch go. Pain fibres hold on longest.
> Hypoxia hits B fibres first.
> Local anaesthetics do the opposite of pressure. They block the smallest fibres first. C and A delta. So pain goes, and pressure stays. That's your dentist again.
> Memory trick. Pressure picks the plump. Anaesthetic likes the little. Hypoxia hits B.
> Diabetic neuropathy damages the longest nerves first, so it starts in the feet. Clinics press a ten-gram nylon filament on the sole. Can't feel it? That's loss of protective sensation. A stone in the shoe could go unnoticed.

**On screen:** Flow 04 (foot falling asleep) → three arrows: "PRESSURE → A first" · "HYPOXIA → B first" · "LOCAL ANAESTHETIC → C (and Aδ) first" · K.mnemonic "Pressure picks the plump · Anaesthetic likes the little · Hypoxia hits B" · Flow 03 (monofilament on the sole) with a hand-drawn circle on the bend, label "10 g monofilament · protective sensation" · stocking outline on a foot doodle "longest fibres first".

## VO22 · Worked example: conduction velocity  [Notebook]
> How do we measure speed in a real patient? A nerve conduction study.
> Stimulate the median nerve at the wrist and record from a thumb muscle. The response comes three and a half milliseconds later.
> Now stimulate at the elbow. Seven and a half milliseconds.
> Why not use one latency? Each includes time at the neuromuscular junction and in the muscle. Subtract them, and that cancels out.
> Seven and a half minus three and a half is four milliseconds. The distance between the two points is two hundred and forty millimetres.
> Two hundred and forty millimetres over four milliseconds is sixty millimetres per millisecond. That's sixty metres per second. A normal arm motor nerve is above about fifty.
> What if the difference were eight milliseconds? Thirty metres per second. That's demyelination, like Guillain-Barré. Normal speed but a small response? Think lost axons.

**On screen:** K.worked: arm doodle, stimulator at wrist and elbow, recording electrode on the thumb muscle · two traces stacked: wrist 3.5 ms · elbow 7.5 ms · step 1 "7.5 − 3.5 = 4.0 ms (NMJ + muscle time cancels)" · step 2 "distance = 240 mm" · step 3 "240 mm ÷ 4.0 ms = 60 mm/ms = 60 m/s" · note "normal upper-limb motor ≳ 50 m/s" · step 4 "Δ = 8 ms → 30 m/s → demyelination" · small note "small amplitude, normal speed → axon loss" · "illustrative values".

## VO23 · Exam trap 4  [Notebook]
> Exam trap. Local anaesthetics block the big fibres first, like pressure does. Wrong.
> Pressure picks the plump. Anaesthetic likes the little. Mix them up, and your dentist would leave the pain and take the touch.

**On screen:** K.trap: "local anaesthetic blocks A fibres first" crossed out · sticky "LA: C & Aδ first · pressure: A first · hypoxia: B first".

## VO24 · Checkpoint 4  [Notebook]
> Checkpoint four. Pause and answer.
> A tight plaster cast presses on a nerve for hours. Which sensation is likely to be lost first? A: slow burning pain. B: vibration and position sense. C: warmth. D: sweating.
> *(pause 3 seconds)*
> It's B. Pressure blocks the largest fibres first, and vibration and position travel in big A fibres. Slow pain and warmth use C fibres, the last to go. Sweating is autonomic, carried by small fibres.

**On screen:** K.mcq card, countdown, B circled · fibre table rows Aα/Aβ highlighted.

## VO25 · Part 5: when a nerve is cut  [Cinema]
> Part five. Nerve injury and regeneration.
> An axon can be a metre long, but its proteins come from the cell body. Cut it, and the far part starves.
> So within days, the axon distal to the cut breaks into fragments. Its myelin breaks down too. Macrophages and Schwann cells clear the debris. That's Wallerian degeneration.
> The cell body swells and its Nissl substance disperses. Chromatolysis. Repair mode.
> Schwann cells then line up into tubes, the bands of Büngner. The stump sprouts, and one sprout follows the tube to its target.
> It grows at about one millimetre a day. About an inch a month.
> Schwann cells make this possible. In the brain and cord, oligodendrocytes and scar tissue block regrowth, so central axons barely regenerate.

**On screen:** 3D C 0–30 s: cut, day counter, distal fragments and myelin beads, macrophages, Schwann columns, growth cone advancing, counter "≈ 1 mm/day" · Notebook labels "distal to cut = Wallerian degeneration" · "cell body: chromatolysis" · "bands of Büngner = guide" · K.compare PNS vs CNS: "Schwann cells help → regrows" | "oligodendrocytes + glial scar → little regrowth".

## VO26 · Seddon's three grades  [Notebook]
> Not every injury cuts the axon. Seddon graded them in three.
> Neurapraxia. The axon is intact. A patch of myelin is damaged, so conduction is blocked there. No Wallerian degeneration. Recovery in days to weeks. Like the arm that's numb after you sleep on it.
> Axonotmesis. The axon is cut, but its connective-tissue tube survives. Wallerian degeneration, then regrowth along the same tube. Good, but slow.
> Neurotmesis. The whole nerve is cut. Sprouts lose their way. Without surgical repair, recovery is poor.
> Memory trick. Pause, Axon, Total.
> Use it. An axonotmesis two hundred and fifty millimetres from its muscle. At one millimetre a day, that's about two hundred and fifty days. Around eight months.

**On screen:** 3D C 30–40 s: three side-by-side states · Seddon table builds: GRADE · what's damaged · Wallerian? · recovery — Neurapraxia · myelin only · no · days–weeks (full) | Axonotmesis · axon, tube intact · yes · months, good | Neurotmesis · whole nerve · yes · poor without surgery · K.mnemonic "Pause · Axon · Total" · K.worked mini "250 mm ÷ 1 mm/day ≈ 250 days ≈ 8 months".

## VO27 · Exam trap 5  [Notebook]
> Exam trap. Every nerve injury causes Wallerian degeneration. Wrong.
> Neurapraxia doesn't. The axon is never cut, so the distal part stays alive. That's why it recovers in weeks, not months.

**On screen:** K.trap: "all nerve injuries → Wallerian degeneration" crossed out · sticky "neurapraxia: axon intact → no Wallerian degeneration".

## VO28 · Checkpoint 5  [Notebook]
> Checkpoint five. Pause and answer.
> A fracture cuts axons in a nerve, but the nerve sheath stays continuous. What grade is it, and what do you expect? A: neurapraxia, recovery in days. B: axonotmesis, slow regrowth at about one millimetre a day. C: neurotmesis, no recovery without surgery. D: no injury, because the sheath is intact.
> *(pause 3 seconds)*
> It's B. Axons cut, tube intact. That's axonotmesis. The distal axon degenerates, then regrows along its old tube.

**On screen:** K.mcq card, countdown, B circled · Seddon table, axonotmesis row highlighted.

## VO29 · Recap and final question  [Notebook]
> Let's recap on one page.
> Glia: Some Old Men Eat Apples. Oligodendrocyte, the octopus, for central myelin. Schwann, single, for peripheral.
> Local circuit currents carry the impulse. Long length constant, short time constant, faster.
> Myelin raises resistance, lowers capacitance, and the impulse jumps node to node. Lose it centrally, MS. Peripherally, Guillain-Barré.
> A alpha to C, fastest to slowest. Up to a hundred and twenty metres per second, down to half a metre. Pressure picks the plump, anaesthetic likes the little, hypoxia hits B.
> Velocity equals distance over the latency difference. Injury: pause, axon, total. Regrowth about one millimetre a day.
> The full mnemonic sheet for this video is free. Link in the description.
> Final question for the comments. A patient with Guillain-Barré has a median nerve velocity of twenty-five metres per second. Using length constant and capacitance, explain why the nerve got slower.

**On screen:** recap page (screenshot-ready): the myelinated leaky-cable diagram · stickies "Some Old Men Eat Apples" · "octopus vs single" · "↑ R, ↓ C" · "Action · Brush · Gauge · Dagger · Before · Crawl" · "Pressure picks the plump · Anaesthetic likes the little · Hypoxia hits B" · "Pause · Axon · Total" · numbers "Aα 70–120 m/s · C 0.5–2 m/s · ≈ 1 mm/day · CV = distance ÷ Δlatency" · final question card · "free mnemonic sheet · link below".

## VO30 · Next video  [Notebook]
> The impulse has reached the end of the axon. Next, it has to cross a gap to the next cell. The synapse. Calcium, vesicles, and why a synapse only works one way.
> See you there.

**On screen:** end screen: next video "The synapse · how neurons talk" · practice questions (free) · subscribe · Theo (end-screen pose) waves · credit line + sources.

---

## Sources
- Guyton & Hall, Textbook of Medical Physiology, 14th ed., ch. 5 (propagation of the action potential, local circuits, myelin, saltatory conduction, energy saving, velocity 0.25 to 100 m/s) and ch. 47 (Sensory receptors, neuronal circuits: physiological classification of nerve fibres, Lloyd–Hunt groups)
- Ganong's Review of Medical Physiology, 26th ed., ch. 4 (Excitable Tissue: Nerve: neurons and glia, orthodromic and antidromic conduction, nerve fibre types and function table, relative susceptibility to hypoxia, pressure and local anaesthetics, nerve injury and regeneration)
- Boron & Boulpaep, Medical Physiology, 3rd ed., ch. 7 (cable properties: length constant, time constant, effect of myelin on capacitance and resistance) and ch. 11 (glial cells)
- Seddon HJ. Three types of nerve injury. Brain 1943;66:237–288 (neurapraxia, axonotmesis, neurotmesis)
- Kimura J., Electrodiagnosis in Diseases of Nerve and Muscle, 4th ed. (motor conduction velocity = distance ÷ latency difference; normal values)
- NICE NG19, Diabetic foot problems (10 g monofilament for loss of protective sensation)

## For the owner to check (MBBS)
- VO01 first pain (Aδ) then second pain (C) about a second later from the toe: toe-to-cord ≈ 1 m; Aδ 12–30 m/s → ≈ 0.03–0.08 s; C ≈ 1 m/s → ≈ 1 s. "About a second later" is a round figure.
- VO04 axon hillock (initial segment) has the lowest threshold because of high Na⁺ channel density. Pseudounipolar = DRG sensory neurons; bipolar = retina (also olfactory, vestibulocochlear ganglia).
- VO05 glia: (not stated in VO) older texts say glia outnumber neurons 10:1; recent counts ≈ 1:1. Astrocyte roles (K⁺ buffering, transmitter uptake, BBB support); microglia = immune (mesodermal/yolk-sac origin, not mentioned in VO); ependymal cells line ventricles, choroid plexus epithelium makes CSF (I said "help make").
- VO05/VO06 oligodendrocyte myelinates many axons (up to ~50 internodes, not stated); Schwann cell = one internode of one axon; non-myelinating Schwann cells hold several unmyelinated axons (Remak bundles).
- VO09 length constant = distance to 1/e ≈ 37 %; λ = √(rm/ri). Time constant = time to 1 − 1/e ≈ 63 %; τ = rm·cm. Velocity ∝ λ/τ. (Note: τ = rm·cm and myelin raises rm, but the drop in cm and the jump between nodes dominate; I kept the VO line to "less stretchy wall → shorter τ" to avoid this side issue. Check your lecturer is happy.)
- VO10 unmyelinated velocity ∝ √diameter; myelinated ∝ diameter (≈ 6 m/s per µm, not stated). Squid giant axon ≈ 0.5 mm (up to 1 mm). In vitro conduction both ways (antidromic) vs one way in vivo.
- VO13 capacitance ∝ 1/thickness of insulator (more myelin layers → lower C). Na⁺ channels at nodes ≈ 1000–2000/µm² vs very few in internodes (numbers not stated).
- VO14 "up to fifty times faster" (Guyton: 5- to 50-fold). Energy saving: Guyton says up to ~100-fold less ion movement; I said "far less".
- VO15 MS: CNS demyelination, optic neuritis, Uhthoff's phenomenon (heat ↑ conduction block). GBS: PNS (AIDP), often post-infection (Campylobacter), ascending weakness, areflexia, respiratory failure risk; CSF protein ↑ with normal cells not stated. Only mechanism and recognition, no treatment advice.
- VO19 table values (Ganong Table 4-1 style): Aα 12–20 µm, 70–120 m/s; Aβ 5–12 µm, 30–70; Aγ 3–6 µm, 15–30; Aδ 2–5 µm, 12–30; B < 3 µm, 3–15; C 0.4–1.2 µm, 0.5–2. Aδ = fast pain and cold; C = slow pain, warmth, postganglionic sympathetic. Check against your course table (some list Aδ for cold, C for warm and cold).
- VO20 Lloyd–Hunt: Ia spindle primary, Ib Golgi tendon organ (both Aα), II spindle secondary + touch/pressure (Aβ), III (Aδ), IV (C). Strictly applied to sensory (afferent) fibres.
- VO21 / VO23 susceptibility (Ganong): hypoxia B > A > C; pressure A > B > C; local anaesthetic C > B > A (Aδ also early clinically). Pins and needles / "foot asleep" = pressure + ischaemia; I attributed the early loss to pressure only. 10 g Semmes–Weinstein monofilament = loss of protective sensation (large-fibre). Diabetic neuropathy length-dependent ("stocking").
- VO22 worked example illustrative: wrist 3.5 ms, elbow 7.5 ms, 240 mm → 60 m/s. Normal median motor CV ≳ 49–50 m/s (lab-dependent). Demyelination: marked slowing (< ~70–75 % of lower limit), conduction block; axonal loss: reduced amplitude, near-normal CV.
- VO24 plaster cast question: pressure → large-fibre loss first (vibration/proprioception). Sweating = postganglionic sympathetic C fibres (I said "small fibres").
- VO25 Wallerian degeneration distal to the cut, starts within days; chromatolysis in the soma; bands of Büngner; regeneration ≈ 1 mm/day (≈ 1 inch/month; range 1–3 mm/day in texts). CNS: oligodendrocyte inhibitors (Nogo, MAG) + astrocytic glial scar.
- VO26 Seddon grades as written; "Saturday night palsy" example for neurapraxia (radial nerve compression) described without naming it. Worked: 250 mm ÷ 1 mm/day ≈ 250 days ≈ 8 months (ignores the initial delay before regrowth starts).
- VO29 final question: 25 m/s in GBS (≈ half normal) is a plausible demyelinating value.
