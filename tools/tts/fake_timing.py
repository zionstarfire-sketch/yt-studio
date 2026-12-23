#!/usr/bin/env python3
"""Placeholder voice timings so the edit (scenes.js) can be built and checked BEFORE the owner records.
Writes voice/voNN.json in the same format as voice.py / align.py (no audio) at a calm student pace,
plus voice/PLACEHOLDER. align.py replaces the json with the real timings and deletes PLACEHOLDER;
tools/build-main.sh refuses to render a video while PLACEHOLDER exists.
Usage: python3 tools/tts/fake_timing.py videos/<folder> [--wps 2.45]"""
import argparse, json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))

def sections(script):
    out, cur = [], None
    for line in script.splitlines():
        m = re.match(r"## (VO\d+)", line)
        if m:
            cur = [m.group(1).lower(), []]; out.append(cur); continue
        if cur is not None and line.startswith("> "):
            cur[1].append(line[2:].strip())
    return out

def gap_after(s):
    s = s.rstrip()
    return 0.8 if s.endswith("?") else 0.9 if re.search(r"\d", s) else 0.6

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--wps", type=float, default=2.45)
a = ap.parse_args(); v = Path(a.video); (v / "voice").mkdir(exist_ok=True)
if (v / "voice" / "vo01.mp3").exists() and not (v / "voice" / "PLACEHOLDER").exists():
    sys.exit("real voice files exist: not overwriting")
total = 0
for name, lines in sections((v / "script.md").read_text()):
    t, timing = 0.0, []
    for line in lines:
        p = re.match(r"\*\(pause (\d+) seconds?", line)
        if p:
            timing.append({"pause": True, "start": round(t, 3), "end": round(t + int(p.group(1)), 3)}); t += int(p.group(1)); continue
        if line.startswith("*(beat"): t += 0.8; continue
        if line.startswith("*("): continue
        words = len(re.sub(r"\*", "", line).split()); d = max(0.8, words / a.wps)
        timing.append({"text": line, "who": None, "start": round(t, 3), "end": round(t + d, 3)}); t += d + gap_after(line)
    (v / "voice" / f"{name}.json").write_text(json.dumps(timing, indent=1, ensure_ascii=False)); total += t
(v / "voice" / "PLACEHOLDER").write_text("Timings are estimates (fake_timing.py). Real timings come from the owner's recording via align.py.\n")
print(f"placeholder timings: {len(sections((v / 'script.md').read_text()))} sections, ~{total/60:.1f} min")
