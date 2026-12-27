// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// PDH and the Krebs cycle: the gate, the eight stops, the ATP count, lights, exits and slip roads (VO01-VO28). Data only: builders live in tools/kit.js.
// Main look = Notebook. Signature: ONE hand-drawn roundabout wheel (wheel()) built stop by stop in Part 2 (VO13-VO16),
// back with traffic lights (VO21) and exit roads (VO22), and small on the recap (VO27). The running analogy stays on screen:
// gate/workshop = PDH, roundabout = Krebs, car = OAA (4C), passenger = acetyl-CoA (2C), vans = NADH, padlock = phosphate, lights, exits, slip road.
// Breaks: Cinema (K.full + K.cine, white ink on Flow/3D) and Case file (VO01, VO08, VO18).
// Flow frame sets (renders/bcm-04-04-06-pdh-krebs/flow, 24 fps): 01 roundabout at dusk · 02 three robot arms · 03 push-in to the matrix · 04 dough rising · 05 steaming rice
// 3D frame sets (renders/bcm-04-04-06-pdh-krebs/3d, 24 fps) from edit/3d.html (beat timelines in its header):
//   c01 = A PDH workshop (38 s): 0-6 pyruvate docks E1 · 6-10 CO2 leaves · 16-23.5 lipoyl arm takes acetyl to E2 · 24-30.5 CoA, acetyl-CoA leaves · 30-38 arm → E3, FAD → NAD+ → NADH
//   c02 = A2 padlock (12 s): 1.5-4 kinase brings yellow phosphate · 4 clips on E1α, E1 greys · 7-10.5 phosphatase removes it
//   c03 = A3 arsenite (10 s): 4-4.6 arsenic bridges both –SH, arm freezes
//   c04 = B Krebs roundabout (60 s): 0-10.5 OAA + acetyl → citrate · 16-21.5 st3 CO2 + NADH · 24-31 st4 CO2 + NADH + CoA · 32-37 st5 GTP · 38-43 st6 FADH2 in membrane · 46-50 st7 water · 52-58.5 st8 NADH, back
//   c05 = B2 fluoroacetate (12 s): 3-4.5 fluorocitrate forms · 4.5-6 sticks at st2 · 5-8.5 queue · 8.5-12 road dims
//   c06 = C lights / exits / slip road (40 s, small from above): 0-10 red · 10-18 green · 18-32 exits · 32-40 slip road (pyruvate carboxylase)
// Label arrow targets: `node tools/proj3d.js "videos/bcm-04-04-06-pdh-krebs/edit/3d.html?s=B" <times>` (1920×1080).
Kit({
  vid: '/videos/bcm-04-04-06-pdh-krebs', n: 28,
  sets: {
    flow: { frames: '/renders/bcm-04-04-06-pdh-krebs/flow', clips: 'videos/bcm-04-04-06-pdh-krebs/clips' },
    '3d': { frames: '/renders/bcm-04-04-06-pdh-krebs/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL, PEACH } = K;
  const GREEN = '#5E9E62', TAG = 'rgba(255,255,255,.75)';
  const next = v => K.next(v);
  const FLN = ['', 'roundabout at dusk', 'three robot arms', 'into the matrix', 'dough rising', 'steaming rice'];
  const N3 = ['', 'A PDH workshop', 'A2 padlock', 'A3 arsenite', 'B Krebs roundabout', 'B2 fluoroacetate', 'C lights + exits'];
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: o.speed ?? 0.5, off: o.off || 0, label: `Flow shot 0${n} ${FLN[n]}` });
  // F3 returns f → t: when footage second f is on screen
  const F3 = (t0, t1, n, from, to) => { const sp = Math.min(1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed: sp, off: Math.round(from * 24), label: '3D ' + N3[n] }); return f => t0 + (f - from) / sp; };
  const at = (fn, f, t1) => Math.min(fn(f), t1 - 0.8);
  const card = (t0, t1, n, off = 0) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, off, label: `Flow 0${n}\n${FLN[n]}` });
  const card3 = (t0, t1, n, from, o = {}) => K.clip(t0, t1, '3d:0' + n, { speed: o.speed ?? 0.4, off: Math.round(from * 24), label: '3D\n' + N3[n] });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  // label whose arrow is rubbed out at aOut (the footage moves on), the text stays
  const labO = (x, y, s, tx, ty, t, aOut) => { K.txt(x, y, s, { t, size: 54 }); const wd = K.measure(s.split('\n')[0], 54);
    K.arrow(tx < x ? x - 20 : x + wd + 20, y + 32, tx, ty, t + 0.4, { width: 5, sfx: false, out: aOut }); };
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const dot = (x, y, r) => `M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const X2 = 1200;   // notes column beside the wheel

  // ---------- analogy doodles ----------
  const gateD = (x, y, t, o = {}) => { const L = o.len || 170;
    K.path(`M${x} ${y + 90} L${x} ${y - 10}`, { t, dur: 0.3, width: 8, sfx: false });
    K.path(`M${x} ${y + 10} L${x + L} ${y + 6}`, { t: t + 0.2, dur: 0.35, width: 16, sfx: false });
    for (let k = 1; k < L / 50; k++) K.path(`M${x + k * 50 - 8} ${y} l 16 18`, { t: t + 0.45, dur: 0.15, width: 6, color: YEL, sfx: false }); };
  const lockD = (x, y, t, o = {}) => { const top = o.open ? y - 44 : y;
    K.path(`M${x + 14} ${y} L${x + 14} ${y - 26} A 22 22 0 0 1 ${x + 58} ${y - 26} L${x + 58} ${top}`, { t, dur: 0.3, width: 7, sfx: false });
    K.path(`M${x} ${y} L${x + 72} ${y - 2} L${x + 74} ${y + 56} L${x - 2} ${y + 58} Z`, { t: t + 0.15, dur: 0.3, width: 5, fill: YEL, sfx: false }); };
  const lightD = (x, y, t, col, o = {}) => { const s = o.s || 1;
    K.path(`M${x - 17 * s} ${y - 43 * s} L${x + 17 * s} ${y - 43 * s} L${x + 17 * s} ${y + 43 * s} L${x - 17 * s} ${y + 43 * s} Z`, { t, dur: 0.3, width: 4, fill: '#FFFDF7', instantFill: true, sfx: false });
    [-1, 0, 1].forEach(j => K.path(dot(x, y + j * 26 * s, 8 * s), { t: t + 0.15, dur: 0.15, width: 2.5, sfx: false }));
    if (col) K.path(dot(x, y + (col === RED ? -26 : 26) * s, 9 * s), { t: t + 0.3, dur: 0.1, width: 2, color: col, fill: col, instantFill: true, sfx: false }); };
  const vanD = (x, y, t, label) => {
    K.path(`M${x} ${y} L${x + 150} ${y - 2} L${x + 152} ${y + 70} L${x - 2} ${y + 72} Z`, { t, dur: 0.35, width: 5, fill: '#FFFDF7', instantFill: true, sfx: false });
    K.path(`M${x + 152} ${y + 20} L${x + 195} ${y + 22} L${x + 205} ${y + 50} L${x + 204} ${y + 71} L${x + 152} ${y + 70}`, { t: t + 0.15, dur: 0.3, width: 5, sfx: false });
    [x + 35, x + 165].forEach(cx => K.path(dot(cx, y + 80, 14), { t: t + 0.3, dur: 0.2, width: 5, fill: INK, instantFill: true, sfx: false }));
    K.txt(x + 75, y + 10, label, { t: t + 0.3, size: 40, font: 'k', align: 'center', silent: true }); };
  const ringD = (x, y, r, t) => { K.path(dot(x, y, r + 24), { t, dur: 0.7, width: 4, color: '#9a938a', sfx: false }); K.path(dot(x, y, r - 24), { t: t + 0.15, dur: 0.7, width: 4, color: '#9a938a', sfx: false });
    K.path(`M${x + r} ${y} A ${r} ${r} 0 1 1 ${x} ${y - r} M ${x - 16} ${y - r - 14} L ${x} ${y - r} L ${x - 16} ${y - r + 14}`, { t: t + 0.4, dur: 0.8, width: 6, sfx: false }); };

  // ---------- the wheel (signature element) ----------
  const NM = ['Citrate', 'Isocitrate', 'α-Ketoglutarate', 'Succinyl-CoA', 'Succinate', 'Fumarate', 'Malate', 'Oxaloacetate'];
  const CC = ['6C', '6C', '5C', '4C', '4C', '4C', '4C', '4C'];
  const PR = ['', '', 'CO₂ · NADH', 'CO₂ · NADH', 'GTP', 'FADH₂ (membrane)', '+ H₂O', 'NADH'];
  const WG = { cx: 540, cy: 590, r: 255 };
  // q: {ring, names[8], cc[8], arcs[8], prod[8], close, entry, tags, lights[3], red, green, exits[4]}; undefined = not drawn
  const wheel = (G, q) => { const s = G.s || 1, r = G.r, RW = 22 * s, fs = Math.round(42 * s), ps = Math.round(38 * s);
    const A = i => -Math.PI / 2 + i * Math.PI / 4, P = (a, rr) => [G.cx + rr * Math.cos(a), G.cy + rr * Math.sin(a)];
    K.path(dot(G.cx, G.cy, r + RW), { t: q.ring, dur: 0.8, width: 4, color: '#9a938a', sfx: false });
    K.path(dot(G.cx, G.cy, r - RW), { t: q.ring + 0.15, dur: 0.8, width: 4, color: '#9a938a', sfx: false });
    const arc = (a0, a1, t) => { const [x0, y0] = P(a0, r), [x1, y1] = P(a1, r), L = 16 * s, dx = -Math.sin(a1), dy = Math.cos(a1);
      const h = k => [x1 - L * (dx * Math.cos(k) - dy * Math.sin(k)), y1 - L * (dx * Math.sin(k) + dy * Math.cos(k))], [hx1, hy1] = h(0.5), [hx2, hy2] = h(-0.5);
      K.path(`M${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} M${hx1} ${hy1} L${x1} ${y1} L${hx2} ${hy2}`, { t, dur: 0.5, width: 6 * s, sfx: false }); };
    if (q.prod && q.prod[5] !== undefined) { const [m0x, m0y] = P(A(4.72), r), [m1x, m1y] = P(A(5.28), r);
      K.path(`M${m0x} ${m0y} A ${r} ${r} 0 0 1 ${m1x} ${m1y}`, { t: q.prod[5] - 0.2, dur: 0.4, width: 2 * RW + 20, color: PEACH, hl: true, sfx: false }); }
    if (q.entry !== undefined) { const ea = A(-0.5), [x1, y1] = P(ea, r + RW + 4), [x2, y2] = P(ea, r + 130 * s);
      K.arrow(x2, y2, x1, y1, q.entry, { bend: 0, width: 5 * s, sfx: false, head: 18 * s });
      K.txt(x2, y2 - 58 * s, 'acetyl-CoA (2C)', { t: q.entry + 0.2, size: Math.round(40 * s), align: 'center' });
      if (q.tags !== undefined) K.txt(x2, y2 - 100 * s, '(the passenger)', { t: q.tags, size: Math.round(36 * s), color: SOFT, align: 'center' }); }
    const out = [];
    for (let i = 0; i < 8; i++) { const a = A(i), [px, py] = P(a, r), ca = Math.cos(a), sa = Math.sin(a);
      const [lx, ly] = P(a, r + 50 * s), al = ca > 0.3 ? undefined : ca < -0.3 ? 'right' : 'center';
      const ny = sa < -0.3 ? ly - fs * 1.15 : sa > 0.3 ? ly - fs * 0.15 : ly - fs * 0.6, py2 = sa < -0.3 ? ny - ps * 1.05 : ny + fs * 1.05;
      const tn = q.names && q.names[i];
      if (tn !== undefined) { K.path(dot(px, py, 9 * s), { t: tn, dur: 0.2, width: 3, fill: INK, instantFill: true, sfx: false });
        K.txt(lx, ny, NM[i], { t: tn, size: fs, font: 'k', align: al, silent: true }); }
      if (q.cc && q.cc[i] !== undefined) { const [cx2, cy2] = P(a, r - RW - 32 * s); K.txt(cx2, cy2 - 20 * s, CC[i], { t: q.cc[i], size: Math.round(36 * s), color: SOFT, align: 'center' }); }
      if (q.arcs && q.arcs[i] !== undefined) arc(i ? A(i - 1) + 0.09 : A(-0.5) + 0.05, A(i) - 0.09, q.arcs[i]);
      if (q.prod && q.prod[i] !== undefined && PR[i]) K.txt(lx, py2, `[${PR[i]}]`, { t: q.prod[i], size: ps, align: al });
      if (i === 7 && q.tags !== undefined) K.txt(lx, ny + fs * 1.05, '(the car)', { t: q.tags, size: Math.round(36 * s), color: SOFT, align: al });
      const pw = K.measure(PR[i] || 'x', ps), px0 = al === 'right' ? lx - pw : al === 'center' ? lx - pw / 2 : lx;
      out.push({ px, py, pc: [px0 + pw / 2, py2 + ps * 0.6, pw / 2 + 16, ps * 0.72] }); }
    if (q.close !== undefined) arc(A(7) + 0.09, A(7.5) - 0.03, q.close);
    if (q.lights) [0, 2, 3].forEach((i, k) => { const t = q.lights[k]; if (t === undefined) return; const [x, y] = P(A(i), r - 118 * s);
      lightD(x, y, t, null, { s: 0.85 * s });
      if (q.red !== undefined) K.path(dot(x, y - 22 * s, 8 * s), { t: q.red + k * 0.15, dur: 0.1, width: 2, color: RED, fill: RED, instantFill: true, sfx: false, out: q.green });
      if (q.green !== undefined) K.path(dot(x, y + 22 * s, 8 * s), { t: q.green + k * 0.15, dur: 0.1, width: 2, color: GREEN, fill: GREEN, instantFill: true, sfx: false }); });
    if (q.exits) [[0, 0.42, 'F'], [2, 0.42, 'G'], [3, 0.42, 'H'], [7, -0.42, 'A·G']].forEach(([i, off, L], k) => { const t = q.exits[k]; if (t === undefined) return; const a = A(i) + off;
      const [x1, y1] = P(a, r + RW + 6), [x2, y2] = P(a, r + 140 * s), [x3, y3] = P(a, r + 176 * s);
      K.arrow(x1, y1, x2, y2, t, { bend: 0, width: 7 * s, sfx: false, head: 20 * s });
      K.txt(x3, y3 - 34 * s, `[${L}]`, { t: t + 0.3, size: Math.round(56 * s), font: 'k', align: 'center' }); });
    return out; };
  const st = (t0, d = 0.12) => Array.from({ length: 8 }, (_, i) => t0 + i * d);
  // a wheel state with stops 1..upto finished (counts, arcs, products) at page start
  const done = (t0, upto, extra = {}) => { const T = st(t0 + 0.1), pick = k => T.map((t, i) => i < k ? t + 0.3 : undefined);
    return { ring: t0, names: T, cc: pick(upto), arcs: pick(upto), prod: pick(upto), entry: t0 + 0.15, ...extra }; };
  const setAt = (arr, i, t) => { arr[i] = t; return arr; };
  const wpage = (t0, t1, q, fn, G = WG) => { K.theoOut(t0 - 0.3, t1); return K.page(t0, t1, () => { const o = wheel(G, q); fn && fn(o); }); };

  // ===== VO01 hook: glucose made him worse [Case file → Cinema] =====
  const tR = w(1, 2, 'sitting at');
  K.casePage(K.S[1], tR - 0.1, () => {
    K.caseCard(120, 110, 820, 560, { title: 'Brought in', t: K.S[1] + 0.2, lines: [
      ['years of heavy drinking', w(1, 0, 'heavy drinking')], ['confused', w(1, 0, 'confused')], ['unsteady on his feet', w(1, 0, 'unsteady')],
      ['eye movements ✗', w(1, 0, 'eyes'), { color: RED }]] });
    K.txt(1040, 170, '+ glucose drip', { t: w(1, 1, 'glucose drip'), size: 70, font: 'k' });
    K.txt(1040, 280, '→ he gets worse', { t: w(1, 1, 'gets worse'), size: 70, font: 'k', color: RED });
    K.underline(1040, 375, 520, w(1, 1, 'gets worse') + 0.5);
    K.txt(1040, 470, 'one vitamin?', { t: w(1, 2, 'one vitamin'), size: 60 });
    K.txt(1040, 550, 'one enzyme?', { t: w(1, 2, 'one enzyme'), size: 60 });
    K.theo('surprised', 1420, 560, 480, { t: K.S[1] + 0.6 });
  });
  FL(tR, next(1), 1);
  K.cine(tR, next(1), () => {
    K.cineTitle(tR + 0.1, 'One vitamin. One [enzyme].', { y: 800 });
    K.txt(120, 930, 'at the entrance to the busiest roundabout in your body', { t: w(1, 2, 'busiest'), size: 50 });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 1, 40);
  K.page(K.S[2], next(2), () => {
    K.heading('Three parts today', c(2, 0));
    [['1', 'The gate: PDH', 'pyruvate → acetyl-CoA · missing cofactors', 'Explain how'], ['2', 'The roundabout', '8 steps + the ATP count', 'Run the Krebs'],
      ['3', 'Lights and exits', 'control · building blocks', 'controlled']].forEach(([n, s, sub, cue], i) => { const y = 250 + i * 190, t = w(2, i + 1, cue);
      K.txt(X, y, n, { t, size: 80, font: 'k', color: SOFT });
      K.txt(X + 90, y, s, { t, size: 72, font: 'k' });
      K.txt(X + 90, y + 95, sub, { t: t + 0.6, size: 46, color: SOFT }); });
    gateD(1600, 290, w(2, 1, 'Explain how') + 0.5, { len: 150 });
    ringD(1680, 500, 55, w(2, 2, 'Run the Krebs') + 0.5);
    lightD(1640, 700, w(2, 3, 'controlled') + 0.5, GREEN);
    K.arrow(1680, 700, 1790, 640, w(2, 3, 'controlled') + 0.8, { bend: -0.2, sfx: false });
    K.txt(X, 860, '+ a checkpoint after each part', { t: w(2, 4, 'checkpoint'), size: 54 });
  });

  // ===== VO03 quick recall [Notebook] =====
  card3(K.S[3], next(3), 1, 34);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), sub: 'from the last biochemistry video: answer before I do', items: [
    ['ΔG is negative: what does it tell you?', w(3, 1, 'negative'), 'it can go on its own · says nothing about speed', w(3, 5, 'exergonic')],
    ['Energy in ATP: where, and how much?', w(3, 2, 'Where'), 'phosphoanhydride bonds · ΔG°′ ≈ −30.5 kJ/mol', w(3, 6, 'phosphoanhydride')],
    ['NAD⁺ is reduced: into what, carrying what?', w(3, 3, 'reduced'), 'NADH · 2 e⁻ as a hydride ion (H⁻)', w(3, 7, 'becomes NADH')]] });
  K.page(K.S[3], next(3), () => { const x = 1060, y = 965, t = w(3, 8, 'NADH');
    K.path(`M${x + 30} ${y} L${x + 170} ${y} A 35 35 0 0 1 ${x + 170} ${y + 70} L${x + 30} ${y + 70} A 35 35 0 0 1 ${x + 30} ${y} Z`, { t, dur: 0.4, width: 4, fill: YEL, instantFill: true, sfx: 'ui/pop-in' });
    K.txt(x + 100, y + 8, 'NADH', { t: t + 0.2, size: 50, font: 'k', align: 'center', silent: true });
    K.txt(x + 230, y + 12, '← today we make lots of these', { t: t + 0.4, size: 44, color: SOFT });
  });

  // ===== VO04 Part 1: the big picture [Cinema → map → Cinema → analogy page] =====
  const t4c = w(4, 1, 'In the cytoplasm'), t4m = w(4, 2, 'mitochondrial matrix');
  FL(K.S[4], t4c, 5);
  K.cine(K.S[4], t4c - 0.1, () => {
    K.cineTitle(K.S[4] + 0.2, 'The gate: [pyruvate dehydrogenase]', { part: 'Part 1', size: 80 });
    K.txt(120, 690, 'big picture first: a bowl of rice', { t: w(4, 1, 'bowl of rice'), size: 56 });
  });
  K.theoOut(t4c - 0.3, t4m);
  K.page(t4c, t4m - 0.1, () => {
    K.box(120, 200, 800, 620, t4c, { width: 5, color: SOFT });
    K.txt(150, 220, 'cytoplasm', { t: t4c + 0.3, size: 50, color: SOFT });
    K.txt(200, 340, 'glucose (6C)', { t: t4c + 0.4, size: 66, font: 'k' });
    K.arrow(330, 440, 330, 560, w(4, 1, 'splits'), { bend: 0 });
    K.txt(370, 470, 'glycolysis', { t: w(4, 1, 'glycolysis'), size: 46, color: SOFT });
    K.txt(200, 590, '2 pyruvate (3C)', { t: w(4, 1, 'two pyruvates'), size: 66, font: 'k' });
    K.txt(200, 700, 'energy still inside', { t: w(4, 1, 'Most of the energy'), size: 48, color: SOFT });
    const mx = 1420, my = 520, rx = 400, ry = 250, tm = w(4, 2, 'To get it out');
    K.path(`M${mx + rx} ${my} A ${rx} ${ry} 0 1 0 ${mx - rx} ${my} A ${rx} ${ry} 0 1 0 ${mx + rx} ${my}`, { t: tm, dur: 0.8, width: 6 });
    let d = ''; for (let k = 0; k <= 96; k++) { const th = 2 * Math.PI * k / 96, f = 0.8 + 0.1 * Math.sin(9 * th); d += `${k ? 'L' : 'M'}${(mx + rx * f * Math.cos(th)).toFixed(1)} ${(my + ry * f * Math.sin(th)).toFixed(1)} `; }
    K.path(d + 'Z', { t: tm + 0.4, dur: 1.0, width: 4, color: '#9a938a', fill: '#F6E7C4', sfx: false });
    K.txt(mx, 780, 'mitochondrion', { t: tm + 0.5, size: 50, color: SOFT, align: 'center' });
    K.arrow(720, 640, 1040, 540, w(4, 2, 'pyruvate moves'), { bend: -0.15 });
    K.txt(mx, my - 40, 'matrix', { t: w(4, 2, 'pyruvate moves') + 0.4, size: 64, font: 'k', align: 'center' });
  });
  FL(t4m, c(4, 3), 3, { off: 50 });   // the cut-open part of the clip: cristae + matrix inside, not the closed outer shell
  K.cine(t4m, c(4, 3) - 0.1, () => {
    K.cineTitle(t4m + 0.1, 'the mitochondrial [matrix]', { size: 84 });
    K.txt(120, 990, 'the fluid in the middle', { t: w(4, 2, 'fluid in the middle'), size: 50 });
  });
  FL(c(4, 3), c(4, 4), 1, { off: 30 });
  K.cine(c(4, 3), c(4, 4) - 0.1, () => {
    K.txt(1550, 70, '(analogy)', { t: w(4, 3, 'analogy'), size: 48, color: TAG });
    K.cineTitle(c(4, 3) + 0.1, 'Krebs cycle = a [roundabout]', { y: 120, size: 80 });
    [['car = 4C, goes round and round', 'four-carbon car'], ['passenger = 2C, picked up at the entrance', 'two-carbon passenger'], ['out of the window = CO₂', 'out of the window'],
      ['hands out electrons', 'hands out electrons'], ['back at the start, ready for the next', 'back at the start']]
      .forEach(([s, cue], i) => K.txt(120, 330 + i * 100, s, { t: w(4, 3, cue), size: 58 }));
  });
  // the analogy page: road → gate → roundabout (stays through VO05 line 0)
  K.theoOut(c(4, 4) - 0.3, c(5, 1));
  K.page(c(4, 4), c(5, 1) - 0.1, () => { const t = c(4, 4);
    K.txt(140, 100, "Pyruvate can't drive straight on", { t, size: 66, font: 'k' });
    K.path('M140 560 L1170 556', { t: t + 0.3, dur: 0.6, width: 5, color: '#9a938a', sfx: false });
    K.path('M140 660 L1170 664', { t: t + 0.4, dur: 0.6, width: 5, color: '#9a938a', sfx: false });
    K.txt(150, 450, 'pyruvate (3C)', { t: w(4, 4, 'pyruvate') + 0.2, size: 58 });
    ringD(1420, 610, 210, t + 0.6);
    K.txt(1420, 880, 'roundabout = Krebs cycle', { t: t + 1.0, size: 52, align: 'center' });
    gateD(700, 570, w(4, 4, 'gate first'), { len: 200 });
    K.txt(800, 730, 'gate = [pyruvate dehydrogenase]', { t: w(4, 4, 'That gate'), size: 58, align: 'center' });
    K.arrow(900, 500, 1100, 500, w(5, 0, 'goes through'), { bend: 0 });
    K.txt(800, 840, 'one way: no way back', { t: w(5, 0, 'no way back'), size: 60, font: 'k', align: 'center' });
    K.arrow(1090, 420, 900, 420, w(5, 0, 'no way back') + 0.3, { bend: 0, sfx: false });
    K.cross(995, 420, w(5, 0, 'no way back') + 0.6);
    K.txt(140, 980, '(analogy)', { t: t + 1.2, size: 44, color: SOFT });
  });

  // ===== VO05 the gate: three arms in a row [Cinema: Flow 02 → 3D A in three cuts] =====
  FL(c(5, 1), c(5, 2), 2);
  K.cine(c(5, 1), c(5, 2) - 0.1, () => {
    K.txt(1550, 70, '(analogy)', { t: w(5, 1, 'Still the analogy'), size: 48, color: TAG });
    K.cineTitle(c(5, 1) + 0.1, 'A workshop with [three arms]', { y: 780, size: 84 });
    K.txt(120, 920, 'each arm changes the part and hands it on', { t: w(5, 1, 'Each arm'), size: 52 });
  });
  const tA1 = c(5, 3), a1 = F3(c(5, 2), tA1, 1, 0, 16);
  K.cine(c(5, 2), tA1 - 0.1, () => {
    K.txt(120, 70, '① arm one: [cut]', { t: c(5, 2), size: 76, font: 'k' });
    K.txt(120, 180, '3C → 2C + CO₂', { t: w(5, 2, 'Three carbons'), size: 66 });
    lab(120, 880, 'pyruvate (3 carbons)', 1035, 545, at(a1, 3, tA1));
    lab(1540, 150, 'CO₂ leaves', 1310, 270, Math.max(w(5, 2, 'carbon dioxide'), at(a1, 8, tA1)));
  });
  const tA2 = c(5, 4), a2 = F3(tA1, tA2, 1, 16, 30);
  K.cine(tA1, tA2 - 0.1, () => {
    K.txt(120, 70, '② arm two: [hand it on]', { t: tA1, size: 76, font: 'k' });
    K.txt(120, 180, 'acetyl (2C) onto coenzyme A', { t: w(5, 3, 'acetyl group'), size: 60 });
    lab(120, 860, 'swinging arm', 905, 530, at(a2, 20.5, tA2));
    lab(1500, 900, 'coenzyme A', 1190, 710, at(a2, 26.5, tA2));
    K.txt(120, 960, 'acetyl-CoA = the [passenger]', { t: w(5, 3, 'passenger'), size: 56 });
  });
  const a3 = F3(tA2, next(5), 1, 30, 38);
  K.cine(tA2, next(5), () => {
    K.txt(120, 70, '③ arm three: [reset]', { t: tA2, size: 76, font: 'k' });
    K.txt(120, 180, 'electrons → FAD → NAD⁺', { t: w(5, 4, 'electrons it collects'), size: 60 });
    lab(1560, 960, '1 NADH', 1480, 790, w(5, 4, 'one NADH'));
    const te = at(a3, 36.8, next(5));
    [['E1', 773, 345], ['E2', 1140, 960], ['E3', 1513, 345]].forEach(([s, x, y], i) => K.txt(x, y, `[${s}]`, { t: te + i * 0.3, size: 66, font: 'k', align: 'center' }));
    K.txt(1580, 240, 'real names next', { t: te + 1, size: 46, color: TAG });
  });

  // ===== VO06 name it: the PDH complex [Notebook] =====
  card3(K.S[6], next(6), 1, 16);
  K.page(K.S[6], next(6), () => {
    K.heading('Real names: the PDH complex', c(6, 0));
    K.boxes(X, 220, [{ title: 'E1', sub: 'pyruvate\ndehydrogenase', t: w(6, 1, 'E one') },
      { title: 'E2', sub: 'dihydrolipoyl\ntransacetylase', t: w(6, 1, 'E two'), note: '+ swinging lipoyl arm', noteT: w(6, 2, 'flexible arm') },
      { title: 'E3', sub: 'dihydrolipoyl\ndehydrogenase', t: w(6, 1, 'E three') }], { w: 320, h: 200, gap: 30, size: 58, subSize: 40, subY: 90, subGap: 46 });
    const ey1 = 520, ey2 = 640, fz = 58;
    K.txt(X, ey1, 'Pyruvate + CoA + NAD⁺', { t: w(6, 3, 'pyruvate'), size: fz, font: 'k' });
    K.txt(X + 70, ey1 + 70, '3C', { t: w(6, 3, 'pyruvate') + 0.5, size: 40, color: SOFT });
    K.txt(X, ey2, '→  Acetyl-CoA + CO₂ + NADH', { t: w(6, 3, 'gives'), size: fz, font: 'k' });
    const xa = X + K.measure('→  ', fz, 'k'), xc = X + K.measure('→  Acetyl-CoA + ', fz, 'k');
    K.txt(xa + 90, ey2 + 70, '2C', { t: w(6, 3, 'acetyl coenzyme A'), size: 40, color: SOFT });
    K.txt(xc + 20, ey2 + 70, '1C', { t: w(6, 3, 'carbon dioxide'), size: 40, color: SOFT });
    K.circle(X + 24, ey2 + 36, 42, 38, w(6, 4, 'irreversible'));
    K.txt(X, 770, 'oxidative decarboxylation · [one way]', { t: w(6, 4, 'oxidative'), size: 54 });
    stk(X - 10, 860, 1040, 160, w(6, 5, 'In your exam'), 'PDH (matrix): pyruvate → acetyl-CoA\nirreversible · releases CO₂ + NADH', { size: 46, gap: 60, ding: true });
  });

  // ===== VO07 five cofactors [Notebook] =====
  card3(K.S[7], next(7), 1, 3);
  K.page(K.S[7], next(7), () => {
    K.heading('Five cofactors', c(7, 0));
    K.txt(X + 560, 128, 'the most tested list', { t: w(7, 0, 'most tested'), size: 46, color: RED, out: c(7, 5) });
    K.txt(X + 560, 128, '★ again in Part 2', { t: c(7, 5) + 0.3, size: 46, color: RED });
    const words = ['Tender', 'Loving', 'Care', 'For', 'Nancy'];
    K.mnemonic(X, 225, words, words.map(s => w(7, 1, s)), { size: 70 });
    K.txt(X + 590, 345, 'on', { t: c(7, 2), size: 40, color: SOFT });
    K.txt(X + 870, 345, 'vitamin', { t: c(7, 3), size: 40, color: SOFT });
    [['T', 'thiamine pyrophosphate', 'E1', 'T,', 'B1', 'B one'], ['L', 'lipoic acid', 'E2', 'L,', 'none', null], ['C', 'coenzyme A', 'takes acetyl', 'C,', 'B5', 'B five'],
      ['F', 'FAD', 'E3', 'F,', 'B2', 'B two'], ['N', 'NAD⁺', 'E3', 'N,', 'B3', 'B three']].forEach(([L, nm, on, cue, vit, vcue], i) => { const y = 400 + i * 86, t = w(7, 2, cue);
      K.txt(X, y, `[${L}]`, { t, size: 58, font: 'k' });
      K.txt(X + 80, y + 6, nm, { t: t + 0.2, size: 50, silent: true });
      K.txt(X + 590, y + 6, on, { t: t + 0.5, size: 48, color: SOFT, silent: true });
      K.txt(X + 870, y, vit, { t: vcue ? w(7, 3, vcue) : w(7, 4, 'odd one out'), size: 54, font: 'k', color: vcue ? INK : RED }); });
    stk(X - 10, 860, 1040, 160, w(7, 4, 'So the vitamins'), 'B1 · B2 · B3 · B5 (skip 4)\n+ lipoic acid: your body makes it', { size: 50, gap: 64, ding: true });
  });

  // ===== VO08 case file: no thiamine [Case file] =====
  K.casePage(K.S[8], c(8, 3) - 0.1, () => {
    K.caseCard(120, 110, 820, 560, { title: 'Back to our patient', t: K.S[8] + 0.1, lines: [
      ['heavy alcohol: poor diet', w(8, 0, 'Heavy alcohol')], ['+ poor thiamine absorption', w(8, 0, 'poor thiamine')], ['thiamine ↓ → TPP ↓', w(8, 0, 'poor thiamine') + 1],
      ['→ PDH (the gate) slows', w(8, 0, 'slows down'), { color: RED }]] });
    K.txt(1020, 130, 'brain ≈ all glucose → hit first', { t: w(8, 1, 'brain runs'), size: 52 });
    K.txt(1020, 210, 'pyruvate → [lactate ↑]', { t: w(8, 1, 'lactate'), size: 52 });
    K.txt(1020, 330, "Wernicke's encephalopathy", { t: w(8, 2, "Wernicke's"), size: 62, font: 'k' });
    K.txt(1020, 430, 'C · O · A', { t: w(8, 2, 'spells CoA'), size: 90, font: 'k' });
    K.txt(1450, 465, '(like CoA)', { t: w(8, 2, 'like coenzyme'), size: 44, color: SOFT });
    [['[C]onfusion', 'Confusion'], ['[O]phthalmoplegia (eyes)', 'Ophthalmoplegia'], ['[A]taxia (unsteady walk)', 'Ataxia']]
      .forEach(([s, cue], i) => K.txt(1020, 580 + i * 85, s, { t: w(8, 2, cue), size: 58 }));
    K.txt(120, 770, 'untreated → Korsakoff (memory loss)', { t: w(8, 2, 'Ataxia') + 1.2, size: 48, color: SOFT });
  });
  K.casePage(c(8, 3), next(8), () => {
    K.txt(120, 120, 'glucose → more pyruvate at a shut gate', { t: w(8, 3, 'pushed more'), size: 52 });
    stk(120, 220, 820, 190, w(8, 3, 'thiamine is given'), 'Thiamine BEFORE\nglucose', { size: 70, gap: 80, ding: true });
    K.polaroid(1180, 90, 560, 315, 'flow:05', c(8, 4), { caption: 'polished white rice', rot: 3 });
    K.txt(120, 500, 'Beriberi (thiamine ↓)', { t: w(8, 4, 'beriberi'), size: 64, font: 'k' });
    K.compare(120, 630, { title: 'Dry', t: w(8, 4, 'Dry beriberi'), items: [['nerves: peripheral neuropathy', w(8, 4, 'damages nerves')]] },
      { title: 'Wet', t: w(8, 4, 'Wet beriberi'), items: [['heart failure (high-output)', w(8, 4, 'heart failure')], ['swelling (oedema)', w(8, 4, 'swelling')]] }, { w: 760, size: 52 });
  });

  // ===== VO09 arsenic and PDH deficiency [Cinema 3D A3 → Notebook] =====
  const a9 = F3(K.S[9], c(9, 2), 3, 0, 10);
  K.cine(K.S[9], c(9, 2) - 0.1, () => {
    K.txt(120, 70, 'Two ways to jam the gate', { t: K.S[9] + 0.2, size: 56 });
    K.txt(120, 150, 'Jam 1: [arsenite]', { t: w(9, 1, 'First, arsenic'), size: 84, font: 'k' });
    K.txt(120, 330, 'grabs both –SH of lipoic acid', { t: w(9, 1, 'grabs'), size: 56 });
    K.txt(120, 420, '→ the E2 arm stops swinging', { t: w(9, 1, 'stops swinging'), size: 56 });
    lab(1330, 250, 'arsenic', 1225, 405, at(a9, 4.6, c(9, 2)));
    stk(120, 820, 1200, 150, w(9, 1, 'Classic exam clues'), 'vomiting · rice-water diarrhoea · garlic breath', { size: 50 });
  });
  card3(c(9, 2), next(9), 1, 5);
  K.page(c(9, 2), next(9), () => {
    K.heading('Jam 2: PDH deficiency', c(9, 2));
    K.txt(X, 230, 'inherited · X-linked · PDHA1 gene (E1α)', { t: w(9, 2, 'E one alpha'), size: 50 });
    K.chain(X, 330, [{ label: 'gate barely opens', t: w(9, 3, 'barely opens') }, { label: 'pyruvate ↑', t: w(9, 3, 'backs up') },
      { label: 'lactate ↑ + alanine ↑', t: w(9, 3, 'lactate and alanine') }, { label: 'lactic acidosis · brain damage', t: w(9, 3, 'lactic acidosis'), color: RED }], { dir: 'v', step: 100, size: 50 });
    K.txt(1420, 330, 'Ketogenic diet', { t: w(9, 4, 'ketogenic diet'), size: 56, font: 'k' });
    K.txt(1420, 410, 'fat · ketone bodies', { t: w(9, 4, 'Fats and ketone'), size: 50 });
    K.txt(1420, 480, '→ acetyl-CoA', { t: w(9, 4, 'make acetyl'), size: 50 });
    K.txt(1420, 550, '(skips the gate)', { t: w(9, 4, 'without using'), size: 44, color: SOFT });
    stk(X - 10, 770, 1040, 220, w(9, 5, 'In your exam'), 'PDH deficiency → lactic acidosis\n(pyruvate diverted to lactate)\nketogenic diet: lysine + leucine', { size: 48, gap: 62, ding: true });
  });

  // ===== VO10 who locks the gate [Notebook → Cinema 3D A2 → Notebook] =====
  card3(K.S[10], c(10, 1), 2, 0);
  K.page(K.S[10], c(10, 1) - 0.1, () => {
    K.heading('Who locks the gate?', c(10, 0));
    gateD(X + 40, 420, c(10, 0) + 0.4, { len: 260 });
    lockD(X + 330, 400, w(10, 0, 'padlock'));
    K.txt(X + 500, 380, 'phosphate = padlock', { t: w(10, 0, 'A phosphate'), size: 60, font: 'k' });
    K.txt(X + 500, 470, '(analogy)', { t: w(10, 0, 'analogy'), size: 46, color: SOFT });
  });
  const tB10 = c(10, 3), a10 = F3(c(10, 1), tB10, 2, 0, 12);
  K.cine(c(10, 1), tB10 - 0.1, () => {
    K.txt(120, 70, 'PDH [kinase] adds the phosphate', { t: c(10, 1), size: 66, font: 'k' });
    lab(200, 330, 'kinase', 640, 470, at(a10, 3, tB10));
    K.circle(1009, 686, 64, 58, at(a10, 4.3, tB10), { color: '#FFFFFF', hl: false, width: 6 });
    lab(1180, 840, 'phosphate = padlock on', 1060, 730, at(a10, 4.5, tB10));
    K.txt(120, 180, 'E1 greys out → gate [closed]', { t: w(10, 1, 'gate closed'), size: 58 });
    K.txt(120, 950, 'PDH [phosphatase] takes it off → gate open', { t: w(10, 2, 'PDH phosphatase'), size: 58 });
  });
  card3(tB10, next(10), 2, 6);
  K.page(tB10, next(10), () => {
    K.heading('Padlock on · padlock off', tB10);
    K.compare(X, 240, { title: 'LOCK', t: w(10, 3, 'get locked'), items: [['kinase ↑: ATP', w(10, 3, 'ATP')], ['NADH, acetyl-CoA', w(10, 3, 'NADH')]] },
      { title: 'OPEN', t: w(10, 4, 'When does it open'), items: [['kinase ↓: pyruvate, ADP', w(10, 4, 'Pyruvate and ADP')], ['phosphatase ↑: Ca²⁺ (muscle)', w(10, 4, 'calcium')],
        ['insulin (fat tissue)', w(10, 4, 'insulin')]] }, { w: 420, size: 44, gap: 68 });
    lockD(X + 200, 270, w(10, 3, 'get locked') + 0.4);
    lockD(X + 680, 270, w(10, 4, 'When does it open') + 0.4, { open: true });
    K.txt(X, 580, '+ NADH, acetyl-CoA also slow PDH directly', { t: w(10, 3, 'own products'), size: 46, color: SOFT });
    stk(X - 10, 690, 1040, 220, w(10, 5, 'In your exam'), 'phosphorylated (PDH kinase) = OFF\ndephosphorylated (phosphatase) = ON', { size: 52, gap: 72, ding: true });
  });

  // ===== VO11 exam trap 1 [Notebook + Theo] =====
  const trapT = (o, pose) => { K.theoOut(o.t0 - 0.3, o.t1); K.trap(o); K.page(o.t0, o.t1, () => K.theo(pose, 70, 1060 - 600 - 10, 600, { t: o.t0 + 0.3 })); };
  trapT({ t0: K.S[11], t1: next(11), wrong: 'phosphorylated = switched ON', wrongT: w(11, 0, 'you assume'), right: ['Phosphorylated PDH = OFF', 'P = phosphate = padlock'], rightT: w(11, 1, 'Not here'),
    why: [['(glycogen phosphorylase is the opposite)', w(11, 2, 'P for phosphate')]] }, 'point');

  // ===== VO12 checkpoint 1 =====
  card3(K.S[12], next(12), 3, 5);
  K.mcq({ v: 12, t0: K.S[12], t1: next(12), title: 'Checkpoint 1', q: ['Arsenic poisoning: which PDH cofactor', 'is directly targeted?'], qT: w(12, 1, 'poisoned'),
    opts: [['A', 'thiamine pyrophosphate'], ['B', 'lipoic acid'], ['C', 'FAD'], ['D', 'biotin']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(12, 1, s)), answer: 1,
    why: [['arsenite binds both –SH of lipoic acid → the arm stops', w(12, 3, 'Arsenite binds')]] });
  K.page(K.S[12], next(12), () => stk(X + 10, 915, 760, 110, w(12, 3, 'Biotin'), 'biotin → carboxylases (Part 3)', { size: 50 }));

  // ===== VO13 Part 2: onto the roundabout [Cinema Flow 01 → 3D B 0-10.5 → wheel] =====
  FL(K.S[13], c(13, 1), 1, { off: 60 });
  K.cine(K.S[13], c(13, 1) - 0.1, () => {
    K.cineTitle(K.S[13] + 0.2, 'The [Krebs cycle]', { part: 'Part 2' });
    K.txt(120, 600, 'citric acid cycle · TCA cycle', { t: w(13, 0, 'citric acid'), size: 58 });
    K.txt(120, 690, 'runs in the mitochondrial matrix', { t: w(13, 0, 'mitochondrial matrix'), size: 54 });
  });
  const tW13 = c(13, 3), b13 = F3(c(13, 1), tW13, 4, 0, 10.5);
  K.cine(c(13, 1), tW13 - 0.1, () => {
    K.txt(120, 70, 'Back to the roundabout', { t: c(13, 1), size: 62, font: 'k' });
    K.txt(120, 170, '(analogy → real names)', { t: c(13, 1) + 0.5, size: 46, color: TAG });
    labO(120, 330, 'car → [oxaloacetate] (4C)', 1210, 240, w(13, 1, 'oxaloacetate'), w(13, 1, 'two-carbon passenger'));
    labO(120, 450, 'passenger → [acetyl-CoA] (2C)', 1240, 165, w(13, 1, 'acetyl coenzyme A'), w(13, 2, 'Four plus two'));
    K.txt(120, 640, 'step 1: 4C + 2C → [6C]', { t: w(13, 2, 'Four plus two'), size: 64, font: 'k' });
    K.txt(120, 740, '= citrate (citrate synthase)', { t: w(13, 2, 'citrate'), size: 54 });
    lab(1450, 40, 'CoA leaves', 1240, 175, Math.max(w(13, 2, 'citrate'), at(b13, 9.5, tW13)));
  });
  wpage(tW13, next(13), { ring: tW13, names: st(tW13 + 0.3, 0).map((t, i) => i ? w(13, 4, ['', 'Isocitrate', 'Alpha-ketoglutarate', 'Succinyl', 'Succinate', 'Fumarate', 'Malate', 'Oxaloacetate'][i]) : t),
    cc: [tW13 + 0.6], arcs: [tW13 + 0.6], entry: tW13 + 0.4, tags: tW13 + 1.2 }, () => {
    K.heading('Eight stops', tW13, { x: X2 });
    K.txt(X2, 250, 'stop 1: 4C + 2C → [6C]', { t: tW13 + 0.5, size: 54, font: 'k' });
    K.txt(X2, 330, 'citrate synthase', { t: tW13 + 0.8, size: 46, color: SOFT });
    const mw = ['Citrate', 'Is', "Krebs'", 'Starting', 'Substrate', 'For', 'Making', 'Oxaloacetate'];
    K.mnemonic(X2, 450, mw, mw.map(s => w(13, 3, s)), { size: 58, wrap: 1840 });
  });

  // ===== VO14 steps two to four: two carbons out [wheel → 3D B 16-32 → wheel → Flow 04] =====
  wpage(K.S[14], c(14, 1) - 0.1, done(K.S[14], 1, { cc: setAt([K.S[14] + 0.4], 1, w(14, 0, 'Same six')), arcs: setAt([K.S[14] + 0.4], 1, w(14, 0, 'Aconitase')) }), () => {
    K.heading('Step 2', K.S[14], { x: X2 });
    K.txt(X2, 250, 'aconitase', { t: w(14, 0, 'Aconitase'), size: 64, font: 'k' });
    K.txt(X2, 350, 'citrate → isocitrate', { t: w(14, 0, 'reshapes'), size: 54 });
    K.txt(X2, 440, 'same [6C], rearranged', { t: w(14, 0, 'Same six'), size: 54 });
  });
  const tW14 = c(14, 3), b14 = F3(c(14, 1), tW14, 4, 16, 32);
  K.cine(c(14, 1), tW14 - 0.1, () => {
    K.txt(120, 70, 'Step 3 · isocitrate DH', { t: c(14, 1), size: 62, font: 'k' });
    K.txt(120, 170, '6C → [5C]', { t: w(14, 1, 'Six carbons'), size: 92, font: 'k' });
    lab(1500, 130, 'CO₂ out', 1650, 400, Math.max(w(14, 1, 'carbon dioxide'), at(b14, 19, tW14)));
    lab(1560, 600, 'NADH #1', 1790, 500, Math.max(w(14, 1, 'first NADH'), at(b14, 22, tW14)));
    K.txt(120, 360, 'Step 4 · α-KG DH', { t: c(14, 2), size: 62, font: 'k' });
    K.txt(120, 460, '5C → [4C]', { t: w(14, 2, 'Five becomes four'), size: 92, font: 'k' });
    lab(1680, 730, 'CO₂ out', 1560, 610, Math.max(w(14, 2, 'Another carbon'), at(b14, 27, tW14)));
    lab(1650, 900, 'NADH #2', 1610, 830, Math.max(w(14, 2, 'another NADH'), at(b14, 30, tW14)));
    K.txt(120, 640, 'CoA clips on → succinyl-CoA', { t: w(14, 2, 'succinyl'), size: 54 });
  });
  wpage(tW14, c(14, 4) - 0.1, done(tW14, 4), () => {
    K.heading('Steps 3 + 4', tW14, { x: X2 });
    K.txt(X2, 250, '3  isocitrate DH: CO₂ + NADH', { t: tW14 + 0.5, size: 48 });
    K.txt(X2, 320, '4  α-KG DH: CO₂ + NADH', { t: tW14 + 0.8, size: 48 });
    stk(X2 - 10, 430, 640, 340, w(14, 3, 'built like'), 'α-KG DH = PDH twin\nsame 5 cofactors:\nTender Loving\nCare For Nancy', { size: 52, gap: 70, ding: true });
    K.txt(X2, 830, 'no thiamine / arsenic → both hit', { t: w(14, 3, 'hit both'), size: 48, color: RED });
  });
  FL(c(14, 4), next(14), 4);
  K.cine(c(14, 4), next(14), () => {
    K.txt(120, 70, 'CO₂ out, like rising dough', { t: c(14, 4), size: 54, color: TAG });
    K.cineTitle(c(14, 4) + 0.1, '2 carbons in · [2 CO₂ out]', { y: 820, size: 84 });
    K.txt(120, 960, 'not the same two carbons · the count is what matters', { t: w(14, 4, 'Strictly'), size: 46 });
  });

  // ===== VO15 steps five to eight: back to the start [wheel → 3D B 38-46 → 3D B 46-58.5 → wheel] =====
  const q15 = done(K.S[15], 4);
  setAt(q15.cc, 4, w(15, 1, 'Step five')); setAt(q15.arcs, 4, w(15, 1, 'Step five')); setAt(q15.prod, 4, w(15, 1, 'one GTP'));
  wpage(K.S[15], c(15, 2) - 0.1, q15, () => {
    K.heading('Rebuilding the car', K.S[15], { x: X2 });
    K.txt(X2, 250, '4C now → back to oxaloacetate', { t: w(15, 0, 'rebuilds'), size: 48, color: SOFT });
    K.txt(X2, 360, '5  succinyl-CoA synthetase', { t: w(15, 1, 'Succinyl CoA synthetase'), size: 50, font: 'k' });
    K.txt(X2, 450, 'thioester bond → [GTP]', { t: w(15, 1, 'one GTP'), size: 54 });
    K.txt(X2, 560, 'the only substrate-level', { t: w(15, 1, 'only substrate'), size: 50 });
    K.txt(X2, 630, 'phosphorylation', { t: w(15, 1, 'only substrate') + 0.4, size: 50 });
  });
  const b15 = F3(c(15, 2), c(15, 3), 4, 38, 46);
  K.cine(c(15, 2), c(15, 3) - 0.1, () => {
    K.txt(120, 70, 'Step 6 · succinate DH', { t: c(15, 2), size: 62, font: 'k' });
    K.txt(120, 170, 'succinate → fumarate', { t: w(15, 2, 'Succinate becomes'), size: 56 });
    lab(120, 300, 'built into the inner membrane', 730, 560, w(15, 2, 'inner mitochondrial'));
    K.txt(120, 420, '= complex II of the ETC', { t: w(15, 2, 'complex two'), size: 56 });
    lab(120, 900, '[FADH₂] stays in the membrane', 765, 680, Math.max(w(15, 2, 'making FADH'), at(b15, 42, c(15, 3))));
  });
  const b15b = F3(c(15, 3), c(15, 5), 4, 46, 58.5);
  K.cine(c(15, 3), c(15, 5) - 0.1, () => {
    K.txt(120, 70, 'Step 7 · fumarase', { t: c(15, 3), size: 62, font: 'k' });
    K.txt(120, 170, '+ H₂O → malate', { t: w(15, 3, 'adds water'), size: 56 });
    lab(120, 280, 'water joins', 915, 405, Math.max(w(15, 3, 'adds water'), at(b15b, 49, c(15, 5))));
    K.txt(120, 450, 'Step 8 · malate DH', { t: c(15, 4), size: 62, font: 'k' });
    K.txt(120, 550, '→ oxaloacetate + [NADH #3]', { t: w(15, 4, 'makes oxaloacetate'), size: 56 });
    lab(1150, 30, 'NADH #3', 965, 150, Math.max(w(15, 4, 'third NADH'), at(b15b, 55.5, c(15, 5))));
    K.txt(120, 900, 'the car is back at the start (4C)', { t: Math.max(w(15, 4, 'third NADH') + 0.6, at(b15b, 57, c(15, 5))), size: 56 });
  });
  wpage(c(15, 5), next(15), done(c(15, 5), 8, { close: c(15, 5) + 1.4 }), () => { const t0 = c(15, 5), x0 = X2 + 20;
    K.heading('Odd thing', t0, { x: X2 });
    K.path(`M${x0} 620 Q ${x0 + 100} 450 ${x0 + 200} 452 Q ${x0 + 290} 455 ${x0 + 310} 870`, { t: w(15, 5, 'positive delta G'), dur: 1.0, width: 6, sfx: false });
    K.txt(X2, 300, 'step 8: ΔG°′ ≈ [+30] kJ/mol', { t: w(15, 5, 'positive delta G') + 0.2, size: 48 });
    K.txt(X2, 360, '(uphill)', { t: w(15, 5, 'positive delta G') + 0.5, size: 42, color: SOFT });
    K.txt(x0 + 345, 640, 'step 1: ≈ [−32]', { t: w(15, 5, 'step one pulls'), size: 48 });
    K.txt(x0 + 345, 700, '(steep downhill)', { t: w(15, 5, 'step one pulls') + 0.3, size: 40, color: SOFT });
    K.arrow(x0 + 255, 820, x0 + 120, 560, w(15, 5, 'pulls') + 0.3, { bend: -0.2 });
    K.txt(x0 + 20, 740, 'pulls', { t: w(15, 5, 'pulls') + 0.5, size: 50, font: 'k', color: RED });
    K.txt(X2, 880, 'coupling, like last video', { t: w(15, 5, 'Coupling'), size: 50 });
  });

  // ===== VO16 what one turn makes [wheel → product card + vans] =====
  const t16 = K.S[16];
  wpage(t16, c(16, 2) - 0.1, done(t16, 8, { close: t16 + 1.2 }), o => {
    K.heading('One turn makes', t16, { x: X2 });
    [['3 × NADH', 'Three NADH', [2, 3, 7]], ['1 × FADH₂', 'One FADH', [5]], ['1 × GTP', 'One GTP', [4]], ['2 × CO₂', 'Two carbon', []]].forEach(([s, cue, idx], k) => { const t = w(16, 1, cue);
      K.txt(X2, 260 + k * 110, s, { t, size: 70, font: 'k' });
      idx.forEach((i, j) => { const [cx, cy, rx, ry] = o[i].pc; K.circle(cx, cy, rx, ry, t + j * 0.2, { width: 7, sfx: j ? false : undefined }); }); });
  });
  card3(c(16, 2), next(16), 4, 58.5, { speed: 0.05 });
  K.page(c(16, 2), next(16), () => {
    K.txt(X, 110, '3 · 1 · 1 · 2', { t: w(16, 2, 'Three, one'), size: 150, font: 'k' });
    K.txt(X + 20, 300, '(say it like a phone number)', { t: w(16, 2, 'phone number'), size: 46, color: SOFT });
    K.txt(X, 390, '3 NADH · 1 FADH₂ · 1 GTP · 2 CO₂', { t: w(16, 2, 'Three, one') + 0.8, size: 56 });
    K.txt(X, 510, 'almost no ATP directly', { t: w(16, 3, 'Almost no ATP'), size: 52 });
    K.txt(X + 560, 516, '(analogy)', { t: w(16, 3, 'still the analogy'), size: 44, color: SOFT });
    ['NADH', 'NADH', 'FADH₂'].forEach((s, i) => vanD(X + i * 235, 620, w(16, 3, 'delivery vans') + i * 0.3, s));
    K.arrow(X + 700, 660, X + 830, 660, w(16, 3, 'heading for'), { bend: 0 });
    K.txt(X + 850, 620, 'ETC', { t: w(16, 3, 'electron transport'), size: 66, font: 'k' });
    K.txt(X + 850, 700, '(next video)', { t: w(16, 3, 'electron transport') + 0.3, size: 40, color: SOFT });
    stk(X - 10, 820, 1040, 170, w(16, 4, 'In your exam'), 'per acetyl-CoA: 3 NADH · 1 FADH₂\n1 GTP · 2 CO₂ (one turn)', { size: 52, gap: 66, ding: true });
  });

  // ===== VO17 worked example: the ATP count [Notebook] =====
  card3(K.S[17], next(17), 4, 58.5, { speed: 0.05 });
  K.worked({ t0: K.S[17], t1: c(17, 5) - 0.1, title: 'Worked example: ATP per turn', given: [['NADH ≈ 2.5 ATP · FADH₂ ≈ 1.5 ATP (modern values)', w(17, 1, 'Each NADH')]],
    steps: [['3 NADH × 2.5 = 7.5', w(17, 2, 'Three NADH')], ['1 FADH₂ × 1.5 = 1.5', w(17, 2, 'One FADH')], ['1 GTP = 1', w(17, 2, 'One GTP')], ['7.5 + 1.5 + 1', w(17, 3, 'Seven and a half')]],
    answer: ['= 10 ATP per acetyl-CoA', w(17, 3, 'ten ATP')] });
  K.page(K.S[17], c(17, 5) - 0.1, () => {
    K.txt(X, 880, 'older books: 3 × 3 + 2 + 1 = [12]', { t: w(17, 4, 'Older books'), size: 52 });
    K.txt(X, 960, 'use your syllabus values · say which', { t: w(17, 4, 'syllabus'), size: 44, color: SOFT });
  });
  K.worked({ t0: c(17, 5), t1: next(17), title: 'Now a whole glucose', steps: [['PDH: 2 NADH × 2.5 = 5', w(17, 5, 'two NADH')], ['TCA: 2 turns × 10 = 20', w(17, 5, 'Two turns')],
    ['from pyruvate on: 5 + 20 = 25', w(17, 5, 'twenty-five')], ['+ glycolysis ≈ 5–7', w(17, 6, 'Add about'), { note: '(2 ATP + 2 NADH)' }]], answer: ['≈ 30–32 ATP per glucose', w(17, 6, 'thirty to thirty-two')] });
  K.page(c(17, 5), next(17), () => K.txt(X, 820, '2 pyruvates = 2 trips through the gate, 2 turns', { t: w(17, 5, 'Two pyruvates'), size: 46, color: SOFT }));

  // ===== VO18 case file: lethal synthesis [Case file → 3D B2 → Case file] =====
  K.casePage(K.S[18], c(18, 1) - 0.1, () => {
    K.caseCard(120, 110, 900, 480, { title: 'Fluoroacetate', t: K.S[18] + 0.1, lines: [['rat poison', w(18, 0, 'rat poison')], ['made by some plants', w(18, 0, 'some plants')],
      ['on its own: blocks nothing', w(18, 0, "doesn't block")]] });
    K.polaroid(1180, 130, 560, 315, '3d:05', K.S[18] + 0.6, { caption: 'a poisoned passenger', rot: 3 });
  });
  const b18 = F3(c(18, 1), c(18, 3), 5, 0, 12);
  K.cine(c(18, 1), c(18, 3) - 0.1, () => {
    K.txt(120, 70, 'treated like acetate', { t: c(18, 1), size: 62, font: 'k' });
    K.txt(120, 170, 'citrate synthase → [fluorocitrate]', { t: w(18, 1, 'builds it into'), size: 56 });
    lab(1640, 480, 'fluorine', 1545, 360, at(b18, 3, c(18, 3)));
    lab(1600, 170, 'jams step 2', 1410, 320, w(18, 1, 'blocks aconitase'));
    K.txt(120, 270, '✗ aconitase (step 2)', { t: w(18, 1, 'blocks aconitase'), size: 56 });
    lab(820, 30, 'the roundabout jams', 1130, 215, w(18, 2, 'jams'));
    K.txt(120, 820, 'citrate piles up', { t: w(18, 2, 'Citrate piles up'), size: 56 });
    K.txt(120, 910, 'heart + brain: energy fails', { t: w(18, 2, 'heart and brain'), size: 56 });
  });
  K.casePage(c(18, 3), next(18), () => { const t = c(18, 3);
    K.chain(140, 140, [{ label: 'fluoroacetate', t }, { label: 'fluorocitrate', t: t + 0.5, sub: '(made by citrate synthase)' }, { label: '✗ aconitase (step 2)', t: t + 1 },
      { label: 'citrate ↑ · ATP ↓', t: t + 1.5, color: RED }], { dir: 'v', step: 150, size: 60 });
    K.box(1060, 360, 760, 160, w(18, 3, 'lethal synthesis'), { width: 8, color: RED });
    K.txt(1440, 385, 'LETHAL SYNTHESIS', { t: w(18, 3, 'lethal synthesis') + 0.1, size: 74, font: 'k', color: RED, pop: true, align: 'center' });
    K.txt(1060, 600, 'the cell makes the real poison itself', { t: w(18, 3, 'cell makes'), size: 50 });
  });

  // ===== VO19 exam trap 2 [Notebook + Theo] =====
  trapT({ t0: K.S[19], t1: next(19), wrong: 'no step uses O₂ → anaerobic', wrongT: w(19, 0, 'tempting'), right: ['TCA cycle = strictly AEROBIC', 'needs NAD⁺ + FAD back from ETC'], rightT: w(19, 1, "It isn't"),
    why: [['TCA → NADH → ETC → O₂ → NAD⁺ → TCA', w(19, 1, 'regenerated')], ['no O₂ → no NAD⁺ → the cycle stops', w(19, 2, 'No oxygen')]] }, 'explain');

  // ===== VO20 checkpoint 2 =====
  card3(K.S[20], next(20), 4, 41.5, { speed: 0.1 });
  K.mcq({ v: 20, t0: K.S[20], t1: next(20), title: 'Checkpoint 2', q: ['Which Krebs enzyme sits in the inner', 'membrane and makes FADH₂?'], qT: w(20, 1, 'Which enzyme'),
    opts: [['A', 'isocitrate dehydrogenase'], ['B', 'succinate dehydrogenase'], ['C', 'malate dehydrogenase'], ['D', 'aconitase']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(20, 1, s)), answer: 1,
    why: [['complex II → electrons straight to the chain', w(20, 3, 'complex two')], ['A and C make NADH, not FADH₂', w(20, 3, 'A and C')]] });

  // ===== VO21 Part 3: three traffic lights [part title → wheel + lights → 3D C 0-18 → chart] =====
  card(K.S[21], c(21, 1), 1, 90);
  K.partTitle(K.S[21], c(21, 1) - 0.1, 3, 'Lights and exits', "control · the roundabout's other job", w(21, 0, 'Control'));
  const t21 = c(21, 1), q21 = done(t21, 8, { prod: undefined, close: t21 + 1.2, lights: ['Citrate synthase', 'isocitrate dehydrogenase', 'alpha-ketoglutarate'].map(s => w(21, 2, s)) });
  wpage(t21, c(21, 3) - 0.1, q21, () => {
    K.heading('Why control it?', t21, { x: X2 });
    K.txt(X2, 250, 'ATP full → burning more = waste', { t: w(21, 1, 'full of ATP'), size: 50 });
    K.txt(X2, 360, '3 traffic lights', { t: w(21, 2, 'three traffic lights'), size: 60, font: 'k' });
    K.txt(X2 + 420, 372, '(analogy)', { t: w(21, 2, 'Analogy again'), size: 42, color: SOFT });
    [['1  citrate synthase', 'Citrate synthase'], ['3  isocitrate DH', 'isocitrate dehydrogenase'], ['4  α-KG DH', 'alpha-ketoglutarate']]
      .forEach(([s, cue], i) => K.txt(X2, 460 + i * 75, s, { t: w(21, 2, cue), size: 52 }));
    K.txt(X2, 700, 'the one-way (irreversible) steps', { t: w(21, 2, 'one-way steps'), size: 46, color: SOFT });
  });
  const t21c = c(21, 5), c21 = F3(c(21, 3), t21c, 6, 0, 18);
  K.cine(c(21, 3), t21c - 0.1, () => {
    K.txt(120, 60, '[RED] when energy is high', { t: c(21, 3), size: 62, font: 'k' });
    K.txt(120, 160, 'ATP + NADH inhibit them', { t: w(21, 3, 'ATP and NADH'), size: 54 });
    K.txt(120, 240, '+ citrate, succinyl-CoA', { t: w(21, 3, 'Citrate and succinyl'), size: 50 });
    K.txt(120, 310, '(slow the enzymes that make them)', { t: w(21, 3, 'slow the enzymes'), size: 44, color: TAG });
    lab(120, 420, 'tokens pile up', 1090, 345, Math.max(c(21, 3) + 0.8, at(c21, 4, t21c)));
    lab(1520, 330, 'lights only at\nstops 1, 3, 4', 1370, 480, c(21, 3) + 1.2);
    K.txt(120, 600, '[GREEN] when energy is needed', { t: c(21, 4), size: 62, font: 'k' });
    K.txt(120, 700, 'ADP → isocitrate DH', { t: w(21, 4, 'ADP switches'), size: 54 });
    K.txt(120, 780, 'Ca²⁺ (moving muscle) → both DHs', { t: w(21, 4, 'Calcium'), size: 54 });
    K.txt(120, 880, 'cars speed up', { t: w(21, 4, 'speeds up'), size: 54 });
    lab(1480, 640, 'ADP + Ca²⁺ arrive', 1285, 520, Math.max(w(21, 4, 'ADP switches'), at(c21, 11, t21c)));
  });
  card3(t21c, next(21), 6, 14);
  K.page(t21c, next(21), () => {
    K.heading('Traffic lights', t21c);
    K.compare(X, 240, { title: 'RED', t: t21c + 0.2, items: [['ATP, NADH: all three', t21c + 0.5], ['+ citrate, succinyl-CoA', t21c + 0.8]] },
      { title: 'GREEN', t: t21c + 0.4, items: [['ADP → ICDH', t21c + 0.9], ['Ca²⁺ → ICDH + α-KG DH', t21c + 1.2]] }, { w: 480, size: 46, gap: 70 });
    lightD(X + 220, 280, t21c + 0.3, RED, { s: 0.8 });
    lightD(X + 760, 280, t21c + 0.5, GREEN, { s: 0.8 });
    K.txt(X, 560, 'isocitrate DH = rate-limiting', { t: w(21, 5, 'pacemaker'), size: 60, font: 'k' });
    K.txt(X, 640, '(the pacemaker)', { t: w(21, 5, 'pacemaker') + 0.4, size: 46, color: SOFT });
    K.highlight(X - 5, 625, K.measure('isocitrate DH', 60, 'k') + 10, w(21, 5, 'pacemaker') + 0.6, 16);
    stk(X - 10, 740, 1040, 220, w(21, 5, 'In your exam'), 'ICDH: rate-limiting enzyme\n✗ ATP, NADH · ✓ ADP, Ca²⁺', { size: 56, gap: 76, ding: true });
  });

  // ===== VO22 the exits: an amphibolic cycle [3D C 14-32 → wheel + exits] =====
  const t22w = c(22, 2), c22 = F3(K.S[22], t22w, 6, 14, 32);
  K.cine(K.S[22], t22w - 0.1, () => {
    K.txt(120, 60, 'The other job: [exits]', { t: K.S[22] + 0.2, size: 66, font: 'k' });
    K.txt(120, 160, 'some cars leave instead of going round', { t: w(22, 0, 'some cars'), size: 50 });
    lab(120, 330, 'citrate → fatty acids, cholesterol', 1310, 215, Math.max(w(22, 1, 'Citrate leaves'), at(c22, 18.6, t22w)));
    K.label(1660, 600, 'α-KG →\nglutamate', 1600, 725, Math.max(w(22, 1, 'Alpha-ketoglutarate makes'), at(c22, 22, t22w)), { size: 54 });
    lab(1420, 960, 'succinyl-CoA → haem', 1345, 985, Math.max(w(22, 1, 'Succinyl coenzyme A makes'), at(c22, 25.6, t22w)));
    lab(120, 520, 'OAA → aspartate', 760, 352, Math.max(w(22, 1, 'aspartate'), at(c22, 29, t22w)));
    lab(120, 620, '+ glucose (liver)', 880, 250, Math.max(w(22, 1, 'glucose'), at(c22, 29.5, t22w)));
  });
  wpage(t22w, next(22), { ring: t22w, names: st(t22w + 0.1), cc: st(t22w + 0.4), arcs: st(t22w + 0.4), close: t22w + 1.4, entry: t22w + 0.2,
    exits: [w(22, 2, 'Fat'), w(22, 2, 'glutamate'), w(22, 2, 'haem'), w(22, 2, 'Aspartate')] }, () => {
    K.heading('The exits', t22w, { x: X2 });
    K.txt(X2, 240, 'F · G · H … then A · G', { t: w(22, 2, 'F, G, H'), size: 60, font: 'k' });
    [['[F]at ← citrate', 'Fat'], ['[G]lutamate ← α-KG', 'glutamate'], ['[H]aem ← succinyl-CoA', 'haem'], ['[A]spartate, [G]lucose ← OAA', 'Aspartate']]
      .forEach(([s, cue], i) => K.txt(X2, 340 + i * 72, s, { t: w(22, 2, cue), size: 50 }));
    K.txt(X2, 650, 'amphi = both', { t: w(22, 3, 'Amphi'), size: 60, font: 'k' });
    K.txt(X2, 730, 'breaks down + builds up', { t: w(22, 3, 'breaks down'), size: 48, color: SOFT });
    stk(X2 - 10, 820, 650, 170, w(22, 4, 'In your exam'), 'TCA = amphibolic\ncatabolic + anabolic', { size: 52, gap: 66, ding: true });
  });

  // ===== VO23 refilling the roundabout: anaplerosis [Notebook → 3D C 32-40 → Notebook] =====
  card3(K.S[23], c(23, 2), 6, 30);
  K.page(K.S[23], c(23, 2) - 0.1, () => {
    K.heading('Refilling the roundabout', c(23, 0));
    K.txt(X, 250, 'every exit leaves it short', { t: w(23, 0, 'every exit'), size: 56 });
    K.txt(X, 330, 'OAA ↓ → acetyl-CoA has nothing to join', { t: w(23, 0, 'Lose too much'), size: 52 });
    K.txt(X, 470, '[anaplerosis] = filling up', { t: w(23, 1, 'anaplerosis'), size: 72, font: 'k' });
    K.txt(X, 580, '(Greek: ana + pleroo)', { t: w(23, 1, 'Greek'), size: 46, color: SOFT });
    K.txt(X, 690, 'slip roads that add cars', { t: w(23, 1, 'tops it up'), size: 54 });
    K.txt(X + 520, 698, '(analogy)', { t: w(23, 1, 'tops it up') + 0.4, size: 44, color: SOFT });
  });
  const t23n = c(23, 4), c23 = F3(c(23, 2), t23n, 6, 32, 40);
  K.cine(c(23, 2), t23n - 0.1, () => {
    K.txt(120, 60, 'The slip road', { t: c(23, 2), size: 66, font: 'k' });
    K.txt(120, 160, '[pyruvate carboxylase]', { t: w(23, 2, 'pyruvate carboxylase'), size: 60 });
    K.txt(120, 300, 'pyruvate + CO₂ → OAA', { t: w(23, 2, 'adds carbon dioxide'), size: 56 });
    K.txt(120, 390, 'uses ATP · needs [biotin]', { t: w(23, 2, 'uses ATP'), size: 56 });
    lab(120, 480, 'biotin badge', 1005, 212, Math.max(w(23, 2, 'needs biotin'), at(c23, 35, t23n)));
    K.txt(120, 640, 'acetyl-CoA [switches it on]', { t: w(23, 3, 'turns it on'), size: 56 });
    K.txt(120, 740, 'more passengers waiting → make more cars', { t: w(23, 3, 'Lots of passengers'), size: 50 });
    lab(1450, 330, 'acetyl-CoA crowds\nthe entrance', 1150, 290, w(23, 3, 'Acetyl coenzyme A'));
    K.txt(120, 830, '(analogy)', { t: w(23, 3, 'Lots of passengers') + 0.4, size: 44, color: TAG });
  });
  card3(t23n, next(23), 6, 38);
  K.page(t23n, next(23), () => {
    K.heading('Ways in', t23n);
    K.txt(X, 250, 'pyruvate + CO₂ + ATP → OAA', { t: t23n + 0.3, size: 56, font: 'k' });
    K.txt(X + 40, 335, 'pyruvate carboxylase · biotin', { t: t23n + 0.6, size: 48, color: SOFT });
    K.txt(X + 40, 405, '[+ acetyl-CoA] switches it on', { t: t23n + 0.9, size: 50 });
    K.txt(X, 530, 'glutamate → α-KG', { t: w(23, 4, 'glutamate becomes'), size: 52 });
    K.txt(X, 610, 'propionyl-CoA (odd-chain FA) → succinyl-CoA', { t: w(23, 4, 'propionyl'), size: 50 });
    stk(X - 10, 730, 1040, 170, w(23, 5, 'In your exam'), 'pyruvate carboxylase = main refill\nbiotin · activated by acetyl-CoA', { size: 52, gap: 66, ding: true });
  });

  // ===== VO24 exam trap 3 [Notebook + Theo] =====
  trapT({ t0: K.S[24], t1: next(24), wrong: 'fat → acetyl-CoA → net glucose', wrongT: w(24, 0, 'So can fat'), right: ['2C on · 2 CO₂ off → no net OAA', 'gate one-way → no pyruvate back'],
    rightT: w(24, 1, 'Two carbons get on'), why: [['even-chain fatty acids: no net glucose', w(24, 2, 'even-chain')], ['glutamate joins mid-cycle → it can', w(24, 2, 'like glutamate')]] }, 'tip');

  // ===== VO25 viva [Notebook + Theo] =====
  K.theoOut(K.S[25] - 0.3, next(25));
  K.page(K.S[25] - 0.2, next(25), () => { const t0 = K.S[25], p = K.pause(25);
    K.theo('think', 70, 1060 - 600 - 10, 600, { t: t0 });
    K.txt(860, 70, 'VIVA · answer out loud', { t: t0 + 0.2, size: 60, font: 'k', color: RED });
    K.box(860, 170, 960, 190, w(25, 1, 'Why is') - 0.2, { fill: '#FFFDF7' });
    K.txt(900, 195, 'Why is the TCA cycle amphibolic,', { t: w(25, 1, 'Why is'), size: 52, font: 'k' });
    K.txt(900, 270, 'and how is it kept from running dry?', { t: w(25, 1, 'how is it'), size: 52, font: 'k' });
    if (p) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(1340, 450, n, { t: p.t0 + i, size: 220, font: 'k', pop: true, out: p.t0 + i + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    K.txt(860, 410, 'marking points', { t: c(25, 3), size: 46, color: SOFT });
    [[['1.  catabolic: acetyl-CoA → 2 CO₂', '+ 3 NADH, FADH₂, GTP'], 'catabolic', 'making NADH', 490], [['2.  anabolic: exits F · G · H, A · G'], 'anabolic', null, 640],
      [['3.  anaplerosis: pyruvate carboxylase', '(biotin · + acetyl-CoA)'], 'Anaplerotic', 'biotin', 750]].forEach(([ls, cue, cue2, y], k) => { const t = w(25, 4 + k, cue);
      K.tick(885, y + 42, t); K.txt(950, y, ls[0], { t: t + 0.1, size: 52 });
      if (ls[1]) K.txt(1000, y + 64, ls[1], { t: w(25, 4 + k, cue2), size: 48, color: SOFT }); });
  });

  // ===== VO26 checkpoint 3 =====
  card3(K.S[26], c(26, 3), 6, 36);
  K.theoOut(c(26, 3) - 0.2, next(26));
  K.mcq({ v: 26, t0: K.S[26], t1: next(26), title: 'Checkpoint 3', q: ['Long fast: liver acetyl-CoA rises.', 'Which enzyme does it activate?'], qT: w(26, 1, 'During a long fast'),
    opts: [['A', 'pyruvate dehydrogenase'], ['B', 'pyruvate carboxylase'], ['C', 'PDH phosphatase'], ['D', 'citrate synthase']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(26, 1, s)), answer: 1,
    why: [['acetyl-CoA locks the gate (PDH kinase ↑)', w(26, 3, 'locks the gate')], ['… and opens the slip road → OAA → glucose', w(26, 3, 'At the same time')]] });
  K.page(c(26, 3), next(26), () => { const t = c(26, 3);
    K.txt(120, 470, 'pyruvate', { t: t + 0.2, size: 60, font: 'k' });
    K.arrow(350, 470, 450, 370, w(26, 3, 'locks the gate'), { bend: 0 });
    K.txt(460, 300, 'acetyl-CoA', { t: w(26, 3, 'locks the gate') + 0.2, size: 52, font: 'k' });
    lockD(480, 400, w(26, 3, 'PDH kinase'));
    K.cross(620, 420, w(26, 3, 'PDH kinase') + 0.3);
    K.arrow(350, 540, 450, 620, w(26, 3, 'At the same time'), { bend: 0 });
    K.txt(460, 610, 'OAA ✓', { t: w(26, 3, 'pushed toward'), size: 56, font: 'k' });
    K.txt(460, 680, '(pyruvate carboxylase)', { t: w(26, 3, 'At the same time') + 0.3, size: 38, color: SOFT });
    K.arrow(540, 740, 540, 820, w(26, 3, 'toward glucose'), { bend: 0 });
    K.txt(460, 830, 'glucose', { t: w(26, 3, 'toward glucose') + 0.2, size: 56, font: 'k' });
  });

  // ===== VO27 recap + final question [Notebook] =====
  const t27 = c(27, 0), tq = c(27, 7);
  K.theoOut(t27 - 0.3, tq);
  K.page(t27, tq - 0.1, () => {
    K.txt(130, 30, 'Recap', { t: t27, size: 70, font: 'k' });
    K.txt(130, 130, 'pyruvate → [PDH gate] → acetyl-CoA', { t: c(27, 1), size: 46 });
    const RG = { cx: 480, cy: 600, r: 205, s: 0.8 };
    wheel(RG, { ring: t27 + 0.3, names: st(t27 + 0.4, 0.08), cc: st(c(27, 3), 0.08), arcs: st(c(27, 3), 0.08), prod: st(w(27, 3, 'three, one'), 0.1), close: c(27, 3) + 0.8, entry: t27 + 0.5,
      lights: [c(27, 4), c(27, 4) + 0.15, c(27, 4) + 0.3], red: w(27, 4, 'Red lights'), exits: st(c(27, 5), 0.3).slice(0, 4) });
    stk(1000, 50, 840, 150, c(27, 1), 'Tender Loving Care For Nancy\nB1 · B2 · B3 · B5 (+ lipoic acid)', { size: 48, gap: 60 });
    stk(1000, 240, 400, 100, w(27, 2, 'padlock'), 'P = padlock', { size: 50 });
    stk(1440, 240, 400, 100, w(27, 2, "Wernicke's"), 'C·O·A = Wernicke', { size: 42 });
    stk(1000, 380, 840, 150, w(27, 3, 'Citrate Is'), "Citrate Is Krebs' Starting\nSubstrate For Making Oxaloacetate", { size: 44, gap: 58 });
    stk(1000, 570, 840, 100, w(27, 3, 'three, one'), '3 · 1 · 1 · 2 → 10 ATP (old books: 12)', { size: 46 });
    stk(1000, 710, 840, 100, c(27, 4), 'red: ATP, NADH · green: ADP, Ca²⁺', { size: 46 });
    stk(1000, 850, 840, 100, c(27, 5), 'exits F·G·H, A·G · refill: PC', { size: 46 });
    K.txt(480, 1000, '2.5 · 1.5 · 10 · 25 · 30–32', { t: w(27, 3, 'ten ATP'), size: 46, font: 'k', align: 'center' });
    K.txt(1000, 990, 'free mnemonic sheet → description', { t: w(27, 6, 'mnemonic sheet'), size: 44, color: SOFT });
  });
  card(tq, next(27), 1, 120);
  K.page(tq, next(27), () => {
    const s = K.sticky(X + 20, 160, 1000, 560, tq, { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'glutamate → glucose ✓', { t: w(27, 7, 'Glutamate can'), size: 58, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'acetyl-CoA from fat → glucose ✗', { t: w(27, 7, "can't"), size: 58, font: 'k', silent: true });
    K.txt(s.x, s.y + 220, 'Why? Use the roundabout.', { t: w(27, 7, 'Using the roundabout'), size: 58, font: 'k', silent: true });
    K.txt(X + 20, 820, 'answer in the comments ↓', { t: w(27, 7, 'explain why'), size: 60 });
  });

  // ===== VO28 end screen =====
  K.endScreen(K.S[28], { title: 'The electron transport\nchain & ATP synthase', titleT: w(28, 0, 'follow all that NADH'), sub: 'mitochondria · the rotating motor', bye: 'See you there.', byeT: w(28, 1, 'See you'),
    sources: "Lippincott Biochemistry 8e · Harper's 32e · Lehninger 8e" });
  K.page(K.S[28], K.END + 1, () => K.txt(560, 715, 'free mnemonic sheet + questions in the description ↓', { t: K.S[28] + 1.8, size: 40, color: SOFT, align: 'center', silent: true }));
});
