# Pinned comment template (every long video)

Each video's ready-to-paste pinned comment is in `videos/<folder>/promo-links.md` (made by
`python3 tools/promo/links.py`). For a new video, copy this into `hooks-and-captions.md` under `## Pinned comment`:

```
Final question 🧠 <one exam-style "why" question from the video's last part>. Answer below and I'll reply 👇
Free practice questions + mnemonic sheet for this video: {{APP_LINK:pinned}}
```

Rules:
- The question is the video's final question (it gets replies, which helps the video). Reply to the best answers with the model answer in `hooks-and-captions.md` ("Your reply").
- One link only, and it's the tracked one (`utm_medium=pinned_comment`), so `/stats` can tell it apart from the description link.
- Never "as a doctor…" or personal medical advice. If someone asks about their own symptoms, reply: "I can't advise on your own health here: please see a doctor or pharmacist. This channel teaches exam mechanisms only."
- Shorts: links in Shorts comments aren't clickable. Pin "Full lesson + free practice questions: tap the related video above ⬆️" instead.

Optional second line, once the waitlist is open:
```
Building a free practice app for students: join the waitlist on the same page.
```
