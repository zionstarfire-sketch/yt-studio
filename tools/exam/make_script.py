"""Write the voice script for a mock-exam video from a question bank.

    python3 tools/exam/make_script.py questions/<course>/<video>.json videos/<video>/exam

Writes <out>/script.md (sections VO01.. for tools/tts/voice.py) and <out>/segments.json, the list of
segments edit/exam.html draws: intro (exam / practice), section cards, question, answer, answers header, outro.
Each "> " line is one element on screen, so the voice timing drives when it appears.
"""
import json, re, sys
from pathlib import Path

SECTIONS = [("A", "mcq", "Multiple choice", "single best answer"), ("B", "mtf", "Multiple true or false", "any number can be true"),
            ("C", "sata", "Select all that apply", "two or more are right"), ("D", "gap", "Fill in the gap", "numbers or terms"),
            ("E", "tf", "True or false", "quick fire"), ("F", "essay", "Essay", "pause, write, then mark it yourself")]
WORDS = {1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 10: "ten", 14: "fourteen", 15: "fifteen", 30: "thirty",
         45: "forty-five", 60: "sixty", 75: "seventy-five", 90: "ninety"}
L = "abcde"

def say(s):
    """Spoken form of on-screen text."""
    r = [("10²–10⁴/s", "a hundred to ten thousand per second"), ("10⁷/s", "ten million per second"), ("10²", "10 squared"), (" m²", " square metres"), (" µm", " micrometres"),
         ("ΔC", "the concentration difference"), ("∝", "is proportional to"), ("↑", " up"), ("↓", " down"), ("β-cells", "beta cells"), ("air–blood", "air-blood"), ("Cl⁻", "chloride"), ("60-40-20", "sixty forty twenty"), ("≈", " is about "), (" = ", " equals "), ("mmol/L", "millimoles per litre"), ("mg/dL", "milligrams per decilitre"), ("°C", " degrees Celsius"), ("mmHg", " millimetres of mercury"),
         ("K+", "potassium"), ("Ca²⁺", "calcium"), ("H⁺", "hydrogen"), ("H₂O₂", "hydrogen peroxide"), ("O₂", "oxygen"), ("CO₂", "carbon dioxide"), ("Na⁺", "sodium"), ("K⁺", "potassium"), ("rRNA", "ribosomal RNA"), ("Na+", "sodium"), ("≥", "at least "), ("×", " times "), ("÷", " divided by "), ("→", " to "), ("~", "about "),
         ("%", " percent"), ("___", "blank"), ("T3/T4", "T3 and T4"), ("(", ", "), (")", ""), ("¾", "three-quarters"), ("¼", "one-quarter"), (" / ", " divided by "), ("/", " or "), ("+", "plus ")]
    s = re.sub(r"'(\w[^']*)'", r"\1", s)
    for a, b in r: s = s.replace(a, b)
    s = re.sub(r"(\d)\s*[–-]\s*(\d)", r"\1 to \2", s)
    s = re.sub(r"(?<![A-Za-z])[−-](\d)", r"minus \1", s); s = re.sub(r"([A-Za-z])-(\d)", r"\1 \2", s)
    s = re.sub(r"(\d) kg\b", r"\1 kilogram", s); s = re.sub(r"(\d) L\b", r"\1 litres", s)
    s = re.sub(r",\s*([.,;:?])", r"\1", re.sub(r"\s+,", ",", s)); s = re.sub(r"\s{2,}", " ", s).strip(" ,")
    s = s.replace("., ", ". ").replace(".,", ".")
    return s

def main():
    bank, out = json.loads(Path(sys.argv[1]).read_text()), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    qs = bank["questions"]; title = bank["meta"]["title"]
    segs, vo = [], []
    def add(kind, lines, **kw):
        vo.append(lines); segs.append({"kind": kind, "vo": len(vo), **kw})
    total = sum(q["marks"] for q in qs)
    add("intro", [f"{title}. Mock exam.", f"{len(qs)} questions in six sections, {total} marks.",
                  "Get a pen and paper. Every question has a timer: answer before it runs out.",
                  "In this exam version, all the answers come at the end."], mode="exam", n=len(qs), marks=total)
    add("intro", [f"{title}. Practice mode.", f"{len(qs)} questions in six sections, {total} marks.",
                  "Get a pen and paper. Every question has a timer: answer before it runs out.",
                  "In practice mode, the answer comes straight after each question."], mode="practice", n=len(qs), marks=total)
    num = 0
    for letter, typ, name, sub in SECTIONS:
        sq = [q for q in qs if q["type"] == typ]
        if not sq: continue
        t = sq[0]["time_s"]
        tsay = f"{WORDS.get(t, t)} seconds each" if typ != "essay" else "about ten minutes each"
        add("section", [f"Section {letter}. {name}.", f"{str(WORDS.get(len(sq), len(sq))).capitalize()} questions, {tsay}."], letter=letter, name=name, sub=sub, count=len(sq), time=t)
        for q in sq:
            num += 1
            head = f"Question {num}."
            if typ == "mcq": lines = [head, say(q["stem"])] + [f"{'ABCDE'[i]}: {say(o)}." for i, o in enumerate(q["options"])]
            elif typ == "mtf": lines = [head, say(q["stem"])] + [f"{L[i]}: {say(s['text'])}" for i, s in enumerate(q["statements"])] + ["Mark each one true or false."]
            elif typ == "sata": lines = [head, say(q["stem"])] + [f"{'ABCDE'[i]}: {say(o)}." for i, o in enumerate(q["options"])]
            elif typ == "gap": lines = [head, "Fill in the gap. " + say(q["stem"])]
            elif typ == "tf": lines = [head, "True or false? " + say(q["stem"])]
            else: lines = [head, f"Essay, {q['marks']} marks.", say(q["stem"]), f"Pause the video now. You have {q['time_s'] // 60} minutes."]
            add("question", lines, q=q["id"], num=num, letter=letter)
            if typ == "mcq": a = [f"Question {num}. The answer is {'ABCDE'[q['answer']]}: {say(q['options'][q['answer']])}.", say(q["explanation"])]
            elif typ == "mtf": a = [f"Question {num}."] + [f"{L[i]}: {'true' if s['answer'] else 'false'}. {say(s['why'])}" for i, s in enumerate(q["statements"])]
            elif typ == "sata":
                ks = ["ABCDE"[i] for i in q["answers"]]
                a = [f"Question {num}. The answers are {', '.join(ks[:-1])} and {ks[-1]}.", say(q["explanation"])]
            elif typ == "gap":
                a = [f"Question {num}. " + (" and ".join(say(x[0]) for x in q["answers"])) + ".", say(q["explanation"])]
            elif typ == "tf": a = [f"Question {num}. {'True' if q['answer'] else 'False'}.", say(q["explanation"])]
            else: a = [f"Question {num}. Here are the marking points."] + [f"{say(m['point'])}: {WORDS.get(m['marks'], m['marks'])} mark{'s' if m['marks'] > 1 else ''}." for m in q["marking_points"]]
            add("answer", a, q=q["id"], num=num, letter=letter)
    add("answers", ["Answers.", "Swap pens, and mark your own paper."])
    add("outro", [f"That's the end. Add up your marks out of {total}.", "Seventy percent or more: you're ready for the exam.",
                  "Fifty to seventy: rewatch the parts you missed.", "Under fifty: watch the full lecture again, then try practice mode.",
                  "See you in the next video."], marks=total)
    md = [f"# Mock exam voice: {title} (generated by tools/exam/make_script.py, do not edit by hand)", ""]
    for i, lines in enumerate(vo, 1):
        md += [f"## VO{i:02d}"] + [f"> {l}" for l in lines] + [""]
    (out / "script.md").write_text("\n".join(md))
    (out / "segments.json").write_text(json.dumps({"bank": "/" + sys.argv[1], "segments": segs}, indent=1))
    print(len(segs), "segments,", len(vo), "voice sections")

if __name__ == "__main__":
    main()
