"""Synthesised sound for the motion-capture fight: python3 stick/flow_sound.py out.wav"""
import sys, numpy as np, soundfile as sf
SR = 48000; D = 7.5; rng = np.random.default_rng(4); out = np.zeros(int(SR * D))
def noise(d, lo, hi):
    x = rng.standard_normal(int(d * SR)); f = np.fft.rfftfreq(len(x), 1 / SR); w = 1 / np.sqrt((1 + (lo / np.maximum(f, 1)) ** 4) * (1 + (f / hi) ** 4)); return np.fft.irfft(np.fft.rfft(x) * w, len(x))
def put(t, x, g=1.0):
    i = int(t * SR); n = min(len(x), len(out) - i); out[i:i + n] += x[:n] * g
def tt(d): return np.arange(int(d * SR)) / SR
def whoosh(d, lo, hi): x = tt(d); return noise(d, lo, hi)[:len(x)] * np.sin(np.pi * x / d) ** 2
def thud(d, f): x = tt(d); return np.sin(2 * np.pi * (f * x - f * .35 * x * x / d)) * np.exp(-x * 6) + noise(d, 70, 2500)[:len(x)] * np.exp(-x * 20) * 1.2
put(0, noise(D, 80, 600), .05)
for t, d, g in [(.15, .25, .5), (.62, .4, .7), (1.45, .25, .9), (2.75, .3, .6), (3.35, .4, .8), (3.72, .28, 1.1), (4.3, .5, .6), (5.1, .5, .5), (5.9, .45, .45)]: put(t, whoosh(d, 350, 3800), g)
for t, f, g in [(1.95, 130, .35), (4.0, 68, 1.4), (5.45, 120, .4), (6.35, 110, .5)]: put(t, thud(.9, f), g)
x = tt(.12); put(4.0, noise(.12, 1500, 12000)[:len(x)] * np.exp(-x * 40), 2.0)
for _ in range(70):
    x = tt(.2); f = 1800 + rng.random() * 4200; put(4.02 + rng.random() ** 1.6 * 1.1, np.sin(2 * np.pi * f * x) * np.exp(-x * 30), .12 * rng.random())
put(4.12, whoosh(1.0, 60, 500), .9)
sf.write(sys.argv[1], np.tanh(out * 1.1) * .9, SR)
