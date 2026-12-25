#!/usr/bin/env python3
"""Exact captions (.srt) from the script and the voice timings, so YouTube doesn't have to guess medical words.

    python3 tools/captions.py videos/<folder> <timeline.json> <out.srt>

timeline.json comes from tools/render.js (section start times). Upload in YouTube Studio > Subtitles > Upload file >
With timing. Each caption has at most two lines of 42 characters; longer lines are split at punctuation first, and time
inside a spoken line is shared by text length.
"""
import json, re, sys, textwrap
from pathlib import Path

WIDTH, MAX = 42, 74


def split(text):
    """Cut a spoken line into captions of at most MAX characters: sentences, then commas, then words."""
    out = []
    for s in re.split(r"(?<=[.?!])\s+", text):
        while len(s) > MAX:
            cuts = [m.end() for m in re.finditer(r"[,:;]\s", s[:MAX])]
            k = cuts[-1] if cuts and cuts[-1] > MAX // 3 else s.rfind(" ", 0, MAX)
            out.append(s[:k].strip()); s = s[k:].strip()
        if out and len(out[-1]) + len(s) + 1 <= WIDTH:
            out[-1] += " " + s
        elif s:
            out.append(s)
    return out


def stamp(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


def main():
    video, timeline, out = Path(sys.argv[1]), json.load(open(sys.argv[2])), Path(sys.argv[3])
    caps = []
    for n, start in sorted((int(k), v) for k, v in timeline["S"].items()):
        for x in json.load(open(video / f"voice/vo{n:02d}.json")):
            text = re.sub(r"\*", "", x.get("text") or "").strip()
            if x.get("pause") or not text:
                continue
            parts, t = split(text), start + x["start"]
            rate = (x["end"] - x["start"]) / sum(len(p) for p in parts)
            for p in parts:
                caps.append([t, t + len(p) * rate, p]); t += len(p) * rate
    for a, b in zip(caps, caps[1:]):
        a[1] = min(max(a[1], a[0] + 0.8), b[0])
    out.write_text("\n".join(f"{i}\n{stamp(a)} --> {stamp(b)}\n" + "\n".join(textwrap.wrap(s, WIDTH)) + "\n"
                             for i, (a, b, s) in enumerate(caps, 1)), encoding="utf-8")
    print(f"{out}: {len(caps)} captions, last ends {stamp(caps[-1][1])}, most lines in one caption: "
          f"{max(len(textwrap.wrap(c[2], WIDTH)) for c in caps)}")


main()
