"""Synthesised effects for the fight test: python3 stick/sound.py out.wav"""
import sys, numpy as np, soundfile as sf
SR = 48000; rng = np.random.default_rng(3); out = np.zeros(SR * 10)
def filt(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR); w = 1 / np.sqrt((1 + (lo / np.maximum(f, 1)) ** 4) * (1 + (f / hi) ** 4)); return np.fft.irfft(np.fft.rfft(x) * w, len(x))
def put(t, x, g=1.0):
    i = int(t * SR); n = min(len(x), len(out) - i); out[i:i + n] += x[:n] * g
def tt(d): return np.arange(int(d * SR)) / SR
def whoosh(d=.25, lo=400, hi=3000): x = tt(d); return filt(rng.standard_normal(len(x)), lo, hi) * np.sin(np.pi * x / d) ** 2
def thud(d=.9, f=90): x = tt(d); return np.sin(2 * np.pi * (f * x - f * .35 * x * x / d)) * np.exp(-x * 6) + filt(rng.standard_normal(len(x)), 80, 2500) * np.exp(-x * 18) * 1.2
def rumble(d, a=20, b=220): x = tt(d); return filt(rng.standard_normal(len(x)), a, b) * np.minimum(1, x * 3) * np.minimum(1, (d - x) * 3)
def rise(d): x = tt(d); f = 70 + 520 * (x / d) ** 2; return (np.sin(2 * np.pi * np.cumsum(f) / SR) + .4 * np.sin(4 * np.pi * np.cumsum(f * 1.01) / SR)) * (x / d) ** 1.5
put(0, rumble(10, 60, 500), .05)                       # wind
put(1.7, whoosh(.4, 200, 2000), .9); put(2.26, whoosh(.18, 800, 5000), .8); put(2.42, thud(1.1, 110), .95)
put(3.1, whoosh(.2, 600, 4000), .9); put(3.62, whoosh(.22, 500, 3500), 1.0); put(4.2, whoosh(.3, 300, 1500), .4)
put(4.55, rise(1.12), .3); put(4.55, rumble(1.15), .5); put(5.66, whoosh(.14, 900, 6000), .9)
put(5.74, thud(1.8, 70), 1.3); put(5.86, whoosh(.9, 150, 2500), .8); put(7.15, thud(.8, 80), .6); put(7.2, rumble(.8, 200, 2000), .25)
put(8.3, rumble(1.7, 20, 140), 1.1); put(8.5, thud(.5, 140), .3); put(8.85, thud(1.0, 60), .7)
out = np.tanh(out * 1.1) * .9; sf.write(sys.argv[1], out, SR)
