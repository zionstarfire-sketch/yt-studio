"""Synthesizes the channel's sound-effect library from scratch (royalty-free, YouTube-safe).

Usage: python3 tools/sfx/make_sfx.py            -> writes sfx/<category>/<name>.mp3
Needs numpy, scipy and ffmpeg. Every sound is generated with a fixed random seed, so re-running gives identical files.
"""
import os, subprocess, tempfile
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "sfx")
rng = np.random.default_rng(7)

# ---------- building blocks ----------
def t_(dur): return np.arange(int(dur * SR)) / SR
def noise(dur): return rng.standard_normal(int(dur * SR))
def brown(dur):
    x = np.cumsum(noise(dur)); x = signal.lfilter([1, -1], [1, -0.995], x); return x / (np.abs(x).max() + 1e-9)
def bp(x, lo, hi, order=4): return signal.sosfilt(signal.butter(order, [lo, hi], "bandpass", fs=SR, output="sos"), x)
def lp(x, f, order=4): return signal.sosfilt(signal.butter(order, f, "lowpass", fs=SR, output="sos"), x)
def hp(x, f, order=4): return signal.sosfilt(signal.butter(order, f, "highpass", fs=SR, output="sos"), x)
def env_ad(n, a, d):
    """attack then exponential decay, lengths in seconds"""
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / max(d, 1e-4)); return e
def fade(x, fi=0.01, fo=0.05):
    n = len(x); a = int(fi * SR); b = int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b)
    return x
def norm(x, peak=0.89): return x / (np.abs(x).max() + 1e-9) * peak
def stereo(l, r=None): return np.stack([l, l if r is None else r], 1)
def pan(x, p):  # p: array or scalar in [-1, 1]
    p = np.broadcast_to(p, x.shape); a = (p + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)], 1)
def place(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x)); buf[i:j] += x[: j - i]; return buf
def loopable(x, xf=1.0):
    """crossfades the tail into the head so the file loops without a click"""
    n = int(xf * SR); head, tail = x[:n].copy(), x[-n:].copy(); w = np.linspace(0, 1, n)
    if x.ndim == 2: w = w[:, None]
    out = x[:-n].copy(); out[:n] = head * w + tail * (1 - w); return out

def thump(freq=55, dur=0.25, decay=0.07, click=0.15):
    t = t_(dur); f = freq * (1 + 0.6 * np.exp(-t / 0.02))  # quick downward pitch bend
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(t), 0.004, decay)
    s += click * lp(noise(dur), 900) * env_ad(len(t), 0.001, 0.012)
    return s
def heartbeat(bpm, dur):
    buf = np.zeros(int(dur * SR)); period = 60 / bpm; t = 0.05
    while t < dur - 0.4:
        place(buf, thump(52, 0.3, 0.08), t)              # "lub" (S1)
        place(buf, 0.65 * thump(68, 0.25, 0.06), t + 0.30 * min(1, period / 0.86))  # "dub" (S2)
        t += period
    return lp(buf, 400)

# ---------- the sounds ----------
SOUNDS = {}
def sound(cat, name, desc):
    def deco(fn): SOUNDS[(cat, name)] = (fn, desc); return fn
    return deco

@sound("body", "blood-flow-ambience-loop", "Inside a blood vessel: deep fluid rumble pulsing with a 70 bpm heartbeat. Loops seamlessly. Use under any blood/cell scene.")
def _():
    d = 21; t = t_(d)
    rumble = lp(brown(d), 260)
    pulse = 0.55 + 0.45 * np.clip(np.sin(2 * np.pi * (70 / 60) * t) ** 7, 0, None)
    swish = bp(noise(d), 300, 1400) * (0.15 + 0.6 * np.clip(np.sin(2 * np.pi * (70 / 60) * t - 0.4), 0, None) ** 3)
    l = rumble * pulse + 0.25 * swish; r = lp(brown(d), 260) * pulse + 0.25 * bp(noise(d), 300, 1400) * (swish != 0)
    hb = 0.5 * heartbeat(70, d)
    return loopable(norm(stereo(l + hb, r * 0.9 + hb), 0.7))

@sound("body", "rbc-swim-by-1", "A red blood cell gliding past the camera, left to right (soft fluid whoosh).")
def _(): return swimby(1.6, -1, 1, 380, 1800)
@sound("body", "rbc-swim-by-2", "Cell gliding past, right to left, slightly slower.")
def _(): return swimby(2.1, 1, -1, 300, 1500)
@sound("body", "rbc-swim-by-3", "Short, close pass of a cell (quick).")
def _(): return swimby(0.9, -0.6, 0.8, 450, 2400)
def swimby(d, p0, p1, f0, f1):
    n = int(d * SR); t = np.linspace(0, 1, n)
    x = noise(d); centre = f0 + (f1 - f0) * np.sin(np.pi * t)  # pitch rises then falls (doppler-like)
    y = np.zeros(n); hop = 2048
    for i in range(0, n, hop):  # time-varying band-pass
        c = centre[i]; y[i:i + hop] = bp(x[i:i + hop + 4096], c * 0.6, c * 1.4, 2)[:min(hop, n - i)]
    y = lp(y, 3000) * np.sin(np.pi * t) ** 1.5 + 0.4 * lp(brown(d), 200) * np.sin(np.pi * t) ** 2
    return norm(pan(fade(y, 0.02, 0.1), p0 + (p1 - p0) * t), 0.8)

@sound("body", "heartbeat-70bpm-loop", "Calm resting heartbeat, 70 bpm (lub-dub). Loops.")
def _(): return loopable(norm(stereo(heartbeat(70, 18.3)), 0.85), 0.3)
@sound("body", "heartbeat-130bpm-loop", "Fast heartbeat (tachycardia, exercise, fight-or-flight), 130 bpm. Loops.")
def _(): return loopable(norm(stereo(heartbeat(130, 14.2)), 0.85), 0.2)

@sound("body", "bubbles-underwater", "Soft bubbles rising in fluid. Good for plasma, cytoplasm, gas exchange.")
def _():
    d = 6; buf = np.zeros(int(d * SR))
    for _ in range(38):
        f = rng.uniform(500, 1600); bd = rng.uniform(0.03, 0.09); t = t_(bd)
        b = np.sin(2 * np.pi * np.cumsum(f * (1 + 1.8 * t / bd)) / SR) * env_ad(len(t), 0.002, bd / 3)
        place(buf, b * rng.uniform(0.3, 1), rng.uniform(0, d - 0.1))
    buf += 0.35 * lp(brown(d), 300)
    l = buf; r = np.roll(buf, 900)
    return norm(stereo(fade(l, 0.3, 0.6), fade(r, 0.3, 0.6)), 0.7)

@sound("body", "cell-squish", "A soft cell squeezing or deforming (e.g. RBC bending through a capillary).")
def _():
    d = 0.7; t = t_(d); f = 160 + 120 * np.sin(2 * np.pi * 6 * t) * np.exp(-t / 0.3)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(t), 0.03, 0.18)
    s += 0.5 * lp(noise(d), 700) * env_ad(len(t), 0.01, 0.12)
    return norm(stereo(fade(lp(s, 1200), 0.005, 0.1)), 0.8)

@sound("body", "cell-stuck-thud", "Cells jamming together (vessel blockage, clot forming). Low, dull impact.")
def _():
    d = 1.2; s = 1.4 * thump(42, d, 0.25, 0.4) + 0.4 * lp(noise(d), 350) * env_ad(int(d * SR), 0.005, 0.2)
    return norm(stereo(fade(s, 0.002, 0.3)), 0.85)

@sound("body", "neuron-fire", "Electrical crackle of an action potential / nerve impulse.")
def _():
    d = 0.9; n = int(d * SR); t = t_(d)
    saw = signal.sawtooth(2 * np.pi * (120 + 380 * t) * t) * 0.4
    crack = hp(noise(d), 2500) * (rng.random(n) < 0.004).astype(float).cumsum() % 2
    zap = (saw + 0.6 * crack + 0.5 * bp(noise(d), 1500, 6000)) * env_ad(n, 0.01, 0.22)
    return norm(pan(zap, np.linspace(-0.7, 0.7, n)), 0.75)

@sound("body", "molecule-bind-click", "A drug or ligand locking into its receptor: soft click plus resonant ping.")
def _():
    d = 0.9; t = t_(d); n = len(t)
    click = hp(noise(d), 3000) * env_ad(n, 0.0005, 0.004)
    ping = (np.sin(2 * np.pi * 880 * t) + 0.5 * np.sin(2 * np.pi * 1320 * t)) * env_ad(n, 0.002, 0.2)
    body = thump(110, d, 0.05, 0)
    return norm(stereo(click + 0.5 * ping + 0.6 * body), 0.8)

@sound("body", "drip", "A single fluid drop (secretion, IV drip, filtration).")
def _():
    d = 0.5; t = t_(d); f = 1400 * np.exp(-t / 0.05) + 500
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(t), 0.001, 0.05)
    return norm(stereo(fade(s + 0.2 * lp(noise(d), 2000) * env_ad(len(t), 0.0005, 0.005), 0.001, 0.1)), 0.8)

@sound("body", "breath-cycle", "One slow breath in and out (lungs, ventilation scenes).")
def _():
    d = 4.5; t = t_(d); n = len(t)
    e = np.where(t < 1.9, np.sin(np.pi * t / 1.9) ** 2, 0) + np.where(t > 2.2, np.sin(np.pi * np.clip(t - 2.2, 0, 2.2) / 2.2) ** 2 * 0.8, 0)
    s = bp(noise(d), 400, 3500) * e + 0.3 * bp(noise(d), 150, 500) * e
    return norm(stereo(fade(s, 0.05, 0.2)), 0.7)

@sound("body", "gut-gurgle", "Digestive gurgling (GI tract, peristalsis).")
def _():
    d = 3.0; buf = lp(brown(d), 250) * 0.6
    for _ in range(14):
        bd = rng.uniform(0.08, 0.25); tt = t_(bd); f = rng.uniform(120, 320) * (1 + 0.5 * np.sin(2 * np.pi * 18 * tt))
        place(buf, np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(tt), 0.01, bd / 3) * rng.uniform(0.3, 0.9), rng.uniform(0, d - 0.3))
    return norm(stereo(fade(lp(buf, 900), 0.1, 0.4)), 0.75)

# ----- hand-drawn layer / interface -----
def scribble(d, rate=10, lo=1800, hi=7000, seed_shift=0):
    n = int(d * SR); t = np.arange(n) / SR
    strokes = np.clip(np.sin(2 * np.pi * rate * t + 3 * np.sin(2 * np.pi * 1.3 * t + seed_shift)), 0, None) ** 0.6
    grain = bp(noise(d), lo, hi) * (0.6 + 0.4 * rng.random(n))
    return fade(grain * strokes * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t)), 0.02, 0.08)

@sound("ui", "pen-write-short", "Pen writing a short word (sync with handwritten text appearing).")
def _(): return norm(stereo(scribble(0.7, 11)), 0.6)
@sound("ui", "pen-write-long", "Pen writing a full sentence or title.")
def _(): return norm(stereo(scribble(2.4, 9, seed_shift=1)), 0.6)
@sound("ui", "marker-circle", "Marker drawing a quick circle around something.")
def _(): return norm(stereo(scribble(0.8, 3.5, 1200, 5000)), 0.65)
@sound("ui", "marker-underline", "One fast marker stroke (underline or arrow).")
def _():
    d = 0.45; n = int(d * SR); s = bp(noise(d), 1200, 5000) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.8
    return norm(stereo(fade(s, 0.005, 0.05)), 0.6)
@sound("ui", "sticky-note-slap", "Paper sticky note landing on screen (exam tip card).")
def _():
    d = 0.5; n = int(d * SR)
    s = hp(noise(d), 1500) * env_ad(n, 0.0005, 0.03) + 0.8 * thump(90, d, 0.04, 0.2) + 0.3 * bp(noise(d), 2000, 8000) * env_ad(n, 0.02, 0.08)
    return norm(stereo(fade(s, 0.0005, 0.1)), 0.8)
@sound("ui", "pop-in", "Character or element popping onto screen.")
def _():
    d = 0.3; t = t_(d); f = 300 + 900 * (1 - np.exp(-t / 0.03))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(t), 0.002, 0.05)
    return norm(stereo(fade(s, 0.001, 0.05)), 0.7)
@sound("ui", "whoosh-transition", "Scene change whoosh.")
def _():
    d = 1.0; n = int(d * SR); t = np.linspace(0, 1, n); x = noise(d); y = np.zeros(n); hop = 2048
    for i in range(0, n, hop):
        c = 300 + 3500 * t[i] ** 1.5; y[i:i + hop] = bp(x[i:i + hop + 4096], c * 0.5, min(c * 1.6, 20000), 2)[:min(hop, n - i)]
    return norm(pan(y * np.sin(np.pi * t) ** 2, np.linspace(-0.8, 0.8, n)), 0.75)
@sound("ui", "exam-tip-ding", "Bright bell for the Exam Tip moment.")
def _():
    d = 1.8; t = t_(d); n = len(t)
    parts = [(1046.5, 1, 0.9), (1568, 0.5, 0.6), (2093, 0.35, 0.45), (2637, 0.2, 0.3), (3520, 0.1, 0.2)]
    s = sum(a * np.sin(2 * np.pi * f * t) * env_ad(n, 0.002, dec) for f, a, dec in parts)
    return norm(stereo(fade(s, 0.001, 0.3)), 0.7)
@sound("ui", "soft-tick", "Tiny tick for each step or bullet appearing.")
def _():
    d = 0.12; t = t_(d); s = np.sin(2 * np.pi * 1800 * t) * env_ad(len(t), 0.0005, 0.012) + 0.3 * hp(noise(d), 4000) * env_ad(len(t), 0.0003, 0.003)
    return norm(stereo(fade(s, 0.0005, 0.02)), 0.6)
@sound("ui", "wrong-answer-buzz", "Soft low buzz for a common mistake / wrong option.")
def _():
    d = 0.5; t = t_(d); s = signal.square(2 * np.pi * 140 * t) * 0.5 + np.sin(2 * np.pi * 70 * t)
    return norm(stereo(fade(lp(s, 900) * env_ad(len(t), 0.01, 0.2), 0.005, 0.1)), 0.6)
@sound("ui", "correct-answer-chime", "Two-note rising chime for the practice question answer.")
def _():
    d = 1.0; t = t_(d); n = len(t)
    a = np.sin(2 * np.pi * 784 * t) * env_ad(n, 0.002, 0.25)
    b = np.zeros(n); i = int(0.12 * SR); tt = t[: n - i]; b[i:] = np.sin(2 * np.pi * 1175 * tt) * env_ad(n - i, 0.002, 0.35)
    return norm(stereo(fade(a + b, 0.001, 0.2)), 0.7)

def main():
    with tempfile.TemporaryDirectory() as tmp:
        for (cat, name), (fn, desc) in SOUNDS.items():
            x = fn(); x = x if x.ndim == 2 else stereo(x)
            wav = os.path.join(tmp, name + ".wav"); wavfile.write(wav, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))
            out = os.path.join(ROOT, cat); os.makedirs(out, exist_ok=True)
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-c:a", "libmp3lame", "-b:a", "192k", os.path.join(out, name + ".mp3")], check=True)
            print(f"{cat}/{name}.mp3  {len(x)/SR:.1f}s")
    # catalogue
    lines = ["# Sound effects", "", "All sounds are synthesized by `tools/sfx/make_sfx.py`, so they are original and safe to use on YouTube.",
             "Re-run the script to regenerate them. Mix them quietly under the voiceover (about -20 to -25 dB for ambiences).", "",
             "**More sounds:** `library/` holds two downloaded free libraries (348 more sounds: real writing and paper recordings, water, bubbles, squishes, breathing, whooshes). See `library/README.md` for the go-to picks and the credit line the Oculus sounds need.", ""]
    for cat, title in (("body", "Inside the body"), ("ui", "Hand-drawn layer and on-screen moments")):
        lines += [f"## {title}", "", "| File | Use it for | Length |", "|---|---|---|"]
        for (c, name), (fn, desc) in SOUNDS.items():
            if c == cat:
                dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(ROOT, c, name + ".mp3")], capture_output=True, text=True).stdout)
                lines.append(f"| `{c}/{name}.mp3` | {desc} | {dur:.1f}s |")
        lines.append("")
    open(os.path.join(ROOT, "README.md"), "w").write("\n".join(lines))

if __name__ == "__main__":
    main()
