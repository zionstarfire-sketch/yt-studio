"""Render a mock-exam video in two edits from one render.

    python3 tools/exam/build.py videos/<video> renders/<id>-exam [--fps 10] [--only 3,4]

Every segment in <video>/exam/segments.json is rendered once (edit/exam.html?seg=N, resumable: finished
segments are kept), then joined in two orders:
  exam.mp4      intro, every section's questions, "Answers", every answer, outro
  practice.mp4  intro, each question followed straight away by its answer, outro
Audio: voice + timeline sfx per segment, one music bed per edit, loudness-normalised.
"""
import argparse, json, math, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))
import mix  # noqa: E402  (load, place, db, movavg, music, SR)

LEAD, TAIL, ESSAY_HOLD = 0.4, {"intro": 1.2, "section": 1.2, "answers": 1.2, "question": 1.0, "answer": 1.5, "outro": 3}, 10  # = exam.html

def seg_dur(video, seg, bank):
    v = json.loads((video / "exam" / "voice" / f"vo{seg['vo']:02d}.json").read_text())
    d = LEAD + v[-1]["end"] + TAIL[seg["kind"]]
    if seg["kind"] == "question":
        q = bank[seg["q"]]; d += 0.5 + (ESSAY_HOLD if q["type"] == "essay" else q["time_s"])
    return d

def render(i, video, out, fps, dur):
    d = out / "seg" / f"{i:03d}"; mp4 = d.with_suffix(".mp4")
    if mp4.exists(): return
    (d / "f").mkdir(parents=True, exist_ok=True)
    env = {"FPS": str(fps), "DUR": str(dur), "TIMELINE": str(d / "tl.json")}
    import os; env = {**os.environ, **env}
    subprocess.run(["node", "tools/render.js", f"{video}/edit/exam.html?seg={i}", str(d / "f")], cwd=ROOT, env=env, check=True, capture_output=True)
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-framerate", str(fps), "-i", str(d / "f" / "%05d.jpg"), "-r", str(fps),
                    "-c:v", "libx264", "-crf", "24", "-preset", "medium", "-tune", "stillimage", "-pix_fmt", "yuv420p", "-an", str(mp4.with_suffix(".tmp.mp4"))], check=True)
    mp4.with_suffix(".tmp.mp4").rename(mp4)
    subprocess.run(["rm", "-rf", str(d / "f")])
    print("segment", i, "done", flush=True)

def seg_audio(i, video, seg, out, fps, dur, cache):
    n = round(fps * dur); L = n / fps
    buf = np.zeros(int(round(L * mix.SR)), np.float32); voice = np.zeros_like(buf)
    mix.place(voice, mix.load(video / "exam" / "voice" / f"vo{seg['vo']:02d}.mp3"), LEAD)
    tl = json.loads((out / "seg" / f"{i:03d}" / "tl.json").read_text())
    for e in tl["sfx"]:
        if e["s"] not in cache: cache[e["s"]] = mix.load(ROOT / "sfx" / f"{e['s']}.mp3")
        mix.place(buf, cache[e["s"]], e["t"], e.get("v", 0.5) * mix.db(-9))
    return voice, buf

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("out"); ap.add_argument("--fps", type=int, default=10)
    ap.add_argument("--only"); ap.add_argument("--workers", type=int, default=4)
    a = ap.parse_args(); video, out = Path(a.video), Path(a.out); out.mkdir(parents=True, exist_ok=True)
    S = json.loads((video / "exam" / "segments.json").read_text())["segments"]
    bank = {q["id"]: q for q in json.loads((ROOT / json.loads((video / "exam" / "segments.json").read_text())["bank"].lstrip("/")).read_text())["questions"]}
    todo0 = [int(x) for x in a.only.split(",")] if a.only else range(len(S))
    durs = {i: seg_dur(video, S[i], bank) for i in todo0}
    todo = [int(x) for x in a.only.split(",")] if a.only else range(len(S))
    with ThreadPoolExecutor(a.workers) as ex:
        list(ex.map(lambda i: render(i, video, out, a.fps, durs[i]), todo))
    if a.only: return
    # the two edits
    idx = lambda kind, **kw: [i for i, s in enumerate(S) if s["kind"] == kind and all(s.get(k) == v for k, v in kw.items())]
    sec = idx("section"); qs = idx("question"); ans = idx("answer")
    exam = idx("intro", mode="exam") + [i for i in range(len(S)) if i in sec or i in qs] + idx("answers") + ans + idx("outro")
    practice = idx("intro", mode="practice") + [i for i in range(len(S)) if i in sec or i in qs or i in ans] + idx("outro")
    cache = {}; aud = {i: seg_audio(i, video, S[i], out, a.fps, durs[i], cache) for i in range(len(S))}
    for name, order in (("exam", exam), ("practice", practice)):
        (out / f"{name}.txt").write_text("".join(f"file 'seg/{i:03d}.mp4'\n" for i in order))
        voice = np.concatenate([aud[i][0] for i in order]); fx = np.concatenate([aud[i][1] for i in order])
        dur = len(voice) / mix.SR; mus = mix.music(dur)[:len(voice)]
        env = mix.movavg(np.abs(voice), int(0.3 * mix.SR))
        duck = mix.movavg(np.where(env > 0.01, mix.db(-9), 1.0).astype(np.float32), int(0.4 * mix.SR))
        n = min(len(voice), len(fx), len(mus), len(duck)); voice, fx, mus, duck = voice[:n], fx[:n], mus[:n], duck[:n]
        m = voice + fx + mus * mix.db(-14) * duck; m = m / max(1, np.max(np.abs(m)) / 0.95)
        wav = out / f"{name}.wav"
        subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(mix.SR), "-ac", "1", "-i", "-",
                        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(mix.SR), "-ac", "2", str(wav)], input=m.astype(np.float32).tobytes(), check=True)
        subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(out / f"{name}.txt"), "-i", str(wav),
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", str(out / f"{name}.mp4")], check=True)
        # chapters for the upload description
        t, ch = 0.0, []
        for i in order:
            s = S[i]
            if s["kind"] in ("intro", "section", "answers", "outro"):
                label = {"intro": "Intro", "answers": "Answers", "outro": "Score guide"}.get(s["kind"]) or f"Section {s['letter']}: {s['name']}"
                ch.append(f"{int(t // 60)}:{int(t % 60):02d} {label}")
            t += round(a.fps * durs[i]) / a.fps
        (out / f"{name}-chapters.txt").write_text("\n".join(ch) + "\n")
        print(name, f"{dur / 60:.1f} min", out / f"{name}.mp4", flush=True)

if __name__ == "__main__":
    main()
