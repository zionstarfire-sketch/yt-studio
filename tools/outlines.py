#!/usr/bin/env python3
"""Builds plans/course-outlines.md (anatomy, biochemistry, physiology) from courses/. Run after any status change."""
import glob, math, re
MARK = {'recorded': '✅', 'published': '✅', 'scripted': '📝', 'idea': ''}
out, summary = [], ['| Course | Sections | Topics | Recorded ✅ | Script written 📝 | Left | Videos at 5 topics each |', '|---|---|---|---|---|---|---|']
for d in ('01-anatomy', '03-biochemistry', '02-physiology'):
    name = d[3:].capitalize(); body = [f'\n# {name}\n']; T = R = S = V = 0
    files = [f for f in sorted(glob.glob(f'courses/{d}/*.md')) if not f.endswith('README.md')]
    for n, f in enumerate(files, 1):
        s = open(f).read(); rows = [[c.strip() for c in l.strip().strip('|').split('|')] for l in s.splitlines() if re.match(r'^\|\s*\d+\s*\|', l)]
        body.append(f'\n## {n}. {re.search(r"^# (.+)", s, re.M)[1]} ({len(rows)} topics)\n')
        for r in rows:
            assert r[-1] in MARK, (f, r); body.append(f'{r[0]}. {r[1]} {MARK[r[-1]]}'.rstrip()); T += 1; R += r[-1] in ('recorded', 'published'); S += r[-1] == 'scripted'
        V += math.ceil(len(rows) / 5)
    summary.append(f'| {name} | {len(files)} | {T} | {R} | {S} | {T - R - S} | about {V} |'); out += body
open('plans/course-outlines.md', 'w').write('# Course outlines: Anatomy, Biochemistry, Physiology\n\n✅ recorded · 📝 script written · no mark = not started. Key points for each topic are in `courses/`.\n\n' + '\n'.join(summary) + '\n' + '\n'.join(out) + '\n')
print('\n'.join(summary))
