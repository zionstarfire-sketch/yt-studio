// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// The action potential: graded vs action, the spike step by step, refractory periods, strength–duration (VO01-VO25). Data only: builders live in tools/kit.js.
// Main look = Notebook. Signature: ONE hand-drawn voltage–time graph (spikeGraph) built phase by phase in Part 2 (VO09, VO11-VO13), back in Part 3 (VO17-VO18) and on the recap.
// Breaks: Cinema (K.full + K.cine, white ink on Flow/3D) and Case file (VO15).
// Flow frame sets (renders/phys-02-02-03-04-action-potential/flow, 24 fps): 01 dental syringe · 02 pufferfish · 03 pulse along a nerve fibre · 04 pore + tethered plug · 05 hand off a hot pan
// 3D frame sets (renders/phys-02-02-03-04-action-potential/3d, 24 fps) from edit/3d.html:
//   c01 = A Na⁺ channel states (30 s): 0-5 closed · 5.4-5.9 gate opens · 6-10.4 open · 10.4-11.3 ball swings in · 11.3-15.5 inactivated · 15.5-17.6 reset · 17.6-20 closed
//         · 20-25.5 side by side closed | inactivated · 25.8-30 left opens, right stays plugged
//   c02 = B graded vs AP (18 s): 1.5-6.5 ripple fades · 8-8.6 trigger at hillock · 8.6-15 pulse runs the whole axon
//   c03 = C blockers (20 s): 0-4 both open · 4-8.6 lidocaine crosses and blocks from inside (left) · 11-14.5 TTX corks right channel outside · 14.5-20 hold
// Label arrow targets: `node tools/proj3d.js "videos/phys-02-02-03-04-action-potential/edit/3d.html?s=A" <times>` (1920×1080).
Kit({
  vid: '/videos/phys-02-02-03-04-action-potential', n: 25,
  sets: {
    flow: { frames: '/renders/phys-02-02-03-04-action-potential/flow', clips: 'videos/phys-02-02-03-04-action-potential/clips' },
    '3d': { frames: '/renders/phys-02-02-03-04-action-potential/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const next = v => K.next(v);
  const FLN = ['', 'dental syringe', 'pufferfish', 'nerve pulse', 'plugged pore', 'hot pan'];
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: o.speed ?? 0.5, off: o.off || 0, label: `Flow shot 0${n} ${FLN[n]}` });
  // F3 returns f → t: when footage second f is on screen
  const F3 = (t0, t1, n, from, to) => { const sp = Math.min(1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed: sp, off: Math.round(from * 24), label: '3D ' + 'ABC'[n - 1] }); return f => t0 + (f - from) / sp; };
  const card = (t0, t1, n, off = 0) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, off, label: `Flow 0${n}\n${FLN[n]}` });
  const card3 = (t0, t1, n, from) => K.clip(t0, t1, '3d:0' + n, { speed: 0.4, off: Math.round(from * 24), label: '3D ' + 'ABC'[n - 1] });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const X2 = 1090, BLUEW = '#BFE3E8';   // notes column beside the big graphs

  // ---------- graph helpers ----------
  const mkG = (x0, x1, yTop, yBot, a0, a1, v0, v1) => ({ x0, x1, yTop, yBot, X: a => x0 + (a - a0) / (a1 - a0) * (x1 - x0), Y: v => yBot - (v - v0) / (v1 - v0) * (yBot - yTop) });
  const CR = (pts, n = 12) => { const out = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const s = k / n, s2 = s * s, s3 = s2 * s, f = (a, b, cc, d) => 0.5 * (2 * b + (-a + cc) * s + (2 * a - 5 * b + 4 * cc - d) * s2 + (-a + 3 * b - 3 * cc + d) * s3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } } out.push(pts[pts.length - 1]); return out; };
  const SPIKE = [[0, -70], [0.6, -70], [1.0, -69.5], [1.3, -64], [1.5, -55], [1.62, -30], [1.74, 5], [1.85, 27], [1.95, 32], [2.05, 28], [2.25, 0], [2.45, -40], [2.62, -66], [2.8, -77], [3.05, -80], [3.5, -77], [4.0, -72], [4.4, -70], [5, -70]];
  const WIDE = [[0, -70], [0.6, -70], [1.0, -69.5], [1.3, -64], [1.5, -55], [1.62, -30], [1.74, 5], [1.85, 27], [1.95, 32], [2.15, 30], [2.6, 5], [3.05, -35], [3.45, -64], [3.75, -73], [4.2, -72], [4.6, -70], [5, -70]];
  const SS = CR(SPIKE), SW = CR(WIDE);
  const poly = (G, S, a, b) => { const pts = S.filter(p => p[0] >= a - 1e-6 && p[0] <= b + 1e-6); const i0 = S.indexOf(pts[0]); if (i0 > 0) pts.unshift(S[i0 - 1]);
    return pts.map((p, i) => `${i ? 'L' : 'M'}${G.X(p[0]).toFixed(1)} ${G.Y(p[1]).toFixed(1)}`).join(' '); };
  // spikeGraph(G, cues, o): cues hold a time per part (undefined = not drawn). o.s = font scale, o.big = axis labels.
  const SEG = { rest: [0, 1.0], rise: [1.0, 1.5], up: [1.5, 1.95], down: [1.95, 2.62], under: [2.62, 3.5], back: [3.5, 5] };
  const spikeGraph = (G, q, o = {}) => { const s = o.s || 1, fs = n => Math.round(n * s), Y = G.Y, Xg = G.X;
    if (q.ax !== undefined) { K.path(`M${G.x0 - 20} ${Y(66)} L${G.x0 - 20} ${G.yBot} L${G.x1 + 10} ${G.yBot}`, { t: q.ax, dur: 0.5, width: 5 });
      K.txt(G.x0 - 10, Y(66) - fs(40), 'mV', { t: q.ax + 0.2, size: fs(40), color: SOFT, silent: true });
      K.txt(G.x1 - fs(60), G.yBot + 8, 'ms', { t: q.ax + 0.2, size: fs(40), color: SOFT, silent: true });
      [[0, '0']].concat(q.ref !== undefined ? [] : []).forEach(([v, l]) => K.txt(G.x0 - 32, Y(v) - fs(22), l, { t: q.ax + 0.3, size: fs(38), color: SOFT, align: 'right', silent: true }));
      K.path(`M${G.x0 - 28} ${Y(0)} L${G.x0 - 12} ${Y(0)}`, { t: q.ax + 0.3, dur: 0.1, width: 4, sfx: false }); }
    if (q.ref !== undefined) { [[60, '+60', 'ENa'], [-90, '−90', 'EK']].forEach(([v, l, n], i) => { const t = [].concat(q.ref)[i] ?? [].concat(q.ref)[0];
      K.path(`M${G.x0 - 20} ${Y(v)} L${G.x1} ${Y(v)}`, { t, dur: 0.4, width: 3, dash: '12 12', color: SOFT });
      K.txt(G.x0 - 32, Y(v) - fs(22), l, { t, size: fs(38), color: SOFT, align: 'right', silent: true });
      K.txt(G.x1 + 8, Y(v) - fs(22), n, { t: t + 0.2, size: fs(38), color: SOFT, silent: true }); }); }
    if (q.restTick !== undefined) K.txt(G.x0 - 32, Y(-70) - fs(22), '−70', { t: q.restTick, size: fs(38), color: SOFT, align: 'right', silent: true });
    if (q.th !== undefined) { K.path(`M${G.x0 - 20} ${Y(-55)} L${Xg(1.95)} ${Y(-55)}`, { t: q.th, dur: 0.4, width: 3, dash: '8 10' });
      K.txt(G.x0 - 32, Y(-55) - fs(22), '−55', { t: q.th, size: fs(38), align: 'right', silent: true });
      if (o.thLabel !== false) K.txt(G.x0 + 10, Y(-55) - fs(52), 'threshold', { t: q.th + 0.2, size: fs(40) }); }
    Object.entries(SEG).forEach(([k, [a, b]]) => { if (q[k] !== undefined) K.path(poly(G, SS, a, b), { t: q[k], dur: q.fast ? 0.25 : (k === 'up' ? 0.35 : 0.8), width: o.width || 6, sfx: false }); });
    if (q.over !== undefined) { const pts = SS.filter(p => p[1] >= 0); K.path(`M${Xg(pts[0][0])} ${Y(0)} ` + pts.map(p => `L${Xg(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ') + ` L${Xg(pts[pts.length - 1][0])} ${Y(0)} Z`,
      { t: q.over, dur: 0.4, width: 2, color: YEL, fill: YEL, hl: true, sfx: 'ui/marker-underline' }); }
    if (q.l1 !== undefined) { K.txt(Xg(0.1), Y(20), '1 · Upstroke', { t: q.l1, size: fs(44), font: 'k' }); K.txt(Xg(0.1), Y(20) + fs(56), '[Na⁺ IN]', { t: q.l1 + 0.3, size: fs(44) }); }
    if (q.l2 !== undefined) { K.txt(Xg(2.45), Y(20), '2 · Repolarisation', { t: q.l2, size: fs(44), font: 'k' }); K.txt(Xg(2.45), Y(20) + fs(56), '[K⁺ OUT]', { t: q.l2 + 0.3, size: fs(44) }); }
    if (q.l3 !== undefined) { K.txt(Xg(3.05), Y(-30), '3 · Undershoot', { t: q.l3, size: fs(44), font: 'k' }); K.txt(Xg(3.05), Y(-30) + fs(56), '≈ −80 mV', { t: q.l3 + 0.3, size: fs(44) });
      K.arrow(Xg(3.15), Y(-30) + fs(110), Xg(3.08), Y(-78), q.l3 + 0.5, { bend: 0, width: 4, sfx: false, head: 16 }); }
    if (q.brk !== undefined) { const by = G.yTop - 40 * s, a = Xg(1.5), m = Xg(2.28), e = Xg(4.4);
      K.path(`M${a} ${by + 16} L${a} ${by} L${m} ${by} L${m} ${by + 16}`, { t: q.brk[0], dur: 0.5, width: 9, color: YEL, hl: true, sfx: 'ui/marker-underline' });
      K.txt(a - 6, by - fs(62), 'ARP', { t: q.brk[0] + 0.2, size: fs(48), font: 'k' });
      K.path(`M${m + 8} ${by + 16} L${m + 8} ${by} L${e} ${by} L${e} ${by + 16}`, { t: q.brk[1], dur: 0.6, width: 5 });
      K.txt(m + 40, by - fs(62), 'RRP', { t: q.brk[1] + 0.2, size: fs(48), font: 'k' }); }
  };
  const BIG = mkG(240, 980, 190, 930, 0, 5, -100, 60);   // the Part 2 graph: left half, card slid away
  const pre = t0 => ({ ax: t0, ref: t0, restTick: t0, rest: t0 + 0.1, fast: true });
  // strength–duration curve I = Rh(1 + C/t), Rh 2 V, C 0.3 ms (illustrative)
  const SD = (t) => 2 * (1 + 0.3 / t);
  const sdPath = (G, sh = 1, rh = 2) => { let d = ''; for (let i = 0; i <= 40; i++) { const t = 0.1 * sh + i / 40 * (1.5 - 0.1 * sh); d += `${i ? 'L' : 'M'}${G.X(t).toFixed(1)} ${G.Y(rh * (1 + 0.3 * sh / t)).toFixed(1)} `; } return d; };
  const SDG = mkG(250, 990, 200, 880, 0, 1.5, 0, 9.7);

  // ===== VO01 hook: the drill you can't feel [Cinema] =====
  const tFish = w(1, 1, 'And a toxin');
  FL(K.S[1], tFish, 1);
  K.cine(K.S[1], tFish - 0.1, () => {
    K.txt(120, 140, 'lidocaine', { t: w(1, 0, 'lidocaine'), size: 70, font: 'k' });
    K.circle(1060, 520, 230, 150, w(1, 0, 'lidocaine') + 0.4);
    K.txt(120, 260, 'drill: pressure ✓ · pain ✗', { t: w(1, 0, 'you feel pressure'), size: 58 });
    K.cineTitle(w(1, 1, 'one protein') - 0.3, 'One [protein]', {});
  });
  FL(tFish, next(1), 2);
  K.cine(tFish, next(1), () => {
    K.txt(120, 140, 'pufferfish toxin → [same protein]', { t: w(1, 1, 'pufferfish'), size: 60 });
    K.txt(120, 230, 'sometimes fatal', { t: w(1, 1, 'fatally'), size: 52 });
    K.cineTitle(w(1, 2, 'voltage-gated') - 0.3, 'voltage-gated [Na⁺ channel]', { size: 84 });
    K.theo('point', 1450, 560, 520, { t: w(1, 2, 'runs the whole show') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 3);
  K.page(K.S[2], next(2), () => {
    K.heading('By the end of this video', c(2, 0));
    K.txt(X, 290, '1  Graded vs action potential', { t: w(2, 1, 'Tell a graded'), size: 64, font: 'k' });
    K.txt(X, 420, '2  The spike, step by step', { t: w(2, 2, 'Draw'), size: 64, font: 'k' });
    K.txt(X, 550, '3  Refractory periods', { t: w(2, 3, 'refractory'), size: 64, font: 'k' });
    K.txt(X + 70, 640, '+ the strength–duration curve', { t: w(2, 3, 'strength'), size: 54 });
    K.txt(X, 800, 'three parts · a [checkpoint] after each', { t: w(2, 4, 'checkpoint'), size: 56 });
  });

  // ===== VO03 quick recall [Notebook] (the scale on the left becomes the graph's y-axis) =====
  K.theoOut(K.S[3] - 0.2, next(3));
  K.page(K.S[3], next(3), () => {
    const G = BIG, xa = G.x0 - 20;
    K.path(`M${xa} ${G.Y(66)} L${xa} ${G.Y(-96)}`, { t: c(3, 5), dur: 0.6, width: 5 });
    [[60, '+60  Na⁺', w(3, 5, 'plus sixty')], [-90, '−90  K⁺', w(3, 5, 'minus ninety')], [-70, '−70  rest', w(3, 6, 'potassium sets')]].forEach(([v, s, t]) => {
      K.path(`M${xa - 14} ${G.Y(v)} L${xa + 14} ${G.Y(v)}`, { t, dur: 0.2, width: 5, sfx: false });
      K.txt(xa + 34, G.Y(v) - 30, s, { t, size: 50, font: 'k' }); });
    K.highlight(xa + 30, G.Y(60) + 34, 200, w(3, 8, 'swings'), 14); K.highlight(xa + 30, G.Y(-90) + 34, 200, w(3, 8, 'two numbers'), 14);
  });
  K.recall({ v: 3, t0: K.S[3], t1: next(3), x: 640, maxW: 1000, items: [
    ['K⁺ equilibrium potential in a nerve cell?', c(3, 1), '≈ −90 mV  (Na⁺: ≈ +60 mV)', c(3, 5)],
    ['Why is the RMP so close to the K⁺ value?', c(3, 2), 'K⁺ leak channels → far more permeable to K⁺', c(3, 6)],
    ['One turn of the Na⁺/K⁺ pump moves…?', c(3, 3), '3 Na⁺ out · 2 K⁺ in · 1 ATP', c(3, 7)]] });

  // ===== VO04 Part 1: two kinds of signal [Cinema] =====
  card(K.S[4], c(4, 1), 3, 30);
  K.partTitle(K.S[4], c(4, 1) - 0.1, 1, 'Graded vs action', 'two kinds of signal', c(4, 0) + 1);
  FL(c(4, 1), c(4, 2), 3, { off: 40 });
  K.cine(c(4, 1), c(4, 2) - 0.1, () => {
    K.txt(120, 160, 'one neuron · [thousands] of inputs', { t: w(4, 1, 'thousands'), size: 62 });
    K.txt(120, 260, 'some push up · some push down', { t: w(4, 1, 'Some push'), size: 56 });
    K.cineTitle(w(4, 1, 'one decision'), 'One decision: [fire] or don\'t', {});
  });
  const tDom = w(4, 3, 'An action potential');
  const fB1 = F3(c(4, 2), tDom, 2, 0.6, 7.6);
  K.cine(c(4, 2), tDom - 0.1, () => {
    K.txt(120, 110, 'small, local · add up', { t: w(4, 2, 'Small local'), size: 60 });
    K.txt(120, 200, 'one big one · [travels]', { t: w(4, 2, 'one big'), size: 60 });
    K.txt(120, 290, 'analogy', { t: w(4, 3, 'analogy'), size: 46, color: YEL });
    lab(170, 720, 'ripple: grows with the stone,\nfades as it spreads', 320, 520, w(4, 3, 'ripple in a pond'));
  });
  const fB2 = F3(tDom, next(4), 2, 7.8, 17.5);
  K.cine(tDom, next(4), () => {
    K.txt(120, 110, 'analogy', { t: tDom, size: 46, color: YEL, silent: true });
    lab(150, 700, 'trigger zone', 690, 490, fB2(8.2));
    lab(900, 760, 'dominoes: the last one\nfalls just as hard', 1780, 470, w(4, 3, 'last one falls'));
  });

  // ===== VO05 graded potentials: how they work [Notebook] =====
  card3(K.S[5], next(5), 2, 3);
  K.page(K.S[5], c(5, 3) - 0.1, () => {
    K.heading('Graded potentials', c(5, 0));
    const t0 = c(5, 0) + 0.5;   // neuron sketch: dendrites left, soma, hillock, axon
    K.path('M1180 320 L1000 250 M1180 335 L985 340 M1185 350 L1010 430 M1060 272 L1020 210 M1050 420 L1000 480', { t: t0, dur: 0.8, width: 5 });
    K.path('M1320 335 a70 70 0 1 0 -140 0 a70 70 0 1 0 140 0', { t: t0 + 0.3, dur: 0.6, width: 5, fill: '#F3E6D2' });
    K.path('M1318 310 L1400 326 L1800 326 M1318 360 L1400 344 L1800 344', { t: t0 + 0.6, dur: 0.8, width: 5, sfx: false });
    K.circle(1020, 340, 90, 140, w(5, 0, 'dendrites'));
    K.txt(X, 230, 'stimulus opens channels', { t: w(5, 0, 'stimulus'), size: 46, color: SOFT });
    K.txt(X, 500, 'size ∝ [stimulus]', { t: w(5, 1, 'Its size'), size: 60, font: 'k' });
    const by = 760; K.path(`M${X + 20} ${by} L${X + 520} ${by}`, { t: c(5, 2), dur: 0.4, width: 4, color: SOFT, sfx: false });
    K.path(`M${X + 80} ${by} C ${X + 110} ${by - 120}, ${X + 160} ${by - 120}, ${X + 230} ${by}`, { t: w(5, 2, 'Depolarising'), dur: 0.5, width: 6, sfx: false });
    K.path(`M${X + 300} ${by} C ${X + 330} ${by + 100}, ${X + 380} ${by + 100}, ${X + 450} ${by}`, { t: w(5, 2, 'hyperpolarising'), dur: 0.5, width: 6, sfx: false });
    K.txt(X + 580, 640, '↑ depolarising (EPSP)', { t: w(5, 2, 'Depolarising'), size: 50 });
    K.txt(X + 580, 780, '↓ hyperpolarising (IPSP)', { t: w(5, 2, 'hyperpolarising'), size: 50 });
  });
  K.page(c(5, 3), next(5), () => {
    K.heading('Fades… and adds up', c(5, 3));
    const by = 380; K.path(`M${X} ${by} L${X + 760} ${by}`, { t: c(5, 3) + 0.4, dur: 0.4, width: 4, color: SOFT, sfx: false });
    [[X + 40, 130], [X + 300, 75], [X + 560, 32]].forEach(([x, h], i) => K.path(`M${x} ${by} C ${x + 30} ${by - h * 1.3}, ${x + 90} ${by - h * 1.3}, ${x + 130} ${by}`, { t: w(5, 3, 'shrinks') - 0.6 + i * 0.5, dur: 0.4, width: 6, sfx: false }));
    K.txt(X + 790, 300, '[decremental]', { t: w(5, 3, 'decremental'), size: 54, font: 'k' });
    K.txt(X, 410, 'electrotonic spread: charge leaks out', { t: w(5, 3, 'electrotonic'), size: 46, color: SOFT });
    const mini = (x0, t, kind) => { const b = 720, th = 600;
      K.path(`M${x0} ${b} L${x0 + 440} ${b}`, { t, dur: 0.3, width: 4, color: SOFT, sfx: false });
      K.path(`M${x0} ${th} L${x0 + 440} ${th}`, { t, dur: 0.3, width: 3, dash: '8 10', color: SOFT });
      const d = kind === 't' ? `M${x0 + 30} ${b} C ${x0 + 60} ${b - 90}, ${x0 + 100} ${b - 90}, ${x0 + 140} ${b - 50} C ${x0 + 170} ${b - 160}, ${x0 + 210} ${b - 160}, ${x0 + 300} ${b}`
        : `M${x0 + 60} ${b} C ${x0 + 120} ${b - 170}, ${x0 + 200} ${b - 170}, ${x0 + 300} ${b}`;
      K.path(d, { t: t + 0.4, dur: 0.7, width: 6, sfx: false }); };
    mini(X, w(5, 4, 'temporal'), 't'); mini(X + 540, w(5, 4, 'spatial'), 's');
    K.txt(X, 750, 'temporal: same place,', { t: w(5, 4, 'temporal'), size: 44 }); K.txt(X, 800, 'quick succession', { t: w(5, 4, 'temporal') + 0.3, size: 44, silent: true });
    K.txt(X + 540, 750, 'spatial: different places,', { t: w(5, 4, 'spatial'), size: 44 }); K.txt(X + 540, 800, 'same time', { t: w(5, 4, 'spatial') + 0.3, size: 44, silent: true });
    K.txt(X, 870, 'all meet at the [axon hillock]', { t: w(5, 5, 'axon hillock'), size: 52, font: 'k' });
    K.txt(X, 945, 'sum ≥ ≈ −55 mV → the neuron fires', { t: w(5, 5, 'minus fifty-five'), size: 50 });
    K.txt(X + 460, 545, 'threshold', { t: w(5, 5, 'threshold'), size: 40, color: SOFT });
  });

  // ===== VO06 the action potential's rules [Notebook] =====
  card3(K.S[6], c(6, 7), 2, 10);
  K.page(K.S[6], c(6, 5) - 0.1, () => {
    K.heading('Two sets of rules', c(6, 0));
    K.table(X - 20, 210, [{ cells: ['', 'Graded', 'Action'], t: c(6, 0) + 0.5 },
      { cells: ['threshold', 'no', 'yes · ≈ −55 mV'], t: w(6, 1, 'needs threshold') },
      { cells: ['size', 'varies', 'fixed (all-or-none)'], t: w(6, 2, 'all-or-none') },
      { cells: ['direction', 'up or down', 'always up'], t: w(6, 2, 'same height') },
      { cells: ['spread', 'decremental', 'no decrement'], t: w(6, 3, 'without shrinking') },
      { cells: ['summation', 'yes', 'no'], t: w(6, 4, "can't summate") },
      { cells: ['refractory', 'no', 'yes'], t: w(6, 4, 'refractory') }], { cols: [280, 330, 430], rowH: 98, size: 48 });
  });
  K.page(c(6, 5), c(6, 7) - 0.1, () => {
    K.heading('Memory trick', c(6, 5));
    K.txt(X, 250, '[FADS]', { t: w(6, 5, 'FADS'), size: 110, font: 'k' }); K.txt(X + 300, 290, 'graded', { t: w(6, 5, 'FADS') + 0.3, size: 50, color: SOFT });
    [['[F]ade with distance', 'Fade'], ['[A]dd up', 'Add up'], ['[D]epend on stimulus', 'Depend'], ['[S]hort range', 'Short']].forEach(([s, cue], i) => K.txt(X, 430 + i * 90, s, { t: w(6, 5, cue), size: 54 }));
    K.path('M1330 260 L1326 800', { t: c(6, 6), dur: 0.4, width: 4, dash: '10 14' });
    K.txt(1380, 250, '[ALL]', { t: w(6, 6, 'ALL'), size: 110, font: 'k' }); K.txt(1640, 290, 'action', { t: w(6, 6, 'ALL') + 0.3, size: 50, color: SOFT });
    [['[A]ll-or-none', 'All-or-none'], ['[L]ong distance', 'Long'], ['[L]ocked out', 'Locked']].forEach(([s, cue], i) => K.txt(1380, 430 + i * 90, s, { t: w(6, 6, cue), size: 54 }));
  });
  K.tipPage(c(6, 7), next(6), { title: 'EXAM TIP', h: 640, lines: [['Graded: local, decremental,', w(6, 7, 'graded potentials')], ['can summate', w(6, 7, 'can summate'), { indent: 40 }],
    ['AP: all-or-none, propagated', w(6, 7, 'Action potentials'), { y: 200 }], ['without decrement,', w(6, 7, 'without decrement'), { indent: 40, y: 280 }], ['refractory period', w(6, 7, 'refractory period'), { indent: 40, y: 360 }]] });

  // ===== VO07 exam trap 1 [Notebook] =====
  card(K.S[7], next(7), 3, 80);
  K.trap({ t0: K.S[7], t1: next(7), wrong: 'stronger stimulus → bigger AP', wrongT: w(7, 0, 'stronger stimulus'), right: ['stronger stimulus →', 'MORE APs per second'], rightT: w(7, 1, 'more spikes'),
    why: [['strength is coded by frequency, not height', w(7, 2, 'codes strength')]] });
  K.page(K.S[7], next(7), () => {
    const train = (x0, n, t, s) => { const b = 960; let d = `M${x0} ${b}`; const gap = 440 / n;
      for (let i = 0; i < n; i++) { const x = x0 + 20 + i * gap; d += ` L${x} ${b} L${x + 6} ${b - 120} L${x + 14} ${b}`; } d += ` L${x0 + 460} ${b}`;
      K.path(d, { t, dur: 0.8, width: 5, sfx: false }); K.txt(x0, b - 190, s, { t: t + 0.3, size: 44, color: SOFT }); };
    train(X, 3, w(7, 1, 'height is fixed'), 'weak'); train(X + 620, 9, w(7, 1, 'more spikes') + 0.4, 'strong');
  });

  // ===== VO08 checkpoint 1 =====
  const tF8 = w(8, 3, 'FADS');
  card3(K.S[8], tF8 - 0.4, 2, 12);
  K.theoOut(tF8 - 0.3, next(8));
  K.mcq({ v: 8, t0: K.S[8], t1: next(8), title: 'Checkpoint 1', q: ['Which property belongs to a graded', 'potential, but NOT to an AP?'], qT: c(8, 1),
    opts: [['A', 'all-or-none'], ['B', 'it can summate'], ['C', 'it has a refractory period'], ['D', 'it travels without decrement']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(8, 1, s)), answer: 1,
    why: [['no refractory period → two can stack', w(8, 3, 'no refractory')], ['the other three are AP rules', w(8, 3, 'other three')]] });
  K.page(K.S[8], next(8), () => stk(150, 360, 480, 250, tF8, 'FADS\nvs ALL', { size: 84, gap: 100, ding: true }));

  // ===== VO09 Part 2: the tug of war [Cinema → Notebook] =====
  const tMsg = w(9, 1, 'That message');
  FL(K.S[9], tMsg, 5);
  FL(tMsg, c(9, 2), 3, { off: 20 });
  K.cine(K.S[9], c(9, 2) - 0.1, () => {
    K.txt(120, 70, 'Part 2', { t: K.S[9] + 0.1, size: 46, color: YEL, silent: true });
    K.cineTitle(K.S[9] + 0.2, 'The spike, [step by step]', {});
    K.txt(120, 180, 'hand away before you think', { t: w(9, 1, 'hand is away'), size: 58 });
    K.txt(120, 280, 'one AP ≈ [1 ms]', { t: w(9, 1, 'millisecond'), size: 64 });
  });
  K.theoOut(c(9, 2) - 0.3, next(9));
  K.page(c(9, 2), next(9), () => {
    spikeGraph(BIG, { ax: c(9, 2), ref: [w(9, 3, 'plus sixty'), w(9, 3, 'minus ninety')], restTick: w(9, 4, 'minus seventy'), rest: w(9, 4, 'minus seventy') });
    K.arrow(360, BIG.Y(-66), 360, BIG.Y(52), w(9, 3, 'Sodium would'), { bend: 0, width: 6 });
    K.txt(390, BIG.Y(30), 'Na⁺ pulls up', { t: w(9, 3, 'Sodium would') + 0.3, size: 50 });
    K.arrow(620, BIG.Y(-72), 620, BIG.Y(-87), w(9, 3, 'Potassium would'), { bend: 0, width: 6, head: 14 });
    K.txt(650, BIG.Y(-55), 'K⁺ pulls down', { t: w(9, 3, 'Potassium would') + 0.3, size: 50 });
    K.heading('Tug of war', c(9, 2) + 0.3, { x: X2, y: 200 });
    K.txt(X2, 400, 'voltage follows the', { t: w(9, 3, 'The voltage moves'), size: 54 });
    K.txt(X2, 470, '[most open channels]', { t: w(9, 3, 'more channels open'), size: 60, font: 'k' });
    K.txt(X2, 620, 'rest: K⁺ wins → ≈ −70 mV', { t: w(9, 4, 'At rest'), size: 52 });
    K.txt(X2, 740, 'flip the channels →', { t: w(9, 4, 'Flip'), size: 52 }); K.txt(X2, 810, 'flip the voltage', { t: w(9, 4, 'voltage flips'), size: 52 });
  });

  // ===== VO10 the sodium channel has two gates [Cinema, 3D A] =====
  const a1 = F3(K.S[10], c(10, 2), 1, 0, 5);
  K.cine(K.S[10], c(10, 2) - 0.1, () => {
    K.txt(120, 80, 'CLOSED · ready', { t: K.S[10] + 0.4, size: 64, font: 'k' });
    K.txt(120, 190, 'outside ↑', { t: K.S[10] + 0.8, size: 46, color: YEL }); K.txt(120, 960, 'inside ↓', { t: K.S[10] + 0.8, size: 46, color: YEL });
    K.cineTitle(w(10, 1, 'two gates') - 0.3, 'Two [gates]', { y: 780 });
  });
  const a2 = F3(c(10, 2), c(10, 3), 1, 5, 10);
  K.cine(c(10, 2), c(10, 3) - 0.1, () => {
    lab(120, 250, 'activation gate\noutside · fast', 1120, 300, w(10, 2, 'activation gate'));
    K.txt(120, 80, '[OPEN]', { t: a2(5.7), size: 70, font: 'k' });
    lab(120, 800, 'Na⁺ streams in', 1000, 760, a2(6.6));
  });
  const tCut = c(10, 3) + 0.2;
  FL(tCut, tCut + 3.2, 4);
  K.cine(tCut, tCut + 3.1, () => K.txt(120, 860, 'a ball on a chain', { t: tCut + 0.4, size: 64, font: 'k' }));
  const tSw = w(10, 3, 'swings in');
  F3(tCut + 3.2, tSw, 1, 8, 10.2);
  K.cine(tCut + 3.2, tSw - 0.1, () => lab(120, 760, 'inactivation gate\ninside · slow', 1340, 860, tCut + 3.4));
  const a4 = F3(tSw, c(10, 4), 1, 10.2, 15.5);
  K.cine(tSw, c(10, 4) - 0.1, () => {
    K.txt(120, 80, '[INACTIVATED]', { t: a4(11.2), size: 70, font: 'k' });
    lab(120, 760, 'ball plugs the pore', 1220, 670, a4(11.0));
    K.txt(120, 190, 'slow: shuts a fraction of a ms later', { t: w(10, 3, "it's slow"), size: 50 });
  });
  F3(c(10, 4), next(10), 1, 15.3, 20);
  K.cine(c(10, 4), next(10), () => {
    K.txt(120, 80, 'Three states', { t: c(10, 4), size: 70, font: 'k' });
    K.txt(120, 560, '1  CLOSED · ready', { t: w(10, 4, 'Closed and ready'), size: 60 });
    K.txt(120, 660, '2  OPEN', { t: w(10, 4, 'Open.'), size: 60 });
    K.txt(120, 760, '3  [INACTIVATED] · plugged', { t: w(10, 4, 'inactivated'), size: 60 });
    K.txt(120, 890, 'resets only after repolarisation', { t: w(10, 4, 'until the membrane'), size: 50 });
  });

  // ===== VO11 threshold and the upstroke [Notebook graph] =====
  K.theoOut(K.S[11] - 0.3, next(13) - 0.1);
  K.page(K.S[11], next(11), () => {
    spikeGraph(BIG, { ...pre(K.S[11]), th: w(11, 0, 'minus fifty-five'), rise: w(11, 0, 'nudges'), up: w(11, 3, 'so steep'), l1: w(11, 3, 'so steep') + 0.4 });
    K.circle(BIG.X(1.5), BIG.Y(-55), 40, 34, w(11, 0, 'Threshold'));
    K.txt(X2, 80, 'at threshold: Na⁺ in > K⁺ out', { t: w(11, 1, 'enough sodium'), size: 52 });
    K.loop(1460, 470, 280, 260, [{ label: 'depolarise', t: w(11, 2, 'depolarises more') }, { label: 'more Na⁺\nchannels open', t: w(11, 2, 'opens more') }, { label: 'more Na⁺ in', t: w(11, 2, 'So more sodium') }], { size: 46, ar: 0.9 });
    K.txt(1460, 810, 'positive feedback', { t: w(11, 3, 'positive feedback'), size: 60, font: 'k', align: 'center' });
    K.highlight(1250, 885, 420, w(11, 3, 'positive feedback') + 0.4, 16);
    K.txt(X2, 950, 'upstroke < 0.5 ms', { t: w(11, 3, 'half a millisecond'), size: 52 });
  });

  // ===== VO12 overshoot and peak [Notebook graph] =====
  K.page(K.S[12], next(12), () => {
    spikeGraph(BIG, { ...pre(K.S[12]), th: K.S[12] + 0.1, rise: K.S[12] + 0.1, up: K.S[12] + 0.15, over: w(12, 0, 'overshoot') });
    K.txt(260, BIG.Y(48), 'overshoot', { t: w(12, 0, 'overshoot') + 0.3, size: 46 });
    K.arrow(440, BIG.Y(40), BIG.X(1.82), BIG.Y(14), w(12, 0, 'overshoot') + 0.5, { width: 4, sfx: false, head: 16 });
    K.txt(BIG.X(2.1), BIG.Y(34) - 10, '+30 to +35 mV', { t: w(12, 1, 'peaks'), size: 48, font: 'k' });
    K.path(`M${BIG.X(1.95)} ${BIG.Y(36)} L${BIG.X(1.95)} ${BIG.Y(57)}`, { t: w(12, 2, 'why'), dur: 0.3, width: 4, dash: '6 8' });
    K.txt(BIG.X(1.95) - 70, BIG.Y(52), '?', { t: w(12, 2, 'why'), size: 60, font: 'k' });
    K.txt(X2, 200, 'Why not +60?', { t: w(12, 2, 'why'), size: 66, font: 'k' });
    K.txt(X2, 330, '① Na⁺ inactivation gates shut', { t: w(12, 3, 'First'), size: 52 });
    K.txt(X2, 420, '② K⁺ channels open (slow)', { t: w(12, 4, 'Second'), size: 52 });
    K.polaroid(1220, 540, 520, 292, '3d:01', w(12, 3, 'inactivation gates'), { caption: 'ball plugs the pore', rot: 2.5, off: 240, speed: 0.6 });
  });

  // ===== VO13 repolarisation and the undershoot [Notebook graph] =====
  K.page(K.S[13], c(13, 6) - 0.1, () => {
    const t0 = K.S[13] + 0.1;
    spikeGraph(BIG, { ...pre(K.S[13]), th: t0, rise: t0, up: t0, l1: t0, down: w(13, 0, 'falls back'), l2: w(13, 1, 'repolarisation'), under: w(13, 2, 'dips'), l3: w(13, 3, 'undershoot'), back: w(13, 3, 'back at minus') });
    K.path(`M${BIG.X(1.5)} ${BIG.yBot + 30} L${BIG.X(4.4)} ${BIG.yBot + 30}`, { t: w(13, 3, 'back at minus') + 0.4, dur: 0.4, width: 4, color: SOFT, sfx: false });
    K.txt(BIG.X(2.6), BIG.yBot + 36, '≈ 1–2 ms', { t: w(13, 3, 'back at minus') + 0.6, size: 40, color: SOFT });
    K.txt(X2, 160, 'K⁺ out → voltage falls', { t: w(13, 0, 'Positive charge'), size: 52 });
    K.txt(X2, 250, 'K⁺ channels slow to close', { t: c(13, 2), size: 52 }); K.txt(X2, 320, '→ dips toward EK', { t: w(13, 2, 'dips'), size: 52 });
    K.txt(X2, 430, 'Na⁺ gates reset → ready', { t: w(13, 4, 'swing open'), size: 52 });
    K.txt(X2, 650, '[S]odium [s]torms in.', { t: w(13, 5, 'Sodium storms'), size: 68, font: 'k' });
    K.txt(X2, 760, '[P]otassium [s]trolls out.', { t: w(13, 5, 'Potassium strolls'), size: 68, font: 'k' });
  });
  K.tipPage(c(13, 6), next(13), { title: 'EXAM TIP', h: 620, lines: [['Upstroke = Na⁺ influx', w(13, 6, 'upstroke')], ['through voltage-gated Na⁺ channels', w(13, 6, 'through'), { indent: 40, size: 50 }],
    ['Repolarisation =', w(13, 6, 'Repolarisation'), { y: 220 }], ['Na⁺ inactivation + K⁺ efflux', w(13, 6, 'inactivation and'), { indent: 40, y: 300 }]] });

  // ===== VO14 exam trap 2 [Notebook] =====
  card(K.S[14], next(14), 3, 100);
  K.trap({ t0: K.S[14], t1: next(14), wrong: 'the Na⁺/K⁺ pump repolarises', wrongT: w(14, 0, 'Students write'), right: ['repolarisation = K⁺ efflux', 'via voltage-gated K⁺ channels'], rightT: w(14, 3, 'Potassium channels do'),
    why: [['one spike moves a tiny fraction of the ions', w(14, 1, 'tiny fraction')], ['pump poisoned → still thousands of APs', w(14, 2, 'pump poisoned')], ['pump = keeps the gradients, long term', w(14, 3, 'long game')]] });

  // ===== VO15 case file: block the channel =====
  K.casePage(K.S[15], c(15, 3) - 0.1, () => {
    K.caseCard(120, 110, 820, 560, { title: 'Dental block · lidocaine', t: c(15, 0), lines: [
      ['blocks voltage-gated Na⁺ channels', w(15, 1, 'blocks')], ['from the INSIDE', w(15, 1, 'from the inside')], ['no upstroke → no AP', w(15, 1, 'No upstroke'), { color: RED }],
      ['small pain fibres go first', w(15, 2, 'Small pain')], ['big touch / pressure fibres last', w(15, 2, 'big touch')]] });
    K.polaroid(1060, 120, 700, 394, '3d:03', w(15, 1, 'Lidocaine'), { caption: 'lidocaine blocks from inside', rot: 2.5, off: 96, speed: 0.5 });
    K.box(1040, 760, 780, 170, w(15, 1, 'No action potential'), { width: 7, color: RED });
    K.txt(1070, 780, 'no Na⁺ channels → no upstroke', { t: w(15, 1, 'No action potential') + 0.2, size: 52, font: 'k', color: RED });
    K.txt(1070, 852, '→ no AP · pain gone, pressure felt', { t: w(15, 2, 'feel the pressure'), size: 46, color: RED });
  });
  FL(c(15, 3), c(15, 3) + 3, 2, { off: 30 });
  K.cine(c(15, 3), c(15, 3) + 2.9, () => K.cineTitle(c(15, 3) + 0.2, '[Tetrodotoxin]', { part: 'pufferfish' }));
  const fC = F3(c(15, 3) + 3, c(15, 4), 3, 10.5, 20);
  K.cine(c(15, 3) + 3, c(15, 4) - 0.1, () => {
    lab(120, 110, 'TTX corks it\nfrom OUTSIDE', 1340, 330, fC(13));
    lab(120, 640, 'lidocaine:\nfrom inside', 560, 610, fC(10.8));
    K.txt(120, 860, 'breathing stops → ventilate until it wears off', { t: w(15, 3, 'supportive'), size: 52 });
  });
  K.casePage(c(15, 4), next(15), () => {
    K.caseCard(120, 110, 860, 620, { title: 'Hyperkalaemia (sustained)', t: c(15, 4), rot: 1.2, lines: [
      ['extracellular K⁺ ↑↑', w(15, 4, 'extracellular potassium')], ['RMP less negative', w(15, 4, 'less negative')], ['inactivation gates slowly close', w(15, 4, 'slowly closes')],
      ['fewer ready Na⁺ channels', w(15, 4, 'Fewer sodium')], ['excitability ↓', w(15, 4, 'less excitable'), { color: RED }]] });
    K.txt(1100, 300, 'muscle weakness', { t: w(15, 4, 'muscle weakness'), size: 66, font: 'k' });
    K.txt(1100, 420, 'dangerous heart rhythms', { t: w(15, 4, 'heart rhythms'), size: 60, font: 'k', color: RED });
    K.txt(1100, 560, '(callback: K⁺ sets the RMP)', { t: w(15, 4, 'linking back'), size: 46, color: SOFT });
  });

  // ===== VO16 checkpoint 2 =====
  const tW16 = w(16, 3, "It's B");
  card3(K.S[16], tW16 - 0.4, 1, 7);
  K.theoOut(tW16 - 0.3, next(16));
  K.mcq({ v: 16, t0: K.S[16], t1: next(16), title: 'Checkpoint 2', q: ['A drug blocks voltage-gated K⁺ channels.', 'What happens to the action potential?'], qT: c(16, 1),
    opts: [['A', 'no upstroke'], ['B', 'spike lasts longer (slow repolarisation)'], ['C', 'the RMP becomes +60 mV'], ['D', 'the undershoot gets bigger']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(16, 1, s)), answer: 1,
    why: [['upstroke = Na⁺ → still happens', w(16, 3, 'upstroke is sodium')], ['fewer K⁺ channels → wider spike, smaller undershoot', w(16, 3, 'spike gets wider')]] });
  K.page(K.S[16], next(16), () => { const G = mkG(150, 640, 330, 800, 0, 5, -100, 60), t = w(16, 3, 'spike gets wider');
    K.path(`M${G.x0 - 10} ${G.Y(60)} L${G.x0 - 10} ${G.yBot} L${G.x1} ${G.yBot}`, { t: tW16, dur: 0.4, width: 4 });
    K.path(poly(G, SW, 0, 5), { t, dur: 0.9, width: 12, color: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.path(poly(G, SS, 0, 5), { t: tW16 + 0.3, dur: 0.8, width: 5, sfx: false });
    K.txt(150, 230, 'normal', { t: tW16 + 0.5, size: 48 }); K.txt(330, 230, '[K⁺ blocked]', { t, size: 48 }); });

  // ===== VO17 Part 3: why the neuron needs a pause [Notebook] =====
  card(K.S[17], c(17, 3), 5, 20);
  K.partTitle(K.S[17], c(17, 1) - 0.1, 3, 'Refractory periods', 'why the neuron needs a pause', c(17, 0) + 0.8);
  K.page(c(17, 1), c(17, 3) - 0.1, () => {
    K.txt(X, 110, '10 000 APs per second? ✗', { t: w(17, 1, 'ten thousand'), size: 56 });
    K.txt(X, 200, 'only one way down the axon?', { t: w(17, 1, 'one way'), size: 56 });
    K.txt(X + 720, 200, '→ same answer', { t: w(17, 1, 'Same answer'), size: 50, color: SOFT });
    K.txt(1700, 300, 'analogy', { t: w(17, 2, 'analogy'), size: 46, color: SOFT });
    const tank = (x, frac, t, l1, l2) => { const y = 420, wd = 360, h = 320;
      K.path(`M${x} ${y} L${x + wd} ${y - 4} L${x + wd + 4} ${y + h} L${x - 3} ${y + h + 3} Z`, { t, dur: 0.6, width: 6 });
      if (frac) K.path(`M${x + 6} ${y + h - h * frac} L${x + wd - 4} ${y + h - h * frac} L${x + wd - 2} ${y + h - 4} L${x + 6} ${y + h - 4} Z`, { t: t + 0.5, dur: 0.4, width: 2, color: '#7FB9C2', fill: BLUEW, sfx: false });
      K.path(`M${x + wd - 40} ${y + 50} L${x + wd + 60} ${y + 30}`, { t: t + 0.3, dur: 0.3, width: 8, sfx: false });
      K.txt(x, y + h + 40, l1, { t: t + 0.6, size: 50, font: 'k' }); K.txt(x, y + h + 110, l2, { t: t + 0.9, size: 46 }); };
    tank(X + 40, 0.04, w(17, 2, 'Once'), 'just flushed', 'handle does nothing');
    tank(X + 560, 0.5, w(17, 2, 'Halfway'), 'half refilled', 'hard push = weak flush');
  });
  K.theoOut(c(17, 3) - 0.3, c(18, 5) - 0.1);
  K.page(c(17, 3), next(17), () => spikeGraph(BIG, { ...pre(c(17, 3)), th: c(17, 3) + 0.1, rise: c(17, 3) + 0.2, up: c(17, 3) + 0.3, down: c(17, 3) + 0.4, under: c(17, 3) + 0.5, back: c(17, 3) + 0.6 }));

  // ===== VO18 absolute and relative [Notebook graph] =====
  K.page(K.S[18], c(18, 5) - 0.1, () => {
    const t0 = K.S[18] + 0.1;
    spikeGraph(BIG, { ...pre(K.S[18]), th: t0, rise: t0, up: t0, down: t0, under: t0, back: t0, brk: [w(18, 0, 'absolute'), w(18, 2, 'relative')] }, { thLabel: false });
    K.path(`M${BIG.X(3.15)} ${BIG.Y(-80)} L${BIG.X(3.35)} ${BIG.Y(5)} L${BIG.X(3.7)} ${BIG.Y(-79)}`, { t: w(18, 3, 'smaller'), dur: 0.5, width: 6, color: SOFT, sfx: false });
    K.txt(X2, 150, '[ABSOLUTE] · ≈ 1 ms', { t: w(18, 0, 'absolute'), size: 58, font: 'k' });
    K.txt(X2, 235, 'threshold → ⅓ repolarised', { t: w(18, 0, 'a third'), size: 46, color: SOFT });
    K.txt(X2, 300, 'no stimulus works', { t: w(18, 1, 'no stimulus'), size: 50 });
    K.txt(X2, 365, 'Na⁺ channels open or inactivated', { t: w(18, 1, 'either already'), size: 46, color: SOFT });
    K.txt(X2, 470, 'RELATIVE', { t: w(18, 2, 'relative'), size: 58, font: 'k' });
    K.txt(X2, 555, 'some Na⁺ reset · extra K⁺ open', { t: w(18, 2, 'Some sodium'), size: 46, color: SOFT });
    K.txt(X2, 620, 'stronger stimulus → smaller AP', { t: w(18, 3, 'stronger-than-normal'), size: 50 });
    K.txt(X2, 770, '[A]bsolute = absolutely not', { t: w(18, 4, 'absolutely not'), size: 56, font: 'k' });
    K.txt(X2, 860, '[R]elative = really hard', { t: w(18, 4, 'really hard'), size: 56, font: 'k' });
  });
  card3(c(18, 5), c(18, 6), 2, 9);
  K.page(c(18, 5), c(18, 6) - 0.1, () => {
    K.heading('Use it', c(18, 5));
    K.chain(X + 200, 280, [{ label: 'ARP ≈ 1 ms', t: w(18, 5, 'millisecond locked') }, { label: 'max ≈ 1000 APs/s', t: w(18, 5, 'thousand times') }], { step: 560, size: 60 });
    const y = 620; K.path(`M${X} ${y} L${X + 1000} ${y - 4} M${X} ${y + 90} L${X + 1000} ${y + 86}`, { t: w(18, 5, 'patch of axon'), dur: 0.6, width: 5 });
    K.path(`M${X + 640} ${y + 44} l 2 0`, { t: w(18, 5, 'patch of axon') + 0.3, dur: 0.2, width: 80, color: YEL, hl: true, sfx: false });
    K.path(`M${X + 260} ${y + 10} L${X + 560} ${y + 10} L${X + 560} ${y + 80} L${X + 260} ${y + 80} Z`, { t: w(18, 5, 'behind'), dur: 0.4, width: 3, color: SOFT, fill: '#E6DDCF', sfx: false });
    K.txt(X + 260, y + 120, 'behind = refractory', { t: w(18, 5, 'behind') + 0.2, size: 48 });
    K.arrow(X + 720, y + 44, X + 960, y + 44, w(18, 5, 'move forward'), { bend: 0, width: 7 });
    K.txt(X + 520, y - 80, '→ one-way travel', { t: w(18, 5, 'move forward') + 0.2, size: 52, font: 'k' });
  });
  K.tipPage(c(18, 6), next(18), { title: 'EXAM TIP', h: 420, lines: [['ARP = Na⁺ channel inactivation', w(18, 6, 'absolute refractory')],
    ['RRP = partial Na⁺ recovery', w(18, 6, 'partial recovery'), { y: 140 }], ['+ raised K⁺ conductance', w(18, 6, 'raised potassium'), { indent: 40, y: 220 }]] });

  // ===== VO19 exam trap 3 [Notebook → Cinema 3D A side by side] =====
  card3(K.S[19], c(19, 1), 1, 2);
  K.trap({ t0: K.S[19], t1: c(19, 1) - 0.1, wrong: ['in the ARP, Na⁺ channels', 'are CLOSED (like rest)'], wrongT: w(19, 0, 'In the absolute'), right: 'Na⁺ channels are INACTIVATED', rightT: w(19, 0, "It's wrong") });
  const tOp = w(19, 1, 'It opens');
  F3(c(19, 1), tOp, 1, 20, 25.4);
  const sb = F3(tOp, c(19, 3), 1, 25.4, 30);
  K.cine(c(19, 1), c(19, 3) - 0.1, () => {
    lab(120, 110, 'CLOSED = ready', 880, 330, w(19, 1, 'A closed channel'), { size: 62 });
    lab(120, 860, 'ball hanging free', 1010, 800, w(19, 1, 'A closed channel') + 0.6);
    K.txt(120, 260, 'opens on depolarisation ✓', { t: sb(26), size: 54 });
    lab(1560, 860, 'INACTIVATED', 1480, 670, w(19, 2, 'An inactivated'), { size: 62 });
    K.txt(1560, 940, 'plugged', { t: w(19, 2, 'plugged'), size: 54 });
    K.txt(120, 680, "inactivated: can't open until it resets", { t: w(19, 2, "can't open"), size: 54 });
  });
  card(c(19, 3), next(19), 3, 140);
  K.page(c(19, 3), next(19), () => {
    K.heading('Heart fact examiners love', c(19, 3));
    K.txt(X, 300, 'cardiac refractory period', { t: w(19, 3, 'Cardiac muscle'), size: 60, font: 'k' });
    K.txt(X, 390, '≈ as long as the contraction', { t: w(19, 3, 'nearly as long'), size: 56 });
    K.txt(X, 540, '→ [no tetanus]', { t: w(19, 3, 'tetanised'), size: 80, font: 'k' });
  });

  // ===== VO20 strength–duration curve [Notebook graph] =====
  K.theoOut(K.S[20] - 0.3, next(21));
  const sdAxes = (G, t) => { K.path(`M${G.x0} ${G.yTop - 20} L${G.x0} ${G.yBot} L${G.x1} ${G.yBot}`, { t, dur: 0.5, width: 5 });
    K.txt(G.x0 + 14, G.yTop - 70, 'stimulus strength (V)', { t: t + 0.2, size: 40, color: SOFT, silent: true });
    K.txt(G.x1 - 250, G.yBot + 14, 'duration (ms) →', { t: t + 0.2, size: 40, color: SOFT, silent: true }); };
  K.page(K.S[20], c(20, 6) - 0.1, () => {
    const G = SDG;
    K.txt(X2, 150, 'threshold depends on', { t: w(20, 0, 'Two things'), size: 52 });
    K.txt(X2, 220, '[strength] + [duration]', { t: w(20, 0, 'how long'), size: 60, font: 'k' });
    K.txt(X2, 340, 'strong → short pulse', { t: w(20, 1, 'strong stimulus'), size: 50 }); K.txt(X2, 410, 'weak → longer pulse', { t: w(20, 1, 'weaker'), size: 50 });
    sdAxes(G, c(20, 2));
    K.path(sdPath(G), { t: w(20, 2, 'this curve'), dur: 1.4, width: 7, sfx: false });
    K.path(`M${G.x0} ${G.Y(2)} L${G.x1} ${G.Y(2)}`, { t: w(20, 3, 'rheobase'), dur: 0.5, width: 4, dash: '12 10' });
    K.txt(G.x1 - 230, G.Y(2) + 14, 'RHEOBASE', { t: w(20, 3, 'rheobase') + 0.2, size: 50, font: 'k' });
    K.txt(X2, 530, 'weakest that ever fires', { t: w(20, 3, 'weakest'), size: 50 }); K.txt(X2, 595, 'below it: nothing, ever', { t: w(20, 3, 'nothing, ever'), size: 46, color: SOFT });
    K.path(`M${G.x0} ${G.Y(4)} L${G.X(0.3)} ${G.Y(4)} L${G.X(0.3)} ${G.yBot}`, { t: w(20, 4, 'double'), dur: 0.7, width: 4, dash: '10 10' });
    K.txt(G.x0 + 14, G.Y(4) + 8, '2 ×\nrheobase', { t: w(20, 4, 'double') + 0.2, size: 42 });
    K.txt(G.X(0.3) - 40, G.yBot + 14, 'CHRONAXIE', { t: w(20, 4, 'chronaxie'), size: 46, font: 'k' });
    K.circle(G.X(0.3), G.Y(4), 30, 28, w(20, 4, 'chronaxie') + 0.2);
    K.txt(X2, 740, 'Rheobase = the [floor]', { t: w(20, 5, 'Rheobase is'), size: 56, font: 'k' });
    K.txt(X2, 830, 'Chronaxie = the [clock]', { t: w(20, 5, 'Chronaxie is'), size: 56, font: 'k' }); K.txt(X2 + 40, 910, 'at double the floor', { t: w(20, 5, 'double the floor'), size: 50 });
  });
  K.page(c(20, 6), next(20), () => {
    const G = mkG(250, 990, 220, 860, 0, 1.5, 0, 9.7);
    sdAxes(G, c(20, 6));
    K.path(sdPath(G, 1), { t: w(20, 6, 'Nerve has'), dur: 1, width: 7, sfx: false });
    K.path(sdPath(G, 3, 2.5), { t: w(20, 6, 'loses its nerve'), dur: 1, width: 10, color: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.txt(G.X(0.13), G.Y(7.5), 'nerve', { t: w(20, 6, 'Nerve has') + 0.4, size: 50 });
    K.txt(G.X(0.75), G.Y(5.4), 'denervated muscle', { t: w(20, 6, 'loses its nerve') + 0.4, size: 50 });
    K.txt(X2, 250, 'shorter chronaxie', { t: w(20, 6, 'shorter chronaxie'), size: 58, font: 'k' }); K.txt(X2, 330, '= more excitable', { t: w(20, 6, 'more excitable'), size: 58, font: 'k' });
    K.txt(X2, 480, 'nerve < muscle', { t: w(20, 6, 'shorter chronaxie than'), size: 54 });
    K.txt(X2, 580, 'denervated muscle:', { t: w(20, 6, 'loses its nerve'), size: 54 }); K.txt(X2, 650, 'chronaxie ↑↑', { t: w(20, 6, 'much longer'), size: 54 });
  });

  // ===== VO21 worked example: read the curve [Notebook graph] =====
  K.page(K.S[21], next(21), () => {
    const G = SDG, t0 = K.S[21] + 0.1;
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(v => K.path(`M${G.x0} ${G.Y(v)} L${G.x1} ${G.Y(v)}`, { t: t0, dur: 0.3, width: 1.5, color: '#CFC6B8', sfx: false }));
    [0.3, 0.6, 0.9, 1.2, 1.5].forEach(a => K.path(`M${G.X(a)} ${G.yTop} L${G.X(a)} ${G.yBot}`, { t: t0, dur: 0.3, width: 1.5, color: '#CFC6B8', sfx: false }));
    sdAxes(G, t0);
    [1, 2, 3, 4, 6, 8].forEach(v => K.txt(G.x0 - 16, G.Y(v) - 22, String(v), { t: t0 + 0.3, size: 36, color: SOFT, align: 'right', silent: true }));
    [0.3, 0.6, 0.9, 1.2].forEach(a => K.txt(G.X(a), G.yBot + 60, String(a), { t: t0 + 0.3, size: 36, color: SOFT, align: 'center', silent: true }));
    K.path(sdPath(G), { t: w(21, 0, 'curve'), dur: 1.2, width: 7, sfx: false });
    K.txt(G.x1 - 270, G.yTop - 70, 'illustrative values', { t: t0 + 0.5, size: 40, color: SOFT });
    K.path(`M${G.x0} ${G.Y(2)} L${G.x1} ${G.Y(2)}`, { t: w(21, 1, 'rheobase'), dur: 0.5, width: 12, color: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.path(`M${G.x0} ${G.Y(4)} L${G.X(0.3)} ${G.Y(4)}`, { t: w(21, 2, 'Go across'), dur: 0.6, width: 5, color: RED, sfx: false });
    K.path(`M${G.X(0.3)} ${G.Y(4)} L${G.X(0.3)} ${G.yBot}`, { t: w(21, 2, 'and down'), dur: 0.5, width: 5, color: RED, sfx: false });
    K.path(`M${G.x0} ${G.Y(3)} L${G.X(0.6)} ${G.Y(3)} L${G.X(0.6)} ${G.yBot}`, { t: w(21, 3, 'Go across'), dur: 0.9, width: 5, color: RED, dash: '10 8', sfx: false });
    K.path(`M${G.x0} ${G.Y(1.5)} L${G.x1} ${G.Y(1.5)}`, { t: w(21, 4, 'one-and-a-half'), dur: 0.5, width: 4, dash: '6 8', color: SOFT });
    K.cross(G.X(1.3), G.Y(1.5), w(21, 4, 'never fires'));
    K.heading('Worked example', K.S[21] + 0.1, { x: X2, y: 110 });
    const st = (n, y, s, t, o = {}) => { K.txt(X2, y, n + '.', { t, size: 50, font: 'k', color: SOFT }); K.txt(X2 + 50, y, s, { t, size: 50, ...o }); };
    st(1, 290, 'flattens at 2 V → rheobase = 2 V', w(21, 1, 'flattens'));
    st(2, 400, '2 × 2 = 4 V → across → down', w(21, 2, 'Four volts')); K.txt(X2 + 50, 470, '→ chronaxie = [0.3 ms]', { t: w(21, 2, 'nought point three'), size: 54, font: 'k' });
    st(3, 590, '3 V → ≈ 0.6 ms', w(21, 3, 'nought point six')); K.txt(X2 + 50, 660, '(shorter = no AP)', { t: w(21, 3, 'shorter fails'), size: 46, color: SOFT });
    st(4, 780, '1.5 V < rheobase → never', w(21, 4, 'below rheobase'));
  });

  // ===== VO22 accommodation [Notebook] =====
  card(K.S[22], next(22), 3, 60);
  K.page(K.S[22], next(22), () => {
    K.heading('Accommodation', c(22, 0));
    const ramp = (x0, steep, t, tt) => { const b = 600, top = 300;
      K.path(`M${x0} ${b} L${x0 + 440} ${b}`, { t, dur: 0.3, width: 4, color: SOFT, sfx: false });
      if (steep) { K.path(`M${x0} ${b - 120} L${x0 + 440} ${b - 120}`, { t, dur: 0.3, width: 3, dash: '8 10' });
        K.path(`M${x0 + 20} ${b} L${x0 + 90} ${b - 125} L${x0 + 110} ${top} L${x0 + 140} ${b + 20} L${x0 + 200} ${b}`, { t: tt, dur: 0.7, width: 6, sfx: false }); }
      else { K.path(`M${x0} ${b - 120} L${x0 + 440} ${b - 260}`, { t: tt, dur: 1.0, width: 3, dash: '8 10' });
        K.path(`M${x0 + 20} ${b} L${x0 + 420} ${b - 170}`, { t: tt + 0.2, dur: 1.2, width: 6, sfx: false }); } };
    ramp(X, true, w(22, 0, 'square pulse'), w(22, 0, 'square pulse') + 0.4);
    ramp(X + 560, false, w(22, 0, 'creeps up'), w(22, 1, 'old threshold'));
    K.txt(X, 640, 'sudden → AP ✓', { t: w(22, 0, 'square pulse') + 0.6, size: 50 });
    K.txt(X + 560, 640, 'slow → no AP ✗', { t: w(22, 1, 'may not fire'), size: 50 });
    K.txt(X + 820, 300, 'threshold rises', { t: w(22, 2, 'drifts upward'), size: 44, color: SOFT });
    K.txt(X, 760, 'slow rise → Na⁺ inactivation + K⁺ opening', { t: w(22, 2, 'inactivation gates'), size: 50 });
    K.txt(X, 840, '→ [threshold ↑] → no AP', { t: w(22, 2, 'threshold drifts'), size: 50 });
    K.txt(X, 940, '(same slow inactivation as hyperkalaemia)', { t: w(22, 3, 'hyperkalaemia'), size: 44, color: SOFT });
    K.highlight(X - 5, 175, 480, w(22, 3, 'accommodation'), 16);
  });

  // ===== VO23 checkpoint 3 =====
  K.theoOut(K.S[23] - 0.3, next(23));
  K.mcq({ v: 23, t0: K.S[23], t1: next(23), title: 'Checkpoint 3', q: ['A muscle has a rheobase of 3 V.', 'What is its chronaxie?'], qT: c(23, 1), optSize: 48,
    opts: [['A', 'time to fire it with a 3 V pulse'], ['B', 'time to fire it with a 6 V pulse'], ['C', 'strength needed for a 1 ms pulse'], ['D', 'the weakest pulse that can ever fire it']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(23, 1, s)), answer: 1,
    why: [['2 × 3 V = 6 V → the time needed there', w(23, 3, 'Twice three')], ['D = rheobase · the floor, then the clock', w(23, 3, 'D is')]] });
  K.page(K.S[23], next(23), () => { const G = mkG(170, 660, 360, 800, 0, 1.5, 0, 9.7), t = c(23, 1);
    K.path(`M${G.x0} ${G.yTop - 10} L${G.x0} ${G.yBot} L${G.x1} ${G.yBot}`, { t, dur: 0.4, width: 4 });
    K.path(sdPath(G), { t: t + 0.3, dur: 1, width: 6, sfx: false });
    K.txt(G.x0, G.yTop - 70, 'strength', { t: t + 0.2, size: 38, color: SOFT, silent: true }); K.txt(G.x1 - 120, G.yBot + 10, 'time', { t: t + 0.2, size: 38, color: SOFT, silent: true }); });

  // ===== VO24 recap + final question [Notebook] =====
  K.theoOut(K.S[24] - 0.3, c(24, 5));
  K.page(K.S[24], c(24, 5) - 0.1, () => {
    K.txt(130, 30, 'Recap', { t: c(24, 0), size: 70, font: 'k' });
    const G = mkG(230, 900, 250, 840, 0, 5, -100, 60), t0 = c(24, 0) + 0.3, t2 = c(24, 2);
    spikeGraph(G, { ax: t0, ref: t0, restTick: t0, rest: t0 + 0.2, th: w(24, 2, 'Threshold'), rise: w(24, 2, 'Threshold') + 0.2, up: w(24, 2, 'storms in'), l1: w(24, 2, 'storms in') + 0.2,
      down: w(24, 2, 'strolls out'), l2: w(24, 2, 'strolls out') + 0.2, under: w(24, 2, 'minus eighty'), l3: w(24, 2, 'minus eighty') + 0.2, back: w(24, 2, 'resting'), brk: [w(24, 3, 'Absolute'), w(24, 3, 'Relative')] }, { s: 0.8, thLabel: false });
    stk(1050, 70, 780, 120, c(24, 1), 'FADS vs ALL', { size: 58 });
    stk(1050, 240, 780, 190, t2, 'Sodium storms in.\nPotassium strolls out.', { size: 54, gap: 66 });
    stk(1050, 480, 780, 120, c(24, 3), 'Absolutely not · Really hard', { size: 54 });
    stk(1050, 650, 780, 190, c(24, 4), 'Rheobase = floor\nChronaxie = clock at 2×', { size: 54, gap: 66 });
    K.txt(960, 975, '−70 rest · −55 threshold · +30 peak · −80 undershoot · ARP ≈ 1 ms', { t: w(24, 2, 'resting'), size: 46, font: 'k', align: 'center' });
    K.txt(1060, 895, '+ accommodation: slow rise can fail', { t: w(24, 4, 'accommodation'), size: 40, color: SOFT });
  });
  card3(c(24, 5), next(24), 1, 12);
  K.page(c(24, 5), next(24), () => {
    const s = K.sticky(X + 20, 160, 1000, 560, c(24, 5), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Serum K⁺ rises sharply.', { t: w(24, 5, 'serum potassium'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'Muscles get weaker, not twitchier.', { t: w(24, 5, 'weaker'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'Why? Use the inactivation gate.', { t: w(24, 5, 'inactivation gate'), size: 56, font: 'k', silent: true });
    K.txt(X + 20, 820, 'answer in the comments ↓', { t: w(24, 5, 'explain why'), size: 60 });
  });

  // ===== VO25 end screen =====
  K.endScreen(K.S[25], { title: 'Nerve conduction\nmyelin & fibre types', titleT: w(25, 0, 'follow the spike'), sub: 'saltatory conduction · fibre types', bye: 'See you there.', byeT: w(25, 1, 'See you'),
    sources: 'Guyton & Hall 14e · Ganong 26e · Boron & Boulpaep 3e · Katzung 15e' });
  K.page(K.S[25], K.END + 1, () => K.txt(560, 715, 'free mnemonic sheet in the description ↓', { t: K.S[25] + 1.8, size: 42, color: SOFT, align: 'center', silent: true }));
});
