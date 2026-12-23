# Script: The synapse · how neurons talk, EPSPs and IPSPs, summation and the properties of synapses (topics 9, 10, 11)

**Course:** Physiology → Nerve & Muscle Physiology → topics 9–11 (The chemical synapse · EPSPs, IPSPs and synaptic integration · Properties of synapses) · **Target:** ~16 min
**Style:** Lecture v2 (WHY → PICTURE → HOW → NAME → USE; quick recall; one exam trap and one checkpoint per part; worked example; one viva) + **Physiology = in-depth understanding** (every mechanism as a cause → effect chain, two "what happens if" per part, graphs drawn while explained, one clinical case: tetanus). Calm and conversational.
**Voice:** the owner records it (read from `voice/RECORD.md`).
**Templates:** main = **Notebook** (the signature element is ONE hand-drawn postsynaptic voltage–time graph, axes first, that builds up through Part 2: rest line, threshold line, one EPSP, one IPSP, then temporal and spatial summation stacking up to a spike), breaks = **Cinema** (Flow clips + 3D) and **Case file** (tetanus). Never more than ~90 s on one look.
*Italic lines in brackets* are directions, not spoken. **On screen** notes are for Claude's edit.
**Flow clips (16:9, in `clips/`, look line "Midnight blue and teal-cyan bioluminescence, like a deep-sea glow, mysterious and calm."):** 01 city light trails converging into one junction at night (hook: many inputs, one decision) · 02 glowing particles crossing a narrow gap and docking (the cleft) · 03 ring-shaped protein that twists open when a molecule docks (ionotropic receptor) · 04 one cell body covered in knob-like endings, sparks adding up to one flash (convergence, summation) · 05 particles chopped and cleared from a gap (ending the signal). Optional reuse: video 4's shot 05 (nerve ending releasing vesicles), if it came out well.
**Claude's 3D (three.js):** A the presynaptic terminal, release step by step (action potential arrives → calcium channels open → calcium binds synaptotagmin → SNARE zipper → fusion → transmitter crosses the cleft), with a "toxin scissors" variant · B ionotropic vs metabotropic receptor side by side with two clocks · C the integrating neuron (excitatory and inhibitory knobs, decremental spread to the axon hillock, fire / no fire, presynaptic inhibition on one terminal).
**Claude's 2D (Notebook):** the EPSP/IPSP graph (drawn live, then reused for summation and the worked example) · release chain · SNARE "V and S" sketch · DUE removal diagram · electrical vs chemical K.compare · presynaptic vs postsynaptic inhibition sketch · reflex-arc delay sketch · facilitation / PTP / fatigue bar traces · pH and hypoxia excitability scale · convergence and divergence arrows.

---

## VO01 · Hook: the lock in the jaw  [Cinema]
> A motor neuron in your spinal cord gets thousands of inputs. Some say "contract". Some say "relax". It turns all of them into one decision.
> Now a wound gets infected with tetanus. Days later, the jaw locks and the back arches in spasm.
> The muscles are healthy. The toxin cut one protein, at one synapse. Today, we find out which one.

**On screen:** Flow 01 (city light trails merging into one junction) under line 1 · ink circle on the junction "one decision" · cut to Case file card "Tetanus: lockjaw, spasms" (no patient images, text card only) · white ink title "The synapse" · Theo (hook pose) bottom right on "which one".

## VO02 · What you'll be able to do  [Notebook]
> By the end of this video you'll be able to do three things.
> Walk a signal across a chemical synapse, from calcium to the receptor, and say how it's switched off.
> Add up EPSPs and IPSPs and predict whether a neuron fires.
> And explain the properties of synapses, from delay and fatigue to why acidosis can put you in a coma.
> Three parts. A checkpoint after each.

**On screen:** three numbered lines write on · roadmap: 1 The chemical synapse · 2 EPSPs, IPSPs, summation · 3 Properties of synapses.

## VO03 · Quick recall  [Notebook]
> Quick recall. Three questions. Pause if you need to.
> One. From the last video. Why does a myelinated axon conduct faster than an unmyelinated one of the same size?
> Two. What causes the absolute refractory period?
> Three. From the junctions video. Gap junctions are built from which protein?
> *(pause 3 seconds)*
> One. The action potential jumps from node to node. That's saltatory conduction. Myelin raises membrane resistance and lowers capacitance, so less charge leaks away between nodes.
> Two. Sodium channel inactivation. The ball is in the pore.
> Three. Connexins. Six of them make a connexon. Keep that one. It comes back in ten minutes.

**On screen:** K.recall card, three questions, countdown, answers tick in · tiny sketches: myelinated axon with nodes and a jumping arc · ball-and-chain channel · six-piece ring "connexon".

## VO04 · Part 1: the gap problem  [Cinema]
> Part one. The chemical synapse.
> The action potential reaches the end of the axon, and there's a gap, about twenty to thirty nanometres wide. The current can't jump it.
> So the neuron changes the message into a chemical, and back again on the other side.
> Picture it like this. This is an analogy. You're shouting across a river that's too wide. So you write a note, put it in a bottle, and throw it. Someone on the far bank reads it and acts.

**On screen:** Flow 02 (glowing particles crossing a narrow gap, docking on the far side) · labels write on: "presynaptic terminal" · "synaptic cleft ≈ 20–30 nm" · "postsynaptic membrane" · small doodle: note in a bottle across a river, tag "analogy" · K.chain "electrical → chemical → electrical".

## VO05 · Calcium opens the door  [Cinema]
> Step one. The action potential spreads into the terminal and depolarises it.
> That opens voltage-gated calcium channels, clustered right next to the vesicles, at sites called active zones.
> Calcium outside is about ten thousand times higher than inside. So it floods in.
> No calcium, no release. That's the rule to remember.
> What happens if you lower calcium in the fluid around the synapse? Less calcium enters, fewer vesicles fuse, and the signal weakens. Raise magnesium, which competes with calcium at those channels, and you get the same thing.

**On screen:** 3D A 0–6 s: the terminal, a bright ring (the action potential) arrives along the axon · calcium channels at the active zone flick open · calcium beads stream in · ink note "Ca²⁺ out ≈ 10,000 × Ca²⁺ in" · sticky "No Ca²⁺, no release" · "what if" card: "Ca²⁺ ↓ or Mg²⁺ ↑ → less release".

## VO06 · The SNARE zipper  [Cinema]
> Step two. The vesicles full of transmitter are already docked at the membrane, held there by proteins called SNAREs.
> One SNARE sits on the vesicle: synaptobrevin, also called VAMP. Two sit on the target membrane: syntaxin, and SNAP twenty-five.
> Picture it as a zip. This is an analogy. One half on the vesicle, the other half on the membrane.
> Calcium binds a sensor on the vesicle called synaptotagmin. The zip closes all the way, pulls the two membranes together, and they fuse.
> The vesicle opens into the cleft and empties its transmitter. That's exocytosis.
> Memory trick. V for the vesicle: VAMP. S for the surface: syntaxin and SNAP twenty-five.
> In your exam, write: calcium entry through voltage-gated calcium channels triggers vesicle fusion via the SNARE complex, with synaptotagmin as the calcium sensor.

**On screen:** 3D A 6–15 s: calcium binds synaptotagmin on a docked vesicle · SNARE helices twist into one bundle (synaptobrevin from the vesicle, syntaxin + SNAP-25 from the membrane) · fusion pore opens, transmitter spills into the cleft · 2D sketch beside it: vesicle "V = VAMP" · membrane "S = Syntaxin, SNAP-25" · zip doodle tagged "analogy" · K.mnemonic "V for vesicle · S for surface" · exam line on a sticky.

## VO07 · Case file: the scissors  [Case file]
> Back to tetanus. The toxin is a pair of molecular scissors. It cuts synaptobrevin.
> No synaptobrevin, no zip. The vesicle sits at the membrane and can never fuse.
> But not at the muscle. It travels up the motor nerve into the spinal cord, into the inhibitory neurons that calm the motor neurons down. Their glycine and GABA are never released.
> So the motor neurons lose their brakes. They fire nonstop. Rigid muscles, lockjaw, spasms.
> Botulinum toxin cuts SNAREs too, but it stays at the nerve endings that release acetylcholine, including the ones on muscle. So the muscle goes floppy. More on that next video.
> Picture it this way. This is an analogy. Tetanus cuts the brakes. Botulinum cuts the accelerator.

**On screen:** Case file card "Tetanus" · 3D A variant: scissors snip synaptobrevin, docked vesicle stays stuck, nothing released · K.chain "toxin → spinal inhibitory neuron → synaptobrevin cut → no glycine / GABA → motor neuron disinhibited → spastic paralysis" · second card "Botulinum: SNAREs cut at ACh terminals → no ACh → flaccid paralysis" · K.mnemonic "Tetanus cuts the brakes · Botulinum cuts the accelerator" (tag "analogy").

## VO08 · Two kinds of receptor  [Cinema]
> Step three. The transmitter crosses the cleft by diffusion and binds receptors on the postsynaptic membrane. There are two families.
> Ionotropic receptors are the channel. The transmitter binds, the channel opens, and ions flow within about a millisecond. Nicotinic acetylcholine receptors work like this.
> Metabotropic receptors are G-protein coupled. The transmitter binds, a G protein switches on, and it opens a separate channel or changes a second messenger. Slower, tens to hundreds of milliseconds, but longer lasting. Muscarinic receptors are the classic example.
> You've met this order before. I Get Kinda Nervous. Ion channel is fastest. G protein next.
> Memory trick for today. Ionotropic: it IS the channel. Metabotropic: it sends a Message.
> In your exam, write: ionotropic receptors are ligand-gated ion channels giving fast, brief responses. Metabotropic receptors act through G proteins, giving slower, longer-lasting responses.

**On screen:** Flow 03 (ring protein twists open as a molecule docks) 4 s → 3D B: left ionotropic channel opens at once, ions pour through, clock "≈ 1 ms" · right seven-pass receptor, G protein splits, its βγ part drifts to a separate K⁺ channel which opens later, clock "tens–hundreds of ms" · K.compare IONOTROPIC | METABOTROPIC: is the channel | works via G protein · fast, brief | slow, long · nicotinic, GABA-A, AMPA | muscarinic, GABA-B · callback sticky "I Get Kinda Nervous" · K.mnemonic "Ionotropic IS the channel · Metabotropic sends a Message".

## VO09 · Switching it off  [Cinema]
> Step four. The signal has to stop, or the next message gets lost. Three ways.
> Diffusion. Some transmitter simply drifts out of the cleft.
> Uptake. The terminal pumps it back in to reuse it. That's how noradrenaline, dopamine and serotonin are cleared.
> Enzymes. Acetylcholinesterase splits acetylcholine in the cleft within milliseconds.
> Memory trick. The signal is DUE to end. Diffusion, Uptake, Enzymes.
> Now use it. Block serotonin uptake, and serotonin stays in the cleft longer. That's how SSRI antidepressants work. Block acetylcholinesterase, and acetylcholine builds up. That's the next video.

**On screen:** Flow 05 (particles chopped and cleared from the gap) · DUE diagram builds on the synapse sketch: D arrow drifting out of the cleft · U arrow back into the terminal "NE, DA, 5-HT" · E scissors in the cleft "AChE" · K.mnemonic "DUE: Diffusion · Uptake · Enzymes" · two "what if" cards: "block 5-HT uptake (SSRI) → 5-HT stays longer" · "block AChE → ACh builds up (next video)".

## VO10 · Electrical synapses  [Notebook]
> Not every synapse needs a bottle. Some neurons are wired together through gap junctions. Remember connexins.
> That's an electrical synapse. The gap is only about two to four nanometres, and current flows straight from one cell into the next.
> So there's almost no delay. It usually works both ways. But it can't amplify, and it can't easily turn a signal into inhibition.
> So you find them where cells must act together. Heart muscle, smooth muscle, and some brain circuits that fire in sync.
> Chemical synapses are slower, but flexible. They can excite or inhibit, amplify, and change with use.

**On screen:** K.compare ELECTRICAL | CHEMICAL: gap junction (connexons) | cleft + transmitter · gap ≈ 2–4 nm | ≈ 20–30 nm · delay ≈ none | ≈ 0.5 ms · usually two-way | one-way · excitatory only, fixed | excite or inhibit, can amplify, plastic · heart, smooth muscle, some brain circuits | most CNS synapses, NMJ · small 3D inset: gap-junction tunnel from the junctions video.

## VO11 · Exam trap 1  [Notebook]
> Exam trap. A question asks what triggers transmitter release, and sodium entry into the terminal looks right. It's wrong.
> Sodium carries the action potential into the terminal. But calcium is the trigger. Block the calcium channels and the action potential still arrives, yet nothing is released.

**On screen:** K.trap: "Na⁺ entry triggers release" crossed out · sticky "Ca²⁺ entry triggers release (Na⁺ only brings the AP)" · mini 3D A frame: action potential arrives, calcium channels blocked, vesicles stay put.

## VO12 · Checkpoint 1  [Notebook]
> Checkpoint one. Pause and answer.
> A toxin cleaves SNAP twenty-five in a nerve terminal. What is the direct effect? A: calcium can no longer enter the terminal. B: vesicles can't fuse, so transmitter isn't released. C: postsynaptic receptors are blocked. D: transmitter isn't broken down in the cleft.
> *(pause 3 seconds)*
> It's B. SNAP twenty-five is a surface SNARE. Without it the zip can't close, so calcium still comes in but the vesicle never fuses. C is a receptor blocker, and D is an enzyme problem.

**On screen:** K.mcq card, countdown, B circled · "V for vesicle · S for surface" sticky reappears.

## VO13 · Part 2: up or down  [Notebook]
> Part two. EPSPs, IPSPs and integration.
> Which channels the transmitter opens decides whether the next neuron gets closer to firing, or further away.
> Let's draw it. Voltage up the side, time along the bottom. The neuron rests at about minus seventy. Threshold is at about minus fifty-five.
> An excitatory transmitter, like glutamate, opens channels that let in sodium. The membrane depolarises a little and comes back. That's an excitatory postsynaptic potential. An EPSP.
> An inhibitory transmitter, like GABA or glycine, opens chloride channels, or potassium channels. Chloride in, or potassium out. The membrane moves down, away from threshold. That's an IPSP.

**On screen:** graph draws live: axes first (mV up, ms along) · flat line "rest ≈ −70 mV" · dashed yellow line "threshold ≈ −55 mV" · a small bump up drawn on in white, label "EPSP: Na⁺ in → depolarise" · a small dip drawn on, label "IPSP: Cl⁻ in or K⁺ out → hyperpolarise" · tiny transmitter tags "glutamate" (EPSP) · "GABA, glycine" (IPSP).

## VO14 · Graded, small and slow  [Notebook]
> Two things about these little bumps.
> First, they're graded potentials. From the last but one video, FADS. They fade with distance, add up, depend on the stimulus, and stay short range.
> Second, one EPSP is tiny, often under a millivolt. And it lasts about fifteen milliseconds. That's far longer than a one-millisecond spike.
> Because they're slow to fade, a new one can land before the last one has gone. That's the key to everything next.
> In your exam, write: an EPSP is a local depolarisation, usually from sodium entry. An IPSP is a local hyperpolarisation, usually from chloride entry or potassium exit.

**On screen:** graph: EPSP widened, bracket along x "≈ 15 ms" vs a thin spike icon "≈ 1 ms" · "FADS" sticky from the action potential video · size note "single EPSP < 1 mV" · exam line on a sticky.

## VO15 · Summation at the hillock  [Cinema]
> So how does the neuron decide? It adds everything up, at one place. The axon hillock, where the axon leaves the cell body.
> Why there? It has the most voltage-gated sodium channels of anywhere in the neuron, so its threshold is the easiest to reach. It's the trigger zone.
> Two ways to add up. Temporal summation is one input firing again and again, fast, so each EPSP lands on the tail of the last.
> Spatial summation is many inputs firing at the same moment, from different places on the neuron.
> Picture it as a bathtub. This is an analogy. EPSPs are taps pouring in. IPSPs are the drain. The tub only overflows, and the neuron only fires, if the water reaches the rim at the hillock.
> And location matters. An EPSP on a far dendrite fades before it arrives.

**On screen:** Flow 04 (cell body covered in knobs, sparks building to one flash) 4 s → 3D C 0–20 s: neuron with dendrites, teal excitatory knobs and dim inhibitory knobs · glows spread toward the hillock, shrinking on the way (decremental) · hillock meter rises · one knob firing fast = "temporal" · several knobs at once = "spatial" · meter crosses the line → bright action potential leaves down the axon · bathtub doodle tagged "analogy": taps = EPSPs, drain = IPSPs, rim = threshold.

## VO16 · Worked example: does it fire?  [Notebook]
> Let's run the numbers. Rest is minus seventy. Threshold is minus fifty-five. So the neuron needs fifteen millivolts of depolarisation at the hillock.
> To keep the maths simple, say each EPSP here adds five millivolts. Real ones are smaller.
> Input A fires once. Minus sixty-five. Nothing.
> Input A fires three times in quick succession. Five, ten, fifteen. Minus fifty-five. It fires. That's temporal summation.
> Now inputs A, B and C fire together. Fifteen again. It fires. That's spatial summation.
> Now the same three, plus one inhibitory input giving minus four. Fifteen minus four is eleven. Minus fifty-nine. Below threshold. No spike.
> One IPSP just vetoed three EPSPs. To fire now, it needs one more EPSP.

**On screen:** K.worked on the live graph: "need −55 − (−70) = 15 mV" · step 1 one bump to −65 "no" · step 2 three stacked bumps reach the dashed line "temporal → fires" · step 3 three bumps from A, B, C at once "spatial → fires" · step 4 same plus a downward IPSP arrow "−4 mV" → "−59 mV, no spike" · step 5 one more EPSP → fires · small note "illustrative values; a real EPSP is often < 1 mV, so dozens of inputs must cooperate".

## VO17 · Presynaptic inhibition  [Cinema]
> One more kind of inhibition, and it's a favourite in vivas.
> Normal, postsynaptic inhibition puts an IPSP on the neuron itself. That dampens every input to it.
> Presynaptic inhibition is more precise. An inhibitory neuron synapses onto the axon terminal of one excitatory neuron. An axon-to-axon synapse.
> It releases GABA there. That opens chloride channels in the terminal, so the next action potential arriving there is smaller. Smaller spike, less calcium in, less transmitter out.
> In your exam, write: presynaptic inhibition reduces transmitter release from a specific terminal via an axo-axonic synapse, usually through GABA, without changing the postsynaptic neuron's excitability.

**On screen:** 3D C 20–32 s: a small knob lands on one excitatory terminal, that terminal's glow dims, the other inputs stay bright · K.chain "axo-axonic GABA → Cl⁻ channels in terminal → smaller AP → less Ca²⁺ in → less transmitter" · side-by-side sketch: POSTSYNAPTIC (IPSP on the cell, all inputs damped) | PRESYNAPTIC (on one terminal, one input damped) · exam line on a sticky.

## VO18 · Exam trap 2  [Notebook]
> Exam trap. An IPSP always makes the inside more negative. It sounds right. It's not quite.
> If chloride's equilibrium is close to the resting potential, opening chloride channels barely moves the voltage. It's still inhibitory. The open channels hold the membrane near rest, so any EPSP arriving at the same time is cancelled out.
> What makes it inhibitory is pulling the membrane away from threshold, or holding it below. Not the size of the dip.

**On screen:** K.trap: "IPSP = always hyperpolarises" crossed out · sticky "IPSP = keeps the membrane AWAY from threshold (can be a clamp near rest)" · mini graph: EPSP alone rises · EPSP + open Cl⁻ channels stays flat near −70.

## VO19 · Checkpoint 2  [Notebook]
> Checkpoint two. Pause and answer.
> A neuron at rest receives one EPSP that brings it to minus sixty-five. A second, identical EPSP arrives from the same synapse two milliseconds later. What is the best description? A: spatial summation. B: temporal summation. C: presynaptic inhibition. D: no summation, because the neuron is refractory.
> *(pause 3 seconds)*
> It's B. Same synapse, quick succession. The first EPSP lasts about fifteen milliseconds, so the second lands on top of it. D is a trap. Graded potentials have no refractory period.

**On screen:** K.mcq card with the live graph: two bumps from one input stacking · countdown, B circled · tag "same place, fast = temporal".

## VO20 · Part 3: why it only goes one way  [Notebook]
> Part three. Properties of synapses.
> An axon can conduct both ways if you stimulate it in the middle. A synapse can't.
> Because only the presynaptic side has vesicles, and only the postsynaptic side has receptors. So signals cross in one direction only. That's one-way conduction, sometimes called the law of forward conduction.

**On screen:** synapse sketch: vesicles only on the left, receptors only on the right · forward arrow in yellow ✓ · backward arrow crossed out · tag "axon: two-way if stimulated in the middle" · label "one-way conduction".

## VO21 · Synaptic delay  [Notebook]
> Each chemical synapse costs time. At least about half a millisecond. That's synaptic delay.
> Most of it isn't the trip across the cleft. That's very fast. The time goes on calcium channels opening, calcium coming in, and vesicles fusing.
> Now use it. Time a reflex. Take away the time the signal spends in the nerves. The time left in the spinal cord tells you roughly how many synapses there are.
> In the knee jerk, it's about one delay. One synapse. A monosynaptic reflex.

**On screen:** release chain with a stopwatch on each step: "Ca²⁺ channels open → Ca²⁺ in → fusion" (most of the time) · "diffusion across 20 nm" (tiny) · total "≥ 0.5 ms" · reflex-arc sketch: muscle spindle → sensory fibre → one synapse in the cord → motor fibre → quadriceps · K.worked mini: "central delay ÷ 0.5 ms ≈ number of synapses" · label "knee jerk = monosynaptic".

## VO22 · Fatigue, facilitation and PTP  [Notebook]
> Hit a synapse hard and fast, and three things can happen, depending on how long you keep going.
> First, facilitation. Stimulate twice in quick succession, and the second response is bigger. Calcium from the first spike hasn't been cleared from the terminal yet. So the second spike adds to it, and more vesicles fuse.
> Second, post-tetanic potentiation. Give a long, high-frequency burst. That's a tetanus in the electrical sense, nothing to do with the infection. Afterwards, single stimuli get bigger responses for seconds to minutes. Calcium has loaded up the terminal, and it leaks back out slowly.
> Third, fatigue. Keep going too long, and the response falls. The terminal runs low on ready vesicles faster than it can refill them.
> Fatigue is protective. It helps an overexcited circuit, like in a seizure, eventually stop.
> Memory trick, in time order. Facilitate, Potentiate, then Fatigue. First you're warmed up, then you're on a roll, then you're tired.

**On screen:** three bar traces drawing on: two quick bars, second taller "FACILITATION: leftover Ca²⁺" · dense burst then later single bars all taller "POST-TETANIC POTENTIATION: Ca²⁺ loaded, seconds to minutes" · long train with bars shrinking "FATIGUE: vesicles run out" · small note "tetanic = high-frequency stimulation, not the infection" · K.mnemonic "Facilitate → Potentiate → Fatigue".

## VO23 · pH, oxygen and drugs  [Case file]
> Alkalosis makes neurons more excitable. Someone with epilepsy who overbreathes blows off carbon dioxide, the blood becomes alkaline, and that can set off a seizure.
> Acidosis does the opposite. It depresses neurons. A severe acidosis, like uncontrolled diabetic ketoacidosis, can end in coma.
> Hypoxia is fast. Stop blood flow to the brain, and you lose consciousness within a few seconds.
> And drugs. Caffeine makes neurons easier to excite. Strychnine blocks glycine receptors. Tetanus stops glycine being released, strychnine stops it working. Both cause convulsions.

**On screen:** excitability scale drawing on: left "acidosis → depressed → coma (e.g. DKA)" · middle "pH 7.4" · right "alkalosis → excitable → seizures (hyperventilation)" · hypoxia card "brain blood flow stops → unconscious in a few seconds" · drug card "caffeine → excitability ↑" · two-column card TETANUS | STRYCHNINE: blocks glycine RELEASE | blocks glycine RECEPTOR → both: convulsions.

## VO24 · Convergence and divergence  [Cinema]
> Last property. How neurons are wired.
> Convergence is many neurons feeding into one. A spinal motor neuron has thousands of synaptic knobs on it. That's what makes spatial summation possible.
> Divergence is one neuron feeding many. One signal from the motor cortex can reach many motor neurons. It amplifies.
> Memory trick. Converge to Collect. Diverge to Distribute.

**On screen:** Flow 04 (many knobs on one cell body) 3 s → Flow 01 (light trails merging) 2 s, label "convergence" · diagram: many arrows into one cell "CONVERGENCE → spatial summation" · one cell fanning out to many "DIVERGENCE → amplification" · K.mnemonic "Converge to Collect · Diverge to Distribute".

## VO25 · Exam trap 3  [Notebook]
> Exam trap. Acidosis makes neurons more excitable. That one catches a lot of people. It's backwards.
> Acidosis depresses. Think coma. Alkalosis excites. Think seizures.
> Here's how I keep it straight. Alkalosis, alert and twitchy. Acidosis, asleep.

**On screen:** K.trap: "acidosis → excitable" crossed out · sticky "Alkalosis = Alert (seizures) · Acidosis = Asleep (coma)".

## VO26 · Viva  [Notebook]
> Viva question. Answer out loud before I do.
> What is synaptic delay, what causes it, and how is it used?
> *(pause 5 seconds)*
> Three marking points.
> One. It's the minimum time for a signal to cross a chemical synapse, about half a millisecond.
> Two. It's mostly the time for calcium entry and vesicle fusion, not diffusion across the cleft.
> Three. Measuring the central delay of a reflex tells you how many synapses it has. The knee jerk has one.

**On screen:** viva card (app style), 5-s timer · three marking points tick in: "① ≥ 0.5 ms" · "② Ca²⁺ entry + exocytosis, not diffusion" · "③ counts synapses in a reflex (knee jerk = 1)".

## VO27 · Checkpoint 3  [Notebook]
> Checkpoint three. Pause and answer.
> A synapse is stimulated at a high frequency for ten seconds. Afterwards, a single stimulus gives a larger response than before, for about a minute. What is this? A: fatigue. B: facilitation by two closely spaced spikes. C: post-tetanic potentiation. D: spatial summation.
> *(pause 3 seconds)*
> It's C. After a long high-frequency burst, calcium has built up in the terminal, so release stays higher for seconds to minutes. Facilitation is two spikes close together. Fatigue would make the response smaller.

**On screen:** K.mcq card with the PTP bar trace, countdown, C circled · "Facilitate → Potentiate → Fatigue" sticky.

## VO28 · Recap, final question and next video  [Notebook]
> Let's recap on one page.
> No calcium, no release. SNAREs zip the vesicle on. V for vesicle, S for surface. Tetanus cuts the brakes, botulinum the accelerator.
> Ionotropic is the channel. Metabotropic sends a message. The signal is DUE to end: diffusion, uptake, enzymes.
> EPSPs push toward threshold, IPSPs pull away. They summate in time and in space at the axon hillock. Presynaptic inhibition turns down one input.
> One-way, about half a millisecond of delay. Facilitate, potentiate, fatigue. Alkalosis, alert. Acidosis, asleep. Converge to collect, diverge to distribute.
> The full mnemonic sheet for this video is free. Link in the description.
> Final question for the comments. Tetanus and strychnine both cause convulsions. Which one would still work if you could somehow stop the toxin from entering neurons, and why?
> Next time, the transmitters themselves, and the neuromuscular junction. With myasthenia gravis, Lambert–Eaton, and what botulinum really does. See you there.

**On screen:** recap page (screenshot-ready): synapse sketch with Ca²⁺ → SNARE → receptor → DUE · the EPSP/IPSP graph with summation to a spike · stickies "No Ca²⁺, no release" · "V for vesicle · S for surface" · "Brakes vs accelerator" · "IS the channel · sends a Message" · "DUE" · "Facilitate → Potentiate → Fatigue" · "Alert vs Asleep" · "Collect vs Distribute" · numbers "cleft 20–30 nm · gap junction 2–4 nm · delay ≥ 0.5 ms · EPSP ≈ 15 ms · −70 / −55 mV" · free sheet line · final question card · end screen: next video "Neurotransmitters & the neuromuscular junction" · subscribe · Theo (end-screen pose) · credit line + sources.

---

## Sources
- Guyton & Hall, Textbook of Medical Physiology, 14th ed., ch. 46 (Organization of the Nervous System, Basic Functions of Synapses: chemical vs electrical synapses, Ca²⁺ and release, EPSP/IPSP, summation, presynaptic inhibition, initial segment as trigger zone, fatigue, effects of pH and hypoxia, drugs, synaptic delay) and ch. 47 (convergence and divergence).
- Ganong's Review of Medical Physiology, 26th ed., ch. 6 (Synaptic and Junctional Transmission: SNAREs, synaptotagmin, ionotropic vs metabotropic receptors, presynaptic inhibition, facilitation and post-tetanic potentiation, tetanus and botulinum toxins).
- Boron & Boulpaep, Medical Physiology, 3rd ed., ch. 8 (Synaptic Transmission and the Neuromuscular Junction) and ch. 13 (Synaptic transmission in the nervous system).
- Katzung, Basic & Clinical Pharmacology, 15th ed., ch. 21 (Introduction to the Pharmacology of CNS Drugs: strychnine, SSRIs and reuptake) for the drug examples.

## For the owner to check (MBBS)
- VO01 / VO07 tetanus: toxin taken up at motor nerve terminals, retrograde axonal transport to the spinal cord, cleaves synaptobrevin (VAMP) in inhibitory interneurons → no glycine/GABA release → disinhibited motor neurons → rigidity, trismus (lockjaw), opisthotonus. No patient images planned; text card only.
- VO03 recall: saltatory conduction, myelin ↑ membrane resistance and ↓ capacitance (course row 6); ARP = Na⁺ channel inactivation; connexins, 6 = connexon. Please check the nerve-conduction video uses the same wording (it was not written when this was drafted). VO20 says an axon conducts both ways if stimulated in the middle, which may already be in that video (course row 5 "unidirectional conduction"): if so, add "as you saw last time".
- VO04 cleft 20–30 nm (Guyton 200–300 Å); VO10 gap junction 2–4 nm (texts give 2–3 or ~3.5 nm).
- VO05 extracellular Ca²⁺ ≈ 10,000× intracellular (≈ 1–2 mM vs ≈ 100 nM); Ca²⁺ channels at active zones (N and P/Q type); Mg²⁺ reduces release by competing with Ca²⁺.
- VO06 SNAREs: v-SNARE synaptobrevin (VAMP) on the vesicle; t-SNAREs syntaxin and SNAP-25 on the plasma membrane; synaptotagmin = Ca²⁺ sensor. "Docked vesicles" simplified (priming not mentioned).
- VO07 botulinum: different serotypes cleave synaptobrevin, SNAP-25 or syntaxin at peripheral cholinergic terminals → flaccid paralysis. I said "same kind of scissors on SNARE proteins" to cover all serotypes.
- VO08 ionotropic examples: nicotinic, GABA-A, glycine, AMPA/NMDA/kainate; metabotropic: muscarinic, GABA-B, mGluR, most amine receptors (5-HT3 is the ionotropic exception, not mentioned). Ionotropic ≈ 1 ms onset; metabotropic "tens to hundreds of milliseconds" (texts: 100 ms to seconds or longer).
- VO09 removal: diffusion, reuptake (NE, DA, 5-HT; also GABA and glutamate into terminals/glia), enzymes (AChE). SSRIs block 5-HT reuptake.
- VO13 RMP −70 mV and threshold −55 mV used to match the action potential video. Guyton's motor-neuron numbers differ (RMP −65 mV, initial-segment threshold ≈ −45 mV). EPSP via Na⁺ entry (strictly a non-selective cation channel, Na⁺ in > K⁺ out); IPSP via Cl⁻ entry (GABA-A, glycine) or K⁺ exit (GABA-B).
- VO14 single EPSP < 1 mV (Guyton: single terminal 0.5–1 mV; ~40–80 terminals needed for a motor neuron); EPSP lasts ≈ 15 ms (Guyton: time constant gives ≈ 15 ms).
- VO15 axon hillock / initial segment: highest density of voltage-gated Na⁺ channels (Guyton: about seven times the soma), lowest threshold → trigger zone.
- VO16 worked example values are illustrative (5 mV EPSPs, −4 mV IPSP), flagged on screen.
- VO17 presynaptic inhibition: GABA at axo-axonic synapses opens Cl⁻ channels in the terminal (GABA-A; GABA-B also reduces Ca²⁺ entry) → smaller AP → less Ca²⁺ → less release. Some texts explain it as partial depolarisation/shunting of the terminal; I kept "the next action potential arriving there is smaller".
- VO18 shunting inhibition: if ECl ≈ RMP, opening Cl⁻ channels clamps the membrane near rest (Guyton/Ganong); keep or cut if your course doesn't teach it.
- VO20 one-way conduction (Bell–Magendie law of forward conduction).
- VO21 synaptic delay ≥ 0.5 ms (Guyton: minimum 0.5 ms), mostly Ca²⁺ entry and exocytosis; knee jerk monosynaptic.
- VO22 facilitation (residual Ca²⁺), post-tetanic potentiation (Ca²⁺ accumulation in the terminal, lasts seconds to minutes; Ganong up to 60 s), fatigue (depletion of readily releasable transmitter; Guyton also lists progressive receptor inactivation). Fatigue as a protective mechanism against overexcitation (Guyton).
- VO23 alkalosis ↑ excitability (Guyton: pH 7.4 → 7.8–8.0 often causes seizures; hyperventilation can trigger a seizure in a person with epilepsy); acidosis depresses (Guyton: pH below ~7.0 → coma; diabetic/uraemic acidosis). Hypoxia: "a few seconds" (Guyton: 3–7 s of cessated brain blood flow → unconsciousness). Caffeine ↑ excitability (reduces threshold). Strychnine = glycine-receptor antagonist.
- VO24 "thousands of synaptic knobs" on a spinal motor neuron (Guyton: 10,000–200,000 knobs); I kept "thousands" to be conservative.
- VO28 final question answer (for the pinned comment): strychnine, because it acts on glycine receptors on the outside of the motor neuron; tetanus toxin must get inside inhibitory neurons to cut synaptobrevin.
