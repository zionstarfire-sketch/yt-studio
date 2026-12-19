"""Audio mix for an edited video.

    python3 tools/mix.py <video folder> <timeline.json> <out.wav>

Layers: voice (voice/voNN.mp3 placed at timeline S), the clips' own Flow audio as quiet
ambience under each clip, a synthesized music bed (ducked under the voice) and the sound
effects listed in the timeline (files in sfx/). Peak-limited and loudness-normalised later by ffmpeg.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
ROOT = Path(__file__).resolve().parent.parent

def load(path):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", str(path), "-f", "f32le",
                          "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

def db(x): return 10 ** (x / 20)

def movavg(x, w):
    c = np.cumsum(np.concatenate([np.zeros(w // 2 + 1), x, np.full(w // 2 + 1, x[-1])]).astype(np.float64))
    return ((c[w:w + len(x)] - c[:len(x)]) / w).astype(np.float32)

def place(buf, sig, t, gain=1.0):
    i = int(t * SR)
    if i >= len(buf) or i + len(sig) <= 0: return
    if i < 0: sig, i = sig[-i:], 0
    n = min(len(sig), len(buf) - i)
    buf[i:i + n] += sig[:n] * gain

def music(dur, seed=3):
    """Soft warm bed: pad + gentle arpeggio + sub bass, 78 bpm, 4 chords x 2 bars."""
    rng = np.random.default_rng(seed)
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    bpm = 78; beat = 60 / bpm; bar = 4 * beat; chord_len = 2 * bar
    # Fmaj9, Am7, Dm9, G6/B -> midi
    chords = [[53, 57, 60, 64, 67], [57, 60, 64, 67, 72], [50, 57, 60, 64, 65], [47, 55, 59, 62, 64]]
    bass = [41, 45, 38, 43]
    f = lambda m: 440 * 2 ** ((m - 69) / 12)
    n_ch = int(dur / chord_len) + 2
    for k in range(n_ch):
        t0 = k * chord_len; ch = chords[k % 4]
        i0 = int(t0 * SR); i1 = min(len(t), int((t0 + chord_len + 1.5) * SR))
        if i0 >= len(t): break
        tt = t[i0:i1] - t0
        env = np.minimum(1, tt / 1.2) * np.clip((chord_len + 1.5 - tt) / 1.5, 0, 1)
        pad = sum(np.sin(2 * np.pi * f(m) * tt + rng.uniform(0, 6)) + 0.35 * np.sin(2 * np.pi * f(m) * 1.003 * tt) for m in ch)
        out[i0:i1] += 0.05 * pad * env
        b = np.sin(2 * np.pi * f(bass[k % 4]) * tt) * np.minimum(1, tt / 0.3) * np.clip((chord_len - tt) / 0.5, 0, 1)
        out[i0:i1] += 0.10 * b
        # arpeggio: 8th notes, soft sine pluck
        for s in range(int(chord_len / (beat / 2))):
            if rng.random() < 0.25: continue
            ts = t0 + s * beat / 2; m = ch[[0, 2, 4, 3, 1, 3, 2, 4][s % 8]] + 12
            j0 = int(ts * SR); j1 = min(len(t), j0 + int(1.2 * SR))
            if j0 >= len(t): break
            u = t[j0:j1] - ts
            out[j0:j1] += 0.045 * np.sin(2 * np.pi * f(m) * u) * np.exp(-u * 3.5) * np.minimum(1, u / 0.005)
    out = sosfilt(butter(2, 2500, 'low', fs=SR, output='sos'), out)
    fade = np.minimum(1, t / 2.5) * np.clip((dur - t) / 4, 0, 1)
    return (out * fade).astype(np.float32)

def main():
    video, tl_path, out = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
    clipdir = Path(sys.argv[4]) if len(sys.argv) > 4 else video / "clips"
    tl = json.loads(Path(tl_path).read_text())
    dur = tl["END"]
    N = int(dur * SR)
    voice = np.zeros(N, np.float32); amb = np.zeros(N, np.float32); fx = np.zeros(N, np.float32)
    for v, s in tl["S"].items():
        place(voice, load(video / "voice" / f"vo{int(v):02d}.mp3"), s)
    # clip ambience
    cache = {}
    for k in tl["clips"]:
        if not k["n"]: continue
        # kit.js timelines name each clip's file (None = placeholder card, no audio yet)
        f = (ROOT / k["file"] if k["file"] else None) if "file" in k else clipdir / f"shot{k['n']:02d}.mp4"
        if f is None: continue
        if f not in cache:
            a = load(f)
            rms = np.sqrt(np.mean(a ** 2)) + 1e-9
            cache[f] = a / rms * db(-38)
        a = cache[f]; L = int((k["t1"] - k["t0"]) * SR)
        if L <= 0: continue
        seg = np.tile(a, L // len(a) + 1)[:L]
        r = int(0.4 * SR); env = np.ones(L); env[:min(r, L)] = np.linspace(0, 1, min(r, L)); env[-min(r, L):] = np.minimum(env[-min(r, L):], np.linspace(1, 0, min(r, L)))
        place(amb, seg * env, k["t0"])
    # sound effects (skip repeats of the same sound closer than 0.25 s)
    last, sfx_cache = {}, {}
    for e in tl["sfx"]:
        if e["t"] - last.get(e["s"], -9) < 0.25: continue
        last[e["s"]] = e["t"]
        if e["s"] not in sfx_cache: sfx_cache[e["s"]] = load(ROOT / "sfx" / f"{e['s']}.mp3")
        place(fx, sfx_cache[e["s"]], e["t"], e.get("v", 0.5) * db(-9))
    # heartbeat under the hook
    if tl.get("heartbeat", True):
        hb = load(ROOT / "sfx/body/heartbeat-70bpm-loop.mp3")
        hook_end = tl["clips"][1]["t0"] if len(tl["clips"]) > 1 else 10
        L = int(hook_end * SR); seg = np.tile(hb, L // len(hb) + 1)[:L] * np.clip((hook_end - np.arange(L) / SR) / 1.5, 0, 1)
        place(fx, seg, 0, db(-14))
    # music, ducked under the voice
    mus = music(dur)
    env = movavg(np.abs(voice), int(0.3 * SR))
    duck = movavg(np.where(env > 0.01, db(-7), 1.0).astype(np.float32), int(0.4 * SR))
    mix = voice * 1.0 + amb + fx + mus * db(-8) * duck
    peak = np.max(np.abs(mix)); mix = mix / max(1, peak / 0.95)
    subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", out], input=mix.astype(np.float32).tobytes(), check=True)
    print("mixed", out, round(dur, 1), "s")

if __name__ == "__main__":
    main()
