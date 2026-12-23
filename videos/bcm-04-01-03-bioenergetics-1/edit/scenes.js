// Bioenergetics I: free energy and coupling, ATP and high-energy compounds, biological oxidation and redox (VO01-VO28).
// Data only: builders live in tools/kit.js. Main look = Notebook; breaks = Cinema (K.full + K.cine, white ink) and Case file.
// Running analogy per part stays on screen as a small tag top-right (tag()): Part 1 water on a hill · Part 2 cash · Part 3 delivery vans.
// Signature element: ONE energy diagram (ediag) - drawn in VO04, split in VO05, gets a hump in VO09, an ATP step in VO13,
//   becomes the electron staircase in VO24 and sits on the recap page.
// Flow frame sets (renders/bcm-04-01-03-bioenergetics-1/flow, 16:9, not made yet → placeholders):
//   01 match flaring · 02 waterfall + water wheel · 03 mitochondria glowing · 04 sprinter off the blocks · 05 iron bolt rusting
// 3D frame sets (renders/bcm-04-01-03-bioenergetics-1/3d, 24 fps) from edit/3d.html (beat timelines in its header):
//   c01 = A1 ATP builds (30 s): 0-4 adenine · 6-8 ribose · 10-16.6 α β γ, ester glow 11-13.5, anhydride glows 14-16.5 / 17-20 · 20-26 four − charges push apart · 26-28.5 Mg²⁺
//   c02 = A2 hydrolysis + recharge (20 s): 2-6 water approaches · 6-7.5 Pβ–O–Pγ breaks · 7.5-12 Pᵢ drifts, charges relax (resonance) · 9-13 hydration shells · 15-18.5 recharge
//   c03 = B1 NAD⁺ → NADH (25 s): 0-8 ring with "+" · 8-13.5 hydride to C4 · 12-18 proton leaves · 18-25 NADH drifts free
//   c04 = B2 FAD → FADH₂ (12 s): 3-7 two H to N5 and N1 · 7-8.5 glow fades · 8.5-12 stays bound   (shown as a polaroid inset in VO22)
//   c05 = C electron staircase (25 s): 8 steps −0.32 → +0.82 V · 5-19 the pair hops down · 19-25 ½O₂ + 2H⁺ → H₂O
// Label arrow targets come from `node tools/proj3d.js "videos/bcm-04-01-03-bioenergetics-1/edit/3d.html?s=A1" <times>` (1920×1080).
// Yellow sheaths (anhydride bonds) and the yellow FAD glow are in the 3D: labels over them stay white ink.
Kit({
  vid: '/videos/bcm-04-01-03-bioenergetics-1', n: 28,
  sets: {
    new: { frames: '/renders/bcm-04-01-03-bioenergetics-1/flow', clips: 'videos/bcm-04-01-03-bioenergetics-1/clips' },
    '3d': { frames: '/renders/bcm-04-01-03-bioenergetics-1/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL, PEACH } = K;
  const next = v => K.next(v);
  const FLAB = { 1: 'shot 01 match', 2: 'shot 02 waterfall + wheel', 3: 'shot 03 mitochondria', 4: 'shot 04 sprinter', 5: 'shot 05 rusting bolt' };
  const TLAB = { 1: '3D A1 · ATP builds', 2: '3D A2 · hydrolysis', 3: '3D B1 · NAD⁺ → NADH', 4: '3D B2 · FAD', 5: '3D C · staircase' };
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'new:0' + n, { speed: o.speed ?? 0.5, off: o.off || 0, label: FLAB[n] });
  // F3seq(n, [[t, footage s], ...]): plays a 3D clip piecewise so its beats land on the words (back-to-back fulls cut without a dip).
  const F3seq = (n, pts) => { for (let i = 0; i + 1 < pts.length; i++) { const [ta, fa] = pts[i], [tb, fb] = pts[i + 1]; if (tb - ta < 0.05) continue;
    K.full(ta, tb, '3d:0' + n, { speed: Math.max(0, (fb - fa) / (tb - ta)), off: Math.round(fa * 24), label: TLAB[n] }); } };
  const card = (t0, t1, n, o = {}) => K.clip(t0, t1, 'new:0' + n, { speed: 0.4, label: FLAB[n], ...o });
  const card3 = (t0, t1, n, from, o = {}) => K.clip(t0, t1, '3d:0' + n, { speed: o.speed ?? 0.4, off: Math.round(from * 24), label: TLAB[n] });
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 `;
  const dot = (cx, cy, r, t, fill, o = {}) => K.path(ell(cx, cy, r, r), { t, dur: 0.25, width: 3, fill, sfx: false, ...o });
  // lab: Caveat note + arrow from the nearest edge of the text to a point (both can leave with o.out)
  const lab = (x, y, s, tx, ty, t, o = {}) => { const size = o.size || 54, f = o.font || 'c'; K.txt(x, y, s, { t, size, out: o.out, font: f });
    const wd = K.measure(s.split('\n')[0], size, f), lines = s.split('\n').length; let fx, fy;
    if (ty > y + size * 1.15 * lines) { fx = Math.min(Math.max(tx, x + 20), x + wd - 20); fy = y + size * 1.12 * lines; }
    else if (ty < y) { fx = Math.min(Math.max(tx, x + 20), x + wd - 20); fy = y - 6; }
    else { fx = tx < x ? x - 14 : x + wd + 14; fy = y + size * 0.6; }
    const d = Math.hypot(tx - fx, ty - fy), k = Math.max(0, (d - 20) / d);
    return K.arrow(fx, fy, fx + (tx - fx) * k, fy + (ty - fy) * k, t + 0.4, { width: 5, sfx: false, out: o.out, bend: o.bend ?? 0.1 }); };
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false, title: o.title });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * (o.step ?? 0.2), size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const fit = (s, size, maxW, f = 'c') => Math.min(size, size * maxW / K.measure(s, size, f));

  // ---------- the running analogy: small doodle + tag, top right, on every page of its part ----------
  const icon = {
    1: (x, y, t, col) => { K.path(`M${x} ${y + 40} Q ${x + 20} ${y - 6} ${x + 40} ${y + 16} Q ${x + 54} ${y + 32} ${x + 74} ${y + 40}`, { t, dur: 0.4, width: 4, color: col, sfx: false });
      K.path(`M${x + 16} ${y + 10} q 4 10 10 12 t 10 14`, { t: t + 0.2, dur: 0.3, width: 4, color: col, sfx: false }); },
    2: (x, y, t, col) => { K.path(`M${x} ${y + 4} L${x + 72} ${y + 2} L${x + 74} ${y + 40} L${x} ${y + 42} Z ` + ell(x + 37, y + 22, 10, 10), { t, dur: 0.45, width: 4, color: col, sfx: false }); },
    3: (x, y, t, col, s = 1) => van(x, y, s, t, { color: col, width: 4 }),
  };
  const van = (x, y, s, t, o = {}) => { const P = (a, b) => `${x + a * s} ${y + b * s}`;
    K.path(`M${P(0, 4)} L${P(46, 4)} L${P(46, 34)} L${P(0, 34)} Z M${P(46, 14)} L${P(62, 14)} L${P(72, 26)} L${P(72, 34)} L${P(46, 34)} `
      + ell(x + 14 * s, y + 38 * s, 6 * s, 6 * s) + ell(x + 58 * s, y + 38 * s, 6 * s, 6 * s), { t, dur: o.dur || 0.5, width: o.width || 5, color: o.color, sfx: o.sfx ?? false, fill: o.fill }); };
  const ANALOGY = { 1: 'analogy: water on a hill', 2: 'analogy: cash', 3: 'analogy: delivery vans' };
  const tag = (part, t) => { const s = ANALOGY[part], wd = K.measure(s, 40), x0 = 1868 - wd, col = K.ink === INK ? SOFT : '#FFFFFF';
    K.txt(x0, 12, s, { t, size: 40, color: col, silent: true }); icon[part](x0 - 92, 18, t + 0.1, col); };

  // ---------- the signature energy diagram ----------
  // ediag(ox, oy, W, H, {t, r, p, rT, pT, rLab, pLab, rLT, pLT, hump, hT, enz, eT, dT, dLab, axis, size})
  const ediag = (ox, oy, W, H, o) => { const yR = oy - o.r * H, yP = oy - o.p * H, xa = ox + 0.32 * W, xb = ox + 0.68 * W, sz = o.size || 42, mid = (xa + xb) / 2;
    K.path(`M${ox} ${oy - H - 10} L${ox} ${oy} L${ox + W} ${oy}`, { t: o.t, dur: 0.5, width: 5, sfx: o.sfx });
    if (o.axis !== false) K.txt(ox + 14, oy - H - 46, 'free energy', { t: o.t + 0.2, size: 36, color: SOFT, silent: true });
    const lvl = (x1, x2, y, lb, t, lt) => { K.path(`M${x1} ${y} L${x2} ${y}`, { t, dur: 0.35, width: 7, sfx: false });
      dot(x2 - 22, y - 19, 15, t + 0.2, PEACH); if (lb) K.txt(x1, y - sz - 30, lb, { t: lt ?? t + 0.2, size: sz }); };
    lvl(ox + 26, xa, yR, o.rLab, o.rT, o.rLT); lvl(xb, ox + W - 70, yP, o.pLab, o.pT, o.pLT);
    const peak = Math.min(yR, yP) - (o.hump || 0) * H, peak2 = Math.min(yR, yP) - (o.enz || 0) * H;
    const hill = pk => `M${xa} ${yR} C ${xa + 0.08 * W} ${yR}, ${mid - 0.08 * W} ${pk}, ${mid} ${pk} C ${mid + 0.08 * W} ${pk}, ${xb - 0.08 * W} ${yP}, ${xb} ${yP}`;
    if (o.hump) K.path(hill(peak), { t: o.hT, dur: 0.8, width: 5, sfx: false });
    else K.path(`M${xa} ${yR} C ${xa + 0.14 * W} ${yR}, ${xb - 0.14 * W} ${yP}, ${xb} ${yP}`, { t: o.cT ?? Math.max(o.rT, o.pT) + 0.3, dur: 0.6, width: 5, sfx: false });
    if (o.enz) K.path(hill(peak2), { t: o.eT, dur: 0.8, width: 5, dash: '12 12', color: SOFT });
    if (o.dT !== undefined) { const s = Math.sign(yP - yR), ax = ox + W - 48;
      K.path(`M${xa} ${yR} L${ox + W - 26} ${yR}`, { t: o.dT, dur: 0.4, width: 3, dash: '10 12', color: SOFT });
      K.arrow(ax, yR + 8 * s, ax, yP - 8 * s, o.dT + 0.2, { bend: 0, width: 6, sfx: false });
      K.txt(ox + W - 26, (yR + yP) / 2 - 30, o.dLab || 'ΔG', { t: o.dT + 0.4, size: o.dSize || 52, font: 'k' }); }
    return { yR, yP, xa, xb, mid, peak, peak2 }; };

  // ===== VO01 hook: a match and a cell [Cinema] =====
  FL(K.S[1], next(1), 1, { speed: 0.4 });   // the flare-up lands on "All at once", the calm flame under the notes
  K.cine(K.S[1], next(1), () => {
    K.cineTitle(K.S[1] + 0.3, 'All at [once]', { y: 110 });
    // left column only: the lit match + flame fill the middle of Flow 01
    K.txt(120, 300, 'glucose + O₂ →', { t: w(1, 1, 'burn glucose'), size: 70, font: 'k' });
    K.txt(180, 395, 'CO₂ + H₂O', { t: w(1, 1, 'burn glucose') + 0.4, size: 70, font: 'k' });
    K.txt(120, 510, 'same total energy', { t: w(1, 1, 'Same total'), size: 56 });
    K.txt(120, 660, 'match: all at once → heat', { t: w(1, 2, 'like a match'), size: 58 });
    K.txt(120, 760, 'cell: small steps → [ATP]', { t: w(1, 2, 'small steps'), size: 58 });
    K.theo('point', 1440, 560, 500, { t: w(1, 2, 'Today is about how') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 3);
  K.page(K.S[2], next(2), () => {
    stk(X, 86, 460, 96, K.S[2] + 0.2, 'NEW: Biochemistry', { size: 56 });
    K.txt(X, 200, 'joins physiology · same format', { t: w(2, 0, 'From now on'), size: 44, color: SOFT });
    K.txt(X, 270, 'By the end you can:', { t: w(2, 1, 'three things'), size: 62, font: 'k' });
    [['1  Free energy', 'say if it goes · how ATP pays', c(2, 2)], ['2  ATP', 'why so much energy · the ladder', c(2, 3)], ['3  Redox', 'electrons onto NAD, FAD · read E°′', c(2, 4)]]
      .forEach(([a, b, t], i) => { K.txt(X, 390 + i * 150, a, { t, size: 64, font: 'k' }); K.txt(X + 420, 404 + i * 150, b, { t: t + 0.6, size: 46, color: SOFT }); });
    K.txt(X, 860, '+ a checkpoint after each', { t: w(2, 5, 'checkpoint'), size: 52 });
  });

  // ===== VO03 quick recall [Notebook] =====
  card3(K.S[3], next(3), 1, 21);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), sub: 'from the active transport video: answer before I do', items: [
    ['Na⁺/K⁺ pump, one turn: Na⁺ out, K⁺ in, ATP?', c(3, 1), '3 Na⁺ out · 2 K⁺ in · 1 ATP', c(3, 5)],
    ['SGLT1 moves glucose uphill. Energy from?', c(3, 2), 'the Na⁺ gradient (pump-built)', c(3, 6)],
    ["Share of a cell's ATP the pump uses?", c(3, 3), '≈ ¼  (neurons: over ½)', c(3, 7)]] });
  K.page(c(3, 8), next(3), () => { const t = w(3, 8, 'ends in ATP');
    K.txt(1690, 470, 'ATP', { t, size: 92, font: 'k' }); K.circle(1770, 525, 115, 78, t + 0.5);
    [[1520, 425, 1640, 490], [1560, 655, 1660, 575], [1420, 885, 1690, 610]].forEach(([a, b, x2, y2], i) => K.arrow(a, b, x2, y2, t + 0.1 + i * 0.15, { sfx: false, bend: 0.12 }));
  });

  // ===== VO04 Part 1: will it go on its own? [Cinema → Notebook] =====
  const t4 = w(4, 1, 'One number');
  FL(K.S[4], t4, 2);
  K.cine(K.S[4], t4 - 0.1, () => {
    K.cineTitle(K.S[4] + 0.2, 'Free [energy]', { part: 'Part 1' });
    K.txt(120, 560, 'some reactions run by themselves', { t: w(4, 1, 'Some reactions'), size: 58 });
    K.txt(120, 650, 'others need paying for', { t: w(4, 1, 'Others need'), size: 58 });
  });
  card(t4, next(4), 2, { off: 40 });
  K.page(t4, next(4), () => {
    K.heading('Will it go on its own?', t4); tag(1, t4 + 0.6);
    K.txt(X, 230, 'ΔG = height difference, end − start', { t: w(4, 4, 'height difference'), size: 48, color: SOFT });
    const tR = w(4, 3, 'than the reactants'), tP = w(4, 3, 'products sit lower');
    const d = ediag(X + 60, 930, 860, 540, { t: c(4, 2), r: 0.8, p: 0.18, rT: w(4, 2, 'Water at the top'), pT: w(4, 2, 'Water at the top') + 0.6,
      rLab: 'reactants', rLT: tR, pLab: 'products', pLT: tP, dT: w(4, 4, 'Delta G') });
    K.txt(X + 86, d.yR - 72, 'water at the top', { t: w(4, 2, 'Water at the top') + 0.3, size: 42, out: tR, color: SOFT });
    K.txt(d.xb, d.yP - 72, 'the bottom', { t: w(4, 2, 'Water at the bottom'), size: 42, out: tP, color: SOFT });
    K.path(`M${d.xa + 10} ${d.yR - 26} C ${d.xa + 140} ${d.yR - 20}, ${d.xb - 180} ${d.yP - 40}, ${d.xb - 40} ${d.yP - 40}`, { t: w(4, 2, 'runs down'), dur: 0.8, width: 6, color: '#7FB9E6', sfx: false });
    K.txt(d.mid + 30, (d.yR + d.yP) / 2 - 140, 'downhill: runs', { t: w(4, 3, 'runs downhill'), size: 46 });
    K.arrow(d.xb - 60, d.yP - 90, d.xa + 60, d.yR - 70, w(4, 2, 'never climbs'), { dash: '10 12', sfx: false, bend: -0.2, color: SOFT });
    K.cross(d.mid - 20, (d.yR + d.yP) / 2 - 60, w(4, 2, 'never climbs') + 0.5);
    K.txt(d.mid - 300, d.yP - 10, 'uphill: needs a push', { t: w(4, 3, 'needs a push'), size: 46 });
  });

  // ===== VO05 ΔG, exergonic and endergonic [Notebook] =====
  card(K.S[5], next(5), 2, { off: 90 });
  K.page(K.S[5], c(5, 5) - 0.1, () => {
    K.heading('Downhill or uphill', c(5, 0)); tag(1, c(5, 0) + 0.6);
    K.txt(X + 640, 140, 'ΔG = ΔH − TΔS', { t: w(5, 0, 'can do work'), size: 42, color: SOFT });
    ediag(X + 30, 500, 420, 250, { t: c(5, 1), r: 0.85, p: 0.18, rT: c(5, 1) + 0.3, pT: w(5, 1, 'products are lower'), dT: w(5, 1, 'Energy is released'), axis: false, dSize: 46 });
    K.txt(X + 30, 540, 'ΔG < 0', { t: c(5, 1), size: 58, font: 'k' });
    K.txt(X + 30, 615, 'exergonic', { t: w(5, 1, 'exergonic'), size: 54, font: 'k' });
    K.txt(X + 30, 690, 'releases energy · spontaneous', { t: w(5, 1, 'on its own'), size: 42, color: SOFT });
    ediag(X + 560, 500, 420, 250, { t: c(5, 2), r: 0.18, p: 0.85, rT: c(5, 2) + 0.3, pT: w(5, 2, 'products are higher'), dT: w(5, 2, 'must be put in'), axis: false, dSize: 46 });
    K.txt(X + 560, 540, 'ΔG > 0', { t: c(5, 2), size: 58, font: 'k' });
    K.txt(X + 560, 615, 'endergonic', { t: w(5, 2, 'endergonic'), size: 54, font: 'k' });
    K.txt(X + 560, 690, 'needs energy put in', { t: w(5, 2, 'must be put in'), size: 42, color: SOFT });
    K.path(`M${X + 30} 812 L${X + 170} 810`, { t: c(5, 3), dur: 0.3, width: 7, sfx: false });
    K.txt(X + 200, 780, 'ΔG = 0 → equilibrium', { t: w(5, 3, 'equilibrium'), size: 54 });
    K.txt(X + 30, 890, '[EX] = energy [EX]its', { t: w(5, 4, 'EXergonic'), size: 58, font: 'k' });
    K.txt(X + 560, 890, '[EN] = energy [EN]ters', { t: w(5, 4, 'ENdergonic'), size: 58, font: 'k' });
  });
  K.page(c(5, 5), next(5), () => {
    K.heading('In your exam', c(5, 5)); tag(1, c(5, 5) + 0.4);
    stk(X - 10, 260, 1010, 250, c(5, 5) + 0.2, 'ΔG < 0 → exergonic, spontaneous\nΔG > 0 → endergonic, needs energy in', { size: 54, gap: 90, step: 3, ding: true });
    ediag(X + 40, 920, 380, 260, { t: c(5, 5) + 0.6, r: 0.85, p: 0.18, rT: c(5, 5) + 0.8, pT: c(5, 5) + 1, axis: false, sfx: false });
    ediag(X + 560, 920, 380, 260, { t: c(5, 5) + 0.6, r: 0.18, p: 0.85, rT: c(5, 5) + 0.8, pT: c(5, 5) + 1, axis: false, sfx: false });
  });

  // ===== VO06 standard ΔG and K [Notebook] =====
  card(K.S[6], next(6), 1, { off: 20 });
  K.page(K.S[6], c(6, 3) - 0.1, () => {
    K.heading('Standard ΔG°′', c(6, 0)); tag(1, c(6, 0) + 0.6);
    K.txt(X, 250, 'real ΔG depends on how much is around', { t: w(6, 0, 'depends on'), size: 52 });
    K.txt(X, 360, 'standard conditions:', { t: w(6, 1, 'standard conditions'), size: 54, font: 'k' });
    K.txt(X, 440, '1 M · 25 °C · pH 7', { t: w(6, 1, 'One molar'), size: 66, font: 'k' });
    K.txt(X, 545, '→ ΔG°′  ("delta G nought prime")', { t: w(6, 1, 'That gives'), size: 50 });
    K.txt(X, 690, 'ΔG°′ = −RT ln K′eq', { t: w(6, 2, 'equals minus'), size: 86, font: 'k' });
    K.highlight(X, 800, K.measure('ΔG°′ = −RT ln K′eq', 86, 'k'), w(6, 2, 'natural log') + 0.4, 14);
    K.txt(X, 840, 'K′eq = equilibrium constant', { t: w(6, 2, 'equilibrium constant'), size: 46, color: SOFT });
  });
  K.page(c(6, 3), c(6, 5) - 0.1, () => {
    K.heading('Every ×10 in K ≈ 5.7 kJ/mol', c(6, 3)); tag(1, c(6, 3) + 0.6);
    K.box(X - 20, 236, 760, 84, w(6, 3, 'twenty-five degrees') - 0.3, { width: 3, color: SOFT, sfx: false });
    K.txt(X + 10, 250, 'RT ≈ 2.48 kJ/mol at 25 °C (298 K)', { t: w(6, 3, 'twenty-five degrees'), size: 46, color: SOFT });
    K.txt(X, 360, '× ln 10 (2.303) → ≈ [5.7] kJ/mol per tenfold', { t: w(6, 3, 'five point seven'), size: 54 });
    K.table(X, 480, [{ cells: ['K′eq', 'ΔG°′ (kJ/mol)'], t: c(6, 4) - 0.3 }, { cells: ['10', '−5.7'], t: w(6, 4, 'K of ten') },
      { cells: ['1', '0'], t: w(6, 4, 'K of one') }, { cells: ['0.1', '+5.7'], t: w(6, 4, 'a tenth') }], { cols: [240, 420], rowH: 100, size: 58 });
    K.txt(X + 700, 600, 'bigger K', { t: w(6, 4, 'K of one'), size: 48, color: SOFT });
    K.txt(X + 700, 660, '→ more negative ΔG°′', { t: w(6, 4, 'K of one') + 0.3, size: 44, color: SOFT });
  });
  K.page(c(6, 5), next(6), () => {
    K.heading("Cells aren't standard", w(6, 5, "Cells aren't")); tag(1, c(6, 5) + 0.6);
    K.txt(X, 290, 'ΔG = ΔG°′ + RT ln (P / R)', { t: w(6, 5, "Cells aren't") + 0.6, size: 74, font: 'k' });
    K.txt(X, 400, 'P = products · R = reactants (real concentrations)', { t: w(6, 5, "Cells aren't") + 1.2, size: 44, color: SOFT });
    K.arrow(X + 20, 560, X + 160, 560, w(6, 5, 'removed fast'), { bend: 0, color: YEL, width: 9 });
    K.txt(X + 190, 530, 'remove products fast → P ↓', { t: w(6, 5, 'removed fast'), size: 56 });
    K.txt(X + 190, 620, '→ real ΔG goes [negative]', { t: w(6, 5, 'can be negative'), size: 56 });
    K.txt(X + 190, 710, '… even when ΔG°′ is positive', { t: w(6, 5, 'even when'), size: 56 });
  });

  // ===== VO07 coupling: the water wheel [Cinema → Notebook] =====
  FL(K.S[7], c(7, 3), 2, { off: 30 });
  K.cine(K.S[7], c(7, 3) - 0.1, () => {
    tag(1, K.S[7] + 0.5);
    K.txt(120, 140, 'uphill reaction + bigger downhill one', { t: w(7, 0, 'couples it'), size: 56 });
    K.txt(120, 290, 'waterfall turns the wheel → lifts a bucket', { t: w(7, 1, 'A waterfall'), size: 56 });
    K.txt(120, 380, 'works if the fall > the lift', { t: w(7, 1, 'as long as'), size: 56 });
    K.txt(120, 530, 'falling water = ATP → ADP', { t: w(7, 2, 'the waterfall is'), size: 64, font: 'k' });
    K.txt(120, 630, 'bucket lifted = uphill reaction', { t: w(7, 2, 'The bucket'), size: 64, font: 'k' });
    K.cineTitle(K.S[7] + 0.2, '[Coupling]', {});
  });
  card(c(7, 3), next(7), 2, { off: 120 });
  K.page(c(7, 3), next(7), () => { const t = c(7, 3);
    K.heading('Coupling = add the ΔGs', t); tag(1, t + 0.4);
    K.arrow(X + 80, 260, X + 80, 640, w(7, 3, 'exergonic'), { bend: 0, width: 10 }); K.txt(X + 120, 400, 'ATP → ADP', { t: w(7, 3, 'exergonic') + 0.2, size: 52 });
    K.txt(X + 120, 460, 'big ↓', { t: w(7, 3, 'exergonic') + 0.4, size: 46, color: SOFT });
    K.arrow(X + 450, 560, X + 450, 400, w(7, 3, 'endergonic'), { bend: 0, width: 7 }); K.txt(X + 490, 450, 'uphill', { t: w(7, 3, 'endergonic') + 0.2, size: 52 });
    K.txt(X + 640, 420, '=', { t: w(7, 3, 'overall'), size: 80, font: 'k' });
    K.arrow(X + 760, 300, X + 760, 520, w(7, 3, 'overall') + 0.2, { bend: 0, width: 9, color: RED });
    K.txt(X + 800, 380, 'net ↓', { t: w(7, 3, 'overall') + 0.4, size: 56, font: 'k' }); K.txt(X + 800, 450, '= runs', { t: w(7, 3, 'overall') + 0.6, size: 52 });
    stk(X - 10, 720, 1010, 210, c(7, 3) + 0.3, 'uphill reaction + ATP hydrolysis\n→ overall ΔG negative', { size: 54, gap: 80, step: 4, ding: true });
  });

  // ===== VO08 worked example: glucose gets a phosphate [Notebook] =====
  card3(K.S[8], next(8), 2, 3);
  K.page(K.S[8], next(8), () => {
    K.heading('Worked example: coupling', c(8, 0)); tag(1, c(8, 0) + 0.6);
    K.txt(1540, 215, 'ΔG°′ (kJ/mol)', { t: w(8, 1, 'Delta G nought'), size: 40, color: SOFT });
    K.txt(X, 280, 'glucose + Pᵢ → G6P', { t: w(8, 1, 'Glucose plus'), size: 58 });
    K.txt(1560, 276, '+13.8 ↑', { t: w(8, 1, 'plus thirteen'), size: 60, font: 'k' });
    K.txt(X + 20, 350, 'uphill: barely happens alone', { t: w(8, 1, 'barely happens'), size: 42, color: SOFT });
    K.txt(X, 430, 'ATP + H₂O → ADP + Pᵢ', { t: c(8, 2), size: 58 });
    K.txt(1560, 426, '−30.5 ↓', { t: w(8, 2, 'Minus thirty'), size: 60, font: 'k' });
    K.path(`M${X} 530 L1830 526`, { t: c(8, 3), dur: 0.4, width: 5, sfx: false });
    K.txt(X, 560, 'glucose + ATP → G6P + ADP', { t: c(8, 4), size: 58 });
    K.txt(1560, 556, '−16.7', { t: w(8, 4, 'minus sixteen'), size: 64, font: 'k' });
    K.circle(1640, 594, 110, 52, w(8, 4, 'It runs'));
    K.txt(X, 680, '+13.8 − 30.5 = −16.7 kJ/mol ✓', { t: w(8, 3, 'Plus thirteen'), size: 64, font: 'k' });
    K.highlight(X, 735, K.measure('+13.8 − 30.5 = −16.7 kJ/mol ✓', 64, 'k'), w(8, 3, 'Minus sixteen'), 14);
    K.box(X, 810, 760, 150, c(8, 5), { width: 5 });
    K.txt(X + 30, 820, 'enzyme: hexokinase', { t: w(8, 5, 'hexokinase'), size: 60, font: 'k' });
    K.txt(X + 30, 895, 'one enzyme must link the two', { t: w(8, 5, 'really links'), size: 44, color: SOFT });
  });

  // ===== VO09 exam trap 1 [Notebook] =====
  card(K.S[9], next(9), 1, { off: 60 });
  K.trap({ t0: K.S[9], t1: c(9, 2) - 0.1, wrong: 'very negative ΔG → fast reaction', wrongT: w(9, 0, 'A big'), right: ['ΔG = whether + how much energy', 'speed = activation energy'], rightT: c(9, 1),
    why: [['not how fast', w(9, 1, 'Not how fast')]] });
  K.page(c(9, 2) - 0.1, next(9), () => { tag(1, c(9, 2));
    K.heading('Activation energy', c(9, 2));
    K.txt(X, 230, 'glucose in air: huge −ΔG, no fire', { t: w(9, 2, 'Glucose in air'), size: 50 });
    K.txt(X, 310, 'enzymes: speed ✓ · ΔG ✗', { t: c(9, 3), size: 52, font: 'k' });
    const d = ediag(X + 60, 930, 820, 480, { t: c(9, 2) + 0.4, r: 0.62, p: 0.18, rT: c(9, 2) + 0.6, pT: c(9, 2) + 0.9, rLab: 'reactants', pLab: 'products',
      hump: 0.3, hT: w(9, 2, 'needs a push'), enz: 0.12, eT: w(9, 2, 'enzymes give'), dT: c(9, 3), dLab: 'same ΔG' });
    lab(1380, 400, 'activation energy', d.mid + 10, d.peak - 8, w(9, 2, 'activation energy'), { size: 48 });
    lab(1470, 520, 'with enzyme', d.mid + 30, d.peak2 + 4, w(9, 2, 'enzymes give') + 0.4, { size: 48 });
  });

  // ===== VO10 checkpoint 1 [Notebook] =====
  card(K.S[10], next(10), 2, { off: 60 });
  K.page(K.S[10], next(10), () => tag(1, K.S[10] + 0.4));
  K.mcq({ v: 10, t0: K.S[10], t1: next(10), title: 'Checkpoint 1', q: ['ΔG°′ = +5 kJ/mol, yet the reaction', 'runs forward in the cell. Why?'], qT: c(10, 1),
    opts: [['A', 'the enzyme makes ΔG°′ negative'], ['B', 'products removed fast → real ΔG < 0'], ['C', '+ΔG reactions always run slowly'], ['D', 'it is at equilibrium']],
    optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(10, 1, s)), answer: 1,
    why: [['ΔG = ΔG°′ + RT ln (P/R): keep [P ↓] → ΔG < 0', w(10, 3, 'Keep the products')], ['A ✗: enzymes never change ΔG', w(10, 3, 'A is wrong')]] });

  // ===== VO11 Part 2: the cell's cash [Cinema → Notebook] =====
  FL(K.S[11], c(11, 2), 3);
  K.cine(K.S[11], c(11, 2) - 0.1, () => {
    K.cineTitle(K.S[11] + 0.2, "The cell's [cash]", { part: 'Part 2 · ATP' });
    K.txt(120, 600, 'muscles are paid in ATP', { t: w(11, 1, 'paid in ATP'), size: 60 });
  });
  card(c(11, 2), next(11), 3, { off: 50 });
  K.page(c(11, 2), next(11), () => { const t = c(11, 2);
    K.heading('Think of money', t); tag(2, w(11, 2, 'Think of money'));
    const bank = (x, y, tt) => K.path(`M${x} ${y + 40} L${x + 60} ${y} L${x + 120} ${y + 40} Z M${x + 8} ${y + 48} L${x + 112} ${y + 48} M${x + 22} ${y + 52} L${x + 22} ${y + 100} M${x + 60} ${y + 52} L${x + 60} ${y + 100} M${x + 98} ${y + 52} L${x + 98} ${y + 100} M${x + 4} ${y + 106} L${x + 116} ${y + 106}`, { t: tt, dur: 0.6, width: 5, sfx: false });
    bank(X, 250, w(11, 2, 'savings account'));
    K.txt(X + 170, 245, 'savings = fat, glycogen', { t: w(11, 2, 'savings account'), size: 58, font: 'k' });
    K.txt(X + 170, 320, 'big · slow to get at', { t: w(11, 2, 'slow to get'), size: 46, color: SOFT });
    K.path(`M${X} 474 L${X + 124} 470 L${X + 126} 542 L${X} 546 Z ` + ell(X + 63, 508, 20, 20), { t: w(11, 2, 'ATP is the cash'), dur: 0.5, width: 5, fill: '#F6E7B8', sfx: false });
    K.txt(X + 170, 450, 'cash = [ATP]', { t: w(11, 2, 'ATP is the cash'), size: 70, font: 'k' });
    K.txt(X + 170, 540, 'small · spent in seconds · topped up', { t: w(11, 2, 'Small, spent'), size: 46, color: SOFT });
    K.arrow(X, 720, X + 120, 720, w(11, 3, 'earns cash'), { bend: 0, sfx: false });
    K.txt(X + 170, 690, 'earn: break down food', { t: w(11, 3, 'earns cash'), size: 56 });
    K.arrow(X + 120, 840, X, 840, w(11, 3, 'spends it'), { bend: 0, sfx: false });
    K.txt(X + 170, 810, 'spend: contraction · pumps · building', { t: w(11, 3, 'spends it'), size: 56 });
  });

  // ===== VO12 what ATP looks like [Cinema: 3D A1] =====
  F3seq(1, [[K.S[12], 0], [w(12, 1, 'adenine'), 1], [w(12, 1, 'ribose'), 6], [w(12, 1, 'And a chain'), 9.8], [c(12, 2), 16.8], [c(12, 3), 20],
    [w(12, 3, 'In the cell'), 26], [K.vEnd(12), 30], [next(12), 30]]);
  K.cine(K.S[12], next(12), () => { const o1 = w(12, 1, 'And a chain'), o2 = c(12, 3) + 1.2;
    tag(2, K.S[12] + 0.4);
    K.txt(120, 70, 'ATP = adenosine triphosphate', { t: c(12, 1), size: 66, font: 'k' });
    lab(760, 250, 'adenine (base)', 1080, 500, w(12, 1, 'adenine'), { out: o1 });
    lab(1500, 950, 'ribose (sugar)', 1410, 815, w(12, 1, 'ribose'), { out: o1 });
    [['α', 1365], ['β', 1605], ['γ', 1847]].forEach(([s, x], i) => K.txt(x - 18, 400, s, { t: c(12, 2) + i * 0.3, size: 72, font: 'k', out: o2 }));
    K.txt(120, 180, 'three phosphates: α β γ (from the sugar)', { t: w(12, 1, 'three phosphate'), size: 50, out: o2 });
    lab(880, 820, 'phosphoester', 1235, 600, w(12, 2, 'ester bond'), { out: o2 });
    lab(1360, 820, 'phosphoanhydride ×2', 1470, 600, w(12, 2, 'phosphoanhydride'), { out: o2 });
    K.arrow(1640, 814, 1695, 604, w(12, 2, 'ATP has two'), { width: 5, sfx: false, out: o2 });
    lab(960, 210, '≈ 4 negative charges, crowded', 1640, 615, w(12, 3, 'four negative'), { out: w(12, 3, 'In the cell') + 1 });
    lab(1240, 900, 'Mg²⁺ bound', 1540, 815, w(12, 3, 'magnesium'));
  });

  // ===== VO13 why splitting it releases so much [Cinema: 3D A2 → Notebook] =====
  F3seq(2, [[K.S[13], 1.5], [w(13, 0, 'ATP becomes'), 7.5], [w(13, 0, 'Delta G'), 10], [w(13, 0, 'In a real cell'), 13], [c(13, 1), 14.5]]);
  K.cine(K.S[13], c(13, 1) - 0.1, () => {
    tag(2, K.S[13] + 0.4);
    K.txt(120, 80, 'ATP + H₂O → ADP + Pᵢ', { t: w(13, 0, 'ATP becomes'), size: 68, font: 'k' });
    K.txt(120, 190, 'ΔG°′ = −30.5 kJ/mol', { t: w(13, 0, 'Delta G'), size: 62 });
    K.txt(120, 275, 'in cells ≈ −50 or more', { t: w(13, 0, 'In a real cell'), size: 56 });
    K.txt(120, 355, '(ATP kept high, ADP low)', { t: w(13, 0, 'because ATP'), size: 46 });
    lab(1700, 760, 'H₂O', 1745, 585, w(13, 0, 'last phosphate'), { out: w(13, 0, 'Delta G') });
    lab(760, 820, 'ADP', 905, 615, w(13, 0, 'ADP plus'));
    lab(1600, 800, 'Pᵢ', 1515, 515, w(13, 0, 'plus phosphate') + 0.5);
  });
  K.cuts([[c(13, 1), '3d:02', { speed: 0.3, off: 0, label: TLAB[2] }], [c(13, 3), '3d:02', { speed: 0.3, off: 8 * 24, label: TLAB[2] }],
    [c(13, 4), '3d:02', { speed: 0.3, off: 10.5 * 24, label: TLAB[2] }], [c(13, 5), '3d:02', { speed: 0.3, off: 12.5 * 24, label: TLAB[2] }]], next(13));
  K.page(c(13, 1), next(13), () => { const t = c(13, 1);
    K.heading('Why so much energy?', t); tag(2, t + 0.4);
    K.txt(X, 250, 'products are happier than ATP', { t: w(13, 1, 'happier'), size: 58, font: 'k' });
    K.txt(X, 370, 'Crowded before: 4 − charges repel', { t: c(13, 2), size: 54 });
    K.txt(X + 40, 445, '→ splitting relieves it', { t: w(13, 2, 'Splitting relieves'), size: 46, color: SOFT });
    K.txt(X, 545, 'Calmer after: Pᵢ resonance', { t: w(13, 3, 'resonance'), size: 54 });
    K.txt(X, 645, 'Wetter after: better hydration', { t: c(13, 4), size: 54 });
    // the signature diagram gets its ATP step
    const ox = 1580, oy = 730, td = w(13, 1, 'happier') + 0.5;
    K.path(`M${ox} 330 L${ox} ${oy} L1850 ${oy}`, { t: td, dur: 0.5, width: 5, sfx: false });
    K.path(`M${ox + 16} 420 L${ox + 110} 420`, { t: td + 0.3, dur: 0.3, width: 7, sfx: false }); K.txt(ox + 16, 360, 'ATP', { t: td + 0.4, size: 44, font: 'k' });
    K.path(`M${ox + 110} 420 C ${ox + 160} 420, ${ox + 140} 650, ${ox + 190} 650`, { t: td + 0.6, dur: 0.5, width: 4, sfx: false });
    K.path(`M${ox + 190} 650 L${ox + 262} 650`, { t: td + 0.8, dur: 0.3, width: 7, sfx: false }); K.txt(ox + 106, 662, 'ADP + Pᵢ', { t: td + 0.9, size: 40, font: 'k' });
    K.arrow(ox + 245, 430, ox + 245, 630, td + 1.1, { bend: 0, width: 5, sfx: false }); K.txt(ox + 150, 500, '−30.5', { t: td + 1.3, size: 44, font: 'k' });
    K.mnemonic(X, 830, ['Crowded', '~→', 'Calmer', '~+', 'Wetter'], [w(13, 5, 'Crowded'), w(13, 5, 'Calmer') - 0.3, w(13, 5, 'Calmer'), w(13, 5, 'wetter') - 0.3, w(13, 5, 'wetter')], { size: 74 });
  });

  // ===== VO14 the ATP-ADP cycle [Notebook] =====
  card3(K.S[14], c(14, 3), 2, 14.5, { speed: 0.3 });
  K.page(K.S[14], c(14, 3) - 0.1, () => {
    K.heading('The cash keeps moving', c(14, 0)); tag(2, c(14, 0) + 0.4);
    K.loop(1110, 560, 240, 200, [{ label: 'ATP', t: w(14, 0, 'ATP is spent') }, { label: 'work', t: w(14, 0, 'becomes ADP') - 0.5, sub: 'spend' },
      { label: 'ADP + Pᵢ', t: w(14, 0, 'becomes ADP') }, { label: 'food', t: w(14, 0, 'Energy from food'), sub: 'earn' }], { size: 56, close: w(14, 0, 'Over and over') });
    K.txt(1470, 320, 'stock: small', { t: w(14, 1, 'small amount'), size: 52 });
    K.txt(1470, 420, 'recycled:', { t: w(14, 1, 'body weight'), size: 52 });
    K.txt(1470, 485, '≈ body weight', { t: w(14, 1, 'body weight') + 0.3, size: 52, font: 'k' });
    K.txt(1470, 550, 'every day', { t: w(14, 1, 'every day'), size: 52 });
    stk(X - 10, 860, 1000, 140, c(14, 2), 'energy currency, not a store', { size: 58, ding: true });
  });
  card3(c(14, 3), next(14), 2, 9, { speed: 0.3 });
  K.page(c(14, 3), next(14), () => {
    K.heading('Spending two at once', c(14, 3)); tag(2, c(14, 3) + 0.4);
    K.chain(X + 100, 300, [{ label: 'ATP', t: w(14, 3, 'splits ATP') }, { label: 'AMP + PPᵢ', t: w(14, 3, 'AMP') }, { label: '2 Pᵢ', t: w(14, 3, 'splits the pyrophosphate') }], { step: 400, size: 66 });
    K.txt(X, 480, '2 high-energy bonds spent', { t: w(14, 3, 'Two phosphates'), size: 58 });
    K.txt(X, 560, '→ practically one-way', { t: w(14, 3, 'one-way'), size: 58 });
    K.underline(X, 630, 520, w(14, 3, 'one-way') + 0.4);
    K.box(X, 720, 500, 100, w(14, 3, 'Fatty acid'), { width: 4 }); K.txt(X + 30, 738, 'fatty acid activation', { t: w(14, 3, 'Fatty acid') + 0.2, size: 52 });
    K.box(X + 560, 720, 400, 100, w(14, 3, 'DNA copying'), { width: 4, sfx: false }); K.txt(X + 590, 738, 'DNA synthesis', { t: w(14, 3, 'DNA copying') + 0.2, size: 52 });
  });

  // ===== VO15 the high-energy ladder [Notebook] =====
  card3(K.S[15], next(15), 1, 17);
  K.page(K.S[15], next(15), () => {
    K.heading('The high-energy ladder', c(15, 0)); tag(2, c(15, 0) + 0.4);
    K.txt(X, 215, 'ΔG°′ of hydrolysis, kJ/mol', { t: w(15, 1, 'Line them up'), size: 40, color: SOFT });
    const rows = [['PEP', '−61.9', 290, w(15, 1, 'phosphoenolpyruvate')], ['1,3-BPG', '−49.3', 390, w(15, 1, 'bisphosphoglycerate')],
      ['creatine phosphate', '−43.0', 490, w(15, 1, 'creatine phosphate')], ['acetyl-CoA (thioester)', '−31.4', 590, w(15, 1, 'thioesters')],
      ['ATP → ADP', '−30.5', 690, w(15, 1, 'Then ATP')], ['glucose-6-P', '−13.8', 830, w(15, 2, 'glucose six')]];
    K.path(`M${X + 14} 280 L${X + 14} 900`, { t: w(15, 1, 'Line them up'), dur: 0.6, width: 5, sfx: false });
    rows.forEach(([n, v, y, t]) => { K.path(`M${X} ${y + 30} L${X + 30} ${y + 30}`, { t, dur: 0.2, width: 5, sfx: false });
      K.txt(X + 56, y, n, { t, size: 50, font: 'k' }); K.txt(X + 620, y + 2, v, { t: t + 0.3, size: 54, silent: true }); });
    K.path(`M${X} 790 L${X + 800} 786`, { t: c(15, 2), dur: 0.5, width: 4, dash: '12 12', color: SOFT });
    K.txt(X + 420, 800, 'low-energy', { t: c(15, 2) + 0.3, size: 40, color: SOFT });
    K.box(X + 36, 676, 760, 88, w(15, 3, 'in the middle'), { color: YEL, width: 9 });
    K.txt(1600, 700, '← the middle', { t: w(15, 3, 'in the middle') + 0.3, size: 48 });
    const tS = w(15, 4, 'straight to ADP');
    K.box(1596, 420, 250, 80, tS, { width: 5 }); K.txt(1612, 436, 'ADP → ATP', { t: tS + 0.2, size: 38, font: 'k' });
    K.arrow(1570, 318, 1650, 412, tS + 0.3, { sfx: false, bend: -0.25 }); K.arrow(1570, 418, 1596, 458, tS + 0.5, { sfx: false, bend: 0 });
    K.txt(1600, 530, 'substrate-level', { t: w(15, 4, 'substrate-level'), size: 42 });
    K.txt(1600, 575, 'phosphorylation', { t: w(15, 4, 'substrate-level') + 0.3, size: 42 });
    K.txt(1600, 625, '(no O₂ needed)', { t: w(15, 4, 'No oxygen'), size: 40, color: SOFT });
    K.mnemonic(X, 935, ['Pretty', 'Big', 'Cash', 'Tips'], ['Pretty', 'Big', 'Cash', 'Tips'].map(s => w(15, 5, s)), { size: 66 });
  });

  // ===== VO16 case file: the first seconds of a sprint [Cinema → Case file] =====
  FL(K.S[16], c(16, 1), 4);
  K.cine(K.S[16], c(16, 1) - 0.1, () => {
    K.cineTitle(K.S[16] + 0.2, 'The first [10 seconds]', { part: 'Case file' });
    K.txt(120, 620, 'suddenly: ATP needed far faster', { t: w(16, 0, 'far faster'), size: 58 });
  });
  K.casePage(c(16, 1), c(16, 3) - 0.1, () => {
    K.caseCard(120, 110, 760, 500, { title: 'Sprinter · 0–10 s', t: c(16, 1), lines: [
      ['sudden huge ATP demand', c(16, 1) + 0.5], ['stored ATP: ≈ 3 s', w(16, 1, 'three seconds')], ['emergency note:', w(16, 2, 'emergency note')], ['creatine phosphate', w(16, 2, 'Creatine phosphate'), { color: RED }]] });
    K.txt(1000, 130, 'creatine-P + ADP', { t: w(16, 2, 'The enzyme'), size: 62, font: 'k' });
    K.arrow(1080, 225, 1080, 330, w(16, 2, 'creatine kinase'), { bend: 0 });
    K.txt(1120, 250, 'creatine kinase', { t: w(16, 2, 'creatine kinase'), size: 48, color: SOFT });
    K.txt(1000, 340, 'creatine + [ATP]', { t: w(16, 2, 'remakes ATP'), size: 62, font: 'k' });
    const bx = 1000, px = 68, by = 640, tT = w(16, 2, 'Together');
    K.path(`M${bx} ${by + 40} L${bx + 12 * px} ${by + 40}`, { t: w(16, 1, 'three seconds'), dur: 0.5, width: 4, sfx: false });
    K.path(`M${bx} ${by} L${bx + 3 * px} ${by}`, { t: w(16, 1, 'three seconds') + 0.2, dur: 0.4, width: 40, color: PEACH, sfx: false });
    K.txt(bx, by - 80, 'ATP', { t: w(16, 1, 'three seconds') + 0.3, size: 46, font: 'k' }); K.txt(bx + 3 * px - 20, by + 56, '3 s', { t: w(16, 1, 'three seconds') + 0.4, size: 42 });
    K.path(`M${bx + 3 * px} ${by} L${bx + 10 * px} ${by}`, { t: tT, dur: 0.6, width: 40, color: YEL, hl: true, sfx: false });
    K.txt(bx + 3 * px + 20, by - 80, '+ creatine-P', { t: tT + 0.2, size: 46, font: 'k' }); K.txt(bx + 10 * px - 50, by + 56, '8–10 s', { t: w(16, 2, 'eight to ten'), size: 42 });
    K.txt(bx, 800, 'then glycolysis → aerobic', { t: w(16, 2, 'After that'), size: 54 });
  });
  K.casePage(c(16, 3), next(16), () => {
    K.txt(120, 90, 'Two lab tests', { t: c(16, 3), size: 70, font: 'k' });
    K.caseCard(120, 240, 780, 440, { title: 'CK ↑', t: w(16, 3, 'Creatine kinase leaks'), rot: -1.5, lines: [
      ['creatine kinase leaks out', w(16, 3, 'leaks into')], ['of damaged muscle', w(16, 3, 'muscle is damaged')], ['= muscle damage', w(16, 3, 'muscle is damaged') + 0.6, { color: RED }]] });
    K.caseCard(1000, 240, 800, 440, { title: 'Creatinine', t: w(16, 3, 'And creatine'), rot: 1.5, lines: [
      ['creatine → creatinine', w(16, 3, 'into creatinine')], ['steady rate · kidneys clear it', w(16, 3, 'kidneys clear')], ['→ estimates kidney function', w(16, 3, 'kidney function'), { color: RED }]] });
  });

  // ===== VO17 exam trap 2 [Notebook] =====
  card3(K.S[17], next(17), 2, 1, { speed: 0.3 });
  K.page(K.S[17], next(17), () => tag(2, K.S[17] + 0.4));
  K.trap({ t0: K.S[17], t1: next(17), wrong: ['"energy is stored IN the bond,', 'released when it breaks"'], wrongT: w(17, 0, 'ATP stores'),
    right: ['energy = products more stable', 'than ATP + water'], rightT: c(17, 2),
    why: [['breaking any bond costs energy', w(17, 1, 'takes energy')], ['~P = "high-energy": large −ΔG of hydrolysis', w(17, 3, 'squiggle')]] });

  // ===== VO18 checkpoint 2 [Notebook] =====
  card3(K.S[18], next(18), 1, 20);
  K.page(K.S[18], next(18), () => tag(2, K.S[18] + 0.4));
  K.mcq({ v: 18, t0: K.S[18], t1: next(18), title: 'Checkpoint 2', q: ['Which compound can give its phosphate', 'to ADP (making ATP) with ΔG < 0?'], qT: c(18, 1),
    opts: [['A', 'glucose-6-phosphate'], ['B', 'glycerol-3-phosphate'], ['C', 'phosphoenolpyruvate (PEP)'], ['D', 'AMP']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(18, 1, s)), answer: 2,
    why: [['PEP (−61.9) sits above ATP (−30.5): handing it down is downhill', w(18, 3, 'PEP sits')]],
    extra: y => { const t = w(18, 3, 'Glucose six');
      K.txt(X, y + 70, 'PEP −61.9', { t: w(18, 3, 'Handing'), size: 50, font: 'k' }); K.arrow(X + 250, y + 100, X + 400, y + 100, w(18, 3, 'Handing') + 0.3, { bend: 0, color: YEL, width: 9 });
      K.txt(X + 430, y + 70, 'ATP −30.5', { t: w(18, 3, 'Handing') + 0.5, size: 50, font: 'k' });
      K.txt(X + 700, y + 70, 'G6P −13.8 ✗', { t, size: 50, font: 'k', color: SOFT }); } });

  // ===== VO19 viva [Notebook, Theo] =====
  { const t0 = K.S[19], t1 = next(19), p = K.pause(19);
    K.theoOut(t0 - 0.2, t1);
    K.page(t0 - 0.2, t1, () => {
      K.theo('tip', 60, 1060 - 740, 740, { t: t0 });
      K.box(860, 110, 980, 230, t0 + 0.2, { fill: '#FFFDF7', width: 6 });
      K.txt(890, 128, 'VIVA', { t: t0 + 0.3, size: 52, font: 'k', color: RED });
      K.txt(1030, 136, 'answer out loud', { t: w(19, 0, 'out loud'), size: 44, color: SOFT });
      K.txt(890, 205, 'What is a high-energy compound?', { t: w(19, 0, 'What is'), size: 56, font: 'k' });
      K.txt(890, 270, 'Give two examples.', { t: w(19, 0, 'Give two'), size: 52 });
      if (p) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(1360, 470, n, { t: p.t0 + i, size: 220, font: 'k', pop: true, out: p.t0 + i + 0.8, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
      K.txt(890, 390, 'Three marking points', { t: c(19, 2), size: 54, font: 'k' }); K.underline(890, 455, 470, c(19, 2) + 0.4);
      [['①  large −ΔG°′ of hydrolysis', '≈ ATP\'s −30 kJ/mol, or more', 3], ['②  products more stable', 'less repulsion · resonance · hydration', 4], ['③  examples', 'PEP · 1,3-BPG · creatine-P · acetyl-CoA · ATP', 5]]
        .forEach(([a, b, l], i) => { const y = 500 + i * 170; K.txt(890, y, a, { t: c(19, l), size: 54, font: 'k' }); K.txt(950, y + 70, b, { t: c(19, l) + 0.8, size: fit(b, 46, 880), color: SOFT });
          K.tick(1790, y + 40, c(19, l) + 0.4); K.sfx.push({ t: c(19, l) + 0.4, s: 'ui/correct-answer-chime', v: 0.3 }); });
    }); }

  // ===== VO20 Part 3: oxidation without fire [Cinema → Notebook] =====
  FL(K.S[20], c(20, 3), 5);
  K.cine(K.S[20], c(20, 3) - 0.1, () => {
    K.cineTitle(K.S[20] + 0.2, 'Oxidation without [fire]', { part: 'Part 3 · redox' });
    K.txt(120, 200, 'energy to rebuild ATP = electrons', { t: w(20, 1, 'Electrons'), size: 60 });
    K.txt(120, 290, 'food → e⁻ → O₂, in small steps', { t: w(20, 1, 'oxygen wants'), size: 56 });
    K.txt(120, 470, 'rust: Fe loses electrons → oxidised', { t: w(20, 2, 'iron losing'), size: 60, font: 'k' });
    K.txt(120, 560, 'slow · energy wasted', { t: w(20, 2, 'Slow and useless'), size: 54 });
    K.txt(120, 640, 'cells: same chemistry, energy caught', { t: w(20, 2, 'catch the energy'), size: 54 });
  });
  K.cuts([[c(20, 3), 'new:05', { speed: 0.4, off: 60, label: FLAB[5] }], [w(20, 3, 'mitochondria'), 'new:03', { speed: 0.4, label: FLAB[3] }]], next(20));
  K.page(c(20, 3), next(20), () => { const t = c(20, 3);
    K.heading('Delivery vans', t); tag(3, w(20, 3, 'Delivery vans'));
    K.txt(X, 280, 'food molecules', { t: w(20, 3, 'food molecules'), size: 56, font: 'k' }); K.txt(X, 350, 'pickup', { t: w(20, 3, 'food molecules') + 0.3, size: 44, color: SOFT });
    K.arrow(X + 380, 310, X + 470, 310, w(20, 3, 'Vans pick'), { bend: 0, sfx: false });
    van(X + 500, 240, 2.6, w(20, 3, 'Vans pick'), { width: 6, fill: '#FFFDF7', sfx: 'ui/pen-write-short' });
    ['e⁻', 'e⁻'].forEach((s, i) => { K.box(X + 524 + i * 52, 268, 42, 42, w(20, 3, 'parcels') + i * 0.2, { width: 3, fill: YEL, sfx: false }); K.txt(X + 530 + i * 52, 268, s, { t: w(20, 3, 'parcels') + i * 0.2 + 0.1, size: 30, font: 'k', silent: true }); });
    K.arrow(X + 710, 310, X + 790, 310, w(20, 3, 'drive them'), { bend: 0, sfx: false });
    K.txt(X + 810, 280, 'O₂', { t: w(20, 3, 'handed to oxygen'), size: 66, font: 'k' });
    K.txt(X + 690, 380, 'via mitochondria', { t: w(20, 3, 'mitochondria'), size: 44, color: SOFT });
    K.txt(X, 520, 'parcels = [electrons] (e⁻)', { t: w(20, 3, 'parcels'), size: 66, font: 'k' });
    K.txt(X, 640, 'vans = electron carriers', { t: w(20, 3, 'Vans pick'), size: 56 });
    K.txt(X, 720, 'last stop: oxygen', { t: w(20, 3, 'handed to oxygen'), size: 56 });
  });

  // ===== VO21 OIL RIG [Notebook] =====
  card3(K.S[21], next(21), 3, 8);
  K.page(K.S[21], c(21, 4) - 0.1, () => {
    K.heading('Oxidation & reduction', c(21, 0)); tag(3, c(21, 0) + 0.4);
    K.txt(X, 230, 'oxidation = losing electrons', { t: w(21, 0, 'Oxidation is losing'), size: 52 });
    K.txt(X + 560, 230, 'reduction = gaining', { t: w(21, 0, 'Reduction is gaining'), size: 52 });
    K.txt(X, 320, 'OIL RIG', { t: w(21, 1, 'OIL RIG'), size: 110, font: 'k' });
    const kx = X + K.measure('OIL RIG', 110, 'k') + 60;
    K.txt(kx, 335, '[O]xidation [I]s [L]oss', { t: w(21, 1, 'Oxidation Is'), size: 54, font: 'k' });
    K.txt(kx, 405, '[R]eduction [I]s [G]ain', { t: w(21, 1, 'Reduction Is'), size: 54, font: 'k' });
    K.txt(X + 330, 515, 'redox pair', { t: w(21, 2, 'That pair'), size: 48, color: SOFT });
    K.path(ell(X + 90, 690, 70, 70), { t: w(21, 2, 'loses electrons'), dur: 0.5, width: 5, fill: PEACH, sfx: false });
    K.txt(X + 72, 650, 'A', { t: w(21, 2, 'loses electrons') + 0.2, size: 64, font: 'k' });
    K.path(ell(X + 760, 690, 70, 70), { t: w(21, 2, 'must take'), dur: 0.5, width: 5, fill: '#FFFDF7', sfx: false });
    K.txt(X + 742, 650, 'B', { t: w(21, 2, 'must take') + 0.2, size: 64, font: 'k' });
    K.arrow(X + 180, 690, X + 670, 690, w(21, 2, 'must take') + 0.3, { bend: -0.12, width: 6 });
    K.txt(X + 380, 600, '2e⁻', { t: w(21, 2, 'must take') + 0.5, size: 56, font: 'k' });
    K.txt(X, 790, 'oxidised', { t: w(21, 3, 'gets oxidised'), size: 56, font: 'k' }); K.txt(X, 860, '= reducing agent', { t: w(21, 3, 'reducing agent'), size: 50 });
    K.txt(X + 640, 790, 'reduced', { t: w(21, 3, 'gets reduced'), size: 56, font: 'k' }); K.txt(X + 640, 860, '= oxidising agent', { t: w(21, 3, 'oxidising agent'), size: 50 });
  });
  K.page(c(21, 4), next(21), () => {
    K.heading('Electrons travel with H', c(21, 4)); tag(3, c(21, 4) + 0.4);
    K.txt(X, 280, '− H  = oxidised', { t: w(21, 4, 'Taking hydrogens'), size: 74, font: 'k' });
    K.txt(X, 390, '+ H  = reduced', { t: w(21, 4, 'Taking hydrogens') + 0.8, size: 74, font: 'k' });
    stk(X - 10, 580, 1010, 260, c(21, 5), 'oxidation = loss of e⁻ (often as H)\nreduction = gain of e⁻\nalways coupled', { size: 54, gap: 72, step: 2.5, ding: true });
  });

  // ===== VO22 the vans: NAD, NADP, FAD and FMN [Cinema: 3D B1 + B2 inset → Notebook] =====
  F3seq(3, [[K.S[22], 0], [w(22, 1, 'two electrons'), 8], [w(22, 1, "That's NADH"), 13.5], [c(22, 2), 18], [c(22, 3), 25]]);
  K.cine(K.S[22], c(22, 3) - 0.1, () => { const tH = w(22, 1, 'hydride ion');
    tag(3, K.S[22] + 0.4);
    K.txt(120, 70, 'NAD⁺ = the empty van', { t: w(22, 1, 'empty van'), size: 66, font: 'k', out: w(22, 1, "That's NADH") });
    lab(800, 860, '+ on the ring N', 1215, 740, w(22, 1, 'NAD plus'), { out: w(22, 1, "That's NADH") });
    lab(1350, 120, 'H⁻ = 2e⁻ + H', 1060, 205, tH, { size: 58, out: w(22, 1, "That's NADH") + 1.5 });
    K.txt(120, 70, 'NADH = the loaded van', { t: w(22, 1, "That's NADH"), size: 66, font: 'k' });
    lab(1420, 300, 'NADH', 1260, 420, w(22, 1, "That's NADH"), { size: 64, font: 'k' });
    lab(300, 330, 'H⁺ → into the water', 615, 200, w(22, 1, 'into the water'), { out: c(22, 2) + 2 });
    K.txt(120, 890, 'free: drives between enzymes', { t: c(22, 2), size: 56 });
    K.txt(120, 970, 'food → NADH → ATP', { t: w(22, 2, 'toward ATP'), size: 52 });
  });
  card3(c(22, 3), c(22, 4), 3, 19);
  K.page(c(22, 3), c(22, 4) - 0.1, () => { const t = c(22, 3);
    K.heading('NADH vs NADPH', t); tag(3, t + 0.4);
    K.txt(X, 250, 'NADP = NAD + one phosphate', { t: w(22, 3, 'extra phosphate'), size: 56 });
    K.box(X, 380, 470, 300, c(22, 2) > t ? t : t + 0.2, { width: 5 });
    K.txt(X + 30, 400, 'NADH', { t: t + 0.4, size: 66, font: 'k' }); K.txt(X + 30, 490, 'catabolism', { t: t + 0.6, size: 50 }); K.txt(X + 30, 560, '→ ATP', { t: t + 0.8, size: 50 });
    K.box(X + 530, 380, 470, 300, w(22, 3, 'NADPH is'), { width: 5, sfx: false });
    K.txt(X + 560, 400, 'NADPH', { t: w(22, 3, 'NADPH is'), size: 66, font: 'k' }); K.txt(X + 560, 490, 'building molecules', { t: w(22, 3, 'building molecules'), size: 50 });
    K.txt(X + 560, 560, '+ antioxidant defence', { t: w(22, 3, 'antioxidant'), size: 50 });
    K.txt(X, 760, '[P] = production', { t: w(22, 3, 'production'), size: 72, font: 'k' });
  });
  F3seq(3, [[c(22, 4), 21], [c(22, 5), 25]]);
  K.cine(c(22, 4), c(22, 5) - 0.1, () => { const t = c(22, 4);
    K.polaroid(1200, 340, 560, 315, '3d:04', t + 0.2, { caption: 'FAD → FADH₂, in its enzyme', rot: 2, speed: 1 });
    K.txt(120, 120, 'FAD + 2e⁻ + 2H⁺ → FADH₂', { t, size: 64, font: 'k' });
    K.txt(120, 230, 'FMN: the same', { t: w(22, 4, 'FMN does'), size: 58 });
    K.txt(120, 360, 'stays bound to its enzyme', { t: w(22, 4, 'stay bound'), size: 58 });
    K.txt(120, 450, '= a van parked at the depot', { t: w(22, 4, 'never leaves'), size: 58 });
    van(130, 590, 3, w(22, 4, 'never leaves') + 0.3, { color: '#FFFFFF', width: 6 });
    K.path('M90 720 L520 716', { t: w(22, 4, 'never leaves') + 0.5, dur: 0.4, width: 5, color: '#FFFFFF', sfx: false });
  });
  card3(c(22, 5), c(22, 7), 3, 2);
  K.page(c(22, 5), c(22, 7) - 0.1, () => { const t = c(22, 5);
    K.heading('Vans are built from vitamins', t); tag(3, t + 0.4);
    K.txt(X, 270, '[N] for Niacin (B3)', { t: w(22, 5, 'niacin'), size: 68, font: 'k' }); K.txt(X + 60, 360, '→ NAD⁺, NADP⁺', { t: w(22, 5, 'niacin') + 0.6, size: 56 });
    K.txt(X, 470, '[F] for Flavin (riboflavin, B2)', { t: w(22, 5, 'riboflavin'), size: 68, font: 'k' }); K.txt(X + 60, 560, '→ FAD, FMN', { t: w(22, 5, 'riboflavin') + 0.6, size: 56 });
    stk(X - 10, 700, 1010, 230, c(22, 6), 'NAD and FAD = coenzymes that carry\ne⁻ (as H) from oxidised substrates', { size: 52, gap: 76, ding: true });
  });
  K.casePage(c(22, 7), next(22), () => {
    K.caseCard(120, 140, 900, 560, { title: 'Niacin ↓ → pellagra', t: c(22, 7), lines: [
      ['short of vans', w(22, 7, 'short of vans')], ['dermatitis', w(22, 7, 'Dermatitis'), { color: RED }], ['diarrhoea', w(22, 7, 'diarrhoea'), { color: RED }], ['dementia', w(22, 7, 'dementia'), { color: RED }]] });
    K.txt(1140, 300, 'the 3 Ds', { t: w(22, 7, 'Dermatitis'), size: 80, font: 'k' });
    van(1160, 480, 3.4, w(22, 7, 'short of vans'), { width: 6 }); K.cross(1290, 545, w(22, 7, 'short of vans') + 0.5);
  });

  // ===== VO23 dehydrogenases and oxidases [Notebook] =====
  card3(K.S[23], next(23), 4, 3);
  K.page(K.S[23], next(23), () => {
    K.heading('Who gets the electrons?', c(23, 0)); tag(3, c(23, 0) + 0.4);
    K.compare(X, 240, { title: 'Dehydrogenase', t: c(23, 1), items: [['acceptor: NAD⁺ / FAD (a van)', w(23, 1, 'carrier like')], ['lactate DH → NAD⁺', w(23, 1, 'Lactate')], ['succinate DH → FAD', w(23, 1, 'Succinate')]] },
      { title: 'Oxidase', t: c(23, 2), items: [['acceptor: O₂', w(23, 2, 'straight to oxygen')], ['cytochrome c oxidase → H₂O', w(23, 2, 'Cytochrome')], ['some → H₂O₂', w(23, 2, 'hydrogen')]] },
      { w: 480, size: 44, gap: 80, titleSize: 60 });
    K.txt(X, 780, '[D]ehydrogenase → the [D]river', { t: w(23, 3, 'Dehydrogenase, to'), size: 60, font: 'k' });
    K.txt(X, 870, '[O]xidase → [O]xygen', { t: w(23, 3, 'Oxidase, to'), size: 60, font: 'k' });
  });

  // ===== VO24 redox potential: the electron staircase [Cinema: 3D C → Notebook] =====
  F3seq(5, [[K.S[24], 0], [c(24, 2), 4.5], [c(24, 3), 17.7], [c(24, 3) + 0.1, 17.7]]);
  K.cine(K.S[24], c(24, 3) - 0.1, () => {
    tag(3, K.S[24] + 0.4);
    K.cineTitle(K.S[24] + 0.2, 'Redox potential [E°′]', { y: 120, size: 84 });
    K.txt(120, 600, 'more − → gives e⁻ away', { t: w(24, 1, 'More negative'), size: 54 });
    K.txt(120, 680, 'more + → pulls e⁻ in', { t: w(24, 1, 'More positive'), size: 54 });
    lab(560, 250, 'NAD⁺/NADH  −0.32 V', 470, 365, w(24, 2, 'minus nought'), { size: 56 });
    lab(1180, 850, 'O₂/H₂O  +0.82 V', 1650, 690, w(24, 2, 'plus nought'), { size: 56 });
    K.arrow(1840, 380, 1840, 660, w(24, 2, 'one step'), { bend: 0, width: 6, sfx: false });
    K.txt(1660, 480, '1.14 V', { t: w(24, 2, 'one step') + 0.3, size: 60, font: 'k' });
    K.txt(120, 900, 'e⁻ step down, energy out at each step', { t: w(24, 2, 'So electrons flow'), size: 54 });
  });
  card3(c(24, 3), next(24), 5, 6);
  K.page(c(24, 3), c(24, 4) - 0.1, () => { const t = c(24, 3);
    K.heading('The diagram becomes a staircase', t); tag(3, t + 0.4);
    const E = [-0.32, 0.045, 0.077, 0.22, 0.254, 0.29, 0.55, 0.82], x0 = X + 60, sw = 100, top = 330, Hs = 430, y = e => top + (e + 0.32) / 1.14 * Hs;
    K.path(`M${X} ${top - 40} L${X} ${top + Hs + 60} L${X + 980} ${top + Hs + 60}`, { t, dur: 0.5, width: 5, sfx: false });
    K.txt(X + 600, top - 86, 'E°′  (more − at the top)', { t: t + 0.2, size: 36, color: SOFT, silent: true });
    let d = `M${x0} ${y(E[0])}`; E.forEach((e, i) => { d += ` L${x0 + (i + 1) * sw} ${y(e)}`; if (i + 1 < E.length) d += ` L${x0 + (i + 1) * sw} ${y(E[i + 1])}`; });
    K.path(d, { t: t + 0.5, dur: 1.6, width: 7 });
    dot(x0 + 30, y(E[0]) - 18, 12, t + 1.2, YEL); dot(x0 + 62, y(E[0]) - 18, 12, t + 1.3, YEL);
    K.txt(x0 + 120, y(E[0]) - 70, 'NADH  −0.32 V', { t: t + 1.4, size: 46, font: 'k' });
    K.txt(x0 + 8 * sw - 330, y(E[7]) + 16, 'O₂  +0.82 V', { t: t + 1.6, size: 46, font: 'k' });
    K.txt(X + 40, 870, 'ΔG°′ = −n F ΔE°′', { t: w(24, 3, 'equals minus'), size: 70, font: 'k' });
    K.txt(X + 620, 885, 'n = e⁻ · F = 96.5', { t: w(24, 3, 'times F'), size: 46, color: SOFT });
  });
  K.worked({ t0: c(24, 4), t1: next(24), title: 'Worked example: NADH → O₂', given: [['n = 2 e⁻ · F = 96.5 kJ/(V·mol)', c(24, 4)], ['ΔE°′ = +0.82 − (−0.32) = 1.14 V', w(24, 4, 'one point one four')]],
    steps: [['ΔG°′ = −n F ΔE°′', w(24, 4, 'ninety-six')], ['= −2 × 96.5 × 1.14', w(24, 4, 'ninety-six') + 1]], answer: ['≈ −220 kJ/mol', w(24, 4, 'About minus')] });
  K.page(c(24, 4), next(24), () => { tag(3, c(24, 4) + 0.4); K.txt(X + 60, 880, '→ enough for several ATP (ETC video)', { t: w(24, 4, 'Enough for'), size: 52, color: SOFT }); });

  // ===== VO25 exam trap 3 [Notebook] =====
  card3(K.S[25], next(25), 3, 10);
  K.page(K.S[25], next(25), () => { tag(3, K.S[25] + 0.4);
    const t = c(25, 2); van(X + 20, 820, 2, t, { width: 5, sfx: 'ui/pen-write-short' }); K.arrow(X + 190, 870, X + 420, 870, t + 0.3, { bend: 0, sfx: false, dash: '12 12' });
    K.txt(X + 450, 835, 'O₂ (last stop)', { t: t + 0.5, size: 58, font: 'k' }); });
  K.trap({ t0: K.S[25], t1: next(25), wrong: '"oxidation = adding oxygen"', wrongT: w(25, 0, 'Oxidation means'),
    right: ['oxidation = LOSS of electrons', 'often as H · most never touch O₂'], rightT: c(25, 1) });

  // ===== VO26 checkpoint 3 [Notebook] =====
  card3(K.S[26], next(26), 3, 12);
  K.page(K.S[26], next(26), () => tag(3, K.S[26] + 0.4));
  K.mcq({ v: 26, t0: K.S[26], t1: next(26), title: 'Checkpoint 3', q: ['lactate + NAD⁺ → pyruvate + NADH + H⁺', 'Which statement is correct?'], qT: c(26, 1),
    opts: [['A', 'lactate is reduced'], ['B', 'NAD⁺ is the reducing agent'], ['C', 'lactate oxidised · NAD⁺ = oxidising agent'], ['D', 'no electrons are transferred']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(26, 1, s)), answer: 2,
    why: [['lactate −2H → oxidised', w(26, 3, 'Lactate loses')], ['NAD⁺ + H⁻ → reduced (so it is the oxidising agent)', w(26, 3, 'NAD plus takes')]] });

  // ===== VO27 recap: one page [Notebook, screenshot-ready] =====
  { const t0 = K.S[27], t1 = next(27);
    K.theoOut(t0 - 0.2, t1);
    K.page(t0 - 0.2, t1, () => {
      K.heading('Bioenergetics I · on one page', t0, { x: 120, y: 50, size: 64 });
      const col = [[120, 1, '1  Free energy', c(27, 1), [['ΔG < 0 downhill · [EX] exits', w(27, 1, 'Negative delta G')], ['ΔG > 0 uphill · [EN] enters', w(27, 1, 'Positive is')],
        ['×10 in K ≈ 5.7 kJ/mol', w(27, 1, 'Every tenfold')], ['+13.8 − 30.5 = [−16.7]', w(27, 1, 'Coupling adds')]]],
        [720, 2, '2  ATP = cash', c(27, 2), [['ATP → ADP: −30.5 kJ/mol', w(27, 2, 'Minus thirty')], ['Crowded → [Calmer + Wetter]', w(27, 2, 'calmer and wetter')],
        ['above it: [P]retty [B]ig [C]ash [T]ips', w(27, 2, 'Pretty Big')], ['creatine-P: first 8–10 s', w(27, 2, 'Creatine phosphate')]]],
        [1320, 3, '3  Redox = vans', c(27, 3), [['[OIL RIG]', c(27, 3)], ['NADH → ATP · NADPH = [P]roduction', w(27, 3, 'NADPH is')],
        ['[D]ehydrogenase → [D]river · [O]xidase → [O]₂', w(27, 3, 'Dehydrogenase to')], ['−0.32 → +0.82 V ≈ −220 kJ/mol', w(27, 3, 'Electrons fall')]]]];
      col.forEach(([x, part, title, t, items]) => { K.txt(x, 190, title, { t, size: 58, font: 'k' }); icon[part](x + K.measure(title, 58, 'k') + 24, 200, t + 0.3, SOFT);
        items.forEach(([s, tt], i) => K.txt(x, 290 + i * 82, s, { t: tt, size: fit(s.replace(/[\[\]]/g, ''), 46, 510), silent: i > 0 })); });
      [520, 1120].forEach((x, i) => K.path(`M${x + 170} 200 L${x + 166} 660`, { t: c(27, i + 2) - 0.3, dur: 0.4, width: 3, dash: '10 14' }));
      // the signature diagram, turned staircase
      const E = [-0.32, 0.045, 0.077, 0.22, 0.254, 0.29, 0.55, 0.82], sx = 1340, top = 720, y = e => top + (e + 0.32) / 1.14 * 170;
      let d = `M${sx} ${y(E[0])}`; E.forEach((e, i) => { d += ` L${sx + (i + 1) * 58} ${y(e)}`; if (i + 1 < E.length) d += ` L${sx + (i + 1) * 58} ${y(E[i + 1])}`; });
      K.path(d, { t: w(27, 3, 'Electrons fall') + 0.4, dur: 1.2, width: 5 });
      K.txt(1400, 680, 'NADH −0.32 V', { t: w(27, 3, 'Electrons fall') + 0.6, size: 38, font: 'k' }); K.txt(1560, 900, 'O₂ +0.82 V', { t: w(27, 3, 'Electrons fall') + 1.4, size: 38, font: 'k' });
      ediag(160, 900, 440, 170, { t: c(27, 1) + 0.5, r: 0.85, p: 0.15, rT: c(27, 1) + 0.7, pT: c(27, 1) + 0.9, dT: c(27, 1) + 1.1, axis: false, sfx: false, dSize: 40 });
      K.path(`M760 840 C 820 760, 960 760, 1020 840`, { t: c(27, 2) + 0.8, dur: 0.6, width: 5, sfx: false }); K.path(`M1020 840 l -6 -26 M1020 840 l -26 -6`, { t: c(27, 2) + 1.3, dur: 0.2, width: 5, sfx: false });
      K.txt(730, 850, 'ATP ⇄ ADP + Pᵢ', { t: c(27, 2) + 0.8, size: 50, font: 'k' });
      stk(500, 965, 920, 84, c(27, 4), 'Free mnemonic sheet: link in the description', { size: 44, ding: true });
    }); }

  // ===== VO28 final question + end screen =====
  card(K.S[28], c(28, 1), 1, { off: 30 });
  K.page(K.S[28], c(28, 1) - 0.1, () => {
    const s = K.sticky(X + 20, 170, 1000, 520, c(28, 0), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'ΔG°′ = +20 kJ/mol.', { t: w(28, 0, 'plus twenty'), size: 58, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'Give two ways a cell can', { t: w(28, 0, 'Give two'), size: 58, font: 'k', silent: true });
    K.txt(s.x, s.y + 190, 'still make it run forward.', { t: w(28, 0, 'run forward'), size: 58, font: 'k', silent: true });
    K.txt(X + 20, 790, 'answer in the comments ↓', { t: w(28, 0, 'run forward') + 0.6, size: 62 });
  });
  K.endScreen(c(28, 1), { title: 'PDH &\nthe Krebs cycle', titleT: w(28, 1, 'Pyruvate'), sub: 'pyruvate dehydrogenase · NADH loading', bye: 'See you there.', byeT: c(28, 2),
    sources: "Lehninger 8e · Harper's 32e · Lippincott Biochem 8e · Guyton & Hall 14e" });
  K.page(c(28, 1), K.END + 1, () => K.txt(1300, 200, 'free mnemonic sheet + practice questions ↓', { t: c(28, 1) + 1.2, size: 42, color: SOFT, align: 'center' }));
});
