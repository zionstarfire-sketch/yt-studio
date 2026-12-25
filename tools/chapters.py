#!/usr/bin/env python3
"""Fill the "0:00 Chapter" lines in a video's description drafts with real times.
Usage: python3 tools/chapters.py videos/<folder> renders/<folder>-main/timeline.json
Chapter lines (lines starting with a m:ss time, optionally after "> ") map in order to sections VO01, VO02, …
(one chapter per section, as the scripts are written); the first chapter is always 0:00 (YouTube's rule).
Rewrites hooks-and-captions.md and promo-links.md in place; run it after every main render."""
import json, re, sys
from pathlib import Path

vdir, tl = Path(sys.argv[1]), json.load(open(sys.argv[2]))
starts = [tl['S'][k] for k in sorted(tl['S'], key=int)]
heads = re.findall(r'^## VO\d+ · (.+)$', (vdir / 'script.md').read_text(), re.M)
tail_free = bool(heads) and heads[-1].lower().startswith('next video')  # a short 'Next video' ending may go without a line
rx = re.compile(r'^(> )?(\d+:)?\d+:\d\d (?=\S)')
def fmt(t):
    t = int(t); h, m, s = t // 3600, t // 60 % 60, t % 60
    return f'{h}:{m:02d}:{s:02d}' if h else f'{m}:{s:02d}'
for name in ('hooks-and-captions.md', 'promo-links.md'):
    f = vdir / name
    if not f.exists(): continue
    out, blocks, i = [], 0, 0
    for line in f.read_text().split('\n'):
        m = rx.match(line)
        if m:
            if i >= len(starts): sys.exit(f'{name}: more chapter lines than sections ({len(starts)})')
            line = (m.group(1) or '') + (fmt(0) if i == 0 else fmt(starts[i])) + ' ' + line[m.end():]
            i += 1
        elif i:  # a chapter list ended: the next list (e.g. the paste-ready copy) starts again at VO01
            if i != len(starts) and not (tail_free and i == len(starts) - 1): sys.exit(f'{name}: {i} chapter lines for {len(starts)} sections, so every time would be wrong. Nothing written.')
            blocks += 1; i = 0
        out.append(line)
    f.write_text('\n'.join(out))
    print(f'{name}: chapters filled')
