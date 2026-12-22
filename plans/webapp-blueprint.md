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

### Study groups (owner's request, 22 Dec 2026)
- Groups of 2–20 (class, friends, a hostel room). Invite by link or code.
- **Study together:** one shared session timer; everyone's status (focusing / on break / away) and today's progress, shared only if each person turns it on.
- **Chat that doesn't kill focus:** muted during focus blocks (messages queue), open in breaks; quick reactions.
- **Tips wall:** pin mnemonics, notes, "this came up in our exam".
- **Group drills:** head-to-head quiz, group mock with a group result, "viva each other" (one student asks from the bank, the app marks).
- Weekly group challenge (hours, questions) with a friendly in-group leaderboard (optional, off by default).
- Safety: report and block, admins can remove people, no direct messages from strangers; some users may be under 18 (A-level), so age rules and default privacy apply.
- Built on Supabase Realtime (live presence and chat). Phase 3–4.

### A legal textbook library (owner's request, 22 Dec 2026)
We can't host Guyton, Gray's, Robbins etc. without a licence. What we can do, best first:
1. **Page mapping, not pages.** Every lesson, question and flashcard is tagged with the matching chapter and page range in the standard books (Guyton & Hall, Ganong, Gray's, Snell, Lippincott, Harper, Robbins). Students open their own copy at the right page. Facts and references aren't copyrightable; this is the most useful thing for a med student and fully legal.
2. **Your own book, privately.** A student uploads the PDF of a book they own to their own **private** shelf: never shared, never visible to others. The app reads it with them: search, highlight, "make flashcards from this chapter", "quiz me on pages 210–230". Terms: you must own it; private use only.
3. **Your university's access.** Many schools give students free access to ClinicalKey Student, AccessMedicine, Thieme MedOne or their own library. The app links "open this chapter through your university library" (library login).
4. **Free and open books, hosted in the app:** OpenStax *Anatomy & Physiology 2e* (CC BY), LibreTexts, open NCBI Bookshelf titles, public-domain classics (e.g. the 1918 *Gray's Anatomy*, historical, labelled as outdated).
5. **Buy or rent through us:** affiliate links to the publisher stores / VitalSource / Kortext / Amazon: students get the real book, the app earns a commission.
6. **Our own book:** "[Channel] Physiology Notes", written from our scripts and diagrams. We own it: free chapters, full book in Pro or sold as a PDF/print.
7. **Later, when the app is big:** licence deals with publishers (Elsevier, Wolters Kluwer, Thieme) to show textbook content inside the app.

### Full student report (owner's request, 22 Dec 2026)
A one-page report (in the app + shareable PDF), refreshed weekly, written in plain words by AI **from the student's own data** (it can't invent scores):
- **Strengths** and **weaknesses** by course → topic, with the evidence ("Renal: 82% over 140 questions").
- **Top 3 things to improve this week**, each with a ready-made session.
- **Readiness forecast:** predicted score band for the exam date if the student keeps this pace.
- **How you think** (skill profile): Remember / Understand / Apply / Analyse radar. "You memorise well but lose marks applying it."
- **Why you lose marks:** knowledge gaps vs careless slips (fast wrong answers on easy questions) vs running out of time.
- **Confidence check:** the student rates confidence per answer; the report shows overconfident topics (sure but wrong: the dangerous ones) and underconfident ones.
- **Memory:** what's being forgotten (spaced-repetition data) and when to review it.
- **Habits:** best time of day, average focus length, consistency, study hours vs goal.
- **Viva/essay profile:** points usually missed, structure, fluency, filler words.
- **Compared with others (anonymous):** percentile among students on the same course, only if the student opts in.
- **Next 7 days plan**, generated from all of the above.

### Uploads to grow the library (owner's request, 22 Dec 2026): yes, but in three tiers
| Tier | What | Who sees it | Verdict |
|---|---|---|---|
| Private | anything the student owns (their book, lecture slides, notes) | only them | **Best feature.** The app turns it into flashcards, quizzes and viva questions just for them. Low legal risk because nothing is shared. |
| Community | notes, summaries, mnemonics, diagrams **the student made themselves** | everyone | Good, with rules: uploader confirms they made it and gives us a licence to show it; "Community, not reviewed" badge; report button; the owner can mark items "Reviewed" |
| Lecturer slides / textbooks / past papers | material made by others | — | **Not public.** Lecturer slides belong to the lecturer or university, textbooks to publishers. Only private use, or public with written permission (a lecturer who wants to share is welcome: they get credit). |
Needed before public uploads open: a copyright takedown process (registered agent, notice and counter-notice, repeat-offender ban; this keeps the app protected under DMCA-type "safe harbour" rules), automatic duplicate/known-book detection, a medical-accuracy flag button, and terms of use. Check the final terms with a lawyer before launch.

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

## 6b. Release by version (owner's decision, 22 Dec 2026): unlock features one version at a time
Each version ships, gets used by real students for 2–4 weeks, and only then does the next one start. "Gate" = what must be true first.

| Version | Unlocks | Build time | Gate before starting |
|---|---|---|---|
| **v0 Waitlist** | one page: what's coming, email sign-up, free sample mock (10 questions) | 2–3 days | General & Cell Physiology finished (video 7) |
| **v1 Practise** | course map, lesson pages (videos + summary/mnemonic PDFs), topic quizzes, timed mock simulator, page mapping to textbooks, free open books, progress saved on the device. Free. | 3–4 weeks | ~15–20 videos with reviewed question banks; 300+ on the waitlist |
| **v2 Accounts + Pro** | login and sync, progress tracker dashboard, Pro subscription (country prices), basic study timer | 3 weeks | v1 used weekly by real students; no serious bugs open |
| **v3 Smart study** | flashcards with spaced repetition, full study mode (focus sessions, breaks, away tracking), exam planner, weekly student report v1 | 3–4 weeks | first paying users |
| **v4 Oral drill** | viva and essay mode: spoken answers, marking against marking points, corrections, follow-up questions; AI tutor | 4 weeks | marking points written and reviewed for every essay/viva question in the banks |
| **v5 My library** | private uploads (own books, slides, notes) → personal flashcards, quizzes and vivas; full student report (confidence, careless vs gaps, forecast) | 3–4 weeks | storage/AI costs covered by Pro income |
| **v6 Study groups** | groups, shared live timer, progress sharing, tips wall, focus-aware chat, group drills | 4 weeks | enough active users that groups fill up; moderation plan ready |
| **v7 Community** | public community library (student-made notes), reviewed badges, copyright takedown process | 3 weeks | lawyer-checked terms; owner or moderators have time to review reports |
| **v8 Phone apps** | Play Store / App Store versions with real focus lock (screen pinning / Guided Access), push notifications | 3–4 weeks | steady paying base (store fees and reviews) |

Roughly 9–12 months from v0 to v8, built alongside the channel (videos keep priority).

## 6c. Feasibility (honest)
- **Easy to build:** v0–v3 (web pages, quizzes, mock simulator, accounts, subscriptions, flashcards, timers, dashboards). Standard, well-proven tools.
- **Medium:** v4 viva (speech-to-text + AI marking: works well *because* answers are marked against our checked marking points), v5 private uploads (PDF processing, search, storage costs), v6 live groups (realtime presence and chat).
- **Hard, mostly not code:** v7 community (moderation, copyright notices, medical-error reports need a person) and v8 store apps (store reviews, policies).
- **Claude can write and test all the code** in this cloud setup. What needs the owner: accounts in their name (domain, hosting, database, Stripe, AI API, app stores), money for paid tiers, testing with classmates, deciding on reports and support, legal terms checked by a lawyer.
- **Running it is the real work:** a live service needs someone to see when it breaks, answer students, handle refunds and reports. Claude only works while a session is open, so monitoring alerts go to the owner's email. Plan for a part-time helper (or a co-founder) from v5–v6 on.
- **Costs:** near zero up to v3 (free tiers + domain). From v4: AI and transcription per use (kept inside Pro limits); v5: file storage; v8: store fees (Apple $99/year, Google $25 once).

## 7. Rules we follow
- Exam-*style* original questions only; never "real NCLEX/USMLE/past questions".
- Every question is checked by you before going live (`reviewed: true`).
- "Educational content, not medical advice" on every page.
- Privacy: collect the minimum, follow GDPR (EU/UK) and US state privacy laws as the baseline, which covers most other countries' rules too; no selling data.
- Accessible: large tap targets, readable fonts, works on cheap Android phones.
