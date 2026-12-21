"""Make the owner's reading sheet for recording a main video: videos/<folder>/voice/RECORD.md

    python3 tools/tts/readout.py videos/<folder>

One block per section (VO01, VO02, ...), only the words to say, one line per breath, with directions in
[brackets]. Words from tools/tts/pronounce.txt are left as written (it's a human reading), but symbols are
spelt out the way they should be said. Open it on the phone while recording on a laptop, or print it.
"""
import re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voice import sections  # noqa: E402

SAY = [("→", " to "), ("µm", " micrometres"), ("m²", " square metres"), ("⅔", "two-thirds"), ("⅓", "one-third"),
       ("Na⁺", "sodium"), ("K⁺", "potassium"), ("Ca²⁺", "calcium"), ("Cl⁻", "chloride"), ("H⁺", "hydrogen ions"),
       ("CO₂", "CO2"), ("O₂", "O2"), ("×", " times "), ("≈", "about "), ("~", "about ")]


def main():
    video = Path(sys.argv[1])
    script = (video / "script.md").read_text()
    title = re.search(r"^# (.+)$", script, re.M)
    out = [f"# Read-aloud sheet: {title.group(1) if title else video.name}", "",
           "Record in a quiet, soft room (a wardrobe or bed with pillows works), phone 15–20 cm from your mouth, "
           "slightly to the side. Say each line once; if you stumble, pause and say the **whole line** again, "
           "the edit keeps the last take. Leave a breath between lines. Save as `voice/raw/vo01.m4a`, "
           "`vo02.m4a`... (one file per section) or one long `take1.m4a`.", ""]
    for name, lines in sections(script):
        out += [f"## {name.upper()}", ""]
        n = 0
        for line in lines:
            m = re.match(r"\*\((.*?)\)\*?", line)
            if m:
                d = m.group(1)
                if d.startswith("pause"): d = "stop: no need to wait, the pause is added in the edit"
                out.append(f"> [{d}]"); continue
            for a, b in SAY: line = line.replace(a, b)
            line = re.sub(r"^\[\w+\]\s*", "", line).replace("*", "")
            n += 1
            out.append(f"{n}. {line}")
        out.append("")
    p = video / "voice" / "RECORD.md"
    p.parent.mkdir(exist_ok=True)
    p.write_text("\n".join(out))
    words = sum(len(l.split()) for l in out if re.match(r"\d+\. ", l))
    print(p, f"{words} words ≈ {words / 140:.0f} min of reading")


if __name__ == "__main__":
    main()
