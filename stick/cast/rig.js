// The smooth cast. A pose is joint places in units of the fighter's height: x toward where they face, y above ground.
import { draw as mouthDraw, M } from './mouth.js';
export const CAST = {
  ember: { c: '#d42a52', shade: '#a11a3e', ink: '#35101c', line: '#35101c', H: 640, r: .102, hp: .056, R: .060, arm: [.034, .028, .025], leg: [.052, .037, .029], bust: true },
  atlas: { c: '#33409c', shade: '#1c2569', ink: '#0d1033', line: '#c9ccf5', H: 690, r: .096, hp: .062, R: .118, arm: [.058, .040, .040], leg: [.066, .048, .037], muscle: true },
  moss:  { c: '#35854f', shade: '#23613a', ink: '#0d2617', line: '#0d2617', H: 590, r: .112, hp: .064, R: .072, arm: [.042, .033, .030], leg: [.056, .044, .035] },
  zuzu:  { c: '#f39c0b', shade: '#c27800', ink: '#3b2000', line: '#3b2000', H: 420, r: .155, hp: .064, R: .072, arm: [.045, .038, .036], leg: [.062, .050, .043] } };
/* one tapered curve through a middle point; bulge = [[position 0..1, extra radius]] for muscles */
function hose(g, a, m, b, w, soft = .82, bulge = []) {
  const c = [0, 1].map(i => (a[i] + b[i]) / 2 + (m[i] - (a[i] + b[i]) / 2) * 2 * soft), L = [], R = [], N = 36;
  for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, x = v * v * a[0] + 2 * u * v * c[0] + u * u * b[0], y = v * v * a[1] + 2 * u * v * c[1] + u * u * b[1], dx = v * (c[0] - a[0]) + u * (b[0] - c[0]), dy = v * (c[1] - a[1]) + u * (b[1] - c[1]), n = Math.hypot(dx, dy) || 1;
    let r = u < .5 ? w[0] + (w[1] - w[0]) * u * 2 : w[1] + (w[2] - w[1]) * (u - .5) * 2; for (const [p, k] of bulge) r += k * Math.exp(-(((u - p) / .12) ** 2)); L.push([x - dy / n * r, y + dx / n * r]); R.push([x + dy / n * r, y - dx / n * r]); }
  g.beginPath(); L.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); R.reverse().forEach(q => g.lineTo(...q)); g.closePath(); g.fill();
  for (const [q, r] of [[a, w[0]], [b, w[2]]]) { g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill(); }
}
/* a limb in two parts, so the knee or elbow reads in fast action (pose flag: joint) */
function limb(g, a, m, b, w, joint, bulge) {
  if (!joint) return hose(g, a, m, b, w, .82, bulge);
  const half = (p, q) => { const c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], s = (a[0] + b[0]) / 2 - m[0], t = (a[1] + b[1]) / 2 - m[1]; return [c[0] - s * .09, c[1] - t * .09]; };
  hose(g, a, half(a, m), m, [w[0], (w[0] + w[1]) / 2, w[1]], 1); hose(g, m, half(m, b), b, [w[1], (w[1] + w[2]) / 2, w[2]], 1);
}
/* the middle of a two-part limb: bend = +1 or -1 picks the side */
function middle(a, b, len, bend) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, (len / 2) ** 2 - (d / 2) ** 2)); return [(a[0] + b[0]) / 2 - dy / d * h * bend, (a[1] + b[1]) / 2 + dx / d * h * bend]; }
/* pose: hip, chest, head, hf, hb (hands), ff, fb (feet) as [x, y]; bends ef eb kf kb (+1/-1) */
export function fighter(g, name, p, x, y, scale = 1, dir = 1, mouth = 'rest', o = {}) {
  const f = CAST[name], H = f.H * scale, P = q => [x + q[0] * H * dir, y - q[1] * H], S = v => v * H, col = o.col || f.c;
  const hip = P(p.hip), chest = P(p.chest), head = P(p.head), R = S(f.R);
  const up = [head[0] - chest[0], head[1] - chest[1]], ul = Math.hypot(...up) || 1, U = [up[0] / ul, up[1] / ul], F = [-U[1] * dir, U[0] * dir]; // spine up and the front of the body
  const at = (base, f_, u_) => [base[0] + F[0] * f_ + U[0] * u_, base[1] + F[1] * f_ + U[1] * u_];
  g.save(); g.fillStyle = col;
  const sh = s => at(chest, s * R * (f.muscle || f.bust ? -.62 : .42), R * .34);
  const arm = (hand, s, bend, pad = 0) => { const a = sh(s), b = P(hand), m = middle(a, b, S(.37), bend * dir); limb(g, a, m, b, [S(f.arm[0]) + pad, S(f.arm[1]) + pad, S(f.arm[2]) + pad], p.joint, f.muscle ? [[.2, S(.014)], [.66, S(.012)]] : []); if (f.muscle) { g.beginPath(); g.arc(a[0], a[1], S(.062) + pad, 0, 7); g.fill(); g.beginPath(); g.arc(b[0], b[1], S(.048) + pad, 0, 7); g.fill(); } };
  const leg = (foot, s, bend) => { const a = at(hip, s * S(f.hp) * .34, 0), b = P([foot[0], foot[1] + f.leg[2]]), m = middle(a, b, S(.47), bend * dir); limb(g, a, m, b, [S(f.leg[0]), S(f.leg[1]), S(f.leg[2])], p.joint, f.muscle ? [[.25, S(.006)], [.72, S(.004)]] : []); const toe = foot[1] < .02 ? [b[0] + S(.055) * dir, b[1] + S(.006)] : [b[0] + (b[0] - m[0]) * .2 + S(.02) * dir, b[1] + (b[1] - m[1]) * .2]; hose(g, b, [(b[0] + toe[0]) / 2, (b[1] + toe[1]) / 2], toe, [S(f.leg[2]), S(f.leg[2]) * .9, S(f.leg[2]) * .7]); };
  const edge = () => { g.strokeStyle = f.shade; g.lineWidth = S(.008); g.lineCap = 'round'; };
  arm(p.hb, -1, p.eb ?? 1); leg(p.fb, -1, p.kb ?? -1); leg(p.ff, 1, p.kf ?? -1);
  const waist = [(hip[0] + chest[0]) / 2, (hip[1] + chest[1]) / 2];
  hose(g, hip, waist, chest, [S(f.hp), f.muscle ? R * .7 : (S(f.hp) + R) * (f.bust ? .38 : .46), R], 1);
  hose(g, chest, [(chest[0] + head[0]) / 2, (chest[1] + head[1]) / 2], head, [R * (f.muscle ? .62 : .8), S(f.r) * .34, S(f.r) * .36], 1);
  if (f.bust) { g.beginPath(); g.moveTo(...at(chest, R * .3, R * .7)); g.bezierCurveTo(...at(chest, R * .95, R * .25), ...at(chest, R * 1.55, -R * .45), ...at(chest, R * .95, -R * .72)); g.quadraticCurveTo(...at(chest, R * .5, -R * .95), ...at(chest, 0, -R * .75)); g.closePath(); g.fill(); }
  if (f.muscle) { edge(); const q = (a, b, c) => { g.beginPath(); g.moveTo(...at(chest, ...a)); g.quadraticCurveTo(...at(chest, ...b), ...at(chest, ...c)); g.stroke(); };
    q([R * .95, -R * .05], [R * .5, -R * .42], [R * .12, -R * .1]); q([R * .1, -R * .1], [-R * .25, -R * .4], [-R * .66, -R * .08]);      // chest
    q([R * .12, -R * .34], [R * .1, -R * .9], [R * .06, -R * 1.5]);                                                                        // centre line
    for (const [u, w] of [[.55, .42], [.9, .36], [1.25, .3]]) { q([R * .12, -R * u], [R * (.12 + w * .6), -R * (u + .08)], [R * (.12 + w), -R * u]); q([R * .06, -R * u], [R * (.06 - w * .6), -R * (u + .08)], [R * (.06 - w), -R * u]); } }
  g.fillStyle = col; g.beginPath(); g.arc(head[0], head[1], S(f.r), 0, 7); g.fill();
  if (f.muscle) { edge(); g.beginPath(); g.moveTo(...at(sh(1), -R * .1, -R * .55)); g.quadraticCurveTo(...at(sh(1), R * .42, -R * .35), ...at(sh(1), R * .45, R * .05)); g.stroke(); }
  if (f.muscle) { g.fillStyle = f.shade; arm(p.hf, 1, p.ef ?? 1, S(.007)); g.fillStyle = col; }   // a thin edge so the near arm reads against the chest
  arm(p.hf, 1, p.ef ?? 1);
  if (mouth && !o.noMouth) { g.save(); g.translate(head[0], head[1]); g.scale(dir, 1); mouthDraw(g, S(f.r) * .22, S(f.r) * .4, S(f.r), typeof mouth === 'string' ? M[mouth] : mouth, f.ink, o.col ? f.ink : f.line); g.restore(); }
  g.restore();
  return { head, chest, hip, hf: P(p.hf), hb: P(p.hb), ff: P(p.ff), fb: P(p.fb), r: S(f.r) };
}
