# Script style: clear lecture (house style)

## Lecture v3 (DRAFT, 24 Dec 2026): make them think before you tell them
**Status: waiting for the owner's OK on the sample** (`videos/phys-01-10-18-water-osmosis/tests/v3/script.md`). The owner's note on v2: *"those scripts are too flat."* If approved, v3 wins wherever it conflicts with the rules below. Accuracy, exam wording, sources and the banned-phrase list don't change.

**Why v2 is flat:** the hook answers itself within seconds; every idea is told, never discovered; the viewer only thinks at the checkpoints; the case disappears for most of the video; every line has the same short rhythm and every part the same labels ("Exam trap." "Memory trick.").

1. **One mystery runs the whole video.** Open with something that doesn't add up (two patients, same number, opposite treatment). Do NOT hint at the answer in the hook. Return to it at the end of every part with one more piece solved, and solve it in the last part.
2. **Predict, then reveal.** Before each main idea, set up the situation and ask what happens. Pause 3 seconds. Then answer. At least one every 60–90 seconds, and it must be answerable from what they know so far.
3. **Treat the wrong answer with respect.** Say why it's tempting, then the exact step where it breaks. This replaces the labelled "Exam trap" section; the trap now sits inside the teaching.
4. **One simple model, used again and again.** Choose one picture per video (the box with a wall) and bring every new idea back to it, including the patient.
5. **They do the last step.** In every calculation or cause-and-effect chain, stop before the end and let them finish it.
6. **Each section creates the next question.** Join sections with "but then why…" or "so…", never "next, let's look at…". If two sections could swap places, the story is missing.
7. **Teach less, better.** At most 4–5 big ideas per video. Side facts go to the PDF, a Short or a later video.
8. **Vary the rhythm.** Let some sentences run long while you reason something through, then stop short for the point. No runs of three or more clipped sentences.
9. **Name it last, once.** Exam sentence on a sticky after they understand it. A mnemonic only where there's a real list to remember.
10. **Finish with teach-back.** Before the recap: "Explain it to a friend in two sentences", a pause, then a model answer (this is also the viva moment).

**Final check:** cover each answer and read the script up to the question. Can a student work it out from there? If not, the teaching before it is missing a step.

## Lecture v2: understand it, don't memorise it (owner's request, 21 Dec 2026, from video 4)
The owner, as a student: *"a lecture that is easy to understand, saves me time and explains it very clearly, or uses
illustrations that make me understand, not just reading from the textbook."* These rules come first; the Test A rules
below still apply where they don't conflict. The owner now records the main videos in their own voice, so write lines
a real student can say comfortably: short, spoken, no tongue-twisters, numbers written the way they're said.

### Every concept goes through the same 5 steps (WHY → PICTURE → HOW → NAME → USE)
1. **Why should I care?** One line: the clinical case, the symptom or the exam question this explains. Start from a problem, not a definition.
2. **Picture it.** A concrete everyday picture *and* a moving illustration on screen (3D, animated diagram or a clip). If it moves in the body, it moves on screen. Label the analogy as an analogy.
3. **How it works.** The mechanism as a short chain of cause → effect (K.chain / arrows drawing on). Max 3–4 links before a recap line. Explain the *why* of each link so it can be reasoned out in the exam, not recited.
4. **Name it.** Only now the textbook term and the exam wording: *"In your exam, write: …"* (one sentence, on screen).
5. **Use it.** Apply it straight away: a worked number (K.worked) for anything with a formula, or a "what happens if…" (block it, double it, lose it) that a student can answer from the mechanism alone.

### Save the viewer time
- **Open with the 3 things they'll be able to do** by the end (one line each), not a list of topics.
- **Quick recall** (K.recall) right after the hook: 3 questions from earlier videos, 3-second pause, answers. Spaced repetition: re-test video N−1 and one older video.
- **One idea per screen, one idea per sentence.** If a sentence needs "and" twice, split it.
- **Cut** history, trivia and anything not examinable or not needed to understand the next step. A fact earns its place by being tested or by making the mechanism make sense.
- **Signpost** in one breath: "Two things decide this. First… Second…". Never summarise what you're about to say.
- **Exam trap** (K.trap) once per part: the tempting wrong answer, crossed out, the right one on a sticky, the one-line reason.
- **Recap = one screen** the student can screenshot: the mnemonic(s), the key numbers, the one-line mechanisms.
- **Target length:** as short as the content allows; 12–18 min per main video. Don't pad to reach 20.

### Illustrations do the teaching
- For every part, write the **picture first** in the shot list: what the student SEES while hearing the line (3D, diagram building up, graph being drawn, clip). Text on screen is only the key term, number or exam sentence.
- Prefer: diagrams that build up step by step in sync with the words; before/after comparisons; a graph drawn while explained; zoom from organ → tissue → cell → molecule so the student knows where they are.
- Every number gets a comparison that makes it feel real ("70 m², about half a tennis court").

### Exam-ready
- Real exam wording, normal values and units, classic examples and the classic trick questions.
- Checkpoint MCQ after each part (written like a real exam item, one clearly best answer), answer explained from the mechanism.
- One worked calculation per video where the topic has a formula (Fick, Nernst, clearance, cardiac output…).

### Skeleton (main video)
hook (a problem/case, ≤ 20 s) → "by the end you'll be able to…" (3 lines) → quick recall → part 1 (5 steps per concept → exam trap → checkpoint) → part 2 … → recap screen → final case question → next video.

### Kit builders for these formats
`K.recall`, `K.trap`, `K.worked` (in `tools/kit.js`, next to `K.mcq`), plus `K.chain`, `K.compare`, `K.mnemonic`, `K.sticky`, `K.tipPage`.

## Subject styles (owner's rule, 23 Dec 2026): same Lecture v2 skeleton, different emphasis
### Physiology = in-depth understanding
- Every mechanism as a cause → effect chain the student could rebuild from scratch in an exam ("because… so… which means…").
- At least two "what happens if…" questions per part (block it, double it, remove it, disease X) answered from the mechanism alone.
- Graphs are drawn while explained (axes first, then the curve phase by phase), never shown finished.
- One worked number per formula; one clinical case per video that needs the mechanism to solve.

### Anatomy = memorisation and knowledge accumulation
- **Picture → term pairs:** every term is said while its picture is on screen; the term is repeated 3 times in the video (first meeting, recall round, recap).
- **Rapid-fire recall rounds** every 3–4 minutes (`K.recall` with 5 items, 2-second pause): point at a picture, name it. Earlier rounds come back later (spaced repetition inside the video).
- **A mnemonic for every list** and a "memory hook" for every odd fact (why it's called that, a story, a shape). Name origins (Latin/Greek) when they help remember.
- **"If you cut / break this…"** one-line clinical anchors (e.g. which movement is lost), because a consequence is remembered better than a list.
- Builds up: each video lists what's now "in the bank" at the end ("you now know 34 terms"); the free retention PDF is the take-home version.

### Biochemistry = clear explanation and strong analogies
- **One running analogy per pathway** (a factory line, a bank account, a waterfall, a relay team), introduced before any molecule name and carried through the whole part; then each analogy piece is swapped for its real name on screen.
- Big picture first: where it happens, what goes in, what comes out, why the cell bothers. Then the steps.
- Structures only as much as the exam needs; energy and electrons are the story.
- Clinical biochemistry hooks (poisons, deficiencies, inherited disorders) to show why each step matters.
- Numbers that matter: ATP yields, ΔG signs, normal lab values.

## The app and the free PDFs in every video (owner's request, 23 Dec 2026)
- **Viva moment** once per video (oral drill, like the app's viva mode): "Viva question. Answer out loud before I do." *(pause 5 seconds)* then a model answer in 3 marking points. The same question goes into the bank with its marking points (`type: viva`).
- **Free retention sheet:** the recap section ends with one line: "The full mnemonic sheet for this video is free, link in the description." Every video gets `retention.md` (rendered to a PDF in `downloads/`).
- **Practice questions:** the end screen and description point to the free practice questions (the web app once v0 is live; until then the mock-exam video).
- Never sell in the video: one line each, no hard push.

---

**The user chose Test A (Dec 2026): "it teaches fast without wasting time and it gives idea on mnemonics and real exam facts".** This overrides the older "funny" rules below where they conflict. Reference: `videos/phys-01-01-03-foundations/script.md`.

## House rules (Test A)
1. **Fast and clear** = no wasted words, not fast speech. Since 20 Dec 2026 the delivery is calm and low (voice B): conversational tutor lines, mixed sentence lengths, a beat before key facts. One idea per sentence. No warm-up, no filler. A 2-year-old should be able to follow the logic.
2. **Simple picture, then exam wording.** One short everyday comparison (map/traffic/accident), then *"In your exam, write: …"*.
3. **A mnemonic for every list** (Cool Cats Take Over Our Office, Every Cell Makes Noise, Silly Students Insist on Eating Rice, COLA). Invent memorable, clean ones.
4. **Real numbers and exam facts:** normal ranges, classic examples, named textbook examples (Guyton), common trick questions ("blood is connective tissue").
5. **Structure:** hook + roadmap → parts with a checkpoint MCQ after each (3-second pause) → recap with all mnemonics → final question → next video.
6. **Humour is optional and dry**; never at the expense of clarity.
7. ~20 min per video ≈ 2,700–3,000 spoken words.

---

## Older guidance (still applies for accuracy, global audience, banned AI phrases)

The voice of the channel is **a friend in your class who actually understands it and makes you laugh while explaining it**. Not a lecturer, not a textbook.

## The rules
1. **Real life first, textbook second.** Every concept is introduced with something from everyday life (your phone, the hostel, the kitchen, traffic, a group chat, exam season), then translated into the exact words that score marks: *"In your exam, write it like this: …"*
2. **Funny, never silly.** About one light joke or playful line every 30–45 seconds. The joke must point at the concept, never distract from it. If a joke could confuse someone about the science, cut it.
3. **Talk to one person.** "You", "your body", "your lecturer". Short sentences. Contractions (it's, don't, you'll).
4. **Relatable student pain is welcome:** 8 a.m. lectures, the night before the exam, lecturers who read the slides, too many past questions, coffee, the one friend who "didn't read anything" and still passes.
5. **Make the body a character.** Cells "complain", sodium is "desperate to get in", the kidney is "the strict accountant". It makes mechanisms memorable.
6. **Accuracy is non-negotiable.** Analogies are labelled as analogies ("think of it like…"), and the correct term always follows. Numbers match standard textbooks (Guyton, Ganong, Sherwood).
7. **Never joke about** patients, diseases people live with, death, bodies, appearance, tribes, religions or nationalities. Laugh with students, not at anyone.
8. **Global audience.** Examples should make sense to a student in Lagos, London, Manila or Toronto. Prefer universal things (phones, Wi-Fi, traffic, cooking, sleep, exams) over local slang. The channel is global: no country-specific references, currencies, exams or slang unless the topic needs it (e.g. both mmol/L and mg/dL for glucose). Theo has his own look and personality, but the content isn't aimed at any one country.

## It must not sound like AI
Viewers (and YouTube) can smell generic AI narration. Write like a real student talking to a classmate.

**Never use these:** "let's dive in", "delve", "in today's video", "buckle up", "fascinating", "incredible journey", "the intricate world of", "tapestry", "unlock", "game-changer", "imagine a world where", "ever wondered…?" as an opener, "whether you're a … or a …", "it's not just X, it's Y", "a perfectly timed dance", "the unsung hero", "at the end of the day", "so, what are you waiting for?", "smash that like button".

**Avoid these patterns:**
- Lists of three for rhythm ("fast, efficient and elegant"). Real people don't talk in triplets.
- Hype adjectives (amazing, incredible, mind-blowing). Show why it's cool instead.
- Every sentence the same length. Mix short punches with normal sentences.
- Vague scale words ("billions of tiny sparks"). Use a real number or a real example.
- Summarising what you're about to say before saying it.
- Ending every section with a "moral".

**Do this instead:**
- Specific, checkable detail: "about 1 millisecond", "your kidneys filter about 180 litres a day".
- Opinions and honesty: "This one confused me for a whole semester." "Lecturers love this question."
- Callbacks to earlier jokes and earlier videos.
- Talk the way you'd talk: "So yeah." "Okay, here's the bit that matters." "Wait, it gets worse."

**Test:** read it aloud. If a line sounds like a trailer voice, a LinkedIn post or a brochure, rewrite it.

## Every script keeps the same skeleton
hook (funny, relatable) → picture it (real-life analogy) → name it (exam wording) → why it happens → exam tip (Theo + sticky note) → recap → practice question → next video.

## Quick check before a script is "done"
- Is there a real-life example for every main idea?
- After each analogy, is the exam wording given?
- Would a lecturer find anything wrong? (You review this.)
- Read it out loud: does it sound like a person talking?
