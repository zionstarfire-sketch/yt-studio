"""Make the voiceover for a video with the free Kokoro AI voice.

    python3 tools/tts/voice.py videos/<video-folder> [--voice am_michael] [--speed 0.9] [--style calm|lecture] [--only 3]

House voice (owner's pick, Dec 2026) = "voice B": bm_fable at 0.9, --style calm. Calm style varies the pause
after each line (longer after numbers and questions) and gives the voice a warm "real microphone" sound
(1.4 semitones lower, warm EQ, light compression, small room). --style lecture is the old fast sound (1.05, flat gaps).

House voice from video 2 (owner's pick, 20 Dec 2026) = "voice E", the owner's own cloned voice:
    python3 tools/tts/voice.py videos/<folder> --engine clone
Narrator lines go to tools/tts/clone_worker.py (Chatterbox, in /home/user/.venvs/clone; set up with
tools/tts/clone_setup.sh). Lines are cached in voice/.clone/<hash>.wav, so editing one line and re-running only
re-makes that line. Cast lines ([NAME]) still use Kokoro. No pitch shift on the clone: it's the owner's real voice.

Reads script.md, takes every "## VO.." section, speaks its "> " lines (skipping *(italic directions)*),
and writes voice/vo01.mp3, voice/vo02.mp3, ... A direction like *(pause 3 seconds ...)* becomes silence.
Fix mispronunciations in tools/tts/pronounce.txt.

Several voices: put a cast line anywhere in script.md, e.g.
    <!-- cast: HYPO=am_onyx, SWEAT=am_eric@1.15 -->
then start a line with the name in brackets:  > [HYPO] Hypothalamus speaking.
Lines without a tag use the narrator (--voice). *(beat)* inserts a 0.8 s comic pause.
"""
import argparse, hashlib, json, os, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

HERE = Path(__file__).resolve().parent
WARM = ("rubberband=pitch=0.92:formant=preserved,highpass=f=70,bass=g=3:f=160,"
        "equalizer=f=3500:t=q:w=1:g=-2.5,treble=g=-2:f=7000,"
        "acompressor=threshold=-20dB:ratio=2.5:attack=10:release=160,aecho=0.85:0.5:23|37:0.10|0.06,")

CLONE_FX = ("highpass=f=70,equalizer=f=3500:t=q:w=1:g=-1.5,"
            "acompressor=threshold=-20dB:ratio=2.5:attack=10:release=160,aecho=0.85:0.5:23|37:0.08|0.05,")
CLONE_PY = "/home/user/.venvs/clone/bin/python"

def clone_lines(texts, cache):
    """Make (or reuse) a cloned-voice wav for every text; returns {text: wav path}."""
    cache.mkdir(parents=True, exist_ok=True)
    paths = {t: cache / (hashlib.sha1(t.encode()).hexdigest()[:16] + ".wav") for t in texts}
    todo = [{"text": t, "out": str(p)} for t, p in paths.items() if not p.exists()]
    if todo:
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
            json.dump({"ref": str(HERE / "ref/owner.wav"), "jobs": todo}, f)
        print(f"cloning {len(todo)} lines (about 5 s of work per second of speech)...", flush=True)
        subprocess.run([CLONE_PY, str(HERE / "clone_worker.py"), f.name], check=True,
                       env={**os.environ, "HF_HUB_DISABLE_XET": "1"})
    return paths

def gap_after(line, calm):
    """Seconds of silence after a spoken line. Calm style breathes like a person: a beat after facts and questions."""
    if not calm:
        return 0.45
    s = line.rstrip()
    if s.endswith("?"):
        return 0.8
    if re.search(r"\d", s):
        return 0.9
    if s.endswith((":", "...", "…", ",")):
        return 0.45
    return 0.6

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
    ap.add_argument("--speed", type=float, default=0.9)
    ap.add_argument("--style", choices=["calm", "lecture"], default="calm")
    ap.add_argument("--engine", choices=["kokoro", "clone"], default="kokoro")
    ap.add_argument("--only", type=int, help="make just this section number")
    a = ap.parse_args()
    video = Path(a.video)
    k = Kokoro(str(HERE / "models/kokoro-v1.0.onnx"), str(HERE / "models/voices-v1.0.bin"))
    lang = "en-gb" if a.voice.startswith("b") else "en-us"
    rules = load_pronounce()
    script = (video / "script.md").read_text()
    cast = {}
    m = re.search(r"<!--\s*cast:(.*?)-->", script)
    if m:
        for item in m.group(1).split(","):
            name, v = item.strip().split("=")
            voice, _, sp = v.partition("@")
            cast[name.strip()] = (voice.strip(), float(sp) if sp else a.speed)
    (video / "voice").mkdir(exist_ok=True)
    cloned = {}
    if a.engine == "clone":
        narr = [clean(l, rules) for name, lines in sections(script) if not a.only or int(name[2:]) == a.only
                for l in lines if not l.startswith("*(") and not (re.match(r"\[(\w+)\]", l) and re.match(r"\[(\w+)\]", l).group(1) in cast)]
        cloned = clone_lines(list(dict.fromkeys(narr)), video / "voice" / ".clone")
    for name, lines in sections(script):
        if a.only and int(name[2:]) != a.only:
            continue
        parts, sr, t, timing = [], 24000, 0.0, []
        for line in lines:
            pause = re.match(r"\*\(pause (\d+) seconds?", line)
            if pause:
                parts.append(np.zeros(int(sr * int(pause.group(1))), dtype=np.float32))
                timing.append({"pause": True, "start": round(t, 3), "end": round(t + int(pause.group(1)), 3)})
                t += int(pause.group(1)); continue
            if line.startswith("*(beat"):
                parts.append(np.zeros(int(sr * 0.8), dtype=np.float32)); t += 0.8; continue
            if line.startswith("*("):
                continue
            voice, speed, who = a.voice, a.speed, None
            tag = re.match(r"\[(\w+)\]\s*(.*)", line)
            if tag and tag.group(1) in cast:
                who = tag.group(1); voice, speed = cast[who]; line = tag.group(2)
            vlang = "en-gb" if voice.startswith("b") else "en-us"
            if who is None and cloned:
                audio, sr = sf.read(cloned[clean(line, rules)], dtype="float32")
            else:
                audio, sr = k.create(clean(line, rules), voice=voice, speed=speed, lang=vlang)
            g = gap_after(line, a.style == "calm")
            parts += [audio.astype(np.float32), np.zeros(int(sr * g), dtype=np.float32)]
            timing.append({"text": line, "who": who, "start": round(t, 3), "end": round(t + len(audio) / sr, 3)})
            t += len(audio) / sr + g
        with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
            sf.write(tmp.name, np.concatenate(parts), sr)
            out = video / "voice" / f"{name}.mp3"
            subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", tmp.name,
                            "-af", (CLONE_FX if cloned else WARM if a.style == "calm" else "") + "loudnorm=I=-16:TP=-1.5", "-c:a", "libmp3lame", "-b:a", "160k", str(out)], check=True)
        (video / "voice" / f"{name}.json").write_text(json.dumps(timing, indent=1, ensure_ascii=False))
        print("made", out)

if __name__ == "__main__":
    sys.exit(main())
