# Question bank schema

One JSON file per video: `questions/<course>/<video-folder>.json` = `{ "meta": {...}, "questions": [ ... ] }`.

Common fields for every question:
| Field | Meaning |
|---|---|
| id | `phys-0101-003` (course-video-number), never reused |
| type | `mcq` · `mtf` · `sata` · `gap` · `tf` · `essay` · `viva` |
| bloom | 1–6 (Remember … Create) |
| topic | course topic number(s) it tests |
| stem | the question text |
| marks | marks it is worth |
| time_s | time allowed on screen / in the app |
| difficulty | 1 easy · 2 medium · 3 hard |
| tags | e.g. `["NCLEX","USMLE","MBBS","A-level"]` |
| explanation | one or two sentences shown after answering |
| source_vo | the script section it comes from, e.g. `VO17` |
| reviewed | `true` only after the user checks it |

Type-specific fields:
- **mcq**: `options` (list), `answer` (index from 0)
- **mtf**: `statements`: list of `{ "text", "answer": true|false, "why" }`; any number true
- **sata**: `options`, `answers` (list of indexes, two or more)
- **gap**: `answers`: list per blank, each a list of accepted spellings/values; optional `tolerance` for numbers
- **tf**: `answer` true|false
- **essay**: `model_answer`, `marking_points`: list of `{ "point", "marks" }`
- **viva**: like essay (`model_answer`, `marking_points`), answered out loud: the video's viva moment and the app's Viva cards / oral drill
