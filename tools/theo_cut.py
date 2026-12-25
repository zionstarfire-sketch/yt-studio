#!/usr/bin/env python3
"""Cut Theo's pose sheets (white background, 3x2 grid or single figure) into transparent PNGs.
Usage: python3 tools/theo_cut.py <sheet.jpg> <out dir> name1,name2,...   (left to right, top row first; '-' skips a pose)
Background = near-white connected to the sheet edge, plus big enclosed white gaps (between arm and body).
Eyes and teeth stay: they are small. Edges are softened and un-mixed from white, so no pale halo on dark video."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

src, out, names = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3].split(',')
out.mkdir(parents=True, exist_ok=True)
rgb = np.asarray(Image.open(src).convert('RGB')).astype(float)
white = rgb.min(2) > 236
lab, n = nd.label(white)
size = np.bincount(lab.ravel())
edge = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])
bgid = np.zeros(n + 1, bool); bgid[edge] = True; bgid[size > (180 if len(names) > 1 else 1500)] = True; bgid[0] = False
bg = bgid[lab]
fig, m = nd.label(nd.binary_opening(~bg, iterations=2))
fs = np.bincount(fig.ravel()); fs[0] = 0
ids = [i for i in np.argsort(fs)[::-1][:len(names)]]
boxes = nd.find_objects(fig)
H = rgb.shape[0]
ids.sort(key=lambda i: ((boxes[i - 1][0].start > H * 0.4) if len(names) > 1 else 0, boxes[i - 1][1].start))
for name, i in zip(names, ids):
    if name == '-': continue
    b = boxes[i - 1]; p = 6
    sl = (slice(max(0, b[0].start - p), b[0].stop + p), slice(max(0, b[1].start - p), b[1].stop + p))
    other = (fig[sl] > 0) & (fig[sl] != i)
    keep = nd.binary_dilation(fig[sl] == i, iterations=5) & ~nd.binary_dilation(other, iterations=2)
    c = rgb[sl]; near = nd.binary_dilation(bg[sl], iterations=3)
    a = np.where(bg[sl], 0, np.where(near, np.clip((250 - c.min(2)) / 130, 0, 1), 1.0)) * keep
    a3 = np.maximum(a, 1e-3)[..., None]; c = np.where(near[..., None], np.clip((c - 255 * (1 - a3)) / a3, 0, 255), c)
    im = Image.fromarray(np.dstack([c, a * 255]).astype('uint8'), 'RGBA'); im = im.crop(im.getchannel('A').getbbox())
    im.save(out / f'theo_{name}_cut.png', optimize=True); print(name, im.size)
