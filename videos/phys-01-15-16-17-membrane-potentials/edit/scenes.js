// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// Membrane potentials: diffusion potential, Nernst, RMP, Gibbs-Donnan (VO01-VO26). Data only: builders live in tools/kit.js.
// Main look = Notebook (equations, the voltage ladder, worked calculations). Breaks: Cinema (K.full + K.cine) and Case file (hyperkalaemia patient).
// Flow frame sets (renders/phys-01-15-16-17-membrane-potentials/flow, 24 fps; placeholders until the owner's clips arrive):
//   01 dialysis roller pump · 02 particles leaking through pores · 03 resting nerve cell · 04 cell swelling · 05 heart fibres losing rhythm
// 3D frame sets (renders/p01151617/3d, 24 fps) come from edit/3d.html (beats in its header):
//   c01 = A potassium box (30 s): 4-8 channels glow · 6-16 ten K⁺ leave · 15-18 needle settled at −94 · 18.3-20.6 one in / one out · 21-30 pump cycles
//   c02 = B Gibbs-Donnan chamber (30 s): 3-11 K⁺ + Cl⁻ cross · 11-14 settled · 14-20.5 water in, swells · 20-28 pump on, swelling stops
//   c03 = C hyperkalaemia re-run (18 s): gold ghost mark at −94 · 4-13.5 eight K⁺ leave · 13.5-18 needle settled at −76
// The 3D dial has no numbers: −94 mV / −76 mV are written by the kit next to it. Label arrow targets: `node tools/proj3d.js "<3d.html>?s=A" <times>`.
// F3 returns at3(x) = the video time at which the 3D clip reaches its own second x, so labels follow the 3D beats whatever the voice timing.
Kit({
  vid: '/videos/phys-01-15-16-17-membrane-potentials', n: 26,
  sets: {
    flow: { frames: '/renders/phys-01-15-16-17-membrane-potentials/flow', clips: 'videos/phys-01-15-16-17-membrane-potentials/clips' },
    '3d': { frames: '/renders/p01151617/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const next = v => K.next(v);
  const FLOW = { 1: 'dialysis pump', 2: 'particles leaking', 3: 'resting nerve cell', 4: 'cell swelling', 5: 'heart fibres' };
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: 0.5, label: `Flow 0${n} ${FLOW[n]}`, ...o });
  const cardF = (t0, t1, n, o = {}) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, label: `Flow 0${n}\n${FLOW[n]}`, ...o });
  const F3 = (t0, t1, n, from, to, o = {}) => { const speed = Math.min(1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed, off: Math.round(from * 24), label: o.label || `3D ${'ABC'[n - 1]}` }); return x => t0 + (x - from) / speed; };
  const card3 = (t0, t1, n, from, o = {}) => K.clip(t0, t1, '3d:0' + n, { speed: 0.25, off: Math.round(from * 24), label: `3D ${'ABC'[n - 1]}`, ...o });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };

  // voltmeter doodle: 0 at 12 o'clock, 1° per mV (same convention as the 3D dial); value written beside it
  const dial = (cx, cy, r, t, mV, tN, label, o = {}) => {
    K.path(`M${cx - r * 0.866} ${cy + r * 0.5} A ${r} ${r} 0 1 1 ${cx + r * 0.866} ${cy + r * 0.5}`, { t, dur: 0.6, width: 6, sfx: false });
    [-90, 0, 90].forEach(a => { const s = Math.sin(a * Math.PI / 180), k = Math.cos(a * Math.PI / 180);
      K.path(`M${cx + r * .82 * s} ${cy - r * .82 * k} L${cx + r * s} ${cy - r * k}`, { t: t + 0.3, dur: 0.2, width: 4, sfx: false }); });
    const a = mV * Math.PI / 180;
    K.path(`M${cx} ${cy} L${cx + r * .8 * Math.sin(a)} ${cy - r * .8 * Math.cos(a)}`, { t: tN, dur: 0.4, width: 7, color: o.color || RED, sfx: false });
    K.path(`M${cx + 9} ${cy} a9 9 0 1 0 -18 0 a9 9 0 1 0 18 0`, { t: t + 0.3, dur: 0.2, width: 6, fill: INK, instantFill: true, sfx: false });
    K.txt(cx, cy + r * 0.62, label, { t: tN + 0.3, size: o.size || 54, font: 'k', align: 'center', color: o.color || RED }); };

  // vertical voltage ladder: AX = axis x, y(mV) = 600 − 3.5·mV (axis from +114 to −107)
  const AX = X + 380, Y = mV => 600 - mV * 3.5;
  const axis = t => { K.path(`M${AX} ${Y(-107)} L${AX + 2} ${Y(114)}`, { t, dur: 0.6, width: 6 });
    K.path(`M${AX - 16} ${Y(114) + 26} L${AX + 1} ${Y(114)} L${AX + 18} ${Y(114) + 26}`, { t: t + 0.4, dur: 0.2, width: 6, sfx: false });
    K.path(`M${AX - 24} ${Y(0)} L${AX + 24} ${Y(0)}`, { t: t + 0.3, dur: 0.2, width: 4, sfx: false });
    K.txt(AX - 40, Y(0) - 28, '0 mV', { t: t + 0.4, size: 44, color: SOFT, align: 'right', silent: true }); };
  const mark = (mV, s, t, o = {}) => { const y = Y(mV), left = o.side === 'l';
    K.path(`M${AX - 22} ${y} L${AX + 22} ${y}`, { t, dur: 0.2, width: 7, color: o.color || INK, sfx: false });
    K.txt(left ? AX - 40 : AX + 40, (o.ly ?? y) - 30, s, { t: t + 0.1, size: o.size || 50, font: o.font || 'k', align: left ? 'right' : undefined, color: o.color }); };
  const ladderMarks = (t, all) => { axis(t); mark(-94, 'E_K ≈ −94', t + 0.5, { ly: Y(-94) + 28 }); mark(61, 'E_Na ≈ +61', t + 0.7);
    if (all) { mark(114, 'E_Ca > +120 ↑', t + 0.9, { color: SOFT }); clMark(t + 1.1, SOFT); } };
  const clMark = (t, color) => { K.path(`M${AX + 30} ${Y(-70)} L${AX + 44} ${Y(-70)} L${AX + 44} ${Y(-90)} L${AX + 30} ${Y(-90)}`, { t, dur: 0.3, width: 4, color: color || INK, sfx: false });
    K.txt(AX + 64, Y(-70) - 70, 'E_Cl ≈ −70 to −90 (cell-dependent)', { t: t + 0.1, size: 44, color: color || INK }); };

  // ===== VO01 hook: too much of a normal salt [Cinema → Case file] =====
  FL(K.S[1], w(1, 0, 'He feels') - 0.1, 1);
  K.cine(K.S[1], w(1, 0, 'He feels') - 0.2, () => {
    K.cineTitle(K.S[1] + 0.3, 'Kidney failure · [missed dialysis]', { part: 'Case', size: 80 });
  });
  K.casePage(w(1, 0, 'He feels') - 0.1, next(1), () => {
    K.caseCard(120, 110, 820, 430, { title: 'Case · kidney failure', t: w(1, 0, 'He feels') + 0.1, lines: [
      ['missed dialysis × 2', w(1, 0, 'He feels') + 0.4], ['weak', w(1, 0, 'feels weak')], ['ECG: tall peaked T waves', w(1, 0, 'tall, pointed'), { color: RED }]] });
    const ts = w(1, 1, 'seven and a half');
    K.box(1080, 140, 700, 170, ts - 0.2, { width: 8, color: RED, sfx: false });
    K.txt(1120, 165, 'K⁺ 7.5 mmol/L', { t: ts, size: 92, font: 'k', color: RED, pop: true });
    K.txt(1100, 350, 'normal ≈ 3.5–5.0', { t: w(1, 1, 'Normal'), size: 58 });
    K.txt(120, 680, 'Why can a few extra mmol', { t: w(1, 2, 'few extra'), size: 72, font: 'k' });
    K.txt(120, 790, '[stop the heart]?', { t: w(1, 2, 'stop his heart'), size: 72, font: 'k' });
    K.theo('think', 1400, 560, 480, { t: w(1, 2, 'Why') - 0.4 });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  cardF(K.S[2], next(2), 2);
  K.page(K.S[2], next(2), () => {
    K.heading('By the end you can…', c(2, 0));
    [['1', 'Calculate an equilibrium potential', '(Nernst)', 1], ['2', 'Explain the resting membrane potential', '(why K⁺ rules)', 2], ['3', 'Explain Gibbs-Donnan', '(why cells need the pump)', 3]]
      .forEach(([n, s, sub, l], i) => { const y = 250 + i * 150; K.txt(X, y, n, { t: c(2, l), size: 72, font: 'k' });
        K.txt(X + 70, y + 8, s, { t: c(2, l) + 0.1, size: 58 }); K.txt(X + 70, y + 78, sub, { t: c(2, l) + 0.8, size: 44, color: SOFT }); });
    K.boxes(X, 740, [{ title: 'Nernst', t: w(2, 4, 'Diffusion potentials') }, { title: 'RMP', t: w(2, 4, 'resting membrane') }, { title: 'Donnan', t: w(2, 4, 'Gibbs-Donnan') }],
      { w: 210, h: 100, gap: 24, size: 50, titleY: 18 });
    K.theo('point', 1530, 690, 350, { t: c(2, 4) });
  });

  // ===== VO03 quick recall [Notebook] =====
  cardF(K.S[3], next(3), 3);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), sub: 'from earlier videos: answer before I do', items: [
    ['Which junction couples heart cells electrically?', c(3, 1), 'gap junctions (connexons)', w(3, 5, 'Gap junctions')],
    ['K⁺ channel blocks the smaller Na⁺. Why?', c(3, 2), 'pore fits dehydrated K⁺, not Na⁺', c(3, 6)],
    ['Na⁺/K⁺ pump per ATP? Why "electrogenic"?', c(3, 3), '3 Na⁺ out · 2 K⁺ in · net +1 out', c(3, 7)]] });
  K.page(K.S[3], next(3), () => {
    [['video 6', 1], ['video 3', 2], ['video 4', 3]].forEach(([s, l], i) => K.txt(1720, 336 + i * 230, s, { t: Math.max(c(3, l) + 0.5, K.pause(3).t1 + 0.2), size: 40, color: SOFT }));
    K.txt(X, 990, '= electrogenic · it comes back today', { t: w(3, 7, 'Keep that'), size: 48 });
  });

  // ===== VO04 Part 1: where does a voltage come from? [Cinema] =====
  FL(K.S[4], c(4, 1, 0.5), 2);
  K.cine(K.S[4], c(4, 1, 0.5) - 0.1, () => {
    K.cineTitle(K.S[4] + 0.2, 'Diffusion [potentials]', { part: 'Part 1', y: 160 });
    K.txt(120, 330, 'every cell: slightly [negative] inside', { t: w(4, 1, 'slightly negative'), size: 58 });
  });
  F3(c(4, 1, 0.5), next(4), 1, 0.3, 8.5);
  K.cine(c(4, 1, 0.5), next(4), () => {
    K.txt(1440, 790, 'you need two things', { t: w(4, 1, 'two things'), size: 50 });
    lab(120, 965, 'K⁺ inside ≈ 140 mmol/L', 601, 735, w(4, 2, 'one hundred and forty'));
    lab(1150, 40, 'outside ≈ 4', 967, 300, w(4, 2, 'only about four'));
    lab(120, 40, 'K⁺ leak channels: always open', 671, 365, w(4, 3, 'leak channels'));
    K.txt(1440, 860, '1  gradient', { t: w(4, 2, 'First'), size: 56, font: 'k' });
    K.txt(1440, 930, '2  selective door', { t: w(4, 3, 'Second'), size: 56, font: 'k' });
    K.txt(1440, 1000, '= a [battery]', { t: w(4, 4, 'battery'), size: 56, font: 'k', out: next(4) });
  });

  // ===== VO05 tug of war [Cinema → Notebook] =====
  const a5 = F3(K.S[5], c(5, 3) - 0.1, 1, 6, 18);
  K.cine(K.S[5], c(5, 3) - 0.2, () => {
    K.txt(120, 40, 'K⁺ leaks out, down its gradient', { t: w(5, 0, 'leaking out'), size: 58 });
    lab(120, 965, "proteins⁻ can't follow", 770, 690, w(5, 1, 'big negative'));
    K.txt(1300, 40, 'each K⁺ takes a + out', { t: w(5, 1, 'positive charge'), size: 54 });
    K.txt(1440, 860, 'inside → [more negative]', { t: w(5, 1, 'more negative'), size: 52 });
    K.txt(1440, 940, '− pulls K⁺ back', { t: w(5, 2, 'pulling'), size: 52 });
    K.txt(1560, 760, '−94 mV', { t: Math.max(a5(15.2), w(5, 1, 'more negative') + 0.5), size: 76, font: 'k', color: YEL, pop: true });
  });
  card3(c(5, 3), next(5), 1, 12);
  K.page(c(5, 3), next(5), () => {
    K.heading('A tug of war', c(5, 3));
    K.txt(X + 470, 128, '(analogy)', { t: w(5, 3, 'analogy'), size: 44, color: SOFT });
    const kx = X + 520, ky = 520;
    K.path(`M${kx + 55} ${ky} a55 55 0 1 0 -110 0 a55 55 0 1 0 110 0`, { t: c(5, 3) + 0.3, dur: 0.5, width: 6, fill: '#CFC8F2', sfx: false });
    K.txt(kx, ky - 34, 'K⁺', { t: c(5, 3) + 0.6, size: 56, font: 'k', align: 'center' });
    K.txt(X, 660, 'inside', { t: c(5, 3) + 0.6, size: 46, color: SOFT });
    K.txt(X + 1000, 660, 'outside', { t: c(5, 3) + 0.6, size: 46, color: SOFT, align: 'right' });
    K.arrow(kx + 70, ky, kx + 470, ky, w(5, 3, 'pushes potassium out'), { bend: 0, width: 16, head: 40 });
    K.txt(kx + 80, 380, 'chemical push → OUT', { t: w(5, 3, 'pushes potassium out'), size: 52 });
    K.arrow(kx - 70, ky, kx - 360, ky, w(5, 3, 'pulls it back'), { bend: 0, width: 6, head: 30 });
    K.arrow(kx - 70, ky, kx - 470, ky, w(5, 4, 'keeps growing'), { bend: 0, width: 16, head: 40, sfx: false });
    K.txt(X, 380, '← electrical pull (IN)', { t: w(5, 3, 'pulls it back'), size: 52 });
    K.txt(X, 790, 'equal → net flow = 0', { t: w(5, 4, 'exactly equal'), size: 80, font: 'k' });
    K.underline(X, 895, 760, w(5, 4, 'net movement stops'));
  });

  // ===== VO06 name it [Notebook → exam tip] =====
  card3(K.S[6], c(6, 3), 1, 11);
  K.page(K.S[6], c(6, 3) - 0.1, () => {
    K.heading('Name it', c(6, 0));
    K.txt(X, 260, '[diffusion potential]', { t: w(6, 0, 'diffusion potential'), size: 70, font: 'k' });
    K.txt(X, 360, '= voltage made by one ion diffusing', { t: w(6, 0, 'diffusion potential') + 0.6, size: 48, color: SOFT });
    K.txt(X, 470, '[equilibrium] (Nernst) potential', { t: w(6, 1, 'equilibrium potential'), size: 70, font: 'k' });
    K.txt(X, 570, '= the two pulls balance · no NET flow', { t: w(6, 1, 'Nernst'), size: 48, color: SOFT });
    stk(X, 700, 860, 210, w(6, 2, 'Very few'), 'ions moved: ≪ 1 in 10,000\nconcentrations ≈ unchanged', { size: 54, gap: 80 });
  });
  K.tipPage(c(6, 3), next(6), { title: 'IN YOUR EXAM', h: 560, lines: [
    ['equilibrium potential =', c(6, 3) + 0.4], ['the membrane potential where', w(6, 3, 'membrane potential')], ['the electrical force exactly', w(6, 3, 'electrical force')],
    ['balances the concentration gradient', w(6, 3, 'balances'), { size: 52 }], ['→ no net movement of that ion', w(6, 3, 'no net'), { color: RED }]] });

  // ===== VO07 the Nernst equation [Notebook] =====
  card3(K.S[7], next(7), 1, 10);
  K.page(K.S[7], next(7), () => {
    K.heading('The Nernst equation', c(7, 0));
    const y = 300, t1 = w(7, 1, 'sixty-one');
    K.txt(X, y, 'E  =', { t: t1 - 0.4, size: 88, font: 'k' });
    K.txt(X + 205, y - 52, '61', { t: t1, size: 72, font: 'k' });
    K.path(`M${X + 190} ${y + 46} L${X + 300} ${y + 44}`, { t: w(7, 2, 'divide sixty-one'), dur: 0.3, width: 6, sfx: false });
    K.txt(X + 228, y + 50, 'z', { t: w(7, 2, 'divide sixty-one') + 0.2, size: 68, font: 'k', color: RED });
    K.txt(X + 330, y, '× log', { t: w(7, 1, 'the log'), size: 88, font: 'k' });
    K.txt(X + 600, y - 52, 'out', { t: w(7, 1, 'concentration outside'), size: 66, font: 'k' });
    K.path(`M${X + 580} ${y + 46} L${X + 720} ${y + 44}`, { t: w(7, 1, 'divided by'), dur: 0.3, width: 6, sfx: false });
    K.txt(X + 620, y + 50, 'in', { t: w(7, 1, 'concentration inside'), size: 66, font: 'k' });
    K.txt(X + 760, y + 10, 'mV', { t: w(7, 1, 'millivolts'), size: 64, font: 'k' });
    K.highlight(X - 10, y + 160, 860, w(7, 3, 'Two inputs'), 14);
    K.txt(X, 520, '61 = 37 °C, one charge', { t: w(7, 1, 'body temperature'), size: 50 });
    K.txt(X, 590, 'answer = voltage INSIDE the cell', { t: w(7, 1, 'voltage inside'), size: 50 });
    K.txt(X, 680, 'z = charge', { t: w(7, 2, 'double charge'), size: 50, color: RED });
    K.txt(X, 750, 'Ca²⁺: 61 ÷ 2', { t: w(7, 2, 'like calcium'), size: 50 });
    K.txt(X + 420, 750, 'Cl⁻: flip the sign', { t: w(7, 2, 'flip the sign'), size: 50 });
    K.txt(X, 850, 'two inputs: gradient + charge', { t: w(7, 3, 'Two inputs'), size: 60, font: 'k' });
    K.txt(X, 970, '(some books: 61.5 · same answer within 1 mV)', { t: w(7, 3, 'charge') + 0.6, size: 40, color: SOFT });
  });

  // ===== VO08 worked example: potassium [Notebook] =====
  card3(K.S[8], next(8), 1, 12);
  K.worked({ t0: K.S[8], t1: next(8), title: 'Worked example: K⁺',
    given: [['K⁺ outside = 4 mmol/L', w(8, 1, 'Outside')], ['K⁺ inside = 140 mmol/L', w(8, 1, 'Inside')]],
    steps: [['E_K = 61 × log (4 / 140)', w(8, 1, 'Inside') + 0.8], ['4 / 140 ≈ 1/35', c(8, 2)], ['log (1/35) ≈ −1.54', c(8, 3)]],
    answer: ['61 × −1.54 ≈ −94 mV', c(8, 4)] });
  K.page(K.S[8], next(8), () => {
    dial(1690, 760, 120, c(8, 4) + 0.6, -94, c(8, 4) + 1.0, '−94 mV', { size: 48 });
    K.txt(X, 960, 'only K⁺ can move → inside sits at −94 mV', { t: c(8, 5), size: 50 });
  });

  // ===== VO09 the tenfold shortcut and sodium [Notebook] =====
  card3(K.S[9], next(9), 1, 3);
  K.page(K.S[9], next(9), () => {
    K.heading('The tenfold shortcut', c(9, 0));
    K.ladder(X + 40, 560, ['×10 → 61 mV', '×100 → 122 mV'], [w(9, 0, 'tenfold'), w(9, 0, 'hundredfold')], { dx: 400, dy: 140, size: 58 });
    K.txt(X + 700, 128, 'no calculator', { t: w(9, 0, 'calculator'), size: 44, color: SOFT });
    const ty = w(9, 1, 'one hundred and forty-two');
    K.box(X, 640, 1000, 330, w(9, 1, 'Sodium') - 0.2, { fill: '#FFFDF7' });
    K.txt(X + 40, 665, 'Na⁺: out 142 · in 14  →  ×10', { t: ty, size: 58, font: 'k' });
    K.txt(X + 40, 770, 'Na⁺ wants IN → inside goes +', { t: w(9, 2, 'come in'), size: 52 });
    K.txt(X + 40, 860, 'E_Na ≈ [+61 mV]', { t: w(9, 2, 'Plus sixty-one'), size: 76, font: 'k' });
    K.txt(X + 620, 880, '(next video!)', { t: w(9, 3, 'next video'), size: 46, color: SOFT });
  });

  // ===== VO10 chloride, calcium and the order [Notebook: the voltage ladder] =====
  card3(K.S[10], next(10), 1, 8);
  K.page(K.S[10], next(10), () => {
    K.heading('Line them up', c(10, 0), { size: 64 });
    axis(c(10, 0) + 0.3);
    clMark(w(10, 0, 'minus seventy'));
    K.txt(AX + 64, Y(-70) - 130, 'Cl⁻: negative ion → negative E', { t: w(10, 0, "negative, so"), size: 42, color: SOFT });
    mark(114, 'E_Ca > +120 ↑', w(10, 1, 'plus one hundred'));
    K.txt(AX + 40, Y(114) + 40, '≈ 10,000× gradient', { t: w(10, 1, 'ten thousand'), size: 42, color: SOFT });
    mark(-94, 'E_K ≈ −94', w(10, 2, 'Potassium, about'), { ly: Y(-94) + 28 });
    mark(61, 'E_Na ≈ +61', w(10, 2, 'Sodium, plus'));
    K.arrow(AX - 170, Y(-95), AX - 170, Y(105), w(10, 2, 'Calcium at the top'), { bend: 0.05, width: 7, color: SOFT });
    K.txt(AX + 140, 470, '[K]eep [CL]imbing,', { t: w(10, 3, 'Keep'), size: 56, font: 'k' });
    K.txt(AX + 140, 550, '[N]ever [CA]ve', { t: w(10, 3, 'Never'), size: 56, font: 'k' });
    K.txt(AX + 140, 630, 'K · Cl · Na · Ca (climbing up)', { t: w(10, 3, 'K, Cl'), size: 42, color: SOFT });
  });

  // ===== VO11 exam trap 1 [Notebook] =====
  card3(K.S[11], next(11), 1, 15);
  K.trap({ t0: K.S[11], t1: next(11), wrong: ['"At E_K the K⁺ gradient', 'has disappeared"'], wrongT: w(11, 0, 'At the'), rightT: c(11, 1),
    right: ['gradient still there,', 'just balanced by the voltage'], why: [['140 in · 4 out: unchanged', w(11, 1, 'One forty')], ['flow both ways: in = out → NET = 0', w(11, 2, 'inflow')]] });
  K.page(K.S[11], next(11), () => {
    const t = w(11, 2, 'both ways');
    K.path('M1600 900 L1602 1050', { t, dur: 0.3, width: 5, dash: '12 12', sfx: false });
    K.arrow(1440, 940, 1760, 940, t + 0.2, { bend: 0, width: 7 });
    K.arrow(1760, 1010, 1440, 1010, t + 0.5, { bend: 0, width: 7, sfx: false });
  });

  // ===== VO12 checkpoint 1 =====
  card3(K.S[12], next(12), 1, 10);
  K.mcq({ v: 12, t0: K.S[12], t1: next(12), title: 'Checkpoint 1', q: ['Membrane permeable only to Na⁺.', 'Na⁺ 10× higher outside. Voltage inside?'], qT: c(12, 1),
    opts: [['A', '−61 mV'], ['B', '0 mV'], ['C', '+61 mV'], ['D', '+122 mV']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(12, 1, s)), answer: 2,
    why: [['×10 = 61 mV', w(12, 3, 'Tenfold')], ['Na⁺ moves in, carries + → inside +', w(12, 3, 'Sodium moves')], ['D would need ×100', w(12, 3, 'D would')]] });

  // ===== VO13 Part 2: the resting membrane potential [Cinema → Notebook] =====
  FL(K.S[13], c(13, 1, 0.35), 3);
  K.cine(K.S[13], c(13, 1, 0.35) - 0.1, () => {
    K.cineTitle(K.S[13] + 0.2, 'The resting membrane potential', { part: 'Part 2', size: 84, y: 160 });
    K.txt(120, 320, '= [RMP]', { t: w(13, 0, 'resting') + 0.6, size: 80, font: 'k' });
    K.txt(120, 440, 'where every nerve + muscle cell starts', { t: w(13, 1, 'starts from'), size: 54 });
  });
  card3(c(13, 1, 0.35), next(13), 1, 8);
  K.page(c(13, 1, 0.35), next(13), () => {
    ladderMarks(c(13, 1, 0.35) + 0.1, true);
    K.txt(X, 110, 'RMP', { t: c(13, 1, 0.35) + 0.3, size: 64, font: 'k' });
    mark(-70, 'neuron ≈ −70', w(13, 1, 'minus seventy'), { side: 'l', color: RED, size: 46 });
    mark(-90, 'muscle ≈ −90', w(13, 1, 'about minus ninety'), { side: 'l', color: RED, size: 46, ly: Y(-90) + 22 });
    K.circle(AX, (Y(-90) + Y(-94)) / 2, 70, 34, w(13, 2, 'very close'));
    K.txt(AX + 140, 500, 'nowhere near +61', { t: w(13, 2, 'Nowhere near'), size: 50 });
    K.txt(AX + 140, 600, 'K⁺ is in charge', { t: c(13, 3), size: 60, font: 'k' });
    K.txt(AX + 140, 690, '…why not exactly −94?', { t: w(13, 3, 'question'), size: 54 });
  });

  // ===== VO14 the Goldman idea: a weighted vote [Notebook → viva] =====
  card3(K.S[14], c(14, 4), 1, 4);
  K.page(K.S[14], c(14, 4) - 0.1, () => {
    K.heading('A weighted vote', c(14, 1));
    K.txt(X, 240, 'P(K⁺) ≈ 100 × P(Na⁺)', { t: w(14, 0, 'hundred times more'), size: 66, font: 'k' });
    K.txt(X + 660, 256, 'not infinitely', { t: w(14, 0, 'not infinitely'), size: 46, color: SOFT });
    K.txt(X + 560, 128, '(analogy)', { t: w(14, 1, 'analogy'), size: 44, color: SOFT });
    const ay = 540, x0 = X + 40, x1 = X + 1000, xm = mV => x0 + (mV + 100) / 170 * (x1 - x0), ts = c(14, 1) + 0.6;
    K.path(`M${x0} ${ay} L${x1} ${ay - 3}`, { t: ts - 0.4, dur: 0.6, width: 6 });
    [[-94, '−94'], [0, '0'], [61, '+61']].forEach(([v, s]) => { K.path(`M${xm(v)} ${ay - 18} L${xm(v)} ${ay + 18}`, { t: ts, dur: 0.2, width: 5, sfx: false });
      K.txt(xm(v), ay - 90, s, { t: ts + 0.1, size: 46, align: 'center', silent: true }); });
    const sx = xm(-86), tl = w(14, 2, 'lands near');
    K.box(sx - 22, ay - 34, 44, 68, tl, { fill: YEL, sfx: false });
    K.path(`M${sx} ${ay + 36} Q ${sx - 40} ${ay + 150} ${X + 60} ${ay + 230}`, { t: w(14, 2, 'almost all'), dur: 0.5, width: 18, color: '#7a6fd0', sfx: false });
    K.txt(X, ay + 250, 'K⁺ → −94', { t: w(14, 2, 'almost all') + 0.2, size: 56, font: 'k' });
    K.txt(X, ay + 320, 'high permeability', { t: w(14, 2, 'almost all') + 0.5, size: 44, color: SOFT });
    K.path(`M${sx} ${ay + 36} Q ${sx + 300} ${ay + 200} ${X + 900} ${ay + 230}`, { t: w(14, 2, 'few votes'), dur: 0.7, width: 3, color: '#C9952A', sfx: false });
    K.txt(X + 700, ay + 250, 'Na⁺ → +61', { t: w(14, 2, 'few votes') + 0.2, size: 56, font: 'k' });
    K.txt(X + 700, ay + 320, '~1/100', { t: w(14, 2, 'few votes') + 0.5, size: 44, color: SOFT });
    K.txt(sx + 40, ay - 170, 'RMP lands near −94', { t: tl + 0.3, size: 48, color: RED });
    K.txt(X, 980, 'Goldman-Hodgkin-Katz = the weighted vote', { t: w(14, 3, 'Goldman equation'), size: 52, font: 'k' });
  });
  // viva moment: question card, marking points tick on as the exam sentence is said
  // (no 5-second countdown: the script has no pause line in VO14; add "*(pause 5 seconds)*" to the script to enable one)
  K.theoOut(c(14, 4) - 0.2, next(14));
  K.page(c(14, 4) - 0.2, next(14), () => {
    const t0 = c(14, 4);
    K.theo('think', 90, 1060 - 520 * 1.45 - 20, 520 * 1.45, { t: t0 - 0.1 });
    K.txt(860, 90, 'VIVA', { t: t0, size: 56, font: 'k', color: RED });
    K.box(860, 170, 960, 190, t0 + 0.1, { fill: '#FFFDF7' });
    K.txt(900, 195, 'Why does the RMP sit', { t: t0 + 0.2, size: 60, font: 'k' });
    K.txt(900, 270, 'close to E_K?', { t: t0 + 0.6, size: 60, font: 'k', silent: true });
    K.txt(860, 420, 'marking points', { t: t0 + 0.8, size: 46, color: SOFT });
    [['concentration gradients', 'concentration gradients'], ['relative permeabilities', 'relative permeabilities'], ['resting membrane: most permeable to K⁺', 'most permeable']]
      .forEach(([s, cue], i) => { const t = w(14, 4, cue); K.tick(880, 540 + i * 120, t); K.txt(950, 500 + i * 120, s, { t: t + 0.1, size: 56 }); });
    K.txt(860, 900, '→ RMP lies closest to E_K', { t: w(14, 4, 'lies closest'), size: 60, font: 'k' });
  });

  // ===== VO15 building −90 and the pump's real job [Notebook → Cinema → Notebook] =====
  card3(K.S[15], c(15, 6), 1, 22);
  K.page(K.S[15], c(15, 6) - 0.1, () => {
    K.heading('Building −90 mV', c(15, 0));
    K.txt(X + 560, 132, '(large nerve fibre, Guyton)', { t: w(15, 0, 'large nerve'), size: 42, color: SOFT });
    K.chain(X, 260, [{ label: 'K⁺ leak alone → −94', t: c(15, 1) }, { label: '+ Na⁺ leak → ≈ −86', t: c(15, 2) },
      { label: '+ pump (electrogenic) → ≈ −4 more', t: w(15, 3, 'electrogenic') }, { label: '= ≈ −90 mV', t: w(15, 3, 'Total'), color: RED }], { dir: 'v', step: 115, size: 54 });
    K.txt(X, 750, 'neuron: more Na⁺ leak → ≈ −70', { t: c(15, 4), size: 50, color: SOFT });
    K.txt(X, 850, '[K] sets it · [Na] nudges it ·', { t: w(15, 5, 'K sets'), size: 62, font: 'k' });
    K.txt(X, 940, 'the [pump] tops it up', { t: w(15, 5, 'the pump'), size: 62, font: 'k' });
  });
  const a15 = F3(c(15, 6), c(15, 8) - 0.1, 1, 21.5, 29.7);
  K.cine(c(15, 6), c(15, 8) - 0.2, () => {
    K.txt(120, 40, 'direct effect: only ≈ −4 mV', { t: c(15, 6) + 0.2, size: 58 });
    lab(1330, 40, 'Na⁺/K⁺ pump', 1245, 340, Math.max(a15(22.5), c(15, 6) + 0.8));
    K.txt(1440, 790, '3 Na⁺ out', { t: Math.max(a15(24.5), c(15, 6) + 1.5), size: 56, font: 'k' });
    K.txt(1440, 870, '2 K⁺ in', { t: Math.max(a15(25.8), c(15, 6) + 2), size: 56, font: 'k' });
    K.txt(120, 900, 'leaks: K⁺ out · Na⁺ in, every second', { t: w(15, 7, 'Every second'), size: 50 });
    K.txt(120, 975, 'real job: [keeps the gradients]', { t: w(15, 7, 'keeps the gradients'), size: 58, font: 'k' });
  });
  card3(c(15, 8), next(15), 1, 26);
  K.page(c(15, 8), next(15), () => {
    K.heading('Block the pump (ouabain)', c(15, 8));
    const ox = X + 40, oy = 330, gw = 900, gh = 520, t0 = c(15, 8) + 0.4, yv = v => oy + gh * (-v / 100);
    K.path(`M${ox} ${oy - 20} L${ox} ${oy + gh} M${ox} ${oy} L${ox + gw} ${oy}`, { t: t0, dur: 0.5, width: 5 });
    K.txt(ox - 20, oy - 70, '0 mV', { t: t0 + 0.3, size: 40, color: SOFT, align: 'right', silent: true });
    K.txt(ox + gw - 120, oy + 20, 'time →', { t: t0 + 0.3, size: 40, color: SOFT, silent: true });
    K.txt(ox + 20, yv(-90) + 20, '−90', { t: t0 + 0.4, size: 40, color: SOFT, silent: true });
    const ts = w(15, 8, 'ouabain');
    K.path(`M${ox} ${yv(-90)} L${ox + 200} ${yv(-90)}`, { t: ts - 0.5, dur: 0.4, width: 7, color: RED, sfx: false });
    K.arrow(ox + 200, oy + 60, ox + 200, yv(-90) - 30, ts, { bend: 0, width: 4 });
    K.txt(ox + 120, oy + 10 - 70, 'ouabain', { t: ts, size: 46 });
    K.path(`M${ox + 200} ${yv(-90)} L${ox + 200} ${yv(-86)}`, { t: w(15, 8, 'drops by'), dur: 0.2, width: 7, color: RED, sfx: false });
    K.txt(ox + 230, yv(-86) + 30, 'small step (≈ 4 mV)', { t: w(15, 8, 'drops by') + 0.2, size: 44 });
    let d = `M${ox + 200} ${yv(-86)}`; for (let i = 1; i <= 30; i++) { const x = i / 30; d += ` L ${ox + 200 + x * 680} ${yv(-86 + 76 * (1 - Math.exp(-2.2 * x)))}`; }
    K.path(d, { t: w(15, 8, 'fades slowly'), dur: 1.6, width: 7, color: RED, sfx: false });
    K.txt(ox + 480, yv(-40) - 20, 'slow fade as the', { t: w(15, 8, 'fades slowly') + 0.6, size: 46 });
    K.txt(ox + 480, yv(-40) + 40, 'gradients run down', { t: w(15, 8, 'run down'), size: 46 });
    K.txt(ox + 560, oy + gh + 40, 'minutes to hours', { t: w(15, 8, 'run down') + 0.4, size: 46, color: SOFT });
  });

  // ===== VO16 raise the outside potassium [Cinema 3D C → worked → ladder] =====
  const a16 = F3(K.S[16], c(16, 2) - 0.1, 3, 3.5, 15);
  K.cine(K.S[16], c(16, 2) - 0.2, () => {
    K.txt(120, 40, 'back to our patient: K⁺ outside ↑', { t: K.S[16] + 0.3, size: 58 });
    K.txt(1440, 790, 'gold mark = old −94', { t: K.S[16] + 1, size: 48, color: YEL });
    K.txt(120, 975, 'outside K⁺ doubled: [4 → 8]', { t: w(16, 1, 'Double'), size: 60, font: 'k' });
    K.txt(1440, 880, 'fewer K⁺ leave', { t: Math.max(a16(8), w(16, 1, 'Double') + 0.6), size: 52 });
    K.txt(1560, 950, '−76 mV', { t: Math.min(c(16, 2) - 1, Math.max(a16(13.6), w(16, 1, 'Double') + 1.2)), size: 76, font: 'k', color: YEL, pop: true });
  });
  card3(c(16, 2), next(16), 3, 15);
  K.worked({ t0: c(16, 2), t1: c(16, 3) - 0.1, title: 'Run Nernst again', given: [['K⁺ outside = 8 (was 4) · inside = 140', c(16, 2) + 0.2]],
    steps: [['E_K = 61 × log (8 / 140)', w(16, 2, 'Eight over')], ['8 / 140 ≈ 1/17.5', w(16, 2, 'seventeen')], ['log ≈ −1.24', w(16, 2, 'The log')]],
    answer: ['61 × −1.24 ≈ −76 mV', w(16, 2, 'Times sixty-one')] });
  K.page(c(16, 3), next(16), () => {
    axis(c(16, 3) + 0.1);
    mark(61, 'E_Na ≈ +61', c(16, 3) + 0.3, { color: SOFT });
    mark(-94, 'old E_K −94', c(16, 3) + 0.4, { color: SOFT, ly: Y(-94) + 24 });
    mark(-76, 'new E_K −76', w(16, 3, 'to minus seventy-six'), { color: RED, ly: Y(-76) - 16 });
    K.arrow(AX - 60, Y(-94), AX - 60, Y(-76) + 4, w(16, 3, 'to minus seventy-six') + 0.3, { bend: 0, width: 7, color: RED });
    K.txt(AX - 90, Y(-85) - 40, 'depolarised ≈ 18 mV', { t: w(16, 3, 'depolarises'), size: 48, color: RED, align: 'right' });
    K.txt(X, 110, 'RMP follows K⁺', { t: w(16, 3, 'follows potassium'), size: 64, font: 'k' });
    K.chain(AX + 140, 450, [{ label: 'gradient ↓', t: w(16, 4, 'less of a gradient') }, { label: 'less K⁺ leaves', t: w(16, 4, 'wants to leave') },
      { label: 'inside less negative', t: w(16, 4, 'stays less negative') }], { dir: 'v', step: 120, size: 52 });
  });

  // ===== VO17 case: why the heart stops [Cinema → Case file] =====
  FL(K.S[17], c(17, 0, 0.55), 5);
  K.cine(K.S[17], c(17, 0, 0.55) - 0.1, () => {
    K.cineTitle(K.S[17] + 0.2, 'Why the heart [stops]', { part: 'Case', y: 160 });
    K.txt(120, 330, 'kidneys excrete most of the K⁺ you eat', { t: w(17, 0, 'get rid of'), size: 54 });
  });
  K.casePage(c(17, 0, 0.55), c(17, 3) - 0.1, () => {
    K.chain(120, 110, [{ label: 'kidney failure', t: c(17, 0, 0.55) + 0.2 }, { label: 'K⁺ outside ↑', t: w(17, 0, 'builds up') },
      { label: 'RMP less negative', t: w(17, 1, 'depolarised'), sub: 'more excitable (at first)', subT: w(17, 1, 'more excitable') },
      { label: 'Na⁺ channels inactivated', t: w(17, 2, 'inactivation'), color: RED, sub: '(next video)', subT: w(17, 2, 'next video') }], { dir: 'v', step: 150, size: 58 });
    K.caseCard(1180, 120, 620, 330, { title: 'Case', t: c(17, 0, 0.55) + 0.5, rot: 2, lines: [['K⁺ 7.5 mmol/L', c(17, 0, 0.55) + 0.8, { color: RED }], ['missed dialysis', c(17, 0, 0.55) + 1.1]] });
    K.txt(120, 820, 'stays depolarised → Na⁺ channels stuck shut', { t: w(17, 2, 'stuck'), size: 50, color: SOFT });
  });
  const ecg = (x0, y0, kind, t) => { let d = `M${x0} ${y0}`;
    for (let b = 0; b < 2; b++) { const bx = x0 + b * 250;
      if (kind === 'VF') { for (let i = 1; i <= 25; i++) d += ` L ${bx + i * 10} ${y0 + Math.sin(i * 1.3 + b * 2) * (30 + 22 * Math.sin(i * 0.37 + b))}`; continue; }
      d += ` L ${bx + 30} ${y0} Q ${bx + 45} ${y0 - 18} ${bx + 60} ${y0} L ${bx + 80} ${y0}`;
      d += kind === 'T' ? ` L ${bx + 88} ${y0 + 12} L ${bx + 98} ${y0 - 90} L ${bx + 108} ${y0 + 20} L ${bx + 116} ${y0} L ${bx + 150} ${y0} L ${bx + 178} ${y0 - 95} L ${bx + 200} ${y0} L ${bx + 250} ${y0}`
        : ` L ${bx + 92} ${y0 + 16} L ${bx + 118} ${y0 - 72} L ${bx + 148} ${y0 + 34} L ${bx + 170} ${y0} L ${bx + 192} ${y0 - 60} L ${bx + 214} ${y0} L ${bx + 250} ${y0}`; }
    return K.path(d, { t, dur: 1.0, width: 5, color: RED, sfx: false }); };
  K.casePage(c(17, 3), next(17), () => {
    K.txt(120, 80, 'fewer Na⁺ channels → slow conduction', { t: c(17, 3), size: 62, font: 'k' });
    [['T', 'peaked T', w(17, 3, 'tall peaked')], ['QRS', 'wide QRS', w(17, 3, 'widening')], ['VF', 'VF / asystole', w(17, 3, 'dangerous')]].forEach(([k, s, t], i) => {
      const x = 120 + i * 590; K.box(x - 10, 230, 540, 220, t - 0.3, { width: 3, color: SOFT, fill: '#FFFEFA', sfx: false });
      ecg(x + 10, 360, k, t); K.txt(x, 470, s, { t: t + 0.4, size: 56, font: 'k' });
      if (i) K.arrow(x - 70, 340, x - 22, 340, t - 0.2, { bend: 0, sfx: false }); });
    stk(120, 640, 1000, 220, w(17, 4, 'six and a half'), 'K⁺ ≥ 6.5 mmol/L = emergency\nIV calcium first: protects the membrane', { size: 54, ding: true, gap: 80 });
    K.txt(1240, 660, "calcium doesn't lower K⁺", { t: w(17, 4, "doesn't lower"), size: 50 });
    K.txt(1240, 740, 'other treatments push', { t: w(17, 4, 'other treatments'), size: 50 });
    K.txt(1240, 800, 'K⁺ back into cells', { t: w(17, 4, 'other treatments') + 0.5, size: 50 });
    K.txt(120, 960, 'mechanism only, not treatment advice', { t: c(17, 4) + 1, size: 40, color: SOFT });
  });

  // ===== VO18 exam trap 2 [Notebook] =====
  card3(K.S[18], next(18), 3, 14);
  K.trap({ t0: K.S[18], t1: next(18), wrong: ['"Hyperkalaemia makes the inside', 'more negative → hyperpolarises"'], wrongT: w(18, 0, 'More positive'), rightT: c(18, 1),
    right: ['gradient ↓ → less K⁺ leaves', '→ inside less negative', '= DEPOLARISED'], why: [['hyper-K → depolarise · hypo-K → hyperpolarise', c(18, 2)]] });

  // ===== VO19 checkpoint 2 =====
  card3(K.S[19], next(19), 1, 17);
  K.mcq({ v: 19, t0: K.S[19], t1: next(19), title: 'Checkpoint 2', q: ["Why is a nerve cell's RMP much closer", 'to E_K than to E_Na?'], qT: c(19, 1),
    opts: [['A', 'the pump moves more K⁺ than Na⁺'], ['B', 'more K⁺ than Na⁺ in the body'], ['C', 'at rest: far more permeable to K⁺'], ['D', 'Na⁺ has no gradient']],
    optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(19, 1, s)), answer: 2,
    why: [['many K⁺ leak channels, few Na⁺ routes → K⁺ has most votes', w(19, 3, 'many open')], ['A: true, but only ≈ −4 mV', w(19, 3, 'A is true')]],
    extra: y => { const t = w(19, 3, 'Goldman vote'), x = 1640, yy = y + 150;
      K.path(`M${x} ${yy} L${x - 150} ${yy + 60}`, { t, dur: 0.4, width: 14, color: '#7a6fd0', sfx: false });
      K.path(`M${x} ${yy} L${x + 180} ${yy + 60}`, { t: t + 0.3, dur: 0.4, width: 3, color: '#C9952A', sfx: false });
      K.box(x - 14, yy - 22, 28, 44, t, { fill: YEL, sfx: false }); } });

  // ===== VO20 Part 3: Gibbs-Donnan, the trapped proteins [Cinema 3D B] =====
  const a20 = F3(K.S[20], next(20), 2, 0.2, 14);
  K.cine(K.S[20], next(20), () => {
    K.txt(120, 30, 'Part 3', { t: K.S[20] + 0.1, size: 46, color: YEL, silent: true });
    K.txt(120, 80, 'Gibbs-[Donnan]', { t: K.S[20] + 0.4, size: 92, font: 'k' });
    lab(100, 330, 'proteins⁻ trapped', 712, 560, w(20, 1, 'big negative'));
    K.txt(120, 975, 'impermeant anions: proteins, organic phosphates (ATP)', { t: w(20, 1, 'organic phosphates'), size: 48 });
    K.txt(920, 40, 'a party: guests glued to chairs (analogy)', { t: w(20, 2, 'glued'), size: 52 });
    lab(100, 500, 'more K⁺ held in', 795, 520, Math.max(w(20, 3, 'hold extra'), a20(8)));
    lab(1580, 830, 'Cl⁻ out', 1320, 655, w(20, 3, 'like chloride'));
    K.txt(920, 120, '→ diffusible ions unevenly spread', { t: c(20, 4), size: 52, font: 'k' });
  });

  // ===== VO21 the Donnan rule [Notebook] =====
  card3(K.S[21], next(21), 2, 12);
  K.page(K.S[21], next(21), () => {
    K.heading('The Donnan rule', c(21, 0));
    const fs = 60, L = 'K⁺in × Cl⁻in', R = 'K⁺out × Cl⁻out', lw = K.measure(L, fs, 'k');
    K.txt(X, 240, L, { t: w(21, 1, 'Potassium inside'), size: fs, font: 'k' });
    K.txt(X + lw + 30, 240, '=', { t: w(21, 1, 'equals'), size: fs, font: 'k' });
    K.txt(X + lw + 100, 240, R, { t: w(21, 1, 'equals') + 0.3, size: fs, font: 'k' });
    K.txt(X, 350, 'products equal · concentrations NOT', { t: c(21, 2), size: 54 });
    K.underline(X, 420, 720, w(21, 2, 'concentrations are not'));
    const tt = c(21, 3);
    K.txt(X, 470, 'textbook example · start: K⁺Pr⁻ 100 | K⁺Cl⁻ 100', { t: tt, size: 44, color: SOFT });
    K.table(X, 540, [{ cells: ['', 'cell side', 'outside'], t: tt + 0.3 }, { cells: ['K⁺', '133', '67'], t: tt + 0.8 }, { cells: ['Cl⁻', '33', '67'], t: tt + 1.2 },
      { cells: ['Pr⁻', '100', '0'], t: tt + 1.6 }, { cells: ['total', '266', '134'], t: w(21, 3, 'more particles') }], { cols: [200, 260, 260], rowH: 78, size: 48 });
    K.circle(X + 255, 540 + 4 * 78 + 40, 70, 40, w(21, 3, 'more particles') + 0.4);
    K.txt(X + 760, 600, '133 × 33', { t: tt + 2, size: 46 });
    K.txt(X + 760, 660, '≈ 67 × 67', { t: tt + 2.3, size: 46 });
    K.arrow(X + 980, 840, X + 760, 840, c(21, 4), { bend: 0, width: 8, color: '#3E8FB0' });
    K.txt(X + 760, 880, 'water in', { t: c(21, 4) + 0.3, size: 52, font: 'k' });
    K.txt(X, 980, 'more particles inside → water moves in (osmosis, video 5)', { t: w(21, 4, 'osmosis'), size: 46 });
  });

  // ===== VO22 why cells need the pump [Cinema → Case file] =====
  FL(K.S[22], c(22, 1) - 0.1, 4);
  K.cine(K.S[22], c(22, 1) - 0.2, () => {
    K.cineTitle(K.S[22] + 0.2, 'Left alone: water in → [swells]', { size: 80, y: 160 });
    K.txt(120, 320, '…and eventually bursts', { t: w(22, 0, 'eventually bursts'), size: 58 });
  });
  const a22 = F3(c(22, 1), c(22, 3) - 0.1, 2, 14, 29.5);
  K.cine(c(22, 1), c(22, 3) - 0.2, () => {
    K.txt(120, 40, 'what saves it? the Na⁺/K⁺ pump', { t: c(22, 1) + 0.2, size: 58 });
    K.txt(100, 330, 'water in →', { t: c(22, 1) + 0.6, size: 54 });
    K.txt(100, 400, 'cell swells', { t: c(22, 1) + 0.9, size: 54 });
    lab(120, 965, 'pump on: Na⁺ thrown out', 1085, 660, Math.max(a22(20.5), w(22, 2, 'throws')));
    K.txt(1000, 110, 'pump makes Na⁺ act impermeant', { t: w(22, 2, 'trapped outside'), size: 50, font: 'k' });
    K.txt(100, 560, 'Na⁺ outside ⇄', { t: w(22, 2, 'two balance'), size: 54 });
    K.txt(100, 630, 'proteins inside', { t: w(22, 2, 'two balance') + 0.3, size: 54 });
    K.txt(100, 740, '→ volume steady', { t: w(22, 2, 'keeps its volume'), size: 58, font: 'k', color: YEL });
  });
  K.casePage(c(22, 3), next(22), () => {
    K.polaroid(1250, 120, 520, 292, 'flow:04', c(22, 3) + 0.2, { caption: 'no ATP → swelling', rot: 3 });
    K.txt(120, 100, 'Use it: no ATP (stroke · heart attack)', { t: w(22, 3, 'runs out'), size: 58, font: 'k' });
    K.chain(120, 230, [{ label: 'pump stops', t: w(22, 3, 'pump stops') }, { label: 'Na⁺, Cl⁻, water in', t: w(22, 3, 'Sodium, chloride') },
      { label: 'cell swells', t: w(22, 3, 'cell swells') }], { dir: 'v', step: 130, size: 58 });
    K.box(110, 620, 720, 110, w(22, 3, 'cytotoxic'), { width: 7, color: RED });
    K.txt(140, 640, 'cytotoxic oedema', { t: w(22, 3, 'cytotoxic') + 0.2, size: 66, font: 'k', color: RED });
    K.mnemonic(120, 820, ['Proteins trapped ·', 'Particles pile up ·', 'Pump to the rescue'], [w(22, 4, 'Proteins'), w(22, 4, 'Particles'), w(22, 4, 'Pump to')], { size: 60, wrap: 1820 });
  });

  // ===== VO23 exam trap 3 [Notebook] =====
  card3(K.S[23], next(23), 2, 13);
  K.trap({ t0: K.S[23], t1: next(23), wrong: ['"Donnan equilibrium: each ion has', 'the same concentration on both sides"'], wrongT: w(23, 0, 'At Donnan'), rightT: c(23, 1),
    right: ['the PRODUCTS are equal', 'K⁺: in > out · Cl⁻: in < out'], why: [['K⁺in × Cl⁻in = K⁺out × Cl⁻out', w(23, 1, 'products')], ['→ a small Donnan potential (a few mV)', w(23, 2, 'Donnan potential')]] });

  // ===== VO24 checkpoint 3 =====
  card3(K.S[24], next(24), 2, 17);
  K.mcq({ v: 24, t0: K.S[24], t1: next(24), title: 'Checkpoint 3', q: ['Ouabain blocks the Na⁺/K⁺ pump.', 'Cell volume over the next hour?'], qT: c(24, 1),
    opts: [['A', 'it shrinks'], ['B', 'it swells'], ['C', 'it stays the same'], ['D', 'it bursts within seconds']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(24, 1, s)), answer: 1,
    why: [['pump off → Na⁺ + Cl⁻ in → particles ↑ → water in', w(24, 3, 'Without the pump')], ['swells over minutes to hours, not seconds', w(24, 3, 'minutes to hours')]],
    extra: () => { K.doodle.cell(1650, 640, 80, 60, c(24, 1) + 0.5, { width: 5 });
      K.doodle.cell(1650, 640, 120, 92, K.pause(24).t1 + 0.4, { width: 5, color: RED, dash: '12 10' }); } });

  // ===== VO25 recap + final question [one screenshot page] =====
  K.theoOut(K.S[25] - 0.2, c(25, 6));
  K.page(K.S[25] - 0.2, c(25, 6) - 0.1, () => {
    K.heading('Recap', K.S[25], { x: 120, y: 50 });
    [['gradient + selective membrane → diffusion potential', c(25, 1)], ['pulls balance → equilibrium potential (no NET flow)', w(25, 1, 'Where the')],
      ['E = (61 / z) × log (out / in)', c(25, 2), { font: 'k', size: 56 }], ['K⁺ −94 · Cl⁻ ≈ −70 to −90 · Na⁺ +61 · Ca²⁺ > +120', w(25, 2, 'Potassium')],
      ['RMP = weighted vote: neuron ≈ −70 · muscle ≈ −90', c(25, 3)], ['hyper-K → depolarise → danger for the heart', c(25, 4)],
      ['trapped proteins → Gibbs-Donnan · pump stops swelling', c(25, 5)]]
      .forEach(([s, t, o = {}], i) => K.txt(120, 200 + i * 112, s, { t, size: 48, ...o }));
    [['Keep CLimbing,\nNever CAve', w(25, 2, 'Keep')], ['K sets it, Na nudges it,\nthe pump tops it up', w(25, 3, 'K sets')], ['hyper-K → depolarise', c(25, 4) + 0.3],
      ['Proteins trapped · Particles\npile up · Pump to the rescue', c(25, 5) + 0.3]]
      .forEach(([s, t], i) => stk(1130, 120 + i * 230, 700, 180, t, s, { size: 46, gap: 62 }));
  });
  card3(c(25, 6), next(25), 3, 16);
  K.page(c(25, 6), next(25), () => {
    const s = K.sticky(X + 20, 180, 1000, 520, c(25, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Blood K⁺ falls to 2.5 mmol/L.', { t: w(25, 6, 'falls to'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'RMP: more or less negative?', { t: w(25, 6, 'more negative'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'And why?', { t: w(25, 6, 'and why'), size: 56, font: 'k', silent: true });
    K.txt(X + 20, 800, 'answer in the comments ↓', { t: w(25, 6, 'Write your'), size: 60 });
  });

  // ===== VO26 mock exam + end screen =====
  cardF(K.S[26], c(26, 2) - 0.3, 3);
  K.page(K.S[26], c(26, 2) - 0.4, () => {
    K.heading('General & Cell Physiology ✓', c(26, 0), { size: 64 });
    K.path(`M${X} 300 L${X + 1000} 296 L${X + 1004} 700 L${X - 4} 704 Z`, { t: c(26, 1), dur: 0.7, width: 6, dash: '18 16' });
    K.txt(X + 500, 360, 'Mock exam', { t: w(26, 1, 'mock exam'), size: 84, font: 'k', align: 'center' });
    K.txt(X + 500, 480, 'General & Cell Physiology', { t: w(26, 1, 'mock exam') + 0.5, size: 56, align: 'center' });
    K.txt(X + 500, 570, '~50 questions · all 7 videos', { t: w(26, 1, 'fifty questions'), size: 52, color: SOFT, align: 'center' });
    K.txt(X + 500, 800, 'free mnemonic sheet in the description ↓', { t: w(26, 1, 'all seven') + 0.5, size: 50, align: 'center' });
  });
  K.endScreen(c(26, 2) - 0.3, { title: 'Nerve & Muscle 1\nThe action potential', titleT: w(26, 2, 'action potential'), sub: 'sodium finally rushes in', bye: 'See you there.', byeT: c(26, 3),
    sources: 'Guyton & Hall 14e · Ganong 26e · Boron & Boulpaep 3e · UK Kidney Assoc. hyperkalaemia 2020' });
  K.page(c(26, 2), K.END + 1, () => K.txt(960, 872, 'free mnemonic sheet in the description', { t: c(26, 2) + 1.2, size: 38, color: SOFT, align: 'center', silent: true }));
});
