# Exam practice playlist: structure

A second YouTube playlist next to each course: **timed mock exams that feel like the real thing.** One mock per long video (Foundations → "Foundations Mock Exam"), plus a big mixed mock at the end of each sub-course.

Questions are **exam-style and original**, written from our own scripts. We never copy or claim "real past questions" from NCLEX, USMLE, any exam board or a university (copyright, and trust).

## One question bank for everything
Every question lives once in `questions/<course>/<video>.json` (schema: `questions/schema.md`). The same file feeds:
- the mock-exam videos (rendered by `edit/exam.html`, to be built),
- the quiz Shorts,
- the web app later (see `plans/webapp-blueprint.md`).
We write each question once and use it in all three places.

## Bloom's taxonomy: every question is tagged
| Level | What the student does | Best formats | Example (Foundations) |
|---|---|---|---|
| 1 Remember | recall a fact | gap fill, true/false, simple MCQ | Plasma Na⁺ normal range is ___ |
| 2 Understand | explain or classify | MCQ, multiple true/false | Why is blood a connective tissue? |
| 3 Apply | use it in a new case or a calculation | clinical-vignette MCQ, calculation gap | ECF volume in a 60 kg woman |
| 4 Analyse | break down data, find the broken part | multiple true/false, data MCQ | Which part of the loop failed in type 1 diabetes? |
| 5 Evaluate | judge, compare, justify | short essay, "best answer" MCQ | Why doesn't paracetamol treat heat stroke? |
| 6 Create | design, construct | essay, draw a loop | Design the feedback loop for blood calcium |

**Mix per mock:** about 25% Remember, 30% Understand, 25% Apply, 15% Analyse, 5% Evaluate/Create (essays carry the top levels). On screen, each question shows a small badge, e.g. "Level 3 · Apply", so students see they are climbing.

## Formats (like real exams)
| Section | Format | How it works | Time on screen |
|---|---|---|---|
| A | **MCQ, single best answer** | stem + 4–5 options, 1 correct | 60 s |
| B | **Multiple true/false (MTF)** | one stem, 5 statements (a–e), each true or false; **any number can be true**, from none to all five | 90 s (18 s per statement) |
| C | **Select all that apply (SATA)** | NCLEX style: choose every correct option; 2 or more can be right | 75 s |
| D | **Fill in the gap** | one or two blanks, numbers or terms | 30 s |
| E | **True or false** | single statements, quick fire | 15 s |
| F | **Essay / structured** | question + marks; the video says "pause now, you have N minutes"; then a model answer and **marking points** ticked one by one | 10 s question, then the model answer |

MTF scoring (as in many MBBS exams): +1 per correct statement; optional −1 for a wrong one (negative marking), 0 if left blank. The video shows both scores.

## Video structure (~25–40 min)
1. Intro card: course, topics, number of questions, time, "get a pen and paper" (20 s).
2. Sections A → F, each with a section card. Big timer ring and soft ticking bed; a chime at 5 s.
3. Two edits from the same render:
   - **Practice mode**: answer and one-line explanation right after each question.
   - **Exam mode**: questions only, all answers at the end; chapters let students jump to "Answers".
   We publish exam mode as the main video and practice mode as part 2, which doubles the content.
4. Score guide at the end (e.g. 70%+ = ready), then "Full mock exams and your score tracking on [web app]" once the app exists.

## Playlist names
- "Physiology Mock Exams: Timed (Bloom's levels)"
- Titles: *Physiology Foundations Mock Exam | 40 Timed Questions (MCQ, True/False, Essay) | Homeostasis & Feedback*

## Production
Claude writes the bank from the script → you check the answers (about 15 min) → Claude renders the exam video (no Flow clips needed: paper style, Theo, timer) and voices the questions with bm_fable.
