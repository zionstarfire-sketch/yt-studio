"""Synthesised sound for the 5-second ice shot: python3 stick/ice_sound.py out.wav"""
import sys, numpy as np, soundfile as sf
SR = 48000; rng = np.random.default_rng(8); out = np.zeros(SR * 5)
def filt(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR); w = 1 / np.sqrt((1 + (lo / np.maximum(f, 1)) ** 4) * (1 + (f / hi) ** 4)); return np.fft.irfft(np.fft.rfft(x) * w, len(x))
def put(t, x, g=1.0):
    i = int(t * SR); n = min(len(x), len(out) - i); out[i:i + n] += x[:n] * g
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d, lo, hi): return filt(rng.standard_normal(int(d * SR)), lo, hi)
def whoosh(d, lo=400, hi=3000): x = tt(d); return noise(d, lo, hi)[:len(x)] * np.sin(np.pi * x / d) ** 2
def thud(d, f): x = tt(d); return np.sin(2 * np.pi * (f * x - f * .35 * x * x / d)) * np.exp(-x * 5) + noise(d, 60, 2500)[:len(x)] * np.exp(-x * 16) * 1.2
def crack(): x = tt(.12); return noise(.12, 1500, 12000)[:len(x)] * np.exp(-x * 45) * 2
def chime(f, d=.5): x = tt(d); return (np.sin(2 * np.pi * f * x) + .6 * np.sin(2 * np.pi * f * 2.76 * x)) * np.exp(-x * 9)
def glass(t, n, spread, g):
    for _ in range(n): u = t + rng.random() ** 1.6 * spread; put(u, chime(1800 + rng.random() * 4200, .25), g * rng.random()); put(u, crack(), g * rng.random())
put(0, noise(5, 60, 600), .05); put(.3, whoosh(.55, 200, 1800), .6); put(.9, thud(1.0, 85), 1.0); glass(.92, 22, .5, .18)
put(1.3, noise(.9, 120, 3000) * np.linspace(.3, 1, int(.9 * SR)), .3); glass(1.3, 60, .85, .2)
for i in range(6): put(1.3 + i * .1, thud(.3, 150), .25)
put(2.2, chime(880, .55), .25); put(2.2, noise(.55, 40, 160), .8); put(2.45, chime(2600, .3), .25)
put(2.75, whoosh(.75, 150, 2200) * np.linspace(.2, 1.4, int(.75 * SR)), 1.0)
put(3.62, thud(1.35, 62), 1.4); put(3.62, crack(), .8); glass(3.62, 90, 1.0, .24); put(3.78, whoosh(1.1, 80, 700), .7)
sf.write(sys.argv[1], np.tanh(out) * .92, SR)
