// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// Nerve conduction: neurons and glia, local circuits, length/time constants, myelin and saltatory conduction, fibre types, nerve injury (VO01-VO30).
// Data only: builders live in tools/kit.js. Main look = Notebook. Signature: ONE hand-drawn "leaky cable" circuit (cable()) built in Part 2 (VO09),
// wrapped in myelin in Part 3 (VO13), stripped for MS / Guillain-Barré (VO15) and back on the recap (VO29).
// Breaks: Cinema (K.full + K.cine, white ink on Flow/3D) and Case file (VO15).
// Flow frame sets (renders/phys-02-01-05-08-nerve-conduction/flow, 24 fps): 01 pulse jumping along a sheathed fibre · 02 neuron in the dark
//   · 03 monofilament on the sole · 04 foot falling asleep · 05 cut cable bundle
// 3D frame sets (renders/phys-02-01-05-08-nerve-conduction/3d, 24 fps) from edit/3d.html (scenes A-G = c01-c07):
//   c01 = A local circuits (25 s): 0.5-2 patch ignites · 3-8 current inside · 8-13 loops out ahead, back outside · 11-14 patch ahead warms · 14-25 zone moves right, grey refractory behind
//   c02 = B diameter ×2 (15 s): 1-3.5 swells · 3.5-4.8 thin copy slides in below · 5 both fire · 5.4-15 race, thick √2 faster
//   c03 = C myelin (15 s): 1.5-6.2 sleeves wrap on · 6.6-8.6 Na⁺ dots at the nodes · 9-12 push into the middle node · 12-15 close-up on the Na⁺ ring
//   c04 = D saltatory (20 s): nodes fire at 1, 3, 5, 7, 9 s (static camera, nodes at x 414/767/1097/1421/1752) · 11 cut to race: myelinated (top) vs bare (bottom), fire at 12
//   c05 = E demyelination (20 s): 2-4 two sleeves dissolve · run 1: node 4 fires late (9.5) · run 2: node 4 never fires (block, 15.6-20) · VO17 still = 18
//   c06 = F Wallerian (28 s): 1.5-2.6 cut · day = 14×(t−3)/6 over 3-9 s · 3.5-9.4 fragments, ovoids, macrophages · 10-12.5 chromatolysis · 12.5-15.5 bands of Büngner
//         · 16-17.5 sprouts · 18-27.5 growth cone along the tube (≈ 1 mm/day)
//   c07 = G Seddon (14 s): row 1 neurapraxia from 0 · row 2 axonotmesis from 4 · row 3 neurotmesis from 8 · 12-14 hold
// The 3D has no text: "+/−" signs, day counter, "not to scale" tag and "5–50×" are drawn here. Anchors: `node tools/proj3d.js "videos/phys-02-01-05-08-nerve-conduction/edit/3d.html?s=A" <times>`.
Kit({
  vid: '/videos/phys-02-01-05-08-nerve-conduction', n: 30,
  sets: {
    flow: { frames: '/renders/phys-02-01-05-08-nerve-conduction/flow', clips: 'videos/phys-02-01-05-08-nerve-conduction/clips' },
    '3d': { frames: '/renders/phys-02-01-05-08-nerve-conduction/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const next = v => K.next(v);
  // white ink on the pale 3D needs a soft shadow to stay readable
  document.head.insertAdjacentHTML('beforeend', '<style>.cine svg.layer{filter:drop-shadow(0 2px 5px rgba(0,0,0,.5))}</style>');
  const FLN = ['', 'pulse along a fibre', 'neuron in the dark', 'monofilament on the sole', 'foot falling asleep', 'cut cable bundle'];
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: o.speed ?? 0.5, off: o.off || 0, label: `Flow shot 0${n} ${FLN[n]}` });
  // F3 plays footage seconds from→to of 3D clip n over t0→t1 and returns f → t (when footage second f is on screen)
  const F3 = (t0, t1, n, from, to, o = {}) => { const sp = Math.min(o.max ?? 1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed: sp, off: Math.round(from * 24), label: '3D ' + 'ABCDEFG'[n - 1] }); return f => t0 + (f - from) / sp; };
  const card = (t0, t1, n, off = 0) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, off, label: `Flow 0${n}\n${FLN[n]}` });
  const card3 = (t0, t1, n, from, o = {}) => K.clip(t0, t1, '3d:0' + n, { speed: o.speed ?? 0.4, off: Math.round(from * 24), label: '3D ' + 'ABCDEFG'[n - 1] });
  const lab = (x, y, s, tx, ty, t, o = {}) => { K.txt(x, y, s, { t, size: o.size || 54, out: o.out, color: o.color });
    const sz = o.size || 54, wd = K.measure(s.split('\n')[0], sz), sy = y + sz * 0.6;
    return K.arrow(tx < x ? x - 20 : x + wd + 20, sy, tx, ty, t + 0.4, { width: 5, sfx: false, out: o.out, color: o.color }); };
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const wcirc = (cx, cy, rx, ry, t) => K.circle(cx, cy, rx, ry, t, { color: '#FFFFFF', hl: false, width: 7 });
  const sign = (x, y, s, t) => K.txt(x, y, s, { t, size: 76, font: 'k', color: INK, align: 'center', pop: true, silent: true });
  const LAV = '#D9D0EE', PCH = '#F3C9A8', CREAM = '#F1E3C2', WAT = '#5E9FD6';

  // ---------- doodles ----------
  const zigH = (x, y, len, amp = 14, n = 6) => { const ld = len * 0.15, sg = (len - 2 * ld) / n; let d = `M${x} ${y} L${x + ld} ${y}`;
    for (let i = 0; i < n; i++) d += ` L${(x + ld + sg * (i + 0.5)).toFixed(1)} ${y + (i % 2 ? amp : -amp)}`; return d + ` L${x + len - ld} ${y} L${x + len} ${y}`; };
  const zigV = (x, y, len, amp = 14, n = 6) => { const ld = len * 0.18, sg = (len - 2 * ld) / n; let d = `M${x} ${y} L${x} ${y + ld}`;
    for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? amp : -amp)} ${(y + ld + sg * (i + 0.5)).toFixed(1)}`; return d + ` L${x} ${y + len - ld} L${x} ${y + len}`; };
  const capV = (x, y, len, pw = 24, gap = 12) => { const m = y + len / 2;
    return `M${x} ${y} L${x} ${m - gap / 2} M${x - pw} ${m - gap / 2} L${x + pw} ${m - gap / 2} M${x - pw} ${m + gap / 2} L${x + pw} ${m + gap / 2} M${x} ${m + gap / 2} L${x} ${y + len}`; };
  // THE leaky cable: outside line on top, inside (axoplasm) line below with ri, and one rm ∥ cm branch per membrane patch.
  // q: {lines, rm, cm, labels, myelin, na, strip, leak}  o: {n, u, h, s, sleeves:[i], stripped:[i], ml (myelin labels)}
  const cable = (x0, y0, q, o = {}) => { const n = o.n || 4, u = o.u || 250, h = o.h || 180, s = o.s || 1, yI = y0 + h, fs = v => Math.round(v * s);
    const xs = [...Array(n)].map((_, i) => x0 + (i + 0.5) * u), stripped = o.stripped || [];
    if (q.lines !== undefined) { K.path(`M${x0} ${y0} L${x0 + n * u} ${y0 - 2}`, { t: q.lines, dur: 0.5, width: 5 });
      let d = `M${x0} ${yI}`; xs.forEach((x, i) => { d += ` L${x + u * 0.3} ${yI}`; if (i < n - 1) d += ' ' + zigH(x + u * 0.3, yI, u * 0.4, 13 * s, 5).replace(/^M[^L]*/, ''); });
      K.path(d + ` L${x0 + n * u} ${yI}`, { t: q.lines + 0.2, dur: 0.8, width: 5, sfx: false });
      if (!o.bare) { K.txt(x0, y0 - fs(56), 'outside', { t: q.lines + 0.3, size: fs(40), color: SOFT, silent: true });
        K.txt(x0, yI + fs(14), 'inside', { t: q.lines + 0.3, size: fs(40), color: SOFT, silent: true }); } }
    if (q.rm !== undefined) xs.forEach((x, i) => K.path(zigV(x - 26 * s, y0, h, 12 * s, 5), { t: q.rm + i * 0.15, dur: 0.4, width: 4, sfx: false }));
    if (q.cm !== undefined) xs.forEach((x, i) => K.path(capV(x + 26 * s, y0, h, 22 * s, 12 * s), { t: q.cm + i * 0.15, dur: 0.4, width: 4, sfx: false }));
    if (q.labels !== undefined) { const [lr, lc, li] = [].concat(q.labels).length > 1 ? q.labels : [q.labels, q.labels, q.labels];
      K.txt(xs[0] - 26 * s - fs(78), y0 + h / 2 - fs(34), (o.ml ? 'rm ↑' : 'rm'), { t: lr, size: fs(50), font: 'k', align: o.ml ? 'right' : undefined });
      K.txt(xs[0] + 26 * s + fs(34), y0 + h / 2 - fs(34), (o.ml ? 'cm ↓' : 'cm'), { t: lc, size: fs(50), font: 'k' });
      if (!o.ml) K.txt(xs[0] + u * 0.5 - fs(18), yI + fs(22), 'ri', { t: li, size: fs(50), font: 'k' }); }
    const sleeve = (i, t, ghost) => { const g = o.node || 16, a = xs[i] - u / 2 + g, b = xs[i] + u / 2 - g, top = y0 - 20 * s, bot = yI + 20 * s, r = 16 * s;
      const d = `M${a + r} ${top} L${b - r} ${top} Q${b} ${top} ${b} ${top + r} L${b} ${bot - r} Q${b} ${bot} ${b - r} ${bot} L${a + r} ${bot} Q${a} ${bot} ${a} ${bot - r} L${a} ${top + r} Q${a} ${top} ${a + r} ${top} Z`;
      return ghost ? K.path(d, { t, dur: 0.5, width: 4, color: RED, dash: '10 10' }) : K.path(d, { t, dur: 0.5, width: 3, color: '#C9A867', fill: CREAM, hl: true, sfx: false }); };
    if (q.myelin !== undefined) (o.sleeves || xs.map((_, i) => i)).forEach((i, k) => { if (!stripped.includes(i)) sleeve(i, q.myelin + k * 0.25); });
    if (q.strip !== undefined) stripped.forEach(i => sleeve(i, q.strip, true));
    if (q.na !== undefined) for (let i = 0; i <= n; i++) { const nx = x0 + i * u; if (i === 0 || i === n) continue;
      [y0, yI].forEach(yy => K.path(`M${nx} ${yy} l 0.5 0`, { t: q.na + i * 0.12, dur: 0.1, width: 16 * s, color: '#E9A21F', sfx: false })); }
    if (q.leak !== undefined) (o.leakAt || stripped).forEach((i, k) => K.arrow(xs[i], yI - 20, xs[i] + 10, y0 - 70 * s, q.leak + k * 0.3, { color: WAT, width: 7, bend: 0.1, sfx: false }));
    return { xs, y0, yI, u, n, x1: x0 + n * u }; };
  const hose = (x, y, len, t, o = {}) => { const m0 = x + len * 0.45, m1 = x + len * 0.65, d = 32, hh = o.h || 70;
    K.path(`M${x} ${y} L${m0} ${y} C${m0 + 40} ${y - d} ${m1 - 40} ${y - d} ${m1} ${y} L${x + len} ${y}`, { t, dur: 0.7, width: 6 });
    K.path(`M${x} ${y + hh} L${m0} ${y + hh} C${m0 + 40} ${y + hh + d} ${m1 - 40} ${y + hh + d} ${m1} ${y + hh} L${x + len} ${y + hh}`, { t: t + 0.2, dur: 0.7, width: 6, sfx: false });
    K.arrow(x + 30, y + hh / 2, x + len * 0.35, y + hh / 2, t + 0.6, { color: WAT, width: 7, bend: 0, sfx: false });
    if (o.holes !== false) [0.12, 0.3, 0.78, 0.92].forEach((f, i) => { const hx = x + len * f;
      K.path(`M${hx} ${y + hh + 6} q 6 22 0 40`, { t: (o.holesT ?? t + 0.9) + i * 0.15, dur: 0.3, width: 5, color: WAT, sfx: false }); });
    if (o.tape !== undefined) [0.05, 0.22, 0.72, 0.85].forEach((f, i) => K.path(`M${x + len * f} ${y - 14} L${x + len * f + len * 0.11} ${y - 14} L${x + len * f + len * 0.11} ${y + hh + 14} L${x + len * f} ${y + hh + 14} Z`,
      { t: o.tape + i * 0.2, dur: 0.3, width: 3, color: '#C9A867', fill: CREAM, hl: true, sfx: false })); };
  const octopus = (cx, cy, sc, t) => { K.path(`M${cx - 55 * sc} ${cy} a${55 * sc} ${48 * sc} 0 1 0 ${110 * sc} 0 a${55 * sc} ${48 * sc} 0 1 0 ${-110 * sc} 0`, { t, dur: 0.5, width: 5, fill: LAV, sfx: false });
    [-2, -1, 0, 1, 2].forEach((k, i) => { const ex = cx + k * 70 * sc, ey = cy + 170 * sc;
      K.path(`M${cx + k * 22 * sc} ${cy + 40 * sc} C${cx + k * 50 * sc} ${cy + 90 * sc} ${ex - 30 * sc} ${cy + 120 * sc} ${ex} ${ey}`, { t: t + 0.3 + i * 0.1, dur: 0.4, width: 5, sfx: false });
      K.path(`M${ex - 18 * sc} ${ey + 6 * sc} L${ex + 18 * sc} ${ey + 6 * sc}`, { t: t + 0.6 + i * 0.1, dur: 0.2, width: 14 * sc, color: '#D8BE86', sfx: false }); }); };
  const xsUnmy = (cx, cy, t) => { K.path(`M${cx - 190} ${cy} a190 120 0 1 0 380 0 a190 120 0 1 0 -380 0`, { t, dur: 0.6, width: 5, fill: LAV });
    [[-120, -60], [40, -88], [130, 40], [-60, 85]].forEach(([dx, dy], i) => K.path(`M${cx + dx - 26} ${cy + dy} a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0`, { t: t + 0.4 + i * 0.15, dur: 0.3, width: 4, fill: PCH, sfx: false })); };
  const xsMy = (cx, cy, t) => { [100, 86, 72, 58].forEach((r, i) => K.path(`M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, { t: t + i * 0.15, dur: 0.4, width: 4, fill: i ? CREAM : LAV, sfx: false }));
    K.path(`M${cx - 42} ${cy} a42 42 0 1 0 84 0 a42 42 0 1 0 -84 0`, { t: t + 0.7, dur: 0.3, width: 4, fill: PCH, sfx: false }); };
  const MCQ = (v, ttl, q, opts, ans, why, o = {}) => K.mcq({ v, t0: K.S[v], t1: next(v), title: ttl, q, qT: c(v, 1), opts, optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(v, 1, s)), answer: ans, why, ...o });

  // ===== VO01 hook: two pains from one toe [Cinema] =====
  FL(K.S[1], next(1), 1);
  K.cine(K.S[1], next(1), () => {
    const y = 300; K.path(`M160 ${y} L1000 ${y - 4}`, { t: w(1, 0, 'sharp hit') - 0.3, dur: 0.5, width: 5 });
    K.path(`M200 ${y - 22} L200 ${y + 22}`, { t: w(1, 0, 'sharp hit'), dur: 0.2, width: 6, color: YEL, sfx: false });
    K.txt(200, y - 100, 'sharp', { t: w(1, 0, 'sharp hit'), size: 64, font: 'k', align: 'center' }); K.txt(200, y + 34, '0 s', { t: w(1, 0, 'sharp hit') + 0.2, size: 44, align: 'center' });
    K.path(`M860 ${y - 22} L860 ${y + 22}`, { t: w(1, 0, 'deep ache'), dur: 0.2, width: 6, color: YEL, sfx: false });
    K.txt(860, y - 100, 'ache', { t: w(1, 0, 'deep ache'), size: 64, font: 'k', align: 'center' }); K.txt(860, y + 34, '≈ 1 s', { t: w(1, 0, 'deep ache') + 0.2, size: 44, align: 'center' });
    K.cineTitle(w(1, 1, 'Same toe') - 0.3, '1 toe · [2 pains]', {});
    K.txt(120, 560, 'same nerve · different times', { t: w(1, 1, 'Same nerve'), size: 56 });
    K.txt(120, 660, 'cables of very different [speeds]', { t: w(1, 2, 'cables'), size: 60 });
    K.theo('point', 1450, 560, 520, { t: w(1, 2, 'different speeds') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 2);
  K.page(K.S[2], next(2), () => {
    K.heading('By the end of this video', c(2, 0));
    K.txt(X, 270, '1  why myelin is fast · MS vs Guillain-Barré', { t: w(2, 1, 'Explain'), size: 52, font: 'k' });
    K.txt(X, 380, '2  rank the fibres · what blocks them first', { t: w(2, 2, 'Rank'), size: 56, font: 'k' });
    K.txt(X, 490, '3  calculate a velocity · grade an injury', { t: w(2, 3, 'calculate'), size: 56, font: 'k' });
    K.txt(X, 650, 'five parts', { t: w(2, 4, 'Five short parts'), size: 50, color: SOFT });
    [['Neurons & glia', 0], ['Conduction', 1], ['Myelin', 2], ['Fibre types', 3], ['Injury & repair', 4]].forEach(([s, i]) =>
      K.txt(X + (i % 3) * 350, 730 + Math.floor(i / 3) * 80, `${i + 1} ${s}`, { t: w(2, 4, 'Five short parts') + 0.3 + i * 0.2, size: 50, silent: i > 0 }));
    K.txt(X, 910, 'a [checkpoint] after each', { t: w(2, 4, 'checkpoint'), size: 54 });
  });

  // ===== VO03 quick recall [Notebook] =====
  card(K.S[3], next(3), 1, 40);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), items: [
    ['Which ion causes the AP upstroke?', c(3, 1), 'Na⁺ rushing in · voltage-gated Na⁺ channels', c(3, 5)],
    ['Why does lidocaine block pain before touch?', c(3, 2), 'small pain fibres first · big touch fibres last', c(3, 6)],
    ['Outside K⁺ rises → resting potential?', c(3, 3), 'less negative (partly depolarised)', c(3, 7)]] });
  K.page(K.S[3], next(3), () => stk(1540, 60, 300, 140, w(3, 6, 'by name'), 'small fibres first\n→ Part 4', { size: 40, gap: 50 }));

  // ===== VO04 Part 1: one neuron, four jobs [Cinema → Notebook] =====
  FL(K.S[4], c(4, 2), 2);
  K.cine(K.S[4], c(4, 2) - 0.1, () => {
    K.cineTitle(K.S[4] + 0.1, 'Neurons & [glia]', { part: 'Part 1' });
    K.txt(120, 200, 'one neuron · four jobs', { t: w(4, 1, 'four jobs'), size: 62, font: 'k' });
    K.mnemonic(120, 330, ['Receive', '~·', 'Add up', '~·', 'Send', '~·', 'Hand over'], [w(4, 1, 'Receive'), w(4, 1, 'Add up') - 0.1, w(4, 1, 'Add up'), w(4, 1, 'Send') - 0.1, w(4, 1, 'Send'), w(4, 1, 'Hand over') - 0.1, w(4, 1, 'Hand over')], { size: 64 });
  });
  K.theoOut(c(4, 2) - 0.3, c(4, 4));
  K.page(c(4, 2), c(4, 4) - 0.1, () => {
    const t0 = c(4, 2);
    K.heading('Each part, one job', t0, { x: 130, y: 50 });
    K.path('M410 330 L230 230 M410 345 L200 345 M415 360 L240 460 M300 286 L260 200 M290 405 L250 480', { t: w(4, 2, 'Dendrites'), dur: 0.8, width: 5 });
    K.path('M555 340 a75 75 0 1 0 -150 0 a75 75 0 1 0 150 0', { t: w(4, 2, 'The soma'), dur: 0.6, width: 5, fill: '#F3E6D2' });
    K.path('M552 315 L640 330 M552 365 L640 350', { t: w(4, 2, 'axon hillock'), dur: 0.4, width: 5, sfx: false });
    K.path('M640 330 L1460 330 M640 350 L1460 350', { t: w(4, 3, 'The axon sends'), dur: 0.9, width: 5, sfx: false });
    K.path('M1460 340 L1600 250 M1460 340 L1630 340 M1460 340 L1600 430', { t: w(4, 3, 'terminals'), dur: 0.5, width: 5, sfx: false });
    [[1600, 250], [1630, 340], [1600, 430]].forEach(([x, y], i) => K.path(`M${x - 16} ${y} a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0`, { t: w(4, 3, 'terminals') + 0.4 + i * 0.1, dur: 0.2, width: 4, fill: INK, instantFill: true, sfx: false }));
    K.highlight(560, 340, 80, w(4, 2, 'packed with sodium'), 40);
    lab(300, 560, 'dendrites · receive', 260, 470, w(4, 2, 'Dendrites'), { size: 48 });
    lab(500, 150, 'soma · makes the proteins', 470, 262, w(4, 2, 'The soma'), { size: 48 });
    lab(640, 640, 'axon hillock · adds up, decides', 600, 370, w(4, 2, 'axon hillock'), { size: 48 });
    K.txt(640, 710, 'most Na⁺ channels → [lowest threshold]', { t: w(4, 2, 'lowest threshold'), size: 46 });
    lab(1180, 190, 'axon · sends', 1150, 322, w(4, 3, 'The axon sends'), { size: 48 });
    lab(1480, 560, 'terminals · hand over', 1460, 350, w(4, 3, 'terminals'), { size: 48 });
  });
  card(c(4, 4), next(4), 2, 60);
  K.page(c(4, 4), next(4), () => {
    K.heading('Three shapes', c(4, 4));
    const tM = w(4, 4, 'Multipolar'), tB = w(4, 4, 'Bipolar'), tP = w(4, 4, 'pseudounipolar');
    K.path('M930 360 a34 34 0 1 0 -68 0 a34 34 0 1 0 68 0', { t: tM, dur: 0.4, width: 5, fill: '#F3E6D2' });
    K.path('M870 340 L820 280 M880 330 L870 260 M920 330 L960 270 M868 380 L815 420 M930 372 L975 330 M896 394 L900 520', { t: tM + 0.2, dur: 0.6, width: 5, sfx: false });
    K.path('M1240 360 m -30 0 a30 40 0 1 0 60 0 a30 40 0 1 0 -60 0 M1210 360 L1100 360 M1270 360 L1400 360', { t: tB, dur: 0.6, width: 5, fill: '#F3E6D2' });
    K.path('M1610 300 a34 34 0 1 0 -68 0 a34 34 0 1 0 68 0', { t: tP, dur: 0.4, width: 5, fill: '#F3E6D2' });
    K.path('M1576 334 L1576 420 M1470 420 L1690 420', { t: tP + 0.3, dur: 0.6, width: 5, sfx: false });
    [['multipolar', 'motor neuron', 900, tM], ['bipolar', 'retina', 1250, tB], ['pseudounipolar', 'DRG · sensory', 1580, tP]].forEach(([a, b, x, t]) => {
      K.txt(x, 560, a, { t: t + 0.3, size: 48, font: 'k', align: 'center' }); K.txt(x, 630, b, { t: t + 0.6, size: 44, color: SOFT, align: 'center' }); });
    K.txt(X, 800, 'by job: sensory · motor · interneuron', { t: w(4, 5, 'By job'), size: 58, font: 'k' });
  });

  // ===== VO05 glia [Notebook] =====
  const gx = X + 60;
  const gliaDoodle = [
    (y, t) => { K.path(`M${gx} ${y} m -12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0`, { t, dur: 0.2, width: 4, fill: '#F6D9B0', sfx: false });
      K.path([0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4; return `M${gx + 12 * Math.cos(a)} ${y + 12 * Math.sin(a)} L${gx + 40 * Math.cos(a)} ${y + 38 * Math.sin(a)}`; }).join(' '), { t: t + 0.2, dur: 0.4, width: 4, sfx: false }); },
    (y, t) => { K.path(`M${gx - 16} ${y} a16 14 0 1 0 32 0 a16 14 0 1 0 -32 0`, { t, dur: 0.2, width: 4, fill: LAV, sfx: false });
      K.path(`M${gx - 12} ${y + 8} L${gx - 36} ${y + 34} M${gx} ${y + 14} L${gx} ${y + 40} M${gx + 12} ${y + 8} L${gx + 36} ${y + 34}`, { t: t + 0.2, dur: 0.3, width: 4, sfx: false });
      [-36, 0, 36].forEach(dx => K.path(`M${gx + dx - 12} ${y + 40} L${gx + dx + 12} ${y + 40}`, { t: t + 0.4, dur: 0.1, width: 10, color: '#D8BE86', sfx: false })); },
    (y, t) => { K.path(`M${gx - 44} ${y} L${gx + 44} ${y}`, { t, dur: 0.3, width: 4, sfx: false });
      K.path(`M${gx - 30} ${y - 18} L${gx + 30} ${y - 18} L${gx + 30} ${y + 18} L${gx - 30} ${y + 18} Z`, { t: t + 0.2, dur: 0.3, width: 3, color: '#C9A867', fill: CREAM, hl: true, sfx: false }); },
    (y, t) => K.path(`M${gx - 22} ${y} a22 18 0 1 0 44 0 a22 18 0 1 0 -44 0 M${gx - 22} ${y} l -14 -8 M${gx + 22} ${y} l 14 -6 M${gx} ${y - 18} l 4 -14 M${gx - 6} ${y + 18} l -4 14 M${gx + 14} ${y + 14} l 10 10`, { t, dur: 0.5, width: 4, fill: '#E8C9C4', sfx: false }),
    (y, t) => { [-30, 0, 30].forEach((dx, i) => K.path(`M${gx + dx - 14} ${y - 6} L${gx + dx + 14} ${y - 6} L${gx + dx + 14} ${y + 22} L${gx + dx - 14} ${y + 22} Z M${gx + dx - 6} ${y - 6} l -3 -14 M${gx + dx + 6} ${y - 6} l 3 -14`, { t: t + i * 0.1, dur: 0.3, width: 3, sfx: false })); },
  ];
  card(K.S[5], c(5, 7), 2, 90);
  K.page(K.S[5], c(5, 7) - 0.1, () => {
    K.heading('Glia: five types', c(5, 0));
    [['astrocyte · mops up K⁺ + transmitter · BBB', w(5, 1, 'Astrocytes')], ['oligodendrocyte · myelin in the CNS', w(5, 2, 'Oligodendrocytes')], ['Schwann cell · myelin in the PNS', w(5, 3, 'Schwann cells')],
      ['microglia · immune cells', w(5, 4, 'Microglia')], ['ependymal · line the ventricles · CSF', w(5, 5, 'ependymal')]].forEach(([s, t], i) => {
      const y = 240 + i * 112; gliaDoodle[i](y + 30, t); K.txt(X + 140, y, s, { t, size: 52 }); });
    K.mnemonic(X, 840, ['Some', 'Old', 'Men', 'Eat', 'Apples'], ['Some', 'Old', 'Men', 'Eat', 'Apples'].map(s => w(5, 6, s)), { size: 76 });
  });
  card(c(5, 7), next(5), 2, 120);
  K.page(c(5, 7), next(5), () => {
    K.heading('The two myelin makers', c(5, 7));
    const t1 = w(5, 7, 'octopus'), t2 = w(5, 7, 'single');
    K.compare(X, 250, { title: 'Oligodendrocyte', t: t1 - 0.4, items: [['CNS (brain, cord)', t1 - 0.2], ['many axons · "octopus"', t1 + 0.3], ['disease: Part 3', t1 + 0.6]] },
      { title: 'Schwann cell', t: t2 - 0.4, items: [['PNS (nerves)', t2 - 0.2], ['one segment of one axon', t2 + 0.3], ['disease: Part 3', t2 + 0.6]] }, { w: 480, size: 48, titleSize: 60 });
    octopus(X + 230, 680, 0.9, t1 + 0.5);
    K.path(`M${X + 600} 740 L${X + 1000} 736`, { t: t2 + 0.4, dur: 0.4, width: 6, sfx: false });
    K.path(`M${X + 690} 690 L${X + 910} 690 L${X + 910} 786 L${X + 690} 786 Z`, { t: t2 + 0.7, dur: 0.4, width: 3, color: '#C9A867', fill: CREAM, hl: true, sfx: false });
    K.path(`M${X + 780} 690 a20 16 0 1 1 40 0`, { t: t2 + 0.9, dur: 0.2, width: 3, fill: LAV, sfx: false });
    K.txt(X + 330, 600, 'octopus', { t: t1 + 0.8, size: 48, color: SOFT }); K.txt(X + 740, 820, 'single', { t: t2 + 0.9, size: 48, color: SOFT });
  });

  // ===== VO06 exam trap 1 [Notebook] (cross-sections in the left column) =====
  K.theoOut(K.S[6] - 0.3, next(6));
  K.trap({ t0: K.S[6], t1: next(6), wrong: 'unmyelinated = no Schwann cell', wrongT: w(6, 0, 'Unmyelinated means'), right: ['unmyelinated = several axons in', 'ONE Schwann cell, no wrapping'], rightT: w(6, 1, 'still sit'),
    why: [['every peripheral axon has a Schwann cell', w(6, 2, 'every peripheral')], ['only some get myelin', w(6, 2, 'Only some')]] });
  K.page(K.S[6], next(6), () => {
    xsUnmy(420, 300, w(6, 1, 'Several thin'));
    K.txt(420, 450, 'unmyelinated: 4 axons, 1 cell', { t: w(6, 1, 'Several thin') + 0.6, size: 46, align: 'center' });
    xsMy(420, 720, w(6, 2, 'Only some'));
    K.txt(420, 860, 'myelinated: 1 axon, many wraps', { t: w(6, 2, 'Only some') + 0.6, size: 46, align: 'center' });
  });

  // ===== VO07 checkpoint 1 =====
  const tOct = w(7, 3, 'the octopus');
  card(K.S[7], tOct - 0.4, 2, 30);
  K.theoOut(tOct - 0.3, next(7));
  MCQ(7, 'Checkpoint 1', ['Autoimmune attack on optic nerve +', 'spinal cord myelin. Which cell?'], [['A', 'Schwann cell'], ['B', 'oligodendrocyte'], ['C', 'astrocyte'], ['D', 'microglia']], 1,
    [['optic nerve + cord = CNS → oligodendrocyte', w(7, 3, 'central nervous')], ['= multiple sclerosis (Part 3)', w(7, 3, 'multiple sclerosis')]]);
  K.page(K.S[7], next(7), () => { octopus(420, 380, 1.3, tOct); K.txt(420, 720, 'the octopus', { t: tOct + 0.5, size: 60, font: 'k', align: 'center' }); });

  // ===== VO08 Part 2: local circuit currents [Cinema, 3D A in four synced pieces] =====
  const tP = c(8, 2), tL = c(8, 3), tF = c(8, 4);
  F3(K.S[8], tP, 1, 0, 4.5); F3(tP, tL, 1, 5.5, 9); F3(tL, tF, 1, 9, 12.5); const fA = F3(tF, next(8), 1, 12.5, 25, { max: 1.6 });
  K.cine(K.S[8], next(8), () => {
    const gone = fA(13.8);
    K.txt(120, 860, 'How the impulse [travels]', { t: K.S[8] + 0.3, size: 92, font: 'k', out: tP });
    K.txt(120, 70, 'Part 2', { t: K.S[8] + 0.1, size: 46, color: YEL, silent: true });
    K.txt(120, 170, 'one patch fires…', { t: w(8, 1, 'one patch'), size: 58, out: tL });
    K.txt(120, 250, 'how does the next one know?', { t: w(8, 1, 'next patch'), size: 58, out: tL });
    wcirc(945, 535, 250, 160, tP + 0.2).tout = gone;
    [[947, 490, '+ + +', w(8, 2, 'inside is positive')], [947, 320, '− − −', w(8, 2, 'inside is positive') + 0.3],
      [1390, 490, '− −', w(8, 2, 'still negative')], [1390, 320, '+ +', w(8, 2, 'still negative') + 0.3]].forEach(([x, y, s, t]) => { sign(x, y, s, t).tout = gone; });
    lab(120, 640, 'active patch: inside +', 700, 540, tP + 0.4, { out: gone });
    lab(120, 740, 'just ahead: still −', 1330, 600, w(8, 2, 'still negative') + 0.2, { out: gone });
    K.txt(120, 170, 'forward inside → out ahead → back outside', { t: tL, size: 52 });
    lab(120, 860, 'local circuit current', 1068, 280, w(8, 3, 'local circuit'), { size: 70 });
    K.txt(120, 250, 'next patch → threshold → [fires]', { t: w(8, 4, 'threshold'), size: 62 });
  });

  // ===== VO09 the leaky hose: λ and τ [Notebook] =====
  card3(K.S[9], c(9, 6), 1, 9);
  K.page(K.S[9], c(9, 3) - 0.1, () => {
    K.heading('The leaky hose', c(9, 0)); K.txt(X + 560, 130, '(analogy)', { t: w(9, 0, 'analogy'), size: 46, color: SOFT });
    hose(X + 20, 260, 980, w(9, 1, 'leaky garden hose'), { holesT: w(9, 1, 'leaks out') });
    K.txt(X + 20, 410, 'holes = [membrane resistance] (rm)', { t: w(9, 2, 'holes are'), size: 50 });
    K.txt(X + 20, 480, 'stretchy wall = [capacitance] (cm)', { t: w(9, 2, 'stretchy wall'), size: 50 });
    K.circle(X + 540, 295, 130, 70, w(9, 1, 'stretchy'), {});
    cable(X + 30, 640, { lines: w(9, 2, 'holes are') - 0.2, rm: w(9, 2, 'membrane resistance'), cm: w(9, 2, 'membrane capacitance'), labels: [w(9, 2, 'membrane resistance') + 0.4, w(9, 2, 'membrane capacitance') + 0.4, w(9, 2, 'charge up')] }, { u: 245, h: 170 });
    K.txt(X + 640, 880, 'wall charges before V changes', { t: w(9, 2, 'charge up'), size: 44, color: SOFT });
  });
  K.page(c(9, 3), c(9, 6) - 0.1, () => {
    K.heading('Two numbers', c(9, 3));
    const g = (x0, t, kind) => { const y0 = 260, y1 = 580, w0 = 420;
      K.path(`M${x0} ${y0} L${x0} ${y1} L${x0 + w0} ${y1}`, { t, dur: 0.5, width: 5 });
      K.txt(x0 - 40, y0 - 30, 'V', { t: t + 0.2, size: 44, color: SOFT, silent: true });
      K.txt(x0 + w0 - 170, y1 + 10, kind === 'd' ? 'distance →' : 'time →', { t: t + 0.2, size: 42, color: SOFT, silent: true });
      let d = ''; for (let i = 0; i <= 40; i++) { const x = i / 40 * w0, v = kind === 'd' ? Math.exp(-x / (0.3 * w0)) : 1 - Math.exp(-x / (0.25 * w0));
        d += `${i ? 'L' : 'M'}${(x0 + x).toFixed(1)} ${(y1 - v * 290).toFixed(1)} `; }
      return d; };
    const tl = w(9, 3, 'length constant'), tt = w(9, 4, 'time constant');
    const dD = g(X + 40, tl - 0.3, 'd'); K.path(dD, { t: w(9, 3, 'passive voltage'), dur: 1.0, width: 7, sfx: false });
    const yl = 580 - 0.37 * 290, xl = X + 40 + 0.3 * 420; K.path(`M${X + 40} ${yl} L${xl} ${yl} L${xl} 580`, { t: w(9, 3, 'thirty-seven'), dur: 0.6, width: 4, dash: '10 10' });
    K.txt(X - 50, yl - 24, '37 %', { t: w(9, 3, 'thirty-seven'), size: 40, silent: true }); K.txt(xl - 14, 600, 'λ', { t: w(9, 3, 'thirty-seven') + 0.3, size: 54, font: 'k' });
    K.txt(X + 20, 660, 'λ = length constant', { t: tl, size: 52, font: 'k' }); K.txt(X + 20, 730, '↑ with high rm, low ri', { t: w(9, 3, 'Fewer leaks'), size: 46 });
    const dT = g(X + 580, tt - 0.3, 't'); K.path(dT, { t: w(9, 4, 'reach sixty-three'), dur: 1.0, width: 7, sfx: false });
    const yt = 580 - 0.63 * 290, xt = X + 580 + 0.25 * 420; K.path(`M${X + 580} ${yt} L${xt} ${yt} L${xt} 580`, { t: w(9, 4, 'sixty-three') + 0.4, dur: 0.6, width: 4, dash: '10 10' });
    K.txt(X + 492, yt - 24, '63 %', { t: w(9, 4, 'sixty-three') + 0.4, size: 40, silent: true }); K.txt(xt - 12, 600, 'τ', { t: w(9, 4, 'sixty-three') + 0.7, size: 54, font: 'k' });
    K.txt(X + 560, 660, 'τ = time constant', { t: tt, size: 52, font: 'k' }); K.txt(X + 560, 730, 'τ = rm × cm', { t: w(9, 4, 'less stretchy'), size: 46 }); K.txt(X + 560, 790, 'stiffer wall → shorter τ', { t: w(9, 4, 'less stretchy') + 0.3, size: 46 });
    K.txt(X + 20, 870, 'fastest: [long λ] + [short τ]', { t: w(9, 5, 'Conduction is fastest'), size: 62, font: 'k' });
    K.txt(X + 20, 965, 'myelin does both →', { t: w(9, 5, 'Myelin does both'), size: 52, color: SOFT });
  });
  K.tipPage(c(9, 6), next(9), { title: 'EXAM TIP', h: 440, lines: [['Conduction velocity ↑ with', w(9, 6, 'conduction velocity')], ['a longer length constant (λ)', w(9, 6, 'longer length'), { indent: 30 }],
    ['and a shorter time constant (τ)', w(9, 6, 'shorter time'), { indent: 30 }]] });

  // ===== VO10 diameter, and the one-way street [Cinema 3D B → Notebook] =====
  const fB = F3(K.S[10], c(10, 3), 2, 0, 15);
  K.cine(K.S[10], c(10, 3) - 0.1, () => {
    K.txt(120, 860, 'Double the [diameter]?', { t: K.S[10] + 0.3, size: 92, font: 'k', out: c(10, 2) });
    lab(120, 150, 'thick (×2 Ø)', 740, 290, Math.max(w(10, 0, 'double'), fB(3)));
    lab(120, 740, 'thin (original)', 640, 640, fB(4.8));
    K.txt(120, 50, 'wider → ri ↓ → λ ↑ → faster', { t: w(10, 1, 'less internal'), size: 58 });
    K.txt(120, 860, '×2 width → ≈ [×1.4 speed] (√d)', { t: w(10, 2, 'square root'), size: 80, font: 'k' });
  });
  card3(c(10, 3), next(10), 2, 10);
  K.page(c(10, 3), next(10), () => {
    const tS = w(10, 3, 'squid');
    K.path(`M${X + 40} 260 C${X + 120} 190 ${X + 330} 190 ${X + 420} 240 L${X + 470} 270 L${X + 420} 300 C${X + 330} 350 ${X + 120} 350 ${X + 40} 280 Z`, { t: tS, dur: 0.8, width: 5, fill: '#F6DCCB' });
    [0, 1, 2, 3].forEach(i => K.path(`M${X + 45} ${262 + i * 6} C${X - 20} ${250 + i * 14} ${X - 50} ${240 + i * 30} ${X - 30} ${230 + i * 40}`, { t: tS + 0.5 + i * 0.1, dur: 0.3, width: 4, sfx: false }));
    K.path(`M${X + 90} 290 L${X + 400} 286`, { t: w(10, 3, 'giant axon'), dur: 0.5, width: 12, color: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.txt(X + 540, 190, 'squid giant axon', { t: w(10, 3, 'giant axon'), size: 54, font: 'k' });
    K.txt(X + 540, 270, 'Ø ≈ 0.5 mm', { t: w(10, 3, 'half a'), size: 54 });
    K.txt(X + 540, 350, 'no room in your cord → [myelin]', { t: w(10, 3, 'no room'), size: 50 });
    const y = 560, t4 = w(10, 4, 'refractory');
    K.path(`M${X} ${y} L${X + 1000} ${y - 3} M${X} ${y + 70} L${X + 1000} ${y + 67}`, { t: c(10, 4), dur: 0.6, width: 5 });
    K.path(`M${X + 620} ${y + 35} l 1 0`, { t: c(10, 4) + 0.3, dur: 0.2, width: 66, color: YEL, hl: true, sfx: false });
    K.path(`M${X + 420} ${y + 6} L${X + 580} ${y + 6} L${X + 580} ${y + 64} L${X + 420} ${y + 64} Z`, { t: t4, dur: 0.4, width: 3, color: SOFT, fill: '#E6DDCF', sfx: false });
    K.arrow(X + 680, y + 35, X + 880, y + 35, c(10, 4) + 0.5, { bend: 0, width: 7 });
    K.txt(X + 380, y + 90, 'behind: refractory, can\'t fire', { t: t4 + 0.2, size: 46 });
    const y2 = 850, tm = w(10, 5, 'Stimulate');
    K.path(`M${X} ${y2} L${X + 1000} ${y2 - 3} M${X} ${y2 + 70} L${X + 1000} ${y2 + 67}`, { t: tm, dur: 0.6, width: 5 });
    K.path(`M${X + 500} ${y2 - 110} l -20 40 l 30 0 l -20 50`, { t: tm + 0.2, dur: 0.3, width: 6, color: RED, sfx: false });
    K.arrow(X + 450, y2 + 35, X + 200, y2 + 35, w(10, 5, 'both ways'), { bend: 0, width: 7 }); K.arrow(X + 550, y2 + 35, X + 800, y2 + 35, w(10, 5, 'both ways'), { bend: 0, width: 7, sfx: false });
    K.txt(X + 560, y2 - 100, 'lab: both ways', { t: w(10, 5, 'both ways') + 0.2, size: 48 });
    K.txt(X, y2 + 100, 'body: starts at one end → one way', { t: w(10, 5, 'In the body'), size: 52, font: 'k' });
  });

  // ===== VO11 exam trap 2 =====
  card(K.S[11], next(11), 1, 80);
  K.trap({ t0: K.S[11], t1: next(11), wrong: 'axons can only conduct one way', wrongT: w(11, 0, 'Axons can only'), right: ['the axon conducts both ways', 'one-way in the body = refractory', 'patch + start point + synapse'], rightT: w(11, 1, 'either way') });

  // ===== VO12 checkpoint 2 =====
  const tC12 = w(12, 3, "It's C");
  card3(K.S[12], tC12 - 0.4, 2, 9);
  K.theoOut(tC12 - 0.3, next(12));
  MCQ(12, 'Checkpoint 2', ['Which change makes a bare axon', 'conduct faster?'], [['A', 'more leak channels'], ['B', 'a smaller diameter'], ['C', 'lower internal resistance'], ['D', 'higher membrane capacitance']], 2,
    [['ri ↓ → longer λ', w(12, 3, 'Lower internal')], ['leaks + small Ø shorten λ · C ↑ slows charging', w(12, 3, 'More leaks')]]);
  K.page(K.S[12], next(12), () => { const cb = cable(160, 420, { lines: tC12, rm: tC12 + 0.3, cm: tC12 + 0.5 }, { n: 2, u: 250, h: 150, s: 0.8, bare: true });
    K.cross(cb.xs[0] + 125, cb.yI, w(12, 3, 'Lower internal') + 0.3); K.txt(cb.xs[0] + 60, cb.yI + 50, 'ri ↓', { t: w(12, 3, 'Lower internal') + 0.5, size: 64, font: 'k' });
    K.txt(160, 300, 'λ = √(rm / ri)', { t: tC12 + 0.6, size: 56, font: 'k' }); });

  // ===== VO13 Part 3: why myelin makes it fast [Cinema 3D C → Notebook → Cinema 3D C] =====
  const fC = F3(K.S[13], c(13, 2), 3, 0, 8.6);
  K.cine(K.S[13], c(13, 2) - 0.1, () => {
    K.cineTitle(K.S[13] + 0.1, 'Myelin & [saltatory] conduction', { part: 'Part 3', size: 84 });
    lab(120, 200, 'myelin = membrane\nwrapped many times', 1300, 420, Math.max(w(13, 1, 'Myelin is'), fC(3)));
    K.txt(120, 420, 'like tape round the hose (analogy)', { t: w(13, 1, 'Like tape'), size: 50 });
    K.txt(1860, 1000, 'not to scale: internode ≈ 1 mm · node ≈ 1 µm', { t: K.S[13] + 1, size: 38, align: 'right', silent: true });
  });
  card3(c(13, 2), c(13, 4), 3, 6);
  K.page(c(13, 2), c(13, 4) - 0.1, () => {
    const t0 = c(13, 2);
    K.heading('Myelin = insulation', t0);
    hose(X + 20, 250, 620, t0 + 0.2, { holes: false, tape: t0 + 0.6, h: 56 }); K.txt(X + 700, 250, '(analogy)', { t: t0 + 0.6, size: 44, color: SOFT });
    cable(X + 30, 480, { lines: t0 + 0.3, rm: t0 + 0.5, cm: t0 + 0.6, myelin: t0 + 1.0, labels: [w(13, 2, 'raises membrane'), w(13, 3, 'lowers capacitance')] }, { u: 245, h: 160, ml: true });
    K.txt(X, 740, '↑ rm → less leak → [↑ λ]', { t: w(13, 2, 'Far fewer'), size: 56, font: 'k' });
    K.txt(X, 840, '↓ cm → less charge → [faster charging]', { t: w(13, 3, 'Less charge'), size: 56, font: 'k' });
    K.txt(X + 20, 920, '(thicker insulator → lower capacitance)', { t: w(13, 3, 'insulator is thicker'), size: 44, color: SOFT });
  });
  const fC2 = F3(c(13, 4), next(13), 3, 8.6, 15);
  K.cine(c(13, 4), next(13), () => {
    lab(120, 180, 'node of Ranvier', 1130, 340, Math.max(w(13, 4, 'nodes of Ranvier'), fC2(10)), { size: 64 });
    lab(120, 640, 'Na⁺ channels packed here', 1150, 505, w(13, 4, 'sodium channels are packed'));
    K.txt(120, 760, 'almost none under the myelin', { t: w(13, 4, 'almost none'), size: 54 });
    K.txt(1860, 1000, 'not to scale: internode ≈ 1 mm · node ≈ 1 µm', { t: c(13, 4) + 0.3, size: 38, align: 'right', silent: true });
  });

  // ===== VO14 saltatory conduction [Cinema 3D D → Notebook] =====
  const fD = F3(K.S[14], c(14, 2), 4, 0, 11);
  K.cine(K.S[14], c(14, 2) - 0.1, () => {
    K.txt(120, 90, 'AP regenerated only at the [nodes]', { t: w(14, 0, 'regenerated only'), size: 60 });
    K.txt(120, 640, 'current runs fast under the myelin', { t: w(14, 0, 'Current flows'), size: 54 });
    K.txt(120, 720, 'next node → threshold → fresh AP', { t: w(14, 0, 'At the next node'), size: 54 });
    const NX = [414, 767, 1097, 1421, 1752];
    NX.slice(0, 4).forEach((x, i) => K.path(`M${x + 10} 400 Q${(x + NX[i + 1]) / 2} 290 ${NX[i + 1] - 10} 400`, { t: fD(1.2 + 2 * i), dur: 1.2, width: 5, color: '#FFFFFF', dash: '14 12', sfx: false }));
    K.cineTitle(w(14, 1, 'Saltare') - 0.3, '[Saltatory] conduction', { y: 860 });
    K.txt(1100, 900, 'saltare = to jump', { t: w(14, 1, 'Saltare'), size: 56 });
  });
  const fR = F3(c(14, 2), c(14, 3), 4, 11, 20);
  K.cine(c(14, 2), c(14, 3) - 0.1, () => {
    K.txt(120, 150, 'myelinated', { t: fR(11.5), size: 60, font: 'k' });
    K.txt(120, 720, 'bare · same diameter', { t: fR(11.5), size: 60, font: 'k' });
    K.txt(120, 860, 'up to [5–50×] faster', { t: w(14, 2, 'fifty times'), size: 92, font: 'k' });
  });
  card3(c(14, 3), c(14, 4), 4, 3);
  K.page(c(14, 3), c(14, 4) - 0.1, () => {
    const t0 = c(14, 3);
    K.heading('…and cheaper', t0);
    cable(X + 30, 300, { lines: t0 + 0.2, myelin: t0 + 0.5, na: t0 + 0.9 }, { u: 245, h: 120, s: 0.85, bare: true });
    [1, 2, 3].forEach((i, k) => { const nx = X + 30 + i * 245; K.path(`M${nx - 28} 520 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0`, { t: w(14, 3, 'only cross') + k * 0.2, dur: 0.3, width: 4, color: '#B8862B', fill: YEL, sfx: false });
      K.txt(nx, 494, '¢', { t: w(14, 3, 'only cross') + k * 0.2 + 0.2, size: 40, font: 'k', align: 'center', silent: true }); });
    K.txt(X, 640, 'ions cross only at the nodes', { t: w(14, 3, 'only cross'), size: 56 });
    K.txt(X, 730, '→ less pump work = [less ATP]', { t: w(14, 3, 'far less'), size: 60, font: 'k' });
  });
  K.tipPage(c(14, 4), next(14), { title: 'EXAM TIP', h: 560, lines: [['myelin: ↑ membrane resistance,', w(14, 4, 'increases membrane'), { size: 50 }], ['↓ membrane capacitance', w(14, 4, 'decreases membrane'), { size: 50 }],
    ['→ current spreads further + faster', w(14, 4, 'spreads further'), { size: 50 }], ['→ AP regenerated only at', w(14, 4, 'regenerated only'), { size: 50 }], ['the nodes of Ranvier', w(14, 4, 'nodes of Ranvier'), { size: 50, indent: 40 }]] });

  // ===== VO15 case file: strip the myelin [Notebook → Cinema 3D E → Case file] =====
  const tNN = w(15, 1, 'The next node');
  card3(K.S[15], tNN, 5, 3);
  K.page(K.S[15], tNN - 0.1, () => {
    K.heading('Strip the myelin', K.S[15] + 0.1);
    cable(X + 30, 420, { lines: K.S[15] + 0.3, rm: K.S[15] + 0.4, cm: K.S[15] + 0.5, myelin: K.S[15] + 0.7, na: K.S[15] + 1, strip: w(15, 0, 'strip'), leak: w(15, 1, 'leaks out') }, { u: 245, h: 170, stripped: [1, 2], bare: true });
    K.txt(X, 720, 'current [leaks out] through the bare stretch', { t: w(15, 1, 'leaks out'), size: 54 });
  });
  const fE = F3(tNN, c(15, 2), 5, 5.5, 18, { max: 1.6 });
  K.cine(tNN, c(15, 2) - 0.1, () => {
    lab(120, 160, 'myelin stripped', 1197, 420, tNN + 0.2);
    lab(120, 640, 'node fires late', 1414, 470, Math.max(w(15, 1, 'threshold late'), fE(9.5)), { out: fE(13) });
    K.txt(120, 260, 'conduction [slows]', { t: w(15, 1, 'Conduction slows'), size: 58 });
    lab(120, 740, 'never fires = conduction block', 1420, 470, Math.max(w(15, 1, 'never fires'), fE(15.6)));
    K.txt(120, 860, 'leak → slow → [block]', { t: w(15, 1, "That's conduction block"), size: 92, font: 'k' });
  });
  K.casePage(c(15, 2), next(15), () => {
    K.caseCard(100, 90, 820, 600, { title: 'Multiple sclerosis', t: c(15, 2), lines: [
      ['CNS · oligodendrocyte myelin', w(15, 2, 'central myelin')], ['optic nerve → blurred vision', w(15, 2, 'optic nerve')], ['cord → weakness, numbness', w(15, 2, 'Patches in the cord')],
      ['heat worsens it (Uhthoff)', w(15, 2, 'Heat'), { color: RED }], ['→ block more likely', w(15, 2, 'more likely')]] });
    K.caseCard(1000, 90, 820, 600, { title: 'Guillain-Barré', t: c(15, 3), rot: 1.2, lines: [
      ['PNS · Schwann cell myelin', w(15, 3, 'peripheral myelin')], ['weeks after an infection', w(15, 3, 'few weeks')], ['ascending weakness', w(15, 3, 'climbs')],
      ['reflexes vanish (areflexia)', w(15, 3, 'reflexes vanish')], ['breathing muscles → emergency', w(15, 3, 'breathing'), { color: RED }]] });
    K.table(340, 760, [{ cells: ['', 'Oligodendrocyte', 'Schwann cell'], t: w(15, 4, 'Same mechanism') - 0.6 }, { cells: ['disease', 'MS', 'Guillain-Barré'], t: w(15, 4, 'two addresses') }], { cols: [240, 520, 520], rowH: 90, size: 50 });
    K.highlight(600, 900, 120, w(15, 4, 'two addresses') + 0.5, 30); K.highlight(1120, 900, 300, w(15, 4, 'two addresses') + 0.7, 30);
  });

  // ===== VO16 exam trap 3 =====
  card3(K.S[16], next(16), 3, 12);
  K.trap({ t0: K.S[16], t1: next(16), wrong: 'myelin increases capacitance', wrongT: w(16, 0, 'Myelin speeds'), right: 'myelin: ↓ C  ·  ↑ R', rightT: w(16, 1, 'Myelin decreases'),
    why: [['less charge needed · less leak', w(16, 1, 'Less charge')]] });
  K.page(K.S[16], next(16), () => { const t = w(16, 1, 'Write both');
    K.arrow(X + 700, 800, X + 700, 960, t, { bend: 0, width: 22, color: YEL, head: 46, sfx: false }); K.txt(X + 760, 840, 'C', { t, size: 90, font: 'k' });
    K.arrow(X + 900, 960, X + 900, 800, t + 0.3, { bend: 0, width: 22, color: YEL, head: 46, sfx: false }); K.txt(X + 960, 840, 'R', { t: t + 0.3, size: 90, font: 'k' }); });

  // ===== VO17 checkpoint 3 =====
  card3(K.S[17], next(17), 5, 18, { speed: 0.001 });
  MCQ(17, 'Checkpoint 3', ['In a demyelinated segment, why can', 'conduction fail completely?'], [['A', 'too many Na⁺ channels under the old myelin'], ['B', 'current leaks → next node misses threshold'], ['C', 'the length constant gets longer'], ['D', 'the K⁺ pump stops']], 1,
    [['no insulation → current escapes · λ shorter', w(17, 3, 'Without insulation')], ['few Na⁺ channels in the bare stretch', w(17, 3, 'few sodium')]], { optSize: 46 });

  // ===== VO18 viva [Notebook] =====
  K.theoOut(K.S[18] - 0.3, next(18));
  K.page(K.S[18], next(18), () => {
    const t0 = K.S[18], p = K.pause(18);
    K.theo('think', 90, 1060 - 520 * 1.45 - 20, 520 * 1.45, { t: t0 + 0.1 });
    K.txt(860, 70, 'VIVA', { t: t0 + 0.2, size: 60, font: 'k', color: RED });
    K.txt(1070, 88, 'answer out loud', { t: t0 + 0.6, size: 44, color: SOFT });
    K.box(860, 170, 960, 190, c(18, 1) - 0.2, { fill: '#FFFDF7' });
    K.txt(900, 195, 'Why does myelination increase', { t: c(18, 1), size: 58, font: 'k' });
    K.txt(900, 270, 'conduction velocity?', { t: w(18, 1, 'conduction velocity'), size: 58, font: 'k', silent: true });
    if (p) [5, 4, 3, 2, 1].forEach((n, i) => { K.txt(1700, 560, String(n), { t: p.t0 + i, size: 200, font: 'k', pop: true, out: p.t0 + i + 0.8, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    K.txt(860, 420, 'marking points', { t: w(18, 3, 'Three marking'), size: 46, color: SOFT });
    [['① ↑ rm → less leak → ↑ λ', 'Higher membrane'], ['② ↓ cm → faster charging', 'Lower capacitance'], ['③ Na⁺ at nodes → saltatory, less ATP', 'Sodium channels sit']]
      .forEach(([s, cue], i) => { const t = w(18, 3, cue); K.tick(880, 540 + i * 120, t); K.txt(950, 500 + i * 120, s, { t: t + 0.1, size: 54 }); });
    K.txt(1820, 990, 'viva mode in the app', { t: w(18, 3, 'saves energy'), size: 40, color: SOFT, align: 'right' });
  });

  // ===== VO19 Part 4: fibre types [Cinema → Notebook table] =====
  FL(K.S[19], c(19, 2), 5);
  K.cine(K.S[19], c(19, 2) - 0.1, () => {
    K.cineTitle(K.S[19] + 0.1, 'Nerve fibre [types]', { part: 'Part 4' });
    K.txt(120, 200, 'a nerve = a bundle of fibres', { t: w(19, 1, 'bundle'), size: 60 });
    K.txt(120, 300, 'bigger + myelinated = [faster]', { t: w(19, 1, 'Bigger'), size: 64 });
  });
  const ROWS = [['Aα', 'yes', '12–20', '70–120', 'position sense · somatic motor', 'Ia spindle · Ib GTO'], ['Aβ', 'yes', '5–12', '30–70', 'touch · pressure', 'II'], ['Aγ', 'yes', '3–6', '15–30', 'motor to spindles', '–'],
    ['Aδ', 'yes', '2–5', '12–30', 'fast pain · cold', 'III'], ['B', 'thin', '< 3', '3–15', 'preganglionic autonomic', '–'], ['C', 'no', '0.4–1.2', '0.5–2', 'slow pain · warmth · postgangl.', 'IV']];
  const TX = 110, TY = 170, COLS = [130, 150, 190, 200, 620], RH = 96;
  K.theoOut(c(19, 2) - 0.3, c(19, 9)); K.theoOut(K.S[20] - 0.3, next(20));
  K.page(c(19, 2), c(19, 9) - 0.1, () => {
    K.txt(TX, 50, 'Erlanger & Gasser: A → C = fastest → slowest', { t: c(19, 2), size: 60, font: 'k' });
    const rt = [w(19, 3, 'A alpha. The'), c(19, 4), c(19, 5), c(19, 6), c(19, 7), c(19, 8)];
    K.table(TX, TY, [{ cells: ['fibre', 'myelin', 'Ø µm', 'm/s', 'job'], t: c(19, 2) + 0.5 }].concat(ROWS.map((r, i) => ({ cells: r.slice(0, 5), t: rt[i] }))), { cols: COLS, rowH: RH, size: 46 });
    K.txt(TX, 870, 'it follows the [alphabet]', { t: w(19, 2, 'alphabet'), size: 54 });
    K.txt(1440, TY + 4 * RH + 14, '← 1st pain (toe)', { t: w(19, 6, 'first pain'), size: 50 });
    K.txt(1440, TY + 6 * RH + 14, '← 2nd pain', { t: w(19, 8, 'second pain'), size: 50 });
    K.highlight(TX + 280, TY + 6 * RH + 44, 130, w(19, 8, 'No myelin'), 34);
  });
  card(c(19, 9), next(19), 5, 40);
  K.page(c(19, 9), next(19), () => {
    K.heading('Jobs: memory trick', c(19, 9));
    K.mnemonic(X, 240, ['Action', 'Brush', 'Gauge', 'Dagger', 'Before', 'Crawl'], ['Action', 'Brush', 'Gauge', 'Dagger', 'Before', 'Crawl'].map(s => w(19, 9, s)), { size: 76, wrap: 1760 });
    [['Aα · action + position', 'Action and position'], ['Aβ · a brush of touch', 'brush of touch'], ['Aγ · gauging the spindle', 'Gauging'], ['Aδ · a dagger of pain', 'dagger of pain'], ['B · before the ganglion', 'Before the ganglion'], ['C · the crawling ache', 'crawling ache']]
      .forEach(([s, cue], i) => K.txt(X + (i % 2) * 520, 480 + Math.floor(i / 2) * 100, s, { t: w(19, 9, cue), size: 52 }));
    K.txt(X, 840, 'toe: sharp = [Aδ] · ache = [C]', { t: w(19, 9, 'crawling ache') + 0.6, size: 60, font: 'k' });
  });

  // ===== VO20 the number system [Notebook table + Lloyd–Hunt column] =====
  K.page(K.S[20], next(20), () => {
    const t0 = K.S[20] + 0.1;
    K.txt(TX, 50, 'Lloyd–Hunt: numbers, sensory only', { t: w(20, 0, 'Roman numerals'), size: 60, font: 'k' });
    K.table(TX, TY, [{ cells: ['fibre', 'myelin', 'Ø µm', 'm/s', 'job'], t: t0 }].concat(ROWS.map(r => ({ cells: r.slice(0, 5), t: t0 + 0.1 }))), { cols: COLS, rowH: RH, size: 46 });
    const lx = TX + COLS.reduce((a, b) => a + b, 0), lt = [w(20, 1, 'One a'), w(20, 2, 'Two is'), null, w(20, 2, 'Three is'), null, w(20, 2, 'Four is')];
    K.txt(lx + 14, TY + 14, 'Lloyd–Hunt', { t: w(20, 0, 'Lloyd and Hunt'), size: 42, font: 'k' });
    K.highlight(lx + 10, TY + 50, 220, w(20, 0, 'Lloyd and Hunt') + 0.3, 30);
    K.path(`M${lx} ${TY + RH} L${lx + 330} ${TY + RH - 2}`, { t: w(20, 0, 'Lloyd and Hunt'), dur: 0.3, width: 5, sfx: false });
    ROWS.forEach((r, i) => { const t = lt[i] ?? w(20, 2, 'Four is') + 0.4; K.txt(lx + 14, TY + (i + 1) * RH + 14, r[5], { t, size: 46, font: i === 0 ? 'c' : 'k', color: lt[i] ? INK : SOFT });
      K.path(`M${lx} ${TY + (i + 2) * RH} L${lx + 330} ${TY + (i + 2) * RH + 2}`, { t, dur: 0.3, width: 3, color: '#9a938a', sfx: false }); });
    stk(TX + 20, 880, 1100, 110, w(20, 3, 'letters for any'), 'letters = all fibres · numbers = sensory only', { size: 52, ding: true });
    K.txt(1260, 900, 'I fastest → IV slowest', { t: w(20, 3, 'One is the fastest'), size: 50 });
  });

  // ===== VO21 what blocks which fibre first [Cinema → Notebook → Cinema] =====
  FL(K.S[21], c(21, 2), 4);
  K.cine(K.S[21], c(21, 2) - 0.1, () => {
    K.cineTitle(K.S[21] + 0.1, 'Which fibres fail [first]?', { part: 'Exam favourite' });
    K.txt(120, 180, 'foot "asleep" = pressure', { t: w(21, 1, 'falls asleep'), size: 60 });
    K.txt(120, 280, 'PRESSURE → [A fibres] first', { t: w(21, 1, 'biggest fibres'), size: 62, font: 'k' });
    K.txt(120, 390, 'position + touch go · pain holds on', { t: w(21, 1, 'Position sense'), size: 54 });
  });
  card(c(21, 2), w(21, 5, 'Clinics'), 4, 60);
  K.page(c(21, 2), c(21, 5) - 0.1, () => {
    K.heading('What fails first?', c(21, 2));
    const row = (y, a, b, t, tb) => { K.txt(X, y, a, { t, size: 58, font: 'k' }); K.arrow(X + 470, y + 36, X + 580, y + 36, t + 0.2, { bend: 0, width: 6, sfx: false }); K.txt(X + 610, y, b, { t: tb ?? t + 0.3, size: 58 }); };
    row(250, 'PRESSURE', '[A] first (biggest)', c(21, 2) + 0.2);
    row(360, 'HYPOXIA', '[B] first', w(21, 2, 'Hypoxia'));
    row(470, 'LOCAL ANAESTH.', '[C] (+ Aδ) first', w(21, 3, 'Local anaesthetics'), w(21, 3, 'C and A delta'));
    K.txt(X + 610, 560, 'pain goes, pressure stays', { t: w(21, 3, 'pain goes'), size: 46, color: SOFT });
    K.mnemonic(X, 690, ['Pressure', 'picks', 'the', 'plump'], [w(21, 4, 'Pressure picks'), w(21, 4, 'picks'), w(21, 4, 'the plump'), w(21, 4, 'plump')], { size: 60 });
    K.mnemonic(X, 780, ['Anaesthetic', 'likes', 'the', 'little'], [w(21, 4, 'Anaesthetic'), w(21, 4, 'likes'), w(21, 4, 'the little'), w(21, 4, 'little')], { size: 60 });
    K.mnemonic(X, 870, ['Hypoxia', 'hits', 'B'], [w(21, 4, 'Hypoxia hits'), w(21, 4, 'hits B'), w(21, 4, 'hits B') + 0.3], { size: 60 });
  });
  K.page(c(21, 5), w(21, 5, 'Clinics') - 0.1, () => {
    K.heading('Diabetic neuropathy', c(21, 5));
    const t = w(21, 5, 'longest nerves');
    K.path('M1670 220 L1660 640 C1658 700 1645 735 1610 760 L1430 800 C1390 812 1392 862 1432 866 L1730 864 C1772 860 1782 820 1776 780 L1766 640 L1776 220', { t, dur: 1.0, width: 6 });
    K.path('M1656 650 L1770 650 L1776 780 C1782 820 1772 860 1730 864 L1432 866 C1392 862 1390 812 1430 800 L1610 760 C1645 735 1656 700 1656 650 Z', { t: w(21, 5, 'starts in the feet'), dur: 0.6, width: 2, color: YEL, fill: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.txt(X, 300, 'longest fibres first', { t, size: 58, font: 'k' });
    K.txt(X, 390, '→ starts in the feet', { t: w(21, 5, 'starts in the feet'), size: 54 });
    K.txt(X, 470, '("stocking")', { t: w(21, 5, 'starts in the feet') + 0.4, size: 46, color: SOFT });
  });
  FL(w(21, 5, 'Clinics'), next(21), 3);
  K.cine(w(21, 5, 'Clinics'), next(21), () => {
    wcirc(1100, 640, 175, 120, w(21, 5, 'nylon filament'));
    lab(120, 200, '10 g monofilament', 990, 590, w(21, 5, 'ten-gram'), { size: 64 });
    K.txt(120, 320, 'can\'t feel it?', { t: w(21, 5, "Can't feel"), size: 58 });
    K.cineTitle(w(21, 5, 'protective sensation') - 0.3, 'loss of [protective sensation]', { size: 80 });
    K.txt(120, 420, 'a stone in the shoe goes unnoticed', { t: w(21, 5, 'stone in the shoe'), size: 54 });
  });

  // ===== VO22 worked example: conduction velocity [Notebook] =====
  K.theoOut(K.S[22] - 0.3, next(22));
  K.worked({ t0: K.S[22], t1: next(22), x: 1010, w: 820, title: 'Conduction velocity',
    given: [['wrist → thumb: 3.5 ms', w(22, 1, 'three and a half')], ['elbow → thumb: 7.5 ms', w(22, 2, 'Seven and a half')], ['wrist ↔ elbow: 240 mm', w(22, 4, 'two hundred and forty')]],
    steps: [['7.5 − 3.5 = 4.0 ms', w(22, 4, 'minus'), { note: 'NMJ + muscle cancel' }], ['240 mm ÷ 4.0 ms', w(22, 5, 'over four')], ['= 60 mm/ms', w(22, 5, 'sixty millimetres per')]],
    answer: ['= 60 m/s', w(22, 5, 'sixty metres per second')] });
  K.page(K.S[22], next(22), () => {
    const t0 = K.S[22] + 0.2, tw = w(22, 1, 'Stimulate'), te = w(22, 2, 'Now stimulate');
    K.txt(120, 40, 'nerve conduction study', { t: w(22, 0, 'nerve conduction study'), size: 54, font: 'k' });
    K.txt(1560, 36, 'illustrative values', { t: t0 + 0.4, size: 38, color: SOFT });
    K.path('M150 200 C400 186 600 192 700 214 M150 330 C400 336 600 322 700 300', { t: tw - 0.4, dur: 0.8, width: 5 });
    K.path('M700 214 C760 200 830 215 840 250 C850 290 790 312 700 300', { t: tw - 0.2, dur: 0.5, width: 5, sfx: false });
    K.path('M790 214 C800 170 830 150 850 160 C860 170 845 200 820 218', { t: tw - 0.1, dur: 0.4, width: 5, sfx: false });
    K.path('M170 268 L720 258', { t: tw, dur: 0.6, width: 8, color: YEL, sfx: false });
    K.txt(190, 345, 'median nerve', { t: tw + 0.3, size: 40, color: SOFT });
    const zap = (x, t, s) => { K.path(`M${x} 120 l -16 34 l 24 0 l -16 40`, { t, dur: 0.3, width: 6, color: RED, sfx: false }); K.txt(x + 20, 96, s, { t, size: 44 }); };
    zap(630, tw, 'wrist'); zap(210, te, 'elbow');
    K.path('M805 220 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0', { t: w(22, 1, 'record'), dur: 0.2, width: 4, fill: INK, instantFill: true, sfx: false });
    K.txt(860, 190, 'record', { t: w(22, 1, 'record'), size: 44 });
    K.path('M210 410 L210 436 L630 432 L630 406', { t: w(22, 4, 'distance'), dur: 0.5, width: 4 });
    K.txt(350, 444, '240 mm', { t: w(22, 4, 'distance') + 0.2, size: 50, font: 'k' });
    const trace = (y, on, t, s, lx) => { K.path(`M150 ${y} L${on} ${y} C${on + 20} ${y - 90} ${on + 50} ${y - 90} ${on + 70} ${y} C${on + 90} ${y + 50} ${on + 120} ${y + 50} ${on + 140} ${y} L840 ${y}`, { t, dur: 0.9, width: 5, sfx: false });
      K.path(`M170 ${y - 26} L170 ${y + 14}`, { t, dur: 0.1, width: 5, color: RED, sfx: false }); K.txt(lx, y - (lx > 650 ? 70 : 80), s, { t: t + 0.4, size: 46 }); };
    trace(680, 345, w(22, 1, 'three and a half'), 'wrist · 3.5 ms', 560);
    trace(830, 545, w(22, 2, 'Seven and a half'), 'elbow · 7.5 ms', 700);
    K.path('M345 590 L345 870 M545 590 L545 870', { t: w(22, 3, 'Subtract'), dur: 0.4, width: 3, dash: '8 10' });
    K.path('M345 895 L545 895', { t: w(22, 4, 'four milliseconds'), dur: 0.4, width: 10, color: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.txt(570, 868, 'Δ = 4.0 ms', { t: w(22, 4, 'four milliseconds'), size: 50, font: 'k' });
    K.txt(120, 520, 'each latency also holds NMJ + muscle time', { t: w(22, 3, 'Each includes'), size: 44, color: SOFT });
    K.txt(1010, 900, 'normal arm motor nerve ≳ 50 m/s', { t: w(22, 5, 'above about fifty'), size: 48 });
    K.txt(120, 950, 'Δ 8 ms → 30 m/s → [demyelination] (GBS)', { t: w(22, 6, 'Thirty metres'), size: 50 });
    K.txt(120, 1010, 'normal speed, small response → axon loss', { t: w(22, 6, 'small response'), size: 46, color: SOFT });
  });

  // ===== VO23 exam trap 4 =====
  card(K.S[23], next(23), 4, 100);
  K.trap({ t0: K.S[23], t1: next(23), wrong: 'local anaesthetic blocks A fibres first', wrongT: w(23, 0, 'Local anaesthetics'), right: ['LA: C & Aδ first', 'pressure: A first · hypoxia: B first'], rightT: w(23, 1, 'Anaesthetic likes'),
    why: [['mix them up: the dentist takes touch, leaves pain', w(23, 1, 'Mix them up')]] });

  // ===== VO24 checkpoint 4 =====
  const tB24 = w(24, 3, "It's B");
  card(K.S[24], tB24 - 0.4, 4, 20);
  K.theoOut(tB24 - 0.3, next(24));
  MCQ(24, 'Checkpoint 4', ['A tight cast presses on a nerve for hours.', 'Which sensation goes first?'], [['A', 'slow burning pain'], ['B', 'vibration and position sense'], ['C', 'warmth'], ['D', 'sweating']], 1,
    [['pressure → biggest fibres first (Aα, Aβ)', w(24, 3, 'Pressure blocks')], ['slow pain, warmth, sweating: small fibres, last', w(24, 3, 'Slow pain')]]);
  K.page(K.S[24], next(24), () => {
    [['Aα · position', 1], ['Aβ · touch, vibration', 1], ['Aγ · spindles', 0], ['Aδ · fast pain', 0], ['B · autonomic', 0], ['C · slow pain, warmth', 0]].forEach(([s, hi], i) => {
      K.txt(170, 260 + i * 90, s, { t: tB24 + i * 0.12, size: 50, font: i ? 'c' : 'c', silent: i > 0 }); if (hi) K.highlight(160, 300 + i * 90, K.measure(s, 50) + 20, w(24, 3, 'largest fibres'), 40); });
    K.txt(170, 150, 'pressure → plump first', { t: w(24, 3, 'Pressure blocks'), size: 54, font: 'k' });
  });

  // ===== VO25 Part 5: when a nerve is cut [Cinema 3D F → Notebook] =====
  const f1 = F3(K.S[25], c(25, 2), 6, 0, 3, { max: 1.5 });
  K.cine(K.S[25], c(25, 2) - 0.1, () => {
    K.cineTitle(K.S[25] + 0.1, 'Nerve [injury] & repair', { part: 'Part 5' });
    K.txt(120, 180, 'axon: up to ≈ 1 m long', { t: w(25, 1, 'a metre'), size: 58 });
    K.txt(120, 270, 'proteins come from the cell body', { t: w(25, 1, 'proteins'), size: 54 });
    lab(120, 640, 'cut → the far part starves', 1081, 420, Math.max(w(25, 1, 'Cut it'), f1(2)));
  });
  const f2 = F3(c(25, 2), c(25, 3), 6, 3, 9.4, { max: 1.5 });
  K.cine(c(25, 2), c(25, 3) - 0.1, () => {
    for (let d = 0; d <= 14; d++) K.txt(120, 60, 'day ' + d, { t: f2(3 + 6 * d / 14), out: d < 14 ? f2(3 + 6 * (d + 1) / 14) : undefined, size: 84, font: 'k', dur: 0.01, silent: true });
    K.txt(120, 170, 'after the cut', { t: c(25, 2) + 0.1, size: 44, color: YEL });
    lab(120, 600, 'distal axon → fragments', 1070, 490, Math.max(w(25, 2, 'distal to the cut'), f2(5)));
    lab(120, 690, 'myelin → beads (ovoids)', 1440, 485, w(25, 2, 'myelin breaks'), { size: 50 });
    lab(120, 780, 'macrophages clear debris', 960, 530, Math.max(w(25, 2, 'Macrophages'), f2(7)), { size: 50 });
    K.txt(120, 870, '= [Wallerian degeneration]', { t: w(25, 2, 'Wallerian'), size: 80, font: 'k' });
  });
  const f3 = F3(c(25, 3), c(25, 4), 6, 9.4, 12.5, { max: 1.5 });
  K.cine(c(25, 3), c(25, 4) - 0.1, () => {
    lab(120, 200, 'cell body swells', 1000, 300, w(25, 3, 'cell body swells'));
    lab(120, 600, 'Nissl disperses · nucleus to the edge', 1050, 500, w(25, 3, 'Nissl'), { size: 50 });
    K.txt(120, 860, '[Chromatolysis] = repair mode', { t: w(25, 3, 'Chromatolysis'), size: 80, font: 'k' });
  });
  const f4 = F3(c(25, 4), c(25, 5), 6, 12.5, 18, { max: 1.5 });
  K.cine(c(25, 4), c(25, 5) - 0.1, () => {
    lab(120, 160, 'Schwann cells line up', 1490, 470, Math.max(w(25, 4, 'line up'), f4(14)));
    K.txt(120, 260, '= bands of Büngner (the guide)', { t: w(25, 4, 'bands of'), size: 54 });
    lab(120, 640, 'the stump sprouts', 1030, 430, Math.max(w(25, 4, 'stump sprouts'), f4(16.5)));
  });
  const f5 = F3(c(25, 5), c(25, 6), 6, 18, 28, { max: 2 });
  K.cine(c(25, 5), c(25, 6) - 0.1, () => {
    lab(120, 180, 'growth cone', 1300, 480, c(25, 5) + 0.2);
    K.txt(120, 820, '≈ [1 mm / day]', { t: w(25, 5, 'one millimetre'), size: 100, font: 'k' });
    K.txt(120, 950, '≈ 1 inch a month', { t: w(25, 5, 'inch a month'), size: 58 });
  });
  card3(c(25, 6), next(25), 6, 22);
  K.page(c(25, 6), next(25), () => {
    K.heading('Why nerves regrow, but not the cord', c(25, 6), { size: 62 });
    K.compare(X, 280, { title: 'PNS', t: w(25, 6, 'Schwann cells make'), items: [['Schwann cells help', w(25, 6, 'make this possible')], ['→ regrows ≈ 1 mm/day', w(25, 6, 'make this possible') + 0.6]] },
      { title: 'CNS', t: w(25, 6, 'brain and cord'), items: [['oligodendrocytes', w(25, 6, 'oligodendrocytes')], ['+ glial scar block it', w(25, 6, 'scar tissue')], ['→ barely regrows', w(25, 6, 'barely')]] }, { w: 480, size: 52, gap: 85 });
  });

  // ===== VO26 Seddon's three grades [Cinema 3D G → Notebook] =====
  const tN1 = c(26, 1), tN2 = c(26, 2), tN3 = c(26, 3);
  const g1 = F3(K.S[26], tN2, 7, 0, 4, { max: 1.5 }); F3(tN2, tN3, 7, 4, 8, { max: 1.5 }); const g3 = F3(tN3, c(26, 4), 7, 8, 14, { max: 1.5 });
  K.cine(K.S[26], c(26, 4) - 0.1, () => {
    K.txt(120, 60, 'Seddon: three grades', { t: K.S[26] + 0.2, size: 58, font: 'k', out: tN1 });
    K.txt(120, 80, '[Neurapraxia]', { t: w(26, 1, 'Neurapraxia'), size: 56, font: 'k' });
    lab(1250, 300, 'signal stops at the damaged myelin', 1090, 262, Math.max(w(26, 1, 'conduction is blocked'), g1(1.2)), { size: 46 });
    K.txt(120, 340, '[Axonotmesis]', { t: w(26, 2, 'Axonotmesis'), size: 56, font: 'k' });
    lab(1100, 580, 'axon cut · tube intact', 960, 520, w(26, 2, 'axon is cut'), { size: 46 });
    K.txt(120, 590, '[Neurotmesis]', { t: w(26, 3, 'Neurotmesis'), size: 56, font: 'k' });
    lab(1200, 830, 'whole nerve cut · sprouts lost', 1060, 680, Math.max(w(26, 3, 'Sprouts'), g3(9.5)), { size: 46 });
  });
  card3(c(26, 4), next(26), 7, 12);
  K.page(c(26, 4), next(26), () => {
    const t0 = c(26, 4);
    K.table(X - 20, 120, [{ cells: ['grade', 'damage', 'Wallerian?', 'recovery'], t: t0 }, { cells: ['Neurapraxia', 'myelin only', 'no', 'days–weeks'], t: t0 + 0.3 },
      { cells: ['Axonotmesis', 'axon, tube OK', 'yes', 'months, good'], t: t0 + 0.6 }, { cells: ['Neurotmesis', 'whole nerve', 'yes', 'poor w/o surgery'], t: t0 + 0.9 }], { cols: [260, 250, 230, 300], rowH: 96, size: 46 });
    K.mnemonic(X, 560, ['Pause', '~·', 'Axon', '~·', 'Total'], [w(26, 4, 'Pause'), w(26, 4, 'Axon') - 0.1, w(26, 4, 'Axon'), w(26, 4, 'Total') - 0.1, w(26, 4, 'Total')], { size: 80 });
    K.box(X - 10, 750, 1020, 200, w(26, 5, 'Use it'), { fill: '#FFFDF7' });
    K.txt(X + 20, 770, 'axonotmesis 250 mm from the muscle:', { t: w(26, 5, 'two hundred and fifty millimetres'), size: 48 });
    K.txt(X + 20, 850, '250 mm ÷ 1 mm/day ≈ 250 days ≈ [8 months]', { t: w(26, 5, 'two hundred and fifty days'), size: 46, font: 'k' });
  });

  // ===== VO27 exam trap 5 =====
  card3(K.S[27], next(27), 7, 2);
  K.trap({ t0: K.S[27], t1: next(27), wrong: 'every nerve injury → Wallerian degeneration', wrongT: w(27, 0, 'Every nerve'), right: ['neurapraxia: axon intact', '→ NO Wallerian degeneration'], rightT: w(27, 1, 'Neurapraxia'),
    why: [['distal axon stays alive → back in weeks, not months', w(27, 1, 'weeks, not months')]] });

  // ===== VO28 checkpoint 5 =====
  const tB28 = w(28, 3, "It's B");
  card3(K.S[28], tB28 - 0.4, 7, 6);
  K.theoOut(tB28 - 0.3, next(28));
  MCQ(28, 'Checkpoint 5', ['A fracture cuts axons; the nerve sheath', 'stays continuous. Grade and outlook?'], [['A', 'neurapraxia · recovery in days'], ['B', 'axonotmesis · regrowth ≈ 1 mm/day'], ['C', 'neurotmesis · none without surgery'], ['D', 'no injury: the sheath is intact']], 1,
    [['axons cut + tube intact = axonotmesis', w(28, 3, 'Axons cut')], ['distal part degenerates, regrows along its tube', w(28, 3, 'regrows')]], { optSize: 48 });
  K.page(K.S[28], next(28), () => {
    [['Neurapraxia', 'myelin only'], ['Axonotmesis', 'axon cut, tube OK'], ['Neurotmesis', 'whole nerve']].forEach(([a, b], i) => {
      K.txt(170, 300 + i * 170, a, { t: tB28 + i * 0.2, size: 56, font: 'k' }); K.txt(170, 370 + i * 170, b, { t: tB28 + i * 0.2 + 0.2, size: 46, color: SOFT }); });
    K.highlight(160, 350 + 170, 330, w(28, 3, "That's axonotmesis"), 46);
  });

  // ===== VO29 recap + final question [Notebook] =====
  K.theoOut(K.S[29] - 0.3, c(29, 6));
  K.page(K.S[29], c(29, 6) - 0.1, () => {
    K.txt(130, 20, 'Recap', { t: c(29, 0), size: 70, font: 'k' });
    const t1 = c(29, 1), t2 = c(29, 2), t3 = c(29, 3), t4 = c(29, 4), t5 = c(29, 5);
    cable(150, 200, { lines: t2, rm: t2 + 0.2, cm: t2 + 0.3, myelin: w(29, 3, 'Myelin raises'), na: w(29, 3, 'node to node') }, { n: 3, u: 240, h: 120, s: 0.8, bare: true });
    K.txt(150, 370, 'local circuits · long λ + short τ = fast', { t: w(29, 2, 'Long length'), size: 46 });
    stk(130, 470, 790, 100, t1, 'Some Old Men Eat Apples', { size: 54 });
    stk(130, 620, 790, 100, w(29, 1, 'the octopus'), 'octopus = CNS · single = PNS', { size: 54 });
    stk(130, 770, 790, 100, t3, '↑ R · ↓ C · MS central · GBS peripheral', { size: 44 });
    stk(1000, 60, 820, 170, t4, 'Action · Brush · Gauge\nDagger · Before · Crawl', { size: 52, gap: 64 });
    stk(1000, 290, 820, 240, w(29, 4, 'Pressure picks'), 'Pressure picks the plump\nAnaesthetic likes the little\nHypoxia hits B', { size: 52, gap: 64 });
    stk(1000, 590, 820, 100, w(29, 5, 'pause, axon'), 'Pause · Axon · Total', { size: 54 });
    K.txt(1000, 750, 'CV = distance ÷ Δ latency', { t: t5, size: 56, font: 'k' });
    K.txt(960, 960, 'Aα 70–120 m/s · C 0.5–2 m/s · regrowth ≈ 1 mm/day', { t: w(29, 5, 'one millimetre'), size: 50, font: 'k', align: 'center' });
  });
  card(c(29, 6), next(29), 1, 120);
  K.page(c(29, 6), next(29), () => {
    K.txt(X, 90, 'free mnemonic sheet · link below ↓', { t: c(29, 6), size: 52, color: SOFT });
    const s = K.sticky(X + 20, 220, 1000, 520, c(29, 7), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Guillain-Barré: median nerve', { t: w(29, 7, 'Guillain-Barré'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 100, 'velocity = 25 m/s.', { t: w(29, 7, 'twenty-five'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'Why slower? Use λ + capacitance.', { t: w(29, 7, 'length constant'), size: 56, font: 'k', silent: true });
    K.txt(X + 20, 820, 'answer in the comments ↓', { t: w(29, 7, 'explain why'), size: 60 });
  });

  // ===== VO30 end screen =====
  K.endScreen(K.S[30], { title: 'The synapse\nhow neurons talk', titleT: w(30, 0, 'The synapse'), sub: 'calcium · vesicles · why it only works one way', bye: 'See you there.', byeT: w(30, 1, 'See you'),
    sources: 'Guyton & Hall · Ganong · Boron & Boulpaep · Seddon · Kimura · NICE NG19' });
  K.page(K.S[30], K.END + 1, () => K.txt(560, 690, 'free practice questions + mnemonic sheet ↓', { t: K.S[30] + 1.8, size: 40, color: SOFT, align: 'center', silent: true }));
});
