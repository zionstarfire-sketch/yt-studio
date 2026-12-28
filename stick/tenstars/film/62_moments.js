SKYF.push([3.4, .4, .5], [13.6, .6, .4], [24.2, .7, .6], [35.4, 1, .3], [42, .8, .7], [49.2, 1, .5], [56, .4, .4]);
const tip = (c, T) => { const J = c.raw(T).J; return [(J[HA * 3] + J[HB * 3]) / 2, (J[HA * 3 + 1] + J[HB * 3 + 1]) / 2, (J[HA * 3 + 2] + J[HB * 3 + 2]) / 2]; };
const scr = p => pj(p[0], p[1], p[2]) ? [PX, PY, PS] : null;
for (const [t, x] of [[4.3, -150], [4.3, 760], [37.1, -860], [53.65, 130]]) { dustPuff(t, [x, -10, 0], { n: 9, vx: 380, size: 40, life: 1 }); debris(t, [x, 0, 0], { n: 8, sp: 240, up: 300, size: 6, dir: 1 }); }
/* the first clash */
groundRing(5.16, 220, 0, { R: 700, life: .7, col: [255, 230, 200], w: 10, dust: 20, amp: 24 }); boom(5.16, [220, -150, 0], 150, [255, 220, 170]); shake(5.16, 22, [1, 0], 6, 9);
/* the hammer and the kick */
groundRing(13.62, -112, 0, { R: 720, life: .8, col: COL.v, w: 10, dust: 22, amp: 30 }); debris(13.62, [-112, 0, 0], { n: 30, sp: 520, up: 620, size: 10 }); shake(13.62, 22, [0, 1], 6, 9);
shake(15, 22, [1, 0], 6, 9); dustPuff(16, [720, -100, 0], { n: 14, vx: 280, size: 60, life: 1.8, a: .5 }); debris(16, [780, -20, 0], { n: 30, sp: 460, up: 520, size: 10, dir: 1 });
/* the giant's light: a violet orb grows, then the beam */
fx(21.3, 3.0, 1, (T, a) => { const q = scr(tip(VOID, T)); if (q) chargeOrb(q[0], q[1], (20 + 70 * ss(0, 2.9, a)) * q[2], T, COL.v, 3); });
fx(24.2, 3.2, 1, (T, a) => { const v = scr(tip(VOID, T)), J = ZERO.raw(T).J, z = scr([J[0] + 30, J[1] - 20, J[2]]); if (!v || !z) return; const g = ss(0, .18, a), w = 1 - ss(2.7, 3.2, a); beam(v, [lerp(v[0], z[0], g), lerp(v[1], z[1], g), 0], 34 * v[2] * w, COL.v, T, 4); add(); glow(z[0], z[1], 180 * z[2] * w, COL.v, .8 * w * g); norm(); });
light(24.2, 27.4, T => { const J = ZERO.raw(T).J; return [J[0], -110, 0, 900, COL.v, .9]; }); for (let t = 24.25; t < 26.8; t += .28) { shake(t, 9); debris(t, [ZERO.pos(t, MID)[0], 0, 0], { n: 6, sp: 260, up: 340, size: 6, dir: -1 }); }
boom(26.8, [-760, -90, 0], 260, COL.v); shake(26.8, 24); groundRing(27.3, -900, 0, { R: 500, life: .6, col: COL.v, dust: 18, amp: 0 });
/* ten stars: the air bends, stones rise */
fx(34.4, 2.9, 1, (T, a) => { const p = ZERO.pos(T, MID), q = scr(p); if (q) { add(); glow(q[0], q[1], (90 + 200 * ss(0, 1.6, a)) * q[2] * (1 - ss(2.3, 2.9, a)), COL.z, .38); norm(); } });
for (let t = 34.6; t < 36.9; t += .24) zaps(t, () => ZERO.pos(t, MID), { n: 5, R: 130, col: COL.z });
for (let i = 0; i < 9; i++) debris(34.6 + i * .2, [-880 + (i % 3 - 1) * 220, 0, 0], { n: 7, sp: 70, up: 520, size: 9, life: 1.8 });
groundRing(35.4, -880, 0, { R: 1300, life: 1.1, col: COL.z, w: 18, dust: 30, amp: 46 }); boom(35.4, [-880, -100, 0], 260, COL.z); shake(35.4, 26); light(34.6, 37.2, T => [-880, -110, 0, 1200, COL.z, ss(34.6, 35.4, T)]);
teleport(ZERO.keys.find(k => k.tp));
fx(39.28, .7, 1, (T, a, u) => { const q = scr([730, -240 - 500 * u, 0]); if (q) { add(); glow(q[0], q[1], 240 * q[2], COL.z, .7 * (1 - u)); norm(); } }); shake(39.28, 22);
boom(41.35, [770, -760, 0], 190, COL.z); groundRing(42, 810, 0, { R: 1200, life: 1, col: COL.z, w: 16, dust: 34, amp: 44 }); debris(42, [810, 0, 0], { n: 60, sp: 700, up: 900, size: 14, sx: 100 }); dustPuff(42, [810, -40, 0], { n: 20, vx: 420, size: 80, life: 2.2, a: .55 }); shake(42, 30, [0, 1], 5, 9);
/* two lights */
fx(46.8, 1.1, 1, (T, a) => { for (const [c, col] of [[ZERO, COL.z], [VOID, COL.v]]) { const q = scr(tip(c, T)); if (q) chargeOrb(q[0], q[1], (25 + 55 * ss(0, 1, a)) * q[2], T, col, 6); } });
const meet = C([47.85, .5], [48.4, .42], [49.2, .55], [49.6, .5], [50.6, .9]);
fx(47.85, 2.85, 1, (T, a) => { const z = scr(tip(ZERO, T)), v = scr(tip(VOID, T)); if (!z || !v) return; const k = meet(T), g = ss(0, .14, a), m = [lerp(z[0], v[0], k), lerp(z[1], v[1], k), 0];
  beam(z, [lerp(z[0], m[0], g), lerp(z[1], m[1], g), 0], 32 * z[2], COL.z, T, 7); beam(v, [lerp(v[0], m[0], g), lerp(v[1], m[1], g), 0], 36 * v[2], COL.v, T, 8);
  add(); glow(m[0], m[1], 260 * z[2], [255, 244, 220], .9 * g); norm(); });
light(47.85, 50.7, T => [lerp(40, 790, meet(T)), -140, 0, 1500, [255, 225, 190], 1]); for (let t = 48; t < 50.6; t += .3) { shake(t, 10); debris(t, [lerp(40, 790, meet(t)), 0, 0], { n: 9, sp: 380, up: 420, size: 8 }); }
boom(50.65, [830, -150, 0], 340, COL.z); groundRing(50.65, 830, 0, { R: 1000, life: .8, col: COL.z, dust: 24, amp: 30 }); shake(50.65, 28);
shake(54.6, 30, [1, 0], 5, 9); boom(54.6, [860, -150, 0], 220, COL.z); groundRing(54.6, 860, 0, { R: 1100, life: .9, col: COL.z, w: 14, dust: 26, amp: 34 });
dustRing(56.1, 1820, 0, { R: 320, n: 16, life: 1.8, size: 40 }); debris(56.1, [1820, 0, 0], { n: 30, sp: 440, up: 480, size: 9 });
