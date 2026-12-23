# Welcome emails for waitlist sign-ups (4 emails: day 0, 2, 5, 9)

Short, honest, student voice. Replace `YOUR-DOMAIN` with the site address (same as `plans/promo.json`) and
`[Channel]` with the channel name. Every link carries `utm_source=newsletter&utm_medium=email&utm_campaign=welcome-N`,
so `/stats/?key=…` shows which email brought people back. Never write as a doctor: the sign-off is the
channel's credit line. No medical advice in any email.

---

## Email 1 · day 0 (send straight away)
**Subject:** You're on the list ✓ (plus a free mock to start)
**Preview text:** Ten exam-style questions, timed, with every explanation.

Hi,

Thanks for joining the waitlist. I'm an MBBS student, and I make the [Channel] lessons because I wanted
revision that explains the mechanism instead of reading the textbook at me.

The full app isn't open yet, but you can use the free parts today:
- **The 10-question timed sample mock:** https://YOUR-DOMAIN/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome-1#sample
- **Free one-page retention sheets** (mnemonics, numbers, exam traps): https://YOUR-DOMAIN/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome-1#sheets

Everything works on your phone, no account needed. Your scores stay on your device.

Talk soon,
[Channel] · Written & reviewed by an MBBS medical student

---

## Email 2 · day 2
**Subject:** The 3-minute habit that beats re-reading
**Preview text:** Watch, then test yourself straight away.

Hi,

Quick one. The thing that helped me most in first year wasn't more notes: it was testing myself
right after a lecture, while it still felt fresh enough to fix.

So every lesson on the site has its own quiz with an explanation after each answer. Pick one you've
covered in class this week:
https://YOUR-DOMAIN/courses/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome-2

Five questions is enough. Whatever you get wrong is what you revise tonight.

[Channel] · Written & reviewed by an MBBS medical student

---

## Email 3 · day 5
**Subject:** Sit a mock like the real thing
**Preview text:** Countdown, flags, and your weakest topic at the end.

Hi,

Exams feel different with a clock running. The mock exam builder lets you pick a whole sub-course or
just the lessons you've covered, with timing taken from each question and optional negative marking
for multiple true/false, like many medical schools use:
https://YOUR-DOMAIN/mock/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome-3

At the end you get your score by topic and by skill, so you know exactly what to fix first.

Studying with friends? The "Invite a classmate" button gives you your own link. When one classmate
joins through it, you unlock a bonus mock (same checked questions, mixed into a new set).

[Channel] · Written & reviewed by an MBBS medical student

---

## Email 4 · day 9
**Subject:** What should I build next? (one-click reply)
**Preview text:** You decide what comes after the waitlist.

Hi,

You've had the free bits for a week. I'd love to know what would help you most next. Just hit reply
with one number:

1. Accounts, so your progress follows you to every device
2. Flashcards with spaced repetition and an exam-date planner
3. A spoken viva drill that asks you out loud and marks you
4. Study groups with a shared timer

Your progress page shows your streak and your weakest topics:
https://YOUR-DOMAIN/progress/?utm_source=newsletter&utm_medium=email&utm_campaign=welcome-4

Found a mistake in a question? Reply and tell me: every correction gets checked and fixed.

Thanks for being early,
[Channel] · Written & reviewed by an MBBS medical student

---

## Setting it up (free)

The waitlist form posts `email`, `year`, `country`, `course` to `NEXT_PUBLIC_WAITLIST_URL` (see `web/README.md`).
Two free ways to send this sequence automatically:

### Option A · MailerLite (free up to 1,000 subscribers, automations included)
1. Sign up at mailerlite.com, verify your sending domain (Sites & domains → add the domain → paste the DNS records into Cloudflare).
2. Subscribers → Fields: add `year`, `country`, `course` (text).
3. Subscribers → Groups: create **Waitlist**.
4. Connect the form, either way:
   - **Simplest:** keep Formspree as the endpoint and connect it with its MailerLite plugin if your Formspree plan offers it, or with a free Zapier/Make scenario: "New Formspree submission → Add subscriber to MailerLite group".
   - **No extra service:** use the Google Apps Script endpoint from the README and add a call to the MailerLite API in `doPost` (`UrlFetchApp.fetch('https://connect.mailerlite.com/api/subscribers', {method: 'post', contentType: 'application/json', headers: {Authorization: 'Bearer ' + KEY}, payload: JSON.stringify({email: p.email, fields: {year: p.year, country: p.country, course: p.course}, groups: ['GROUP_ID']})})`). Keep the API key in Apps Script → Project Settings → Script properties, never in the repo.
5. Automations → New → trigger "When subscriber joins group Waitlist" → Email 1 → Delay 2 days → Email 2 → Delay 3 days → Email 3 → Delay 4 days → Email 4.
6. Settings: double opt-in **on** (the site already asks for consent; double opt-in keeps the list clean), unsubscribe link in the footer (MailerLite adds it), your postal address in the footer (required by anti-spam law; a PO box is fine).

### Option B · Buttondown (free up to 100 subscribers, simple)
1. Sign up at buttondown.com, add the four emails as **Automations** (Settings → Automations → "subscriber confirmed" → send email after N days).
2. Point the site straight at Buttondown: `NEXT_PUBLIC_WAITLIST_URL` = the form-embed subscribe URL from Buttondown's settings (Embedding; it looks like `https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME`), `NEXT_PUBLIC_WAITLIST_MODE=no-cors`, `NEXT_PUBLIC_WAITLIST_FORMAT=form`. Year/country/course arrive as metadata on paid plans only; on free you just get the email (test it once yourself).

Before sending to real people: send each email to yourself, click every link, and check `/stats/?key=…` shows `newsletter | email | welcome-N`.
