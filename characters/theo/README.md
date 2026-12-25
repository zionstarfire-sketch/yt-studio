# Theo: character files

**From video 6 on: `scrubs/`** (the owner's redesign, 25 Dec 2026): navy scrubs, no coat, no stethoscope, because Theo is a medical student. Videos 1–5 keep the first look in `poses/`; `tools/kit.js` picks the right folder.

| Pose (`K.theo('<pose>', …)`) | Use it for |
|---|---|
| `wave` | end screen |
| `explain`, `point`, `calm` | teaching, pointing at a drawing on his left (screen right) |
| `think`, `puzzled`, `glasses` | a question to the viewer, a countdown |
| `shrug`, `awkward`, `sorry` | "that doesn't add up", a common mistake |
| `surprised` | a surprising fact |
| `tip`, `tap` | an exam tip, "remember this" |
| `listen` | teach-back ("now you explain it") |
| `thumbsup`, `celebrate`, `laugh`, `relief` | a right answer, the problem solved |
| `talk_open` / `talk_closed` | the same pose with open and closed mouth (talking) |

The originals are in `scrubs/sheets/`. To cut a new sheet: `python3 tools/theo_cut.py <sheet.jpg> characters/theo/scrubs name1,name2,…` (white background, left to right, top row first; needs numpy, scipy, Pillow).
Prompts for more poses: `RESTYLE.md`.
