# Study web app (v0 Waitlist + v1 Practise)

The channel's free practice app: a fully static Next.js site (no server, no database) that works offline
once it's installed and runs well on cheap Android phones. The plan is in `plans/webapp-blueprint.md` (§6b).

**What's in it**
| Page | What it does |
|---|---|
| `/` (v0) | who it's for, what's coming, the **free 10-question timed sample mock**, free retention-sheet PDFs, the waitlist form, a privacy note |
| `/courses/…` | course map: subject → sub-course → topics (with status), lessons linked from their topics, "exam favourites" |
| `/lesson/<video-folder>/` | YouTube embed (once the URL is filled in), the retention PDF, the topic quiz from the video's bank, links to a mock and viva cards, free legal books |
| `/mock/` | timed mock simulator: whole sub-course or chosen lessons, 10–60 questions, time from each question's `time_s`, exam mode (navigator, flags, review page, auto-submit at 0, optional MTF negative marking) or practice mode; results by topic and by Bloom level, every explanation |
| `/viva/` | Viva cards (`essay` and `viva` questions): answer out loud with a timer, reveal the marking points, self-mark each one, model answer |
| `/progress/` | streak, questions done, focus minutes, last 28 days, topics weakest first, by skill, recent attempts; download/reset. Saved on the device only (localStorage) |
| `/timer/` | study timer: focus length, break length, full-screen focus view, chime + vibration break reminder. (The full "can't leave" study mode is v3.) |
| `/about/`, `/privacy/` | who makes it (an MBBS student, no names), sources policy, corrections email, privacy |

Every page's footer carries "Written & reviewed by an MBBS medical student" and "Educational content, not medical advice".

## Run it

```bash
cd web
npm install
npm run dev            # http://localhost:3000 (sync + dev server)
npm run build          # sync content + static export into web/out
npm run serve          # serve web/out on http://localhost:4173
```

`npm run build` always runs `scripts/sync-content.mjs` first. It reads the repo and writes the app's data:
- `questions/**/*.json` → `public/data/questions/…` (**only questions with `"reviewed": true`**), plus `public/data/index.json` and the free sample mock (`public/data/sample.json`, 10 reviewed questions in mixed formats);
- `courses/*/NN-*.md` topic tables → course map (`content/generated/courses.json`);
- `videos/<folder>/` → lessons (title from the first line of `script.md`, topics from the folder name, e.g. `phys-01-06-07-…` = Physiology sub-course 01, topics 6 and 7);
- `downloads/**/*.pdf` and any `videos/<folder>/*.pdf` → `public/downloads/` (a PDF named after a video folder becomes that lesson's retention sheet).

Generated files are git-ignored; they are rebuilt on every build.

### Testing with unreviewed questions
```bash
SHOW_UNREVIEWED=1 npm run build
```
Shows every question and puts a black "TEST BUILD · some questions are not yet reviewed" banner on every page. **Never deploy a build made with this flag.** Leave it unset on the hosting service.

## Things the owner edits

### YouTube links: `web/content/videos.json`
One entry per video folder (new folders are added automatically on the next build; your values are never overwritten):
```json
"phys-01-04-05-cell-and-membrane": { "youtube": "https://youtu.be/XXXXXXXXXXX", "hidden": false, "note": "" }
```
- `youtube`: paste the video's link (any YouTube link form works). Until then the lesson shows "Video coming soon".
- `hidden: true` takes a lesson off the site (used for `phys-02-03-action-potential`, an early draft folder). Two older single-topic folders, `phys-01-01-what-is-physiology` and `phys-01-02-homeostasis`, are still visible next to the combined Foundations lesson: hide them if they aren't separate videos on the channel.
- Edit on GitHub (pencil icon), commit, and the host rebuilds the site.

### Publishing questions
Set `"reviewed": true` on each question you've checked in `questions/<course>/<video>.json`. Only those appear. The sample mock on the home page needs at least 10 reviewed questions (right now only *The Cell and Its Membrane* is reviewed: 25 questions).

### Settings (environment variables, set on the host)
| Variable | What | Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_NAME` | app name in the header and the tab | `[Channel] Study` (default "Study Desk") |
| `NEXT_PUBLIC_WAITLIST_URL` | where the waitlist form posts. **Empty = the form is replaced by "Sign-up opens soon" and nothing is collected.** | `https://formspree.io/f/abcdwxyz` |
| `NEXT_PUBLIC_WAITLIST_MODE` | `cors` (default: Formspree, Supabase, most APIs) or `no-cors` (Google Apps Script) | `cors` |
| `NEXT_PUBLIC_WAITLIST_FORMAT` | `form` (default, url-encoded) or `json` | `form` |
| `NEXT_PUBLIC_YOUTUBE_URL` | channel link used in "subscribe" prompts | `https://www.youtube.com/@yourchannel` |
| `NEXT_PUBLIC_CORRECTIONS_EMAIL` | corrections + privacy email (placeholder `corrections@example.com` until set) | `hello@yourdomain.com` |
| `NEXT_PUBLIC_BASE_PATH` | only for GitHub Pages without a custom domain | `/yt-studio` |

These are read at build time: after changing one, trigger a new deploy.

## The waitlist form
It sends a plain POST with four fields: `email`, `year`, `country`, `course` (plus a required consent tick). If the server can't be reached or answers with an error, the student sees a clear message and the details stay on their phone so they can retry: emails are never dropped silently.

Pick one endpoint:
- **Formspree (easiest, free up to 50 sign-ups/month):** create a form at formspree.io, copy its URL into `NEXT_PUBLIC_WAITLIST_URL`. Keep mode `cors`, format `form`. Export the list as CSV from Formspree.
- **Google Sheet via Apps Script (free, unlimited-ish):** a sheet → Extensions → Apps Script:
  ```js
  function doPost(e) {
    const p = e.parameter;
    SpreadsheetApp.getActiveSheet().appendRow([new Date(), p.email, p.year, p.country, p.course]);
    return ContentService.createTextOutput('ok');
  }
  ```
  Deploy → New deployment → Web app → "Execute as me", "Anyone" → copy the `/exec` URL. Set `NEXT_PUBLIC_WAITLIST_MODE=no-cors` (Apps Script can't answer CORS, so the app can't read the reply; the row still arrives. Test it once yourself).
- **Supabase (when accounts come in v2):** an Edge Function or a `waitlist` table with an insert-only policy; set format `json`.

## Deploy (free)

### Cloudflare Pages (recommended)
1. Cloudflare account → Workers & Pages → Create → Pages → Connect to Git → pick this repository.
2. Settings: **Framework preset** None · **Root directory** `web` · **Build command** `npm install && npm run build` · **Build output directory** `out`.
3. Environment variables (Production): `NODE_VERSION=22` plus the settings above. Do **not** set `SHOW_UNREVIEWED`.
4. Save and deploy. Every push to the main branch rebuilds the site (that's how new questions, PDFs and YouTube links go live).
5. Custom domain: Pages project → Custom domains → add your domain (buy it in Cloudflare Registrar or point your registrar's DNS to Cloudflare).

The build reads `../courses`, `../videos`, `../questions` and `../downloads`, so deploy from the whole repository with `web` as the root directory (not a copy of `web` alone).

### Vercel
Import the repo, Root Directory `web`, framework Next.js; it uses `npm run build` and serves `out` automatically. Add the same variables.

### GitHub Pages
Build with `NEXT_PUBLIC_BASE_PATH=/<repo-name>` (unless you use a custom domain), then publish `web/out` with the "Deploy static content" Actions workflow.

## What the owner must set up
1. **A domain** (~$10–12/year), e.g. in Cloudflare Registrar.
2. **A hosting account** in your name (Cloudflare Pages is free) connected to the GitHub repo, with the build settings above.
3. **A form endpoint** (Formspree or Apps Script) → `NEXT_PUBLIC_WAITLIST_URL`.
4. **A contact email** for corrections/privacy → `NEXT_PUBLIC_CORRECTIONS_EMAIL`.
5. The **app name** (`NEXT_PUBLIC_SITE_NAME`) and **channel link** (`NEXT_PUBLIC_YOUTUBE_URL`).
6. Review question banks (`reviewed: true`) and paste YouTube links into `content/videos.json` as videos go live.
7. Optional: replace `public/icons/*` with the final channel logo (192 and 512 px PNGs, plus a maskable 512 with extra padding).

## How it's built
- Next.js 15 App Router, `output: 'export'` (plain HTML/JS/CSS), TypeScript, one global stylesheet, no UI kit. First-load JS for the home page ≈ 115 kB gzipped (React + Next runtime ≈ 103 kB of that).
- Fonts self-hosted from `@fontsource` (Kalam headings, Inter body).
- PWA: `app/manifest.ts` + `public/sw.js` (pages network-first, hashed assets cache-first, question data and PDFs stale-while-revalidate). Installable from the browser menu ("Add to Home screen").
- Question types: `mcq`, `tf`, `sata` (partial credit: right picks − wrong picks), `mtf` (marks split per statement, optional negative marking in mocks), `gap` (accepted spellings, numeric `tolerance`), `essay` and `viva` (shown as Viva cards; same fields: `model_answer`, `marking_points`).
- Code: `lib/grade.ts` (marking), `lib/progress.ts` (device storage), `components/ExamRunner.tsx` (timed exam), `components/QuizRunner.tsx` (practice), `components/VivaDeck.tsx`, `components/StudyTimer.tsx`.
