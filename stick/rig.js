// Jointed stick-figure rig: poses are keyframed, limbs solved with two-bone IK.
// A pose: x (hip), h (hip height), lean, head, rot (whole body, for flips), face (1 right, -1 left),
// hf/hb = front/back hand relative to the shoulder (x is "forward"), ff/fb = feet as [forward of hip, height above ground].
export const EASE = {
  lin: k => k, io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, in: k => k * k * k, out: k => 1 - (1 - k) ** 3,
  snap: k => k >= 1 ? 1 : 1 - 2 ** (-10 * k), back: k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2, soft: k => k * k * (3 - 2 * k)
};
export function track(keys) { // keys: [time, partialPose, ease]; later keys inherit what they don't set
  let prev = {}; const full = keys.map(([t, p, e]) => { prev = { ...prev, ...p }; return [t, prev, e || 'io']; });
  return t => { let i = 0; while (i < full.length - 1 && full[i + 1][0] <= t) i++; const a = full[i], b = full[i + 1]; if (!b || t <= a[0]) return { ...a[1] };
    const k = EASE[b[2]]((t - a[0]) / (b[0] - a[0])), o = {};
    for (const n in b[1]) { const x = a[1][n], y = b[1][n]; o[n] = n === 'face' ? y : Array.isArray(y) ? y.map((v, j) => x[j] + (v - x[j]) * k) : x + (y - x) * k; } return o; };
}
const L = { torso: 150, ua: 100, fa: 100, th: 128, sh: 128, head: 60, w: 40 };
function ik(r, t, a, b, bend) { let dx = t[0] - r[0], dy = t[1] - r[1], d = Math.hypot(dx, dy) || .001; const c = Math.min(d, a + b - .5), ux = dx / d, uy = dy / d;
  const m = (a * a - b * b + c * c) / (2 * c), h = Math.sqrt(Math.max(0, a * a - m * m));
  return [[r[0] + ux * m - uy * h * bend, r[1] + uy * m + ux * h * bend], [r[0] + ux * c, r[1] + uy * c]]; }
// joints in world space (y down, ground at 0). Hands and head lag a touch behind the body: follow-through.
export function joints(tr, t) {
  const p = tr(t), lagH = tr(t - .035), lagHead = tr(t - .05), f = p.face;
  const hip = [p.x, -p.h], sh = [hip[0] + Math.sin(p.lean) * L.torso * f, hip[1] - Math.cos(p.lean) * L.torso];
  const head = [sh[0] + Math.sin(lagHead.lean + lagHead.head) * 74 * f, sh[1] - Math.cos(lagHead.lean + lagHead.head) * 74];
  const hand = v => [sh[0] + v[0] * f, sh[1] + v[1]], foot = v => [hip[0] + v[0] * f, -v[1]];
  const [eb, hb] = ik(sh, hand(lagH.hb), L.ua, L.fa, f), [ef, hf] = ik(sh, hand(lagH.hf), L.ua, L.fa, f);
  const [kb, fb] = ik(hip, foot(p.fb), L.th, L.sh, -f), [kf, ff] = ik(hip, foot(p.ff), L.th, L.sh, -f);
  const J = { hip, sh, head, eb, hb, ef, hf, kb, fb, kf, ff };
  if (p.rot) { const c = Math.cos(p.rot * f), s = Math.sin(p.rot * f), o = [hip[0], hip[1] - 40]; for (const n in J) { const x = J[n][0] - o[0], y = J[n][1] - o[1]; J[n] = [o[0] + x * c - y * s, o[1] + x * s + y * c]; } }
  J.face = f; return J;
}
export function draw(g, J, col, shade, opts = {}) {
  const line = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i]); g.stroke(); };
  const limb = (pts, c) => { line(pts, L.w + 9, '#1b1430'); line(pts, L.w, c); };
  limb([J.sh, J.eb, J.hb], shade); limb([J.hip, J.kb, J.fb], shade);
  limb([J.hip, J.sh, J.head], col); limb([J.hip, J.kf, J.ff], col);
  g.fillStyle = col; g.strokeStyle = '#1b1430'; g.lineWidth = 6; g.beginPath(); g.arc(...J.head, L.head, 0, 7); g.fill(); g.stroke();
  limb([J.sh, J.ef, J.hf], col);
  // eye: a single bright slash that carries the mood
  const [x, y] = J.head, f = J.face; g.save(); g.translate(x, y); g.scale(f, 1);
  g.fillStyle = '#fffdf6'; g.beginPath(); const m = opts.eye || 'calm';
  if (m === 'calm') { g.moveTo(8, -12); g.lineTo(48, -8); g.lineTo(44, 4); g.lineTo(14, 2); }
  else if (m === 'angry') { g.moveTo(8, -18); g.lineTo(50, -2); g.lineTo(40, 10); g.lineTo(14, 4); }
  else { g.ellipse(30, -6, 16, 19, 0, 0, 7); }
  g.fill(); g.restore();
  if (opts.scarf) { const s = opts.scarf; g.fillStyle = '#e8364f'; g.strokeStyle = '#1b1430'; g.lineWidth = 5; const n = [J.sh[0], J.sh[1] - 6], wob = i => Math.sin(s.t * 9 - i * 1.3) * (7 + i * 5);
    g.beginPath(); g.moveTo(n[0], n[1] - 14); for (let i = 1; i <= 5; i++) g.lineTo(n[0] - s.dir * i * 36, n[1] - 14 - i * s.lift + wob(i)); for (let i = 5; i >= 1; i--) g.lineTo(n[0] - s.dir * i * 34, n[1] + 14 - i * s.lift + wob(i)); g.lineTo(n[0], n[1] + 14); g.closePath(); g.fill(); g.stroke(); }
}
// tapered streak behind a fast hand or foot
export function smear(g, tr, t, name, col) { const pts = []; for (let i = 0; i < 9; i++) pts.push(joints(tr, t - i * .011)[name]);
  const len = pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0); if (len < 120) return;
  g.lineCap = 'round'; for (let i = 1; i < pts.length; i++) { g.strokeStyle = col; g.globalAlpha = .55 * (1 - i / pts.length); g.lineWidth = 46 * (1 - i / pts.length); g.beginPath(); g.moveTo(...pts[i - 1]); g.lineTo(...pts[i]); g.stroke(); } g.globalAlpha = 1; }
