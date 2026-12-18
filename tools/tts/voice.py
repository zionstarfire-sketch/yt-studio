"""Make the voiceover for a video with the free Kokoro AI voice.

    python3 tools/tts/voice.py videos/<video-folder> [--voice am_michael] [--speed 1.05] [--only 3]

Reads script.md, takes every "## VO.." section, speaks its "> " lines (skipping *(italic directions)*),
and writes voice/vo01.mp3, voice/vo02.mp3, ... A direction like *(pause 3 seconds ...)* becomes silence.
Fix mispronunciations in tools/tts/pronounce.txt.
"""
import argparse, json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

HERE = Path(__file__).resolve().parent

def load_pronounce():
    rules = []
    for line in (HERE / "pronounce.txt").read_text().splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            a, b = (x.strip() for x in line.split("=", 1))
            rules.append((re.compile(r"(?<!\w)" + re.escape(a) + r"(?!\w)"), b))
    return rules

def sections(script):
    out, cur = [], None
    for line in script.splitlines():
        m = re.match(r"## (VO\d+)", line)
        if m:
            cur = [m.group(1).lower(), []]; out.append(cur); continue
        if cur is not None and line.startswith("> "):
            cur[1].append(line[2:].strip())
    return out

def clean(text, rules):
    text = text.replace("*", "")
    for rx, say in rules:
        text = rx.sub(say, text)
    text = text.replace("…", "...").replace("→", " to ").replace("⅔", "two-thirds").replace("⅓", "one-third")
    return text

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--voice", default="bm_fable")
    ap.add_argument("--speed", type=float, default=1.05)
    ap.add_argument("--only", type=int, help="make just this section number")
    a = ap.parse_args()
    video = Path(a.video)
    k = Kokoro(str(HERE / "models/kokoro-v1.0.onnx"), str(HERE / "models/voices-v1.0.bin"))
    lang = "en-gb" if a.voice.startswith("b") else "en-us"
    rules = load_pronounce()
    (video / "voice").mkdir(exist_ok=True)
    for name, lines in sections((video / "script.md").read_text()):
        if a.only and int(name[2:]) != a.only:
            continue
        parts, sr, t, timing = [], 24000, 0.0, []
        for line in lines:
            pause = re.match(r"\*\(pause (\d+) seconds?", line)
            if pause:
                parts.append(np.zeros(int(sr * int(pause.group(1))), dtype=np.float32))
                timing.append({"pause": True, "start": round(t, 3), "end": round(t + int(pause.group(1)), 3)})
                t += int(pause.group(1)); continue
            if line.startswith("*("):
                continue
            audio, sr = k.create(clean(line, rules), voice=a.voice, speed=a.speed, lang=lang)
            parts += [audio.astype(np.float32), np.zeros(int(sr * 0.45), dtype=np.float32)]
            timing.append({"text": line, "start": round(t, 3), "end": round(t + len(audio) / sr, 3)})
            t += len(audio) / sr + 0.45
        with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
            sf.write(tmp.name, np.concatenate(parts), sr)
            out = video / "voice" / f"{name}.mp3"
            subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", tmp.name,
                            "-af", "loudnorm=I=-16:TP=-1.5", "-c:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
        (video / "voice" / f"{name}.json").write_text(json.dumps(timing, indent=1, ensure_ascii=False))
        print("made", out)

if __name__ == "__main__":
    sys.exit(main())
