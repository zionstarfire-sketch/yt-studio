# Web app blueprint: exam prep for health-sciences students

Working name: **[CHANNEL NAME] Study** (picked with the channel name).
One line: *watch the lesson, drill the questions, sit timed mocks, and know you're ready before the exam.*

## 1. The decision: web app or AI agent?
**Build a normal web app with AI features inside it, not a pure AI agent.** Use an agent behind the scenes to make the content.

| | Web app + AI features (recommended) | Pure AI agent / chatbot |
|---|---|---|
| Timed mocks, same exam for everyone, scores | ✅ built for it | ❌ weak: chat can't run a fair timed exam |
| Accuracy | ✅ every question checked once by you | ⚠️ makes up questions each time; errors reach students |
| Cost per student | ✅ almost zero (questions are stored) | ❌ you pay for AI on every message |
| Works on slow data / offline | ✅ installable, works offline | ❌ needs a connection every time |
| Found on Google, easy to advertise | ✅ every topic page can rank | ❌ nothing to index |
| Personal help | ✅ an AI tutor *button* where it helps | ✅ its only strength |

**The operating model: the agent is the factory, the app is the shop.**
- Factory (behind the scenes): Claude turns each script into notes, flashcards and a question bank, and you check them.
- Shop (what students see): a fast, reliable app that serves the checked content. AI appears only where it really helps: explain this answer, mark my essay, build my study plan.

## 2. Who it's for
Medicine (MBBS/MD, USMLE), nursing (NCLEX, university exams), pharmacy, physiotherapy, medical lab science, and A-level/MCAT biology. Global audience: US, UK, Canada, Australia, Europe, Asia and Africa. Built mobile-first and light, so it works on any phone and on slow connections.

## 3. Features
### Learn
- **Course map:** Physiology → sub-course → topic, in the same order as the YouTube course.
- **Lesson page per video:** the embedded YouTube video (adds watch time to the channel), one-page notes, the mnemonics, key diagrams and the "exam facts" box.
- **Flashcards** with spaced repetition (the FSRS algorithm), made from each lesson's mnemonics and numbers.

### Practise
- **Topic quizzes:** 10 questions, instant feedback and explanation.
- **Question formats:** MCQ, multiple true/false (any number true), select all that apply, fill in the gap, true/false, essay. All are tagged with a Bloom's level.
- **Filters:** by topic, Bloom's level, format, difficulty, exam (NCLEX/USMLE/MBBS/A-level).

### Exam simulator (the main selling point)
- Real exam screen: countdown timer, question navigator, flag for review, review page before submitting, auto-submit at zero.
- Modes: **Exam** (answers at the end), **Practice** (answer after each), **Custom** (pick topics, number of questions, time).
- Optional negative marking for MTF, like many medical schools.
- Results: score, time per question, **breakdown by topic and by Bloom's level** (e.g. "strong at Remember, weak at Apply"), and every explanation.

### Plan and track
- **Exam countdown planner:** enter your exam date and courses, and the app schedules topics, quizzes and mocks backwards from that date.
- **Readiness score** per course from mock results and flashcard memory.
- Streaks and weekly goals (light gamification, no leaderboard pressure at first).

### AI tutor (Pro)
- "Explain this answer more simply", "give me another question like this".
- **Essay marking:** the student types an answer; the AI marks it against our marking points and shows which points were hit or missed.
- AI is grounded: it answers from our notes and explanations for that question and says when something is outside them. Daily limits keep costs fixed.

## 3b. Owner's feature requests (22 Dec 2026)

### Oral drill / viva mode (essay and viva practice)
- The app **asks a question out loud** (AI voice B) with a timer, like an examiner. The student **answers by speaking**, or by typing for essays.
- Speech → text in the browser (Whisper; the free browser speech API as a fallback). The answer is then marked by AI **against that question's checked marking points**, not against the AI's own knowledge. That keeps it accurate and makes the feedback specific.
- Result card:
  - **Correct / partly correct / incorrect**, with the score in marking points;
  - ✓ points made, ✗ points missed, ⚠ anything said that is **wrong**, with the correction;
  - a model answer the student can listen to.
- **Viva follow-ups:** like a real examiner, it asks 1–2 follow-up questions on what the student said or missed ("You said sodium moves in. What drives it?"). Levels: Viva (short, fast follow-ups) · Short essay · Long essay (structure marks: intro, mechanism, clinical link, conclusion).
- Delivery feedback for vivas: time to start answering, filler words, whether key terms were used.
- Data needed: every essay and viva question gets `marking_points` (+ common wrong answers) in the bank, checked by the owner like everything else.
- Cost control: Pro feature with a daily limit; a small model for marking, transcription on the device where possible.

### Library
| Item | How | Note |
|---|---|---|
| Channel videos | every video embedded on its lesson page, with chapters | adds watch time to YouTube |
| Summary slides + mnemonic PDFs | generated from each script (our hand-drawn style), one per video | ours: free tier gets some, Pro gets all |
| Textbooks | **links** to free, legal books: OpenStax *Anatomy & Physiology* (CC BY), LibreTexts, NCBI Bookshelf; for Guyton/Gray's etc. we give chapter references, never the book | uploading copyrighted textbooks or pirated PDFs would get the app and the channel taken down |
| Past exam questions | our **exam-style** banks; real past papers only when a school or exam board gives permission (or publishes them openly), with the source shown | many past papers are copyright of the school; "recalled" questions are risky |
| Student uploads (later) | students share their own notes, moderated | needs reporting and takedown |

### Study mode (focus session)
- The student sets **how long** (e.g. 3 hours) and **what**: topics, quizzes, flashcards, or a planner day. The app builds the session: lesson → quiz → flashcards → viva, with Pomodoro breaks (50/10 or 25/5).
- **Locking:** a web page can't stop someone leaving (browsers don't allow it). What we can do: full-screen focus view, the timer **pauses and records a "left the session" mark** when the tab is hidden, a "give up?" confirmation with the streak at stake, and an end-of-session report (focused time vs away time).
- In the phone apps (phase 4): Android screen pinning and iOS Guided Access can really lock the phone to the app; the app walks the student through turning them on.
- Optional: study with friends (shared live timer, see who's still focused).

### Progress tracker
- Dashboard per course → sub-course → topic: **mastery %** (quiz accuracy weighted by recency + flashcard memory), questions done, time studied, viva scores.
- **Weak spots list** ("Membrane potentials: 48%, last practised 9 days ago"), each with a one-tap "fix it" session.
- By skill level: Remember / Understand / Apply / Analyse, so students see whether they only memorise or can apply.
- Study calendar heatmap, streaks, weekly goal; readiness score counting down to the exam date.
- Weekly email or push summary.

## 4. Business model
- **Free:** all videos and notes, topic quizzes, 1 mock exam per course, flashcards.
- **Pro (monthly/yearly):** all mocks, custom exams, full analytics, the planner, AI tutor and essay marking.
- **Global pricing:** Stripe as the main checkout in USD/GBP/EUR, with lower purchasing-power prices for lower-income countries (set by country). Regional gateways only where cards are hard to use (e.g. Paystack/Flutterwave in Africa, Razorpay in India), added when demand shows up.
- Later: group/class licences for universities and tutorial centres; an exam-season bundle.
- Growth loop: YouTube video → "take the timed mock on the app" in the description, pinned comment and end screen → the app links back to the videos. Mock-exam Shorts tease 1 question: "the other 39 are on the app".

## 5. How it's built (efficient for a small team)
| Part | Choice | Why |
|---|---|---|
| Front end | **Next.js PWA** (installable, offline cache) | one codebase for phone and laptop; no app store needed at first |
| Database, login, storage | **Supabase** (Postgres + auth + row-level security) | free tier, Google/email login, no server to manage |
| Hosting | Vercel or Cloudflare Pages | free to start, fast worldwide |
| Content | the `questions/*.json` bank + notes in this repo | one source of truth; publishing = a git push |
| Payments | Stripe first, regional gateways later | global by default, prices adjusted per country |
| AI | Claude API: a small, cheap model for explanations, a stronger one for essay marking | pay per use, capped per user |
| Analytics | PostHog (free tier) | see where students drop off |

Rough running cost at the start: a domain (~$12/year), with everything else on free tiers until there are thousands of users. AI is the only cost that grows with use, which is why it sits behind Pro and limits.

### Data model (main tables)
`users` · `courses` / `topics` / `lessons` · `questions` (the JSON schema) · `exams` (a set of question ids + time + rules) · `attempts` (user, exam, answers, score, time per question) · `flashcards` / `reviews` (FSRS state) · `plans` (exam date, schedule) · `subscriptions`.

## 6. Build phases
| Phase | What | Time (Claude builds, you test) |
|---|---|---|
| **0 · Now** | Question bank in JSON for every video; mock-exam videos on YouTube | starts with Foundations |
| **1 · MVP** | Static PWA: course map, lesson pages + library (videos, summary/mnemonic PDFs, legal textbook links), quizzes and timed mocks from the JSON, basic study timer and progress saved on the device; email sign-up for launch news | ~3–4 weeks |
| **2 · Accounts** | Supabase login, progress sync, results analytics by Bloom's level, Stripe Pro (country-adjusted prices) | ~3–4 weeks |
| **3 · Smart** | Flashcards with spaced repetition, the exam planner, study mode, progress tracker dashboard, AI tutor, **oral drill / viva mode** and essay marking | ~5–6 weeks |
| **4 · Scale** | Play Store / App Store wrappers, class licences, more courses (anatomy, biochemistry, pharmacology) | later |

Launch MVP once Physiology sub-course 1 (7 videos + 7 mocks) exists, so there's enough to practise on.

## 7. Rules we follow
- Exam-*style* original questions only; never "real NCLEX/USMLE/past questions".
- Every question is checked by you before going live (`reviewed: true`).
- "Educational content, not medical advice" on every page.
- Privacy: collect the minimum, follow GDPR (EU/UK) and US state privacy laws as the baseline, which covers most other countries' rules too; no selling data.
- Accessible: large tap targets, readable fonts, works on cheap Android phones.
