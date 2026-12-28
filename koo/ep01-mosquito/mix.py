"""Narration + effects (alarm, wing buzz, rain and drop are synthesized here; pops/whooshes from sfx/)."""
import json, subprocess, sys
import numpy as np, soundfile as sf
SR = 48000
t = json.load(open('koo/ep01-mosquito/timings.json'))
mix = np.zeros(int(t[-1] * SR))
rng = np.random.default_rng(1)
def load(p):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(raw, np.float32).astype(float)
def put(x, at, gain=1.0, peak=None):
    if peak: x = x / (np.abs(x).max() + 1e-9) * peak
    a = int(at * SR); x = x[:max(0, len(mix) - a)]; mix[a:a+len(x)] += x * gain
def env(n, fade=.15):
    e = np.ones(n); f = min(int(fade*SR), n//2); e[:f] = np.linspace(0,1,f); e[-f:] = np.linspace(1,0,f); return e
def tt(d): return np.arange(int(d*SR)) / SR
for i in range(6):
    put(load(f'koo/ep01-mosquito/voice/vo{i+1:02d}.mp3'), t[i] + .45, peak=.8)
# alarm
x = tt(1.6); put(np.sin(2*np.pi*1180*x) * (np.sin(2*np.pi*7*x) > 0) * (np.sin(2*np.pi*1.6*x) > -.3) * env(len(x), .02), t[0] + .9, .09)
# wing buzz
def buzz(at, d, g):
    x = tt(d); ph = 2*np.pi*np.cumsum(520 + 25*np.sin(2*np.pi*2.3*x))/SR
    put((np.sin(ph) + .5*np.sin(2*ph) + .25*np.sin(3*ph)) * env(len(x), .3), at, g)
buzz(t[3], t[4]-t[3], .045); buzz(t[4], t[6]-t[4], .018)
# rain
x = tt(t[6]-t[4]); n = rng.standard_normal(len(x)); n = np.diff(n, prepend=0); n = np.convolve(n, np.ones(3)/3, 'same')
put(n * env(len(x), .8), t[4], .035)
# falling drop whistle
x = tt(1.8); put(np.sin(2*np.pi*np.cumsum(np.linspace(900, 250, len(x)))/SR) * env(len(x), .4), t[5]-1.8, .05)
K = 'sfx/library/sfx-kit/'
put(load('sfx/ui/pop-in.mp3'), t[1] + 1.5, peak=.4)
put(load('sfx/ui/whoosh-transition.mp3'), t[2] + .3, peak=.35)
put(load('sfx/ui/whoosh-transition.mp3'), t[3] - .2, peak=.3)
put(load('sfx/ui/sticky-note-slap.mp3'), t[5] + 1.0, peak=.5)
sf.write(sys.argv[1], mix / max(1.0, np.abs(mix).max()/.95), SR)
