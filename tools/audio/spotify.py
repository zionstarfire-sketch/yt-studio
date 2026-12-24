"""Join a lesson's treated voice files (voice/vo01.mp3 ...) into one Spotify-ready episode.

    python3 tools/audio/spotify.py videos/<folder> [--skip 3,12] [--cover cover.png] [--artist "Channel name"]

The voice comes already cleaned from tools/tts/align.py. This adds a breath between sections, sets one even loudness
for the whole episode (-16 LUFS, peak under -1.5 dB), and writes chapters and tags.
Output in renders/<folder>-audio/ (not committed): episode.mp3 + description.txt (chapter times).
It also lists lines that need the screen, which an audio listener can't follow.
"""
import argparse, json, re, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GAP = 0.9
VISUAL = re.compile(r"\b(on (the |your )?screen|watch (the|this|what)|look at (the|this)|in this video|(last|next) video|"
                    r"as you can see|on the (left|right) of|this (graph|diagram|picture)|comments?|subscribe)\b", re.I)


def run(*cmd):
    return subprocess.run([str(c) for c in cmd], check=True, capture_output=True, text=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--skip", default="", help="section numbers to leave out, e.g. 3,12")
    ap.add_argument("--cover")
    ap.add_argument("--artist", default="")
    a = ap.parse_args()
    video = Path(a.video).resolve()
    script = (video / "script.md").read_text()
    skip = {int(x) for x in a.skip.split(",") if x.strip()}
    title = re.sub(r"\s*\(topics?.*?\)\s*$", "", re.search(r"^# (?:Script: )?(.+)$", script, re.M).group(1))
    heads = {int(n): re.sub(r"\s*\[.*?\]\s*$", "", h).strip() for n, h in re.findall(r"^## VO(\d+) · (.+)$", script, re.M)}
    parts = [n for n in sorted(heads) if n not in skip]
    missing = [n for n in parts if not (video / f"voice/vo{n:02d}.mp3").exists()]
    if missing:
        sys.exit(f"no voice file for sections {missing}: record or build them first")

    out = ROOT / "renders" / ("-".join(video.relative_to(ROOT / "videos").parts) + "-audio")
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        inputs, chain, t, chapters = [], "", 0.0, []
        for i, n in enumerate(parts):
            f = video / f"voice/vo{n:02d}.mp3"
            d = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f).stdout)
            inputs += ["-i", f]
            chain += f"[{i}:a]aresample=44100,aformat=channel_layouts=mono,apad=pad_dur={GAP}[a{i}];"
            chapters.append((t, heads[n]))
            t += d + GAP
        chain += "".join(f"[a{i}]" for i in range(len(parts))) + f"concat=n={len(parts)}:v=0:a=1[o]"
        run("ffmpeg", "-nostdin", "-y", "-loglevel", "error", *inputs, "-filter_complex", chain, "-map", "[o]", tmp / "j.wav")

        # Two passes: measure the whole episode, then one constant gain, so quiet and loud parts keep their balance.
        target = "loudnorm=I=-16:TP=-1.5:LRA=11"
        err = run("ffmpeg", "-nostdin", "-hide_banner", "-i", tmp / "j.wav", "-af", target + ":print_format=json", "-f", "null", "-").stderr
        m = json.loads(err[err.rindex("{"):err.rindex("}") + 1])
        af = (f"{target}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
              f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")

        esc = lambda s: re.sub(r"([=;#\\])", r"\\\1", s)
        meta = [";FFMETADATA1", f"title={esc(title)}", "genre=Education"] + ([f"artist={esc(a.artist)}"] if a.artist else [])
        for i, (s, h) in enumerate(chapters):
            e = chapters[i + 1][0] if i + 1 < len(chapters) else t
            meta += ["[CHAPTER]", "TIMEBASE=1/1000", f"START={int(s * 1000)}", f"END={int(e * 1000)}", f"title={esc(h)}"]
        (tmp / "meta").write_text("\n".join(meta))
        cover = ["-i", a.cover, "-map", "2:v", "-c:v", "copy", "-disposition:v", "attached_pic"] if a.cover else []
        run("ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", tmp / "j.wav", "-i", tmp / "meta", *cover[:2], "-map", "0:a", *cover[2:],
            "-map_metadata", "1", "-map_chapters", "1", "-af", af, "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "128k",
            "-id3v2_version", "3", out / "episode.mp3")

    stamp = lambda s: f"{int(s) // 60:02d}:{int(s) % 60:02d}"
    (out / "description.txt").write_text("\n".join(f"{stamp(s)} {h}" for s, h in chapters) + "\n")
    print(f"{out / 'episode.mp3'}  {stamp(t)}  {len(parts)} chapters")
    for n, sec in re.findall(r"^## VO(\d+)(.*?)(?=^## |\Z)", script, re.M | re.S):
        if int(n) in parts:
            for line in re.findall(r"^> (.+)$", sec, re.M):
                if VISUAL.search(line):
                    print(f"  needs the screen or says 'video': VO{n}: {line[:110]}")


if __name__ == "__main__":
    main()
