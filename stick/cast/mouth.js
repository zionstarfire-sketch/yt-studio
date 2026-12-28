// A mouth that morphs: every shape is the same few numbers, so any shape can flow into any other.
// w width, o opening, c curve (+ smile, - frown), t teeth 0..1, g tongue 0..1, r roundness, tilt (radians)
export const M = {
  rest:  { w: .62, o: 0, c: -.16, t: 0, g: 0, r: 0, tilt: -.06 },
  smile: { w: .72, o: 0, c: .34, t: 0, g: 0, r: 0, tilt: -.1 },
  smirk: { w: .66, o: 0, c: .2, t: 0, g: 0, r: 0, tilt: -.26 },
  A:     { w: .66, o: .46, c: .06, t: .55, g: 1, r: .25, tilt: -.14 },
  E:     { w: .78, o: .22, c: .14, t: .9, g: .5, r: 0, tilt: -.16 },
  O:     { w: .34, o: .38, c: 0, t: 0, g: .6, r: 1, tilt: -.05 },
  F:     { w: .64, o: .13, c: .08, t: 1, g: 0, r: 0, tilt: -.2 },
  L:     { w: .56, o: .28, c: -.04, t: .5, g: 1, r: .3, tilt: -.12 },
  shout: { w: .86, o: .74, c: -.06, t: .5, g: 1, r: .45, tilt: -.1 },
  grin:  { w: .94, o: .42, c: .42, t: .75, g: .8, r: 0, tilt: -.1 },
  grit:  { w: .76, o: .2, c: -.12, t: 1, g: 0, r: 0, tilt: -.08 } };
const ease = k => k * k * (3 - 2 * k), mix = (a, b, k) => { const o = {}; for (const i in a) o[i] = a[i] + (b[i] - a[i]) * k; return o; };
/* keys: [[time, 'name'], ...] each shape is reached at its time, moving for at most `blend` seconds before it */
export function at(keys, t, blend = .11) {
  let i = 0; while (i < keys.length - 1 && keys[i + 1][0] <= t) i++;
  const a = keys[i], b = keys[i + 1]; if (!b) return M[a[1]];
  const d = Math.min(blend, b[0] - a[0]); return mix(M[a[1]], M[b[1]], ease(Math.min(1, Math.max(0, (t - (b[0] - d)) / d))));
}
export function draw(g, x, y, R, m, ink, lineInk) {
  const w = m.w * R / 2, o = m.o * R, c = m.c * R * .5;
  g.save(); g.translate(x, y); g.rotate(m.tilt);
  const shape = () => { const k = .55 + m.r * .45;            // corners; upper and lower lip
    g.beginPath(); g.moveTo(-w, -c * .5);
    g.bezierCurveTo(-w * k, c * .5 - o * .34 * m.r - c * .5, w * k, c * .5 - o * .34 * m.r - c * .5, w, -c * .5);
    g.bezierCurveTo(w * (1 - .12 * (1 - m.r)), o * (.6 + .6 * m.r) + c * .4, -w * (1 - .12 * (1 - m.r)), o * (.6 + .6 * m.r) + c * .4, -w, -c * .5); g.closePath(); };
  const open = Math.min(1, o / (R * .07));
  if (open > 0) { g.globalAlpha = open; shape(); g.fillStyle = ink; g.fill(); g.save(); shape(); g.clip();
    if (m.g > 0) { g.fillStyle = '#d9728a'; g.beginPath(); g.ellipse(w * .32, o * (.72 + .3 * m.r), w * .72, o * .34 * m.g, -.12, 0, 7); g.fill(); }
    if (m.t > 0) { g.fillStyle = '#fff'; const h = o * .34 * m.t + (m.t > .95 ? o * .5 : 0); g.beginPath(); g.moveTo(-w * 1.2, -R); g.lineTo(w * 1.2, -R); g.lineTo(w * 1.2, -c * .5 + h * .7); g.quadraticCurveTo(0, h + c * .2, -w * 1.2, -c * .5 + h * .7); g.fill(); }
    if (m.t > .95) { g.strokeStyle = ink; g.lineWidth = R * .022; g.beginPath(); g.moveTo(-w, o * .14); g.quadraticCurveTo(0, o * .26 + c * .2, w, o * .1); g.stroke(); }
    g.restore(); g.globalAlpha = 1; }
  if (open < 1) { g.globalAlpha = 1 - open; g.strokeStyle = lineInk; g.lineWidth = R * .075; g.lineCap = 'round'; g.beginPath(); g.moveTo(-w, -c * .5); g.quadraticCurveTo(0, c * 1.1, w, -c * .5); g.stroke(); g.globalAlpha = 1; }
  g.restore();
}
