// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// The synapse: chemical synapse, EPSPs/IPSPs and summation, properties of synapses (VO01-VO28). Data only: builders live in tools/kit.js.
// Main look = Notebook. Signature: ONE hand-drawn postsynaptic voltage–time graph (liveGraph), axes first, built in VO13-VO14,
// back for the worked example (VO16, as stacked steps), the trap (VO18), checkpoint 2 (VO19) and the recap.
// Breaks: Cinema (K.full + K.cine, white ink on Flow/3D; paper "chips" with dark ink where the 3D background is bright) and Case file (tetanus VO01/VO07, pH VO23).
// Flow frame sets (renders/phys-02-09-11-synapse/flow, 24 fps; placeholders until the owner's clips arrive):
//   01 city light trails into one junction · 02 particles crossing a narrow gap · 03 ring protein twisting open · 04 knobs on one cell body, sparks → flash · 05 particles cleared from a gap
// 3D frame sets (renders/phys-02-09-11-synapse/3d, 24 fps) from edit/3d.html (beats in its header):
//   c01 = A presynaptic terminal (28 s): MAIN 0-16 (0-3.2 AP · 3.2-6 Ca²⁺ channels open, Ca²⁺ in · 6-8 synaptotagmin · 8-12 SNARE zip · 12-14.2 fusion · 12.6-15 transmitter crosses)
//         · TOXIN 16-24 (17.4-17.9 snip synaptobrevin · Ca²⁺ still enters, no release) · TRAP 24-28 (Ca²⁺ channels blocked, nothing released)
//   c02 = B ionotropic | metabotropic (14 s): left opens 1-1.8, Na⁺ 1.4-4.6 · right GTP 2.8-3.5, Gβγ drifts 4.3-8, K⁺ channel opens 8-9, K⁺ out to 14
//   c03 = C integrating neuron (32 s): 0-4 distal input fades · 4-9 temporal · 9-14 spatial, AP at 10.2 · 14-20 + IPSPs, no AP · 20-32 presynaptic inhibition of one input
// Ca²⁺ is yellow in the 3D: it is circled in WHITE ink. Label arrow targets: `node tools/proj3d.js "videos/phys-02-09-11-synapse/edit/3d.html?s=A" <times>` (1920×1080).
// F3 returns at(f) = the video time at which the 3D clip reaches its own second f.
Kit({
  vid: '/videos/phys-02-09-11-synapse', n: 28,
  sets: {
    flow: { frames: '/renders/phys-02-09-11-synapse/flow', clips: 'videos/phys-02-09-11-synapse/clips' },
    '3d': { frames: '/renders/phys-02-09-11-synapse/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL, PAPER, BLUE } = K;
  const next = v => K.next(v);
  const WHITE = '#FFFFFF', X2 = 1230;
  const FLN = ['', 'city light trails', 'particles crossing a gap', 'ring protein opening', 'knobs on a cell body', 'particles cleared'];
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: o.speed ?? 0.5, off: o.off || 0, label: `Flow shot 0${n} ${FLN[n]}` });
  const F3 = (t0, t1, n, from, to) => { const sp = Math.min(1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed: sp, off: Math.round(from * 24), label: '3D ' + 'ABC'[n - 1] }); return f => t0 + (f - from) / sp; };
  const card = (t0, t1, n, off = 0) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, off, label: `Flow 0${n}\n${FLN[n]}` });
  const card3 = (t0, t1, n, from, sp = 0.4) => K.clip(t0, t1, '3d:0' + n, { speed: sp, off: Math.round(from * 24), label: '3D ' + 'ABC'[n - 1] });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  // chip: a paper tag with dark ink on a bright part of the 3D frame (cine pages), optional arrow to a 3D anchor
  const chip = (x, y, s, t, o = {}) => { const size = o.size || 50, wd = K.measure(s, size) + 40;
    K.box(x - 20, y - 6, wd, size * 1.3, t - 0.15, { fill: PAPER, instantFill: true, color: INK, width: 3, sfx: false });
    const it = K.txt(x, y, s, { t, size, color: INK }); it.el.style.textShadow = 'none';
    if (o.to) K.arrow(o.to[0] < x ? x - 24 : (o.to[1] > y + size ? x + wd / 2 - 20 : x + wd - 16), o.to[1] > y + size ? y + size * 1.3 : y + size * 0.6, o.to[0], o.to[1], t + 0.4, { color: o.arrowColor || INK, sfx: false }); return it; };
  const wcircle = (cx, cy, rx, ry, t) => K.circle(cx, cy, rx, ry, t, { color: WHITE, hl: false, width: 6 });
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 `;
  const dot = (cx, cy, r, t, fill, o = {}) => K.path(ell(cx, cy, r, r), { t, dur: 0.25, width: 3, fill, sfx: false, ...o });
  const watch = (x, y, r, t) => { K.path(ell(x, y, r, r) + `M${x} ${y - r} l0 -10 M${x - 8} ${y - r - 12} l16 0 M${x} ${y} l0 ${-r * 0.65} M${x} ${y} l${r * 0.45} ${r * 0.2}`, { t, dur: 0.5, width: 4, sfx: false }); };

  // ---------- the synapse sketch (terminal on top, cleft, postsynaptic membrane with receptor cups) ----------
  const syn = (cx, top, t, o = {}) => { const s = o.s || 1, b = top + 300 * s, p = b + 60 * s;
    K.path(`M${cx - 50 * s} ${top} L${cx - 50 * s} ${top + 60 * s} C ${cx - 60 * s} ${top + 110 * s}, ${cx - 200 * s} ${top + 120 * s}, ${cx - 205 * s} ${top + 200 * s} L${cx - 205 * s} ${b - 30 * s} Q ${cx - 205 * s} ${b} ${cx - 170 * s} ${b} L${cx + 170 * s} ${b} Q ${cx + 205 * s} ${b} ${cx + 205 * s} ${b - 30 * s} L${cx + 205 * s} ${top + 200 * s} C ${cx + 200 * s} ${top + 120 * s}, ${cx + 60 * s} ${top + 110 * s}, ${cx + 50 * s} ${top + 60 * s} L${cx + 50 * s} ${top}`, { t, dur: 0.8, width: 6, fill: '#F6E7D8' });
    if (o.vesicles !== false) [[-110, 190], [0, 165], [110, 200], [-40, 250], [60, 255]].forEach(([dx, dy], i) => { const vx = cx + dx * s, vy = top + dy * s;
      dot(vx, vy, 28 * s, t + 0.5 + i * 0.1, '#FFFDF7', { width: 3 });
      [[-9, -6], [8, -8], [0, 9]].forEach(([a, bb]) => dot(vx + a * s, vy + bb * s, 4 * s, t + 0.7 + i * 0.1, INK, { width: 2 })); });
    K.path(`M${cx - 270 * s} ${p} L${cx + 270 * s} ${p - 2}`, { t: t + 0.3, dur: 0.5, width: 7, sfx: false });
    if (o.receptors !== false) [-150, -60, 30, 120].forEach((dx, i) => K.path(`M${cx + (dx - 18) * s} ${p - 18 * s} l0 18 l${36 * s} 0 l0 ${-18 * s}`, { t: t + 0.9 + i * 0.1, dur: 0.2, width: 5, sfx: false }));
    return { b, p }; };

  // ---------- the live EPSP/IPSP graph ----------
  const mkG = (x0, x1, yTop, yBot, a0, a1, v0, v1) => ({ x0, x1, yTop, yBot, X: a => x0 + (a - a0) / (a1 - a0) * (x1 - x0), Y: v => yBot - (v - v0) / (v1 - v0) * (yBot - yTop) });
  const alpha = (s, tau = 2.5) => s > 0 ? (s / tau) * Math.exp(1 - s / tau) : 0;
  const V = (ev, a) => -70 + ev.reduce((sum, [t0, amp]) => sum + amp * alpha(a - t0), 0);
  const trace = (G, ev, a, b, n = 60) => { let d = ''; for (let i = 0; i <= n; i++) { const a2 = a + (b - a) * i / n; d += (i ? ' L ' : 'M') + `${G.X(a2).toFixed(1)} ${G.Y(V(ev, a2)).toFixed(1)}`; } return d; };
  const axes = (G, t, o = {}) => { K.path(`M${G.x0} ${G.yTop - 20} L${G.x0} ${G.yBot} L${G.x1} ${G.yBot}`, { t, dur: 0.5, width: 5 });
    if (o.labels !== false) { K.txt(G.x0 - 10, G.yTop - 80, 'mV', { t: t + 0.3, size: 40, color: SOFT, silent: true, align: 'right' });
      K.txt(G.x1 - 10, G.yBot + 14, o.xl || 'time (ms) →', { t: t + 0.3, size: 40, color: SOFT, silent: true, align: 'right' }); } };
  const restLine = (G, t, o = {}) => { K.path(`M${G.x0} ${G.Y(-70)} L${G.x1} ${G.Y(-70)}`, { t, dur: 0.5, width: 3, color: SOFT, sfx: false });
    if (o.label !== false) K.txt(G.x0 - 14, G.Y(-70) - 26, '−70', { t: t + 0.2, size: o.size || 44, align: 'right' }); };
  const thLine = (G, t, o = {}) => { K.path(`M${G.x0} ${G.Y(-55)} L${G.x1} ${G.Y(-55)}`, { t, dur: 0.5, width: 7, color: YEL, dash: '18 14', sfx: false });
    if (o.label !== false) K.txt(G.x0 - 14, G.Y(-55) - 26, '−55', { t: t + 0.2, size: o.size || 44, align: 'right' });
    if (o.name) K.txt(G.x1 - 10, G.Y(-55) - 62, 'threshold', { t: t + 0.3, size: 44, align: 'right' }); };
  // the VO13/VO14 graph: EPSP at 6 ms, IPSP at 34 ms (5 mV and −4 mV, drawn larger than a real single EPSP)
  const EP = [[6, 5]], IP = [[34, -4]];
  const liveGraph = (G, T) => { axes(G, T.ax); restLine(G, T.rest); K.txt(G.x0 + 14, G.Y(-70) + 14, 'rest', { t: T.rest + 0.3, size: 40, color: SOFT, silent: true });
    thLine(G, T.th, { name: true });
    if (T.epsp) K.path(trace(G, EP, 0, 26), { t: T.epsp, dur: 1.1, width: 7, sfx: false });
    if (T.ipsp) K.path(trace(G, IP, 26, 60), { t: T.ipsp, dur: 1.1, width: 7, sfx: false }); };

  // ===== VO01 hook: the lock in the jaw [Cinema → Case file] =====
  FL(K.S[1], c(1, 1), 1);
  K.cine(K.S[1], c(1, 1) - 0.1, () => {
    K.txt(120, 140, 'thousands of inputs', { t: w(1, 0, 'thousands'), size: 66 });
    K.txt(120, 240, '"contract" · "relax"', { t: w(1, 0, 'Some say'), size: 58 });
    wcircle(1120, 560, 230, 170, w(1, 0, 'one decision'));
    K.txt(120, 860, 'many in → [one decision]', { t: w(1, 0, 'one decision'), size: 84, font: 'k' });
  });
  K.casePage(c(1, 1), next(1), () => {
    K.caseCard(120, 110, 820, 560, { title: 'Tetanus', t: c(1, 1), lines: [
      ['infected wound', w(1, 1, 'wound')], ['days later: the jaw locks', w(1, 1, 'jaw locks')], ['back arches in spasm', w(1, 1, 'back arches')],
      ['muscles: healthy', w(1, 2, 'muscles are healthy'), { color: RED }]] });
    K.txt(1060, 170, 'the toxin cuts', { t: w(1, 2, 'toxin cut'), size: 60 });
    K.txt(1060, 260, '[one protein]', { t: w(1, 2, 'one protein'), size: 84, font: 'k' });
    K.txt(1060, 390, 'at one synapse', { t: w(1, 2, 'at one synapse'), size: 60 });
    K.txt(130, 790, 'The synapse', { t: w(1, 2, 'Today'), size: 120, font: 'k' });
    K.highlight(130, 950, 620, w(1, 2, 'Today') + 0.8, 18);
    K.theo('point', 1450, 560, 520, { t: w(1, 2, 'which one') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 2);
  K.page(K.S[2], next(2), () => {
    K.heading('Three parts today', c(2, 0));
    [['1  The chemical synapse', 'Ca²⁺ → receptor → switched off', 1], ['2  EPSPs, IPSPs, summation', 'add them up: does it fire?', 2], ['3  Properties of synapses', 'delay · fatigue · why acidosis → coma', 3]]
      .forEach(([s, sub, l], i) => { K.txt(X, 270 + i * 190, s, { t: c(2, l), size: 64, font: 'k' }); K.txt(X + 64, 355 + i * 190, sub, { t: c(2, l) + 0.6, size: 48, color: SOFT }); });
    K.txt(X, 880, '+ a checkpoint after each', { t: w(2, 4, 'checkpoint'), size: 54 });
  });

  // ===== VO03 quick recall [Notebook] =====
  card(K.S[3], next(3), 3);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), maxW: 800, items: [
    ['Why is a myelinated axon faster?', c(3, 1), 'saltatory: node → node · R ↑, C ↓', w(3, 5, 'One')],
    ['What causes the absolute refractory period?', c(3, 2), 'Na⁺ channel inactivation (ball in the pore)', c(3, 6)],
    ['Gap junctions are built from…?', c(3, 3), 'connexins · 6 make a connexon', c(3, 7)]] });
  K.page(K.S[3], next(3), () => {   // tiny sketches beside the answers
    const t1 = w(3, 5, 'jumps'), y1 = 440;
    K.path(`M1660 ${y1} L1850 ${y1}`, { t: t1, dur: 0.4, width: 4, sfx: false });
    [1690, 1760, 1830].forEach((x, i) => K.path(ell(x - 20, y1, 26, 16), { t: t1 + 0.1 * i, dur: 0.3, width: 4, fill: '#F6E7D8', sfx: false }));
    K.path(`M1680 ${y1 - 24} Q 1705 ${y1 - 70} 1735 ${y1 - 24} Q 1760 ${y1 - 70} 1790 ${y1 - 24}`, { t: t1 + 0.5, dur: 0.6, width: 4, color: RED, sfx: false });
    const t2 = w(3, 6, 'ball'), y2 = 660;
    K.path(`M1680 ${y2 - 50} L1680 ${y2 + 50} M1780 ${y2 - 50} L1780 ${y2 + 50}`, { t: t2, dur: 0.4, width: 6, sfx: false });
    K.path(`M1780 ${y2 + 50} Q 1810 ${y2 + 80} 1760 ${y2 + 20}`, { t: t2 + 0.3, dur: 0.3, width: 3, sfx: false });
    dot(1730, y2 + 10, 20, t2 + 0.5, INK);
    const t3 = w(3, 7, 'Six'), y3 = 890;
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; dot(1750 + 42 * Math.cos(a), y3 + 42 * Math.sin(a), 19, t3 + k * 0.1, '#F6E7D8', { width: 3 }); }
  });

  // ===== VO04 Part 1: the gap problem [Cinema → Notebook] =====
  FL(K.S[4], c(4, 1), 2);
  K.cine(K.S[4], c(4, 1) - 0.1, () => K.cineTitle(K.S[4] + 0.2, 'The [chemical] synapse', { part: 'Part 1' }));
  F3(c(4, 1), c(4, 2), 1, 14.6, 16);
  K.cine(c(4, 1), c(4, 2) - 0.1, () => {
    lab(120, 250, 'presynaptic terminal', 930, 330, w(4, 1, 'end of the axon'));
    lab(120, 520, 'synaptic cleft ≈ [20–30 nm]', 1150, 640, w(4, 1, 'twenty to thirty'));
    lab(120, 800, 'postsynaptic membrane', 1290, 760, w(4, 1, "can't jump"));
  });
  card(c(4, 2), next(4), 2, 40);
  K.page(c(4, 2), next(4), () => {
    K.heading('Change the message', c(4, 2));
    K.chain(X + 140, 250, [{ label: 'electrical', t: w(4, 2, 'changes the message') }, { label: 'chemical', t: w(4, 2, 'into a chemical'), color: INK },
      { label: 'electrical', t: w(4, 2, 'back again') }], { step: 360, size: 60 });
    K.highlight(X + 420, 335, 170, w(4, 2, 'into a chemical') + 0.4, 14);
    const tA = c(4, 3), yb = 520;
    K.txt(X, 410, 'shout across? too wide ✗', { t: w(4, 3, 'shouting'), size: 50 });
    K.txt(X + 760, 410, '(analogy)', { t: w(4, 3, 'analogy'), size: 44, color: SOFT });
    K.path(`M${X + 120} ${yb} C ${X + 100} ${yb + 120}, ${X + 140} ${yb + 220}, ${X + 120} ${yb + 340}`, { t: tA, dur: 0.5, width: 5, sfx: false });
    K.path(`M${X + 880} ${yb} C ${X + 860} ${yb + 120}, ${X + 900} ${yb + 220}, ${X + 880} ${yb + 340}`, { t: tA + 0.2, dur: 0.5, width: 5, sfx: false });
    [yb + 110, yb + 200, yb + 290].forEach((y, i) => K.path(`M${X + 160} ${y} q 60 -18 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 80 0`, { t: tA + 0.4 + i * 0.15, dur: 0.6, width: 4, color: '#7FB9E6', sfx: false }));
    const bx = X + 500, by = yb + 70, tb = w(4, 3, 'bottle');
    K.path(`M${bx - 50} ${by - 18} L${bx + 30} ${by - 18} Q${bx + 45} ${by - 18} ${bx + 50} ${by - 8} L${bx + 72} ${by - 8} L${bx + 72} ${by + 8} L${bx + 50} ${by + 8} Q${bx + 45} ${by + 18} ${bx + 30} ${by + 18} L${bx - 50} ${by + 18} Z`, { t: tb, dur: 0.5, width: 4, fill: '#CFE8EC', sfx: false });
    K.arrow(X + 150, yb + 40, X + 850, yb + 40, w(4, 3, 'throw it'), { bend: 0.22, dash: '12 12' });
    K.txt(X, 900, 'write → throw → read → act', { t: w(4, 3, 'reads it'), size: 56, font: 'k' });
  });

  // ===== VO05 calcium opens the door [Cinema 3D A 0-6 → Notebook] =====
  F3(K.S[5], c(5, 1), 1, 0, 3.3); F3(c(5, 1), c(5, 2), 1, 3.3, 4.6); F3(c(5, 2), c(5, 3), 1, 4.6, 6.2);
  K.cine(K.S[5], c(5, 3) - 0.1, () => {
    K.txt(120, 100, 'Step 1 · Ca²⁺ opens the door', { t: K.S[5] + 0.2, size: 64, font: 'k' });
    lab(120, 300, 'action potential arrives', 1090, 340, w(5, 0, 'action potential'));
    lab(120, 470, 'voltage-gated Ca²⁺ channels', 1215, 600, w(5, 1, 'voltage-gated'));
    K.txt(160, 555, 'at the active zone', { t: w(5, 1, 'active zones'), size: 48 });
    K.txt(120, 760, 'Ca²⁺ out ≈ [10,000 ×] Ca²⁺ in', { t: w(5, 2, 'ten thousand'), size: 62 });
    wcircle(1340, 700, 210, 140, w(5, 2, 'floods in'));
    K.txt(120, 860, '→ Ca²⁺ floods in', { t: w(5, 2, 'floods in'), size: 62, font: 'k' });
  });
  card3(c(5, 3), next(5), 1, 5);
  K.page(c(5, 3), next(5), () => {
    stk(X, 140, 900, 150, c(5, 3), 'No Ca²⁺, no release', { size: 76, ding: true });
    K.box(X - 30, 400, 1060, 500, c(5, 4) - 0.2, { width: 3, color: SOFT, sfx: false });
    K.txt(X, 420, 'What if…?', { t: c(5, 4), size: 64, font: 'k' });
    K.txt(X, 540, 'Ca²⁺ ↓ outside', { t: w(5, 4, 'lower calcium'), size: 58, font: 'k' });
    K.txt(X + 30, 620, '→ less Ca²⁺ in → fewer vesicles fuse', { t: w(5, 4, 'fewer vesicles'), size: 50 });
    K.txt(X, 720, 'Mg²⁺ ↑ (competes with Ca²⁺)', { t: w(5, 4, 'Raise magnesium'), size: 58, font: 'k' });
    K.txt(X + 30, 800, '→ same: [less release]', { t: w(5, 4, 'same thing'), size: 50 });
  });

  // ===== VO06 the SNARE zipper [Cinema 3D A 5-15 → Notebook → exam tip] =====
  F3(K.S[6], c(6, 3), 1, 5.2, 6.0); const a6 = F3(c(6, 3), c(6, 4), 1, 6.0, 12.4); F3(c(6, 4), c(6, 5), 1, 12.4, 15.2);
  K.cine(K.S[6], c(6, 3) - 0.1, () => {
    K.txt(120, 100, 'Step 2 · the SNARE zip', { t: K.S[6] + 0.2, size: 64, font: 'k' });
    lab(120, 270, 'docked vesicle', 900, 330, w(6, 0, 'already docked'));
    lab(120, 450, 'synaptobrevin = VAMP (vesicle)', 950, 565, w(6, 1, 'synaptobrevin'));
    lab(120, 570, 'syntaxin (membrane)', 895, 640, w(6, 1, 'syntaxin'));
    lab(120, 690, 'SNAP-25 (membrane)', 878, 690, w(6, 1, 'SNAP twenty-five'));
    const tz = w(6, 2, 'zip');
    K.path('M130 880 L330 880 M130 940 L330 940', { t: tz, dur: 0.4, width: 4, sfx: false });
    K.path('M150 880 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 M150 940 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14', { t: tz + 0.3, dur: 0.6, width: 3, sfx: false });
    K.txt(370, 880, 'a zip (analogy)', { t: tz + 0.2, size: 52 });
  });
  K.cine(c(6, 3), c(6, 5) - 0.1, () => {
    lab(120, 250, 'synaptotagmin = Ca²⁺ sensor', 1255, 470, w(6, 3, 'synaptotagmin'));
    wcircle(1280, 470, 90, 80, a6(6.6));
    K.txt(120, 400, 'zip closes → membranes fuse', { t: w(6, 3, 'zip closes'), size: 56 });
    lab(120, 620, 'transmitter into the cleft', 1165, 690, w(6, 4, 'empties'));
    K.txt(120, 820, '= [exocytosis]', { t: w(6, 4, 'exocytosis'), size: 80, font: 'k' });
  });
  card3(c(6, 5), c(6, 6), 1, 9);
  K.page(c(6, 5), c(6, 6) - 0.1, () => {
    K.heading('Memory trick', c(6, 5));
    K.txt(X, 270, '[V] for vesicle → VAMP', { t: w(6, 5, 'V for'), size: 66, font: 'k' });
    K.txt(X, 390, '[S] for surface → syntaxin, SNAP-25', { t: w(6, 5, 'S for'), size: 56, font: 'k' });
    const tv = w(6, 5, 'V for') + 0.3, my = 860;
    K.path(ell(X + 300, 640, 80, 80), { t: tv, dur: 0.5, width: 5, fill: '#FFFDF7', sfx: false });
    K.txt(X + 300, 600, 'V', { t: tv + 0.3, size: 70, font: 'k', align: 'center' });
    K.path(`M${X + 300} 720 q 14 20 0 40 q -14 20 0 40 q 14 20 0 40`, { t: tv + 0.5, dur: 0.5, width: 6, color: RED, sfx: false });
    const ts = w(6, 5, 'S for') + 0.3;
    K.path(`M${X} ${my} L${X + 800} ${my - 3} M${X} ${my + 26} L${X + 800} ${my + 23}`, { t: ts, dur: 0.5, width: 5, sfx: false });
    K.path(`M${X + 360} ${my} q -14 -20 0 -40 q 14 -20 0 -40 M${X + 400} ${my} q 14 -20 0 -40 q -14 -20 0 -40`, { t: ts + 0.4, dur: 0.5, width: 6, color: '#4F7FC0', sfx: false });
    K.txt(X + 460, 760, 'S', { t: ts + 0.3, size: 70, font: 'k' });
    K.txt(X + 560, 640, 'zip = SNARE complex', { t: ts + 0.6, size: 46, color: SOFT });
  });
  K.tipPage(c(6, 6), next(6), { title: 'EXAM TIP', h: 560, lines: [
    ['Ca²⁺ entry (voltage-gated', c(6, 6), { size: 52 }], ['Ca²⁺ channels) → vesicle fusion', w(6, 6, 'triggers vesicle'), { size: 52 }],
    ['via the [SNARE] complex', w(6, 6, 'SNARE complex'), { size: 52 }], ['Ca²⁺ sensor = [synaptotagmin]', w(6, 6, 'synaptotagmin'), { size: 52 }]] });

  // ===== VO07 Case file: the scissors [Cinema 3D A toxin → Case file] =====
  F3(K.S[7], c(7, 1), 1, 16, 19.3); F3(c(7, 1), c(7, 2), 1, 19.3, 24);
  K.cine(K.S[7], c(7, 2) - 0.1, () => {
    K.txt(120, 100, 'Back to tetanus', { t: K.S[7] + 0.2, size: 64, font: 'k' });
    lab(120, 280, 'toxin = molecular scissors', 930, 520, w(7, 0, 'scissors'));
    lab(120, 420, 'cuts [synaptobrevin]', 1000, 575, w(7, 0, 'cuts synaptobrevin'));
    K.txt(120, 600, 'no synaptobrevin → no zip', { t: w(7, 1, 'No synaptobrevin'), size: 56 });
    K.txt(120, 690, 'vesicle stuck: never fuses', { t: w(7, 1, 'never fuse'), size: 56 });
    wcircle(1340, 700, 200, 130, w(7, 1, 'sits at'));
    K.txt(120, 860, '(Ca²⁺ still gets in)', { t: w(7, 1, 'sits at') + 0.3, size: 50 });
  });
  K.casePage(c(7, 2), c(7, 4) - 0.1, () => {
    K.caseCard(120, 110, 760, 520, { title: 'Tetanus', t: c(7, 2), lines: [
      ['not at the muscle', w(7, 2, 'not at the muscle')], ['travels up to the spinal cord', w(7, 2, 'travels up')], ['silences inhibitory neurons', w(7, 2, 'inhibitory neurons')],
      ['rigid · lockjaw · spasms', w(7, 3, 'Rigid'), { color: RED }]] });
    K.chain(1000, 130, [{ label: 'toxin → spinal inhibitory neuron', t: w(7, 2, 'spinal cord') }, { label: 'synaptobrevin cut', t: w(7, 2, 'inhibitory neurons') + 0.6 },
      { label: 'no glycine / GABA', t: w(7, 2, 'glycine') }, { label: 'motor neuron disinhibited', t: w(7, 3, 'lose their brakes') },
      { label: 'spastic paralysis', t: w(7, 3, 'Rigid'), color: RED }], { dir: 'v', step: 165, size: 50 });
  });
  K.casePage(c(7, 4), next(7), () => {
    K.caseCard(120, 110, 760, 460, { title: 'Botulinum', t: c(7, 4), lines: [
      ['SNAREs cut at ACh terminals', w(7, 4, 'cuts SNAREs')], ['→ no ACh at the muscle', w(7, 4, 'including the ones')], ['→ flaccid paralysis', w(7, 4, 'floppy'), { color: RED }]] });
    K.txt(140, 640, '(more next video)', { t: w(7, 4, 'More on that'), size: 48, color: SOFT });
    K.txt(1000, 150, '(analogy)', { t: w(7, 5, 'analogy'), size: 46, color: SOFT });
    K.txt(1000, 250, 'Tetanus cuts the', { t: w(7, 5, 'Tetanus cuts'), size: 64, font: 'k' });
    K.txt(1040, 340, '[brakes] → rigid', { t: w(7, 5, 'brakes'), size: 72, font: 'k' });
    K.txt(1000, 520, 'Botulinum cuts the', { t: w(7, 5, 'Botulinum cuts'), size: 64, font: 'k' });
    K.txt(1040, 610, '[accelerator] → floppy', { t: w(7, 5, 'accelerator'), size: 72, font: 'k' });
  });

  // ===== VO08 two kinds of receptor [Cinema Flow 03 → 3D B → Notebook → exam tip] =====
  FL(K.S[8], c(8, 1), 3);
  K.cine(K.S[8], c(8, 1) - 0.1, () => {
    K.txt(120, 100, 'Step 3 · two kinds of receptor', { t: K.S[8] + 0.2, size: 64, font: 'k' });
    K.txt(120, 820, 'crosses by diffusion → binds receptors', { t: w(8, 0, 'diffusion'), size: 56 });
  });
  F3(c(8, 1), c(8, 2), 2, 0, 5.4); const b8 = F3(c(8, 2), c(8, 3), 2, 5.4, 14);
  K.cine(c(8, 1), c(8, 3) - 0.1, () => {
    lab(120, 300, 'Ionotropic', 440, 300, w(8, 1, 'Ionotropic'), { size: 64, font: 'k' });
    K.txt(120, 390, 'it IS the channel', { t: w(8, 1, 'are the channel'), size: 50 });
    lab(120, 560, 'Na⁺ flows in', 520, 690, w(8, 1, 'ions flow'));
    chip(400, 34, '≈ 1 ms', w(8, 1, 'millisecond'), { size: 56 });
    K.txt(120, 900, 'e.g. nicotinic ACh receptor', { t: w(8, 1, 'Nicotinic'), size: 48 });
    chip(820, 130, 'Metabotropic', w(8, 2, 'Metabotropic'), { size: 56, to: [1060, 300] });
    chip(900, 880, 'G protein switches on', w(8, 2, 'G protein switches'), { to: [1040, 740] });
    chip(1300, 760, 'Gβγ', b8(6.2), { to: [1330, 690] });
    chip(1460, 150, 'separate K⁺ channel', w(8, 2, 'separate channel'), { to: [1610, 330] });
    chip(1210, 34, 'tens–hundreds of ms', w(8, 2, 'tens to hundreds'), { size: 56 });
  });
  card3(c(8, 3), c(8, 5), 2, 9);
  K.page(c(8, 3), c(8, 4) - 0.1, () => {
    K.compare(X, 130, { title: 'Ionotropic', t: c(8, 3), items: [['IS the channel', w(8, 3, 'Ion channel')], ['fast, brief · ≈ 1 ms', w(8, 3, 'fastest')], ['nicotinic · GABA-A · AMPA', w(8, 3, 'fastest') + 0.5]] },
      { title: 'Metabotropic', t: c(8, 3) + 0.6, items: [['via a G protein', w(8, 3, 'G protein next')], ['slow, long · 10s–100s ms', w(8, 3, 'G protein next') + 0.4], ['muscarinic · GABA-B', w(8, 3, 'G protein next') + 0.8]] },
      { w: 470, size: 44, gap: 72, titleSize: 60 });
    stk(X, 660, 1000, 210, w(8, 3, 'I Get Kinda Nervous'), 'I Get Kinda Nervous\nion channel · G protein · kinase · nuclear', { size: 46, gap: 64 });
  });
  K.page(c(8, 4), c(8, 5) - 0.1, () => {
    K.heading('Memory trick', c(8, 4));
    K.txt(X, 290, '[I]onotropic:', { t: w(8, 4, 'Ionotropic'), size: 70, font: 'k' });
    K.txt(X + 60, 390, 'it [IS] the channel', { t: w(8, 4, 'IS the channel'), size: 66, font: 'k' });
    K.txt(X, 560, '[M]etabotropic:', { t: w(8, 4, 'Metabotropic'), size: 70, font: 'k' });
    K.txt(X + 60, 660, 'sends a [M]essage', { t: w(8, 4, 'Message'), size: 66, font: 'k' });
  });
  K.tipPage(c(8, 5), next(8), { title: 'EXAM TIP', h: 560, lines: [
    ['Ionotropic = ligand-gated', c(8, 5), { size: 52 }], ['ion channels → fast, brief', w(8, 5, 'fast, brief'), { size: 52 }],
    ['Metabotropic = via G proteins', w(8, 5, 'Metabotropic receptors act'), { size: 52 }], ['→ slower, longer-lasting', w(8, 5, 'slower'), { size: 52 }]] });

  // ===== VO09 switching it off [Cinema Flow 05 → Notebook DUE] =====
  FL(K.S[9], c(9, 1), 5);
  K.cine(K.S[9], c(9, 1) - 0.1, () => {
    K.txt(120, 100, 'Step 4 · switch it off', { t: K.S[9] + 0.2, size: 64, font: 'k' });
    K.txt(120, 760, 'or the next message gets lost', { t: w(9, 0, 'next message'), size: 56 });
    K.txt(120, 860, 'three ways', { t: w(9, 0, 'Three ways'), size: 70, font: 'k' });
  });
  card(c(9, 1), next(9), 5, 30);
  K.page(c(9, 1), c(9, 5) - 0.1, () => {
    K.heading('Three ways out', c(9, 1));
    const cx = X + 280, g = syn(cx, 220, c(9, 1) + 0.3, { s: 0.85 }), cy = (g.b + g.p) / 2;
    [[-60, 3], [20, -4], [90, 2]].forEach(([dx, dy], i) => dot(cx + dx, cy + dy, 7, w(9, 1, 'Diffusion') - 0.4 + i * 0.1, '#5FB8B0', { width: 2 }));
    const tD = w(9, 1, 'drifts'), tU = w(9, 2, 'pumps it back'), tE = w(9, 3, 'splits');
    K.arrow(cx + 120, cy, cx + 330, cy - 6, tD, { bend: -0.1 }); K.txt(cx + 345, cy - 40, 'D', { t: tD + 0.3, size: 64, font: 'k' });
    K.arrow(cx - 120, cy - 4, cx - 120, g.b - 120, tU, { bend: 0.25, width: 6 }); K.txt(cx - 200, g.b - 190, 'U', { t: tU + 0.3, size: 64, font: 'k' });
    const sx = cx + 10, sy = cy + 2;
    K.path(`${ell(sx - 22, sy - 12, 10, 10)} ${ell(sx - 22, sy + 14, 10, 10)} M${sx - 14} ${sy - 6} L${sx + 30} ${sy + 10} M${sx - 14} ${sy + 8} L${sx + 30} ${sy - 8}`, { t: tE, dur: 0.5, width: 4, sfx: false });
    K.txt(cx + 40, g.p + 20, 'E', { t: tE + 0.3, size: 64, font: 'k' });
    K.txt(X, 690, '[D]iffusion → drifts out of the cleft', { t: w(9, 1, 'Diffusion'), size: 50 });
    K.txt(X, 770, '[U]ptake → back into the terminal · NE, DA, 5-HT', { t: w(9, 2, 'Uptake'), size: 50 });
    K.txt(X, 850, '[E]nzymes → AChE splits ACh in ms', { t: w(9, 3, 'Enzymes'), size: 50 });
    K.txt(X + 720, 250, 'DUE', { t: w(9, 4, 'DUE'), size: 140, font: 'k' });
    K.txt(X + 730, 420, 'to end', { t: w(9, 4, 'DUE') + 0.4, size: 60, font: 'k' });
    K.highlight(X + 720, 400, 270, w(9, 4, 'DUE') + 0.6, 16);
  });
  K.page(c(9, 5), next(9), () => {
    K.heading('Now use it', c(9, 5));
    K.box(X - 20, 260, 1040, 240, w(9, 5, 'Block serotonin') - 0.2, { width: 4, sfx: false });
    K.txt(X + 20, 290, 'block 5-HT uptake (SSRI)', { t: w(9, 5, 'Block serotonin'), size: 60, font: 'k' });
    K.txt(X + 20, 400, '→ 5-HT stays in the cleft longer', { t: w(9, 5, 'stays in the cleft'), size: 54 });
    K.box(X - 20, 580, 1040, 240, w(9, 5, 'Block acetylcholinesterase') - 0.2, { width: 4, sfx: false });
    K.txt(X + 20, 610, 'block AChE', { t: w(9, 5, 'Block acetylcholinesterase'), size: 60, font: 'k' });
    K.txt(X + 20, 720, '→ ACh builds up (next video)', { t: w(9, 5, 'builds up'), size: 54 });
  });

  // ===== VO10 electrical synapses [Notebook table] =====
  card(K.S[10], next(10), 2, 60);
  K.page(K.S[10], next(10), () => {
    K.heading('Electrical vs chemical', c(10, 0));
    K.table(X - 40, 240, [{ cells: ['', 'Electrical', 'Chemical'], t: w(10, 1, 'electrical synapse') },
      { cells: ['link', 'gap junction', 'cleft + transmitter'], t: w(10, 0, 'gap junctions') },
      { cells: ['gap', '≈ 2–4 nm', '≈ 20–30 nm'], t: w(10, 1, 'two to four') },
      { cells: ['delay', '≈ none', '≥ 0.5 ms'], t: w(10, 2, 'almost no delay') },
      { cells: ['direction', 'usually two-way', 'one-way'], t: w(10, 2, 'both ways') },
      { cells: ['signal', 'fixed · no amplifying', 'excite / inhibit · amplify'], t: w(10, 2, "can't amplify") },
      { cells: ['where', 'heart · smooth muscle', 'most CNS · NMJ'], t: w(10, 3, 'Heart muscle') }], { cols: [230, 400, 440], rowH: 92, size: 44 });
    K.txt(X, 945, 'chemical = slower but [flexible]', { t: w(10, 4, 'flexible'), size: 56, font: 'k' });
  });

  // ===== VO11 exam trap 1 [Notebook] =====
  card3(K.S[11], next(11), 1, 24, 0.25);
  K.trap({ t0: K.S[11], t1: next(11), wrong: 'Na⁺ entry triggers release', wrongT: w(11, 0, 'sodium entry'), right: ['Ca²⁺ entry triggers release', '(Na⁺ only brings the AP in)'], rightT: w(11, 1, 'calcium is the trigger'),
    why: [['block Ca²⁺ channels: AP arrives, nothing released', w(11, 1, 'Block the calcium')]] });

  // ===== VO12 checkpoint 1 =====
  card3(K.S[12], next(12), 1, 20);
  K.mcq({ v: 12, t0: K.S[12], t1: next(12), title: 'Checkpoint 1', q: ['A toxin cleaves SNAP-25 in a nerve', 'terminal. What is the direct effect?'], qT: c(12, 1),
    opts: [['A', 'Ca²⁺ can no longer enter'], ['B', "vesicles can't fuse → no release"], ['C', 'postsynaptic receptors blocked'], ['D', 'transmitter not broken down']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(12, 1, s)), answer: 1,
    why: [['SNAP-25 = surface SNARE: Ca²⁺ gets in, no fusion', w(12, 3, 'surface SNARE')]],
    extra: y => stk(X, y + 70, 720, 110, w(12, 3, 'zip'), 'V for vesicle · S for surface', { size: 50 }) });

  // ===== VO13 Part 2: up or down [Notebook, the live graph starts] =====
  K.partTitle(K.S[13], c(13, 1) - 0.1, 2, 'EPSPs & IPSPs', 'up or down?', c(13, 0) + 0.8);
  card(K.S[13], c(13, 1), 4);
  K.theoOut(c(13, 1) - 0.3, c(14, 4));
  const G1 = mkG(270, 1120, 240, 820, 0, 60, -80, -45);
  K.page(c(13, 1), next(13), () => {
    K.heading('Closer to firing, or further?', c(13, 1), { x: 130, y: 50, size: 64 });
    liveGraph(G1, { ax: w(13, 2, 'Voltage up'), rest: w(13, 2, 'minus seventy'), th: w(13, 2, 'fifty-five'), epsp: w(13, 3, 'depolarises'), ipsp: w(13, 4, 'moves down') });
    K.txt(G1.X(8), G1.Y(-64) - 70, 'glutamate', { t: w(13, 3, 'glutamate'), size: 42, color: SOFT });
    K.txt(G1.X(30), G1.Y(-74) + 20, 'GABA, glycine', { t: w(13, 4, 'GABA'), size: 42, color: SOFT });
    K.txt(X2, 250, 'EPSP', { t: w(13, 3, 'excitatory postsynaptic'), size: 72, font: 'k' });
    K.txt(X2, 350, 'Na⁺ in → depolarise', { t: w(13, 3, 'sodium'), size: 52 });
    K.txt(X2, 420, '(toward threshold)', { t: w(13, 3, 'depolarises'), size: 44, color: SOFT });
    K.txt(X2, 580, 'IPSP', { t: w(13, 4, "That's an IPSP"), size: 72, font: 'k' });
    K.txt(X2, 680, 'Cl⁻ in or K⁺ out', { t: w(13, 4, 'Chloride in'), size: 52 });
    K.txt(X2, 750, '→ hyperpolarise', { t: w(13, 4, 'moves down'), size: 52 });
    K.txt(X2, 820, '(away from threshold)', { t: w(13, 4, 'away from threshold'), size: 44, color: SOFT });
  });

  // ===== VO14 graded, small and slow [Notebook, same graph] =====
  K.page(K.S[14], c(14, 4) - 0.1, () => {
    const t0 = K.S[14] + 0.1;
    K.heading('Graded, small and slow', t0, { x: 130, y: 50, size: 64 });
    liveGraph(G1, { ax: t0, rest: t0, th: t0, epsp: t0 + 0.2, ipsp: t0 + 0.4 });
    const tb = w(14, 2, 'fifteen milliseconds'), yb = G1.Y(-70) + 50;
    K.path(`M${G1.X(6)} ${yb - 14} L${G1.X(6)} ${yb} L${G1.X(21)} ${yb} L${G1.X(21)} ${yb - 14}`, { t: tb, dur: 0.5, width: 5, sfx: false });
    K.txt((G1.X(6) + G1.X(21)) / 2, yb + 14, '≈ 15 ms', { t: tb + 0.3, size: 52, font: 'k', align: 'center' });
    const ts = w(14, 3, 'land before');
    K.path(trace(G1, [[6, 5], [11, 5]], 11, 30), { t: ts, dur: 0.8, width: 5, color: RED, dash: '12 10', sfx: false });
    K.txt(G1.X(16), G1.Y(-61) - 80, 'lands on the tail → adds up', { t: ts + 0.4, size: 44, color: RED });
    K.txt(X2, 220, 'graded potentials', { t: w(14, 1, 'graded potentials'), size: 56, font: 'k' });
    stk(X2, 310, 600, 200, w(14, 1, 'FADS'), 'FADS\nfade · add · depend · short', { size: 46, gap: 80 });
    K.txt(X2, 600, 'one EPSP: often < 1 mV', { t: w(14, 2, 'under a millivolt'), size: 52 });
    K.txt(X2, 670, '(drawn bigger here)', { t: w(14, 2, 'under a millivolt') + 0.4, size: 42, color: SOFT });
    const tk = w(14, 2, 'one-millisecond spike');
    K.path(`M${X2} 820 L${X2 + 40} 820 L${X2 + 50} 740 L${X2 + 60} 830 L${X2 + 100} 820`, { t: tk, dur: 0.5, width: 5, sfx: false });
    K.txt(X2 + 130, 770, 'spike ≈ 1 ms', { t: tk + 0.2, size: 52 });
    K.txt(X2, 900, 'the key to what comes next', { t: w(14, 3, 'key to everything'), size: 46, color: SOFT });
  });
  K.tipPage(c(14, 4), next(14), { title: 'EXAM TIP', h: 560, lines: [
    ['EPSP = local depolarisation', c(14, 4), { size: 54 }], ['(usually Na⁺ in)', w(14, 4, 'sodium entry'), { size: 48, indent: 40 }],
    ['IPSP = local hyperpolarisation', w(14, 4, 'An IPSP'), { size: 54 }], ['(Cl⁻ in or K⁺ out)', w(14, 4, 'chloride entry'), { size: 48, indent: 40 }]] });

  // ===== VO15 summation at the hillock [Cinema Flow 04 → 3D C → bathtub → 3D C distal] =====
  FL(K.S[15], c(15, 1), 4);
  K.cine(K.S[15], c(15, 1) - 0.1, () => {
    K.cineTitle(K.S[15] + 0.2, 'Adding it all [up]', { part: 'Summation' });
    K.txt(120, 640, 'one place: the [axon hillock]', { t: w(15, 0, 'axon hillock'), size: 60 });
  });
  F3(c(15, 1), c(15, 2), 3, 0, 0.45);
  K.cine(c(15, 1), c(15, 2) - 0.1, () => {
    lab(120, 700, 'axon hillock = [trigger zone]', 1290, 640, w(15, 1, 'Why there'));
    K.txt(120, 820, 'most voltage-gated Na⁺ channels', { t: w(15, 1, 'most voltage-gated'), size: 52 });
    K.txt(120, 900, '→ easiest threshold to reach', { t: w(15, 1, 'easiest to reach'), size: 52 });
    chip(1460, 250, 'hillock meter', w(15, 1, 'trigger zone'), { to: [1395, 300] });
    chip(1460, 400, 'threshold', w(15, 1, 'trigger zone') + 0.5, { to: [1400, 418] });
  });
  F3(c(15, 2), c(15, 3), 3, 4, 9); const at15 = F3(c(15, 3), c(15, 4), 3, 9, 14);
  K.cine(c(15, 2), c(15, 4) - 0.1, () => {
    lab(120, 250, 'temporal: one input, fast', 1140, 395, w(15, 2, 'Temporal'));
    K.txt(120, 340, 'each EPSP lands on the last', { t: w(15, 2, 'tail'), size: 50 });
    lab(120, 520, 'spatial: many inputs at once', 1120, 470, w(15, 3, 'Spatial'));
    lab(120, 700, 'over threshold → [AP]', 1360, 575, at15(10.2));
  });
  card(c(15, 4), c(15, 5), 4, 40);
  K.page(c(15, 4), c(15, 5) - 0.1, () => {
    K.heading('A bathtub', c(15, 4)); K.txt(X + 430, 130, '(analogy)', { t: w(15, 4, 'analogy'), size: 46, color: SOFT });
    const tb = c(15, 4) + 0.4, L = X + 150, R = X + 750, top = 440, bot = 860;
    K.path(`M${L + 40} 640 L${R - 18} 640 L${R - 40} ${bot - 30} Q${R - 50} ${bot} ${R - 90} ${bot} L${L + 90} ${bot} Q${L + 50} ${bot} ${L + 40} ${bot - 30} Z`, { t: tb + 0.3, dur: 0.6, width: 1, color: BLUE, fill: BLUE, sfx: false });
    K.path(`M${L} ${top} L${L + 40} ${bot - 30} Q${L + 50} ${bot} ${L + 90} ${bot} L${R - 90} ${bot} Q${R - 50} ${bot} ${R - 40} ${bot - 30} L${R} ${top}`, { t: tb, dur: 0.8, width: 7 });
    K.path(`M${L - 30} ${top} L${R + 30} ${top - 3}`, { t: w(15, 4, 'rim'), dur: 0.5, width: 12, color: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.txt(R + 50, top - 40, 'rim = threshold', { t: w(15, 4, 'rim'), size: 52 });
    const tt = w(15, 4, 'taps pouring');
    K.path(`M${L - 20} 290 L${L + 160} 290 L${L + 160} 330`, { t: tt, dur: 0.5, width: 9, sfx: false });
    K.path(`M${L + 160} 350 l0 40 M${L + 150} 410 l0 30 M${L + 170} 430 l0 40`, { t: tt + 0.3, dur: 0.4, width: 4, color: '#4F9FC0', sfx: false });
    K.txt(L + 200, 270, 'taps = EPSPs', { t: tt + 0.2, size: 52 });
    const td = w(15, 4, 'drain');
    K.path(ell(X + 450, bot - 8, 26, 9), { t: td, dur: 0.3, width: 5, fill: INK, instantFill: true, sfx: false });
    K.arrow(X + 450, bot + 10, X + 450, bot + 90, td + 0.2, { bend: 0 });
    K.txt(X + 500, bot + 20, 'drain = IPSPs', { t: td + 0.2, size: 52 });
    K.txt(R + 50, 540, 'overflows', { t: w(15, 4, 'overflows'), size: 52, font: 'k' }); K.txt(R + 50, 610, '= it fires', { t: w(15, 4, 'overflows') + 0.3, size: 52, font: 'k' });
  });
  F3(c(15, 5), next(15), 3, 0, 4.3);
  K.cine(c(15, 5), next(15), () => {
    lab(120, 260, 'far dendrite', 715, 275, w(15, 5, 'far dendrite'));
    K.txt(120, 380, 'fades before it arrives', { t: w(15, 5, 'fades'), size: 56 });
    K.txt(120, 470, '→ meter barely moves', { t: w(15, 5, 'fades') + 1, size: 52 });
    K.txt(120, 860, 'location [matters]', { t: w(15, 5, 'location matters'), size: 84, font: 'k' });
  });

  // ===== VO16 worked example: does it fire? [Notebook, the graph as stacked steps] =====
  K.theoOut(K.S[16] - 0.3, next(16));
  K.page(K.S[16], next(16), () => {
    const G = mkG(200, 920, 230, 860, 0, 1, -76, -46), t0 = K.S[16] + 0.1, XS = 1010;
    K.heading('Worked example: does it fire?', t0, { x: 130, y: 40, size: 64 });
    axes(G, t0 + 0.3, { labels: false }); K.txt(G.x0 - 10, G.yTop - 80, 'mV', { t: t0 + 0.6, size: 40, color: SOFT, silent: true, align: 'right' });
    restLine(G, w(16, 0, 'minus seventy')); thLine(G, w(16, 0, 'minus fifty-five'));
    [-65, -60].forEach(v => K.txt(G.x0 - 14, G.Y(v) - 22, String(v).replace('-', '−'), { t: w(16, 0, 'fifteen millivolts'), size: 36, color: SOFT, align: 'right', silent: true }));
    // one column per step: rest → each input (+5 / −4) → spike if it reaches −55, else back to rest
    const col = (k, deltas, t) => { const x0 = 250 + k * 135; let v = -70, x = x0, d = `M${x0 - 30} ${G.Y(-70)} L${x} ${G.Y(-70)}`;
      deltas.forEach(dv => { v += dv; d += ` L${x + 8} ${G.Y(v)} L${x + 26} ${G.Y(v)}`; x += 26; });
      if (v >= -55) d += ` L${x + 6} 175 L${x + 14} ${G.Y(-74)} L${x + 34} ${G.Y(-70)}`; else d += ` L${x + 34} ${G.Y(-70)}`;
      K.path(d, { t, dur: 0.4 + deltas.length * 0.25, width: 6, color: v >= -55 ? INK : INK, sfx: false });
      K.txt(x0 + 10, G.yBot + 14, String(k + 1), { t, size: 40, color: SOFT, silent: true });
      if (v >= -55) K.txt(x + 18, 120, 'AP', { t: t + 0.6, size: 40, font: 'k', align: 'center' }); };
    K.box(XS - 20, 205, 870, 80, w(16, 0, 'fifteen millivolts') - 0.2, { width: 3, color: SOFT, sfx: false });
    K.txt(XS, 215, 'need −55 − (−70) = [15 mV]', { t: w(16, 0, 'fifteen millivolts'), size: 50 });
    K.txt(XS, 310, '1 EPSP = +5 mV (illustrative)', { t: w(16, 1, 'five millivolts'), size: 48, color: SOFT });
    const st = (n, y, s, t) => { K.txt(XS, y, n + '.', { t, size: 50, font: 'k', color: SOFT }); K.txt(XS + 50, y, s, { t, size: 50 }); };
    col(0, [5], w(16, 2, 'fires once')); st(1, 410, 'A once → −65 · no spike', w(16, 2, 'Minus sixty-five'));
    col(1, [5, 5, 5], w(16, 3, 'Five, ten')); st(2, 510, 'A ×3, fast → −55 · fires', w(16, 3, 'It fires')); K.txt(XS + 600, 516, '(temporal)', { t: w(16, 3, 'temporal'), size: 44, color: SOFT });
    col(2, [15], w(16, 4, 'fire together')); st(3, 610, 'A + B + C at once → fires', w(16, 4, 'It fires')); K.txt(XS + 600, 616, '(spatial)', { t: w(16, 4, 'spatial'), size: 44, color: SOFT });
    col(3, [15, -4], w(16, 5, 'plus one inhibitory')); st(4, 710, '+ IPSP (−4) → −59 · no spike', w(16, 5, 'Minus fifty-nine'));
    col(4, [15, -4, 5], w(16, 6, 'one more EPSP')); st(5, 810, '+ one more EPSP → fires', w(16, 6, 'one more EPSP'));
    K.txt(XS, 920, 'one IPSP vetoed [three EPSPs]', { t: w(16, 6, 'vetoed'), size: 56, font: 'k' });
    K.txt(130, 975, 'illustrative values: a real EPSP is often < 1 mV, so dozens of inputs must cooperate', { t: w(16, 1, 'Real ones'), size: 38, color: SOFT });
  });

  // ===== VO17 presynaptic inhibition [Notebook → Cinema 3D C 20-32 → Notebook] =====
  card3(K.S[17], c(17, 2), 3, 15);
  K.page(K.S[17], c(17, 2) - 0.1, () => {
    K.heading('Postsynaptic inhibition', c(17, 0));
    K.txt(X, 220, 'a viva favourite', { t: w(17, 0, 'favourite'), size: 46, color: SOFT });
    const sx = X + 230, sy = 580, t1 = c(17, 1);
    K.path(ell(sx, sy, 130, 120), { t: t1, dur: 0.6, width: 6, fill: '#F6E7D8' });
    K.path(`M${sx} ${sy + 120} L${sx} 930`, { t: t1 + 0.3, dur: 0.4, width: 8, sfx: false });
    [[X - 10, 420, sx - 110, 500], [X - 30, 590, sx - 135, 590], [X - 10, 760, sx - 110, 680]].forEach(([x1, y1, x2, y2], i) => K.arrow(x1, y1, x2, y2, t1 + 0.3 + i * 0.15, { bend: 0, sfx: false }));
    const ti = w(17, 1, 'IPSP on the neuron');
    dot(sx + 20, sy - 150, 26, ti, INK); K.txt(sx + 6, sy - 176, '−', { t: ti + 0.2, size: 52, font: 'k', color: PAPER, silent: true });
    K.txt(X + 420, 400, 'IPSP on the cell itself', { t: ti, size: 54 });
    K.txt(X + 420, 500, '→ damps [every] input', { t: w(17, 1, 'dampens every'), size: 54 });
    K.txt(X + 420, 600, '(the whole cell is quieter)', { t: w(17, 1, 'dampens every') + 0.6, size: 44, color: SOFT });
  });
  const at17 = F3(c(17, 2), c(17, 3), 3, 20, 24.3); F3(c(17, 3), c(17, 4), 3, 24.3, 32);
  K.cine(c(17, 2), c(17, 4) - 0.1, () => {
    K.txt(120, 100, 'Presynaptic inhibition', { t: c(17, 2) + 0.2, size: 64, font: 'k' });
    lab(120, 250, 'axon-to-axon synapse', 1150, 680, Math.max(w(17, 2, 'axon-to-axon') - 0.4, at17(23)));
    K.txt(160, 340, 'on ONE excitatory terminal', { t: w(17, 2, 'axon terminal of one'), size: 48 });
    K.chain(120, 470, [{ label: 'GABA → Cl⁻ channels in the terminal', t: w(17, 3, 'releases GABA') }, { label: 'smaller AP arrives', t: w(17, 3, 'smaller') },
      { label: 'less Ca²⁺ in', t: w(17, 3, 'less calcium') }, { label: 'less transmitter out', t: w(17, 3, 'less transmitter') }], { dir: 'v', step: 105, size: 46 });
    wcircle(1160, 690, 80, 70, w(17, 3, 'smaller'));
    chip(1270, 820, 'this input dimmed · others bright', w(17, 3, 'smaller') + 0.4, { size: 44, to: [1190, 720] });
  });
  card3(c(17, 4), next(17), 3, 26);
  K.page(c(17, 4), next(17), () => {
    K.compare(X, 110, { title: 'Postsynaptic', t: c(17, 4), items: [['IPSP on the cell', c(17, 4) + 0.4], ['every input damped', c(17, 4) + 0.8]] },
      { title: 'Presynaptic', t: c(17, 4) + 0.3, items: [['on ONE terminal', c(17, 4) + 0.6], ['one input damped', c(17, 4) + 1.0]] }, { w: 470, size: 48, gap: 72, titleSize: 60 });
    const s = K.sticky(X - 20, 520, 1040, 420, w(17, 4, 'presynaptic inhibition reduces'), { title: 'In your exam', ding: true });
    [['less release from ONE terminal', w(17, 4, 'reduces transmitter')], ['axo-axonic synapse, usually GABA', w(17, 4, 'axo-axonic')], ["postsynaptic excitability unchanged", w(17, 4, 'without changing')]]
      .forEach(([str, t], i) => K.txt(s.x, s.y + i * 80, str, { t, size: 52, font: 'k', silent: true }));
  });

  // ===== VO18 exam trap 2 [Notebook, mini graph on the left] =====
  K.theoOut(K.S[18] - 0.3, next(18));
  K.page(K.S[18], next(18), () => {
    const G = mkG(200, 680, 420, 800, 0, 30, -76, -58), t1 = w(18, 1, 'close to the resting');
    K.txt(160, 250, 'E_Cl ≈ resting potential', { t: t1, size: 50, font: 'k' });
    axes(G, t1 + 0.3, { labels: false }); restLine(G, t1 + 0.5, { size: 40 });
    const te = w(18, 1, 'any EPSP');
    K.path(trace(G, [[4, 6]], 0, 30), { t: te, dur: 0.9, width: 5, color: SOFT, dash: '12 10', sfx: false });
    K.txt(G.X(9), G.Y(-64) - 60, 'EPSP alone', { t: te + 0.3, size: 44, color: SOFT });
    const tc = w(18, 1, 'cancelled out');
    K.path(trace(G, [[4, 0.8]], 0, 30), { t: tc, dur: 0.9, width: 8, sfx: false });
    K.txt(170, 830, 'EPSP + open Cl⁻ channels', { t: tc + 0.3, size: 44 });
    K.txt(170, 890, '→ stays ≈ −70', { t: tc + 0.6, size: 44 });
  });
  K.trap({ t0: K.S[18], t1: next(18), wrong: 'IPSP = always hyperpolarises', wrongT: w(18, 0, 'always makes'), right: ['IPSP = keeps the membrane', 'AWAY from threshold'], rightT: w(18, 2, 'What makes it'),
    why: [['can be a clamp near rest, not a dip', w(18, 2, 'holding it below')]] });

  // ===== VO19 checkpoint 2 [mcq + the graph on the left] =====
  K.theoOut(K.S[19] - 0.3, next(19));
  K.mcq({ v: 19, t0: K.S[19], t1: next(19), title: 'Checkpoint 2', q: ['One EPSP → −65 mV. 2 ms later,', 'an identical one, same synapse.'], qT: c(19, 1),
    opts: [['A', 'spatial summation'], ['B', 'temporal summation'], ['C', 'presynaptic inhibition'], ['D', 'none: the neuron is refractory']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(19, 1, s)), answer: 1,
    why: [['same synapse, fast: lands on the first (≈ 15 ms)', w(19, 3, 'Same synapse')], ['D: graded potentials have no refractory period', w(19, 3, 'D is a trap')]] });
  K.page(K.S[19], next(19), () => {
    const G = mkG(200, 680, 380, 800, 0, 30, -72, -56), t = c(19, 1);
    axes(G, t, { labels: false }); restLine(G, t + 0.2, { size: 40 });
    K.path(`M${G.x0} ${G.Y(-65)} L${G.x1} ${G.Y(-65)}`, { t: w(19, 1, 'minus sixty-five'), dur: 0.4, width: 3, color: SOFT, dash: '6 8' });
    K.txt(G.x0 - 14, G.Y(-65) - 22, '−65', { t: w(19, 1, 'minus sixty-five'), size: 40, align: 'right' });
    K.path(trace(G, [[3, 5], [5, 5]], 0, 30), { t: w(19, 1, 'second, identical'), dur: 1, width: 7, sfx: false });
    K.txt(200, 300, 'one input, twice', { t: w(19, 1, 'same synapse'), size: 48 });
    const p = K.pause(19); K.txt(170, 850, 'same place, fast = [temporal]', { t: p.t1 + 0.4, size: 48, font: 'k' });
  });

  // ===== VO20 Part 3: why it only goes one way [Notebook] =====
  K.partTitle(K.S[20], c(20, 1) - 0.1, 3, 'Properties\nof synapses', 'one-way · delay · fatigue · pH', c(20, 0) + 0.8);
  card(K.S[20], next(20), 2, 90);
  K.page(c(20, 1), next(20), () => {
    K.heading('Why only one way?', c(20, 1));
    const ta = c(20, 1) + 0.4;
    K.path(`M${X} 890 L${X + 600} 890`, { t: ta, dur: 0.5, width: 8, sfx: false });
    K.path(`M${X + 300} 860 l-12 22 l16 0 l-12 22`, { t: w(20, 1, 'in the middle'), dur: 0.3, width: 5, color: RED, sfx: false });
    K.arrow(X + 280, 850, X + 80, 850, w(20, 1, 'in the middle') + 0.3, { bend: 0 }); K.arrow(X + 320, 850, X + 520, 850, w(20, 1, 'in the middle') + 0.3, { bend: 0 });
    K.txt(X + 640, 860, 'axon: both ways', { t: w(20, 1, 'both ways'), size: 50, color: SOFT });
    K.txt(X, 920, "synapse: can't", { t: w(20, 1, "can't"), size: 50, font: 'k' });
    const g = syn(X + 220, 230, c(20, 2));
    K.txt(X + 470, 300, 'vesicles only here', { t: w(20, 2, 'only the presynaptic'), size: 50 });
    K.txt(X + 470, 560, 'receptors only here', { t: w(20, 2, 'postsynaptic side has receptors'), size: 50 });
    K.path(`M${X + 900} 300 L${X + 900} 600 M${X + 875} 570 L${X + 900} 605 L${X + 925} 570`, { t: w(20, 2, 'one direction'), dur: 0.6, width: 12, color: YEL, sfx: 'ui/marker-underline' });
    K.tick(X + 870, 650, w(20, 2, 'one direction') + 0.4);
    K.arrow(X + 990, 600, X + 990, 300, w(20, 2, 'one direction') + 0.6, { bend: 0, color: SOFT });
    K.cross(X + 990, 450, w(20, 2, 'one direction') + 1);
    K.txt(X + 470, 690, '[one-way conduction]', { t: w(20, 2, 'one-way conduction'), size: 58, font: 'k' });
  });

  // ===== VO21 synaptic delay [Notebook → reflex arc] =====
  card3(K.S[21], c(21, 2), 1, 3);
  K.page(K.S[21], c(21, 2) - 0.1, () => {
    K.heading('Synaptic delay', c(21, 0));
    K.txt(X, 250, '≥ [0.5 ms] per synapse', { t: w(21, 0, 'half a millisecond'), size: 80, font: 'k' });
    K.chain(X, 430, [{ label: 'Ca²⁺ channels open', t: w(21, 1, 'calcium channels opening') }, { label: 'Ca²⁺ in', t: w(21, 1, 'calcium coming in') }, { label: 'vesicles fuse', t: w(21, 1, 'vesicles fusing') }], { dir: 'v', step: 110, size: 54 });
    [430, 540, 650].forEach((y, i) => watch(X + 560, y + 30, 26, [w(21, 1, 'calcium channels opening'), w(21, 1, 'calcium coming in'), w(21, 1, 'vesicles fusing')][i] + 0.3));
    K.path(`M${X + 620} 440 q 30 0 30 30 l0 90 q0 20 20 20 q -20 0 -20 20 l0 90 q0 30 -30 30`, { t: w(21, 1, 'vesicles fusing') + 0.5, dur: 0.5, width: 4, sfx: false });
    K.txt(X + 700, 545, 'most of the delay', { t: w(21, 1, 'vesicles fusing') + 0.7, size: 50 });
    K.txt(X, 840, 'crossing the 20 nm cleft: [tiny]', { t: w(21, 1, 'very fast'), size: 54 });
  });
  K.theoOut(c(21, 2) - 0.3, next(21));
  K.page(c(21, 2), next(21), () => {
    const t0 = c(21, 2);
    K.path('M560 190 C 520 190 500 230 520 300 C 500 370 520 430 560 440 L 740 440 C 780 430 800 370 780 300 C 800 230 780 190 740 190 Z', { t: t0, dur: 0.7, width: 5, fill: '#F1E6D6' });
    K.txt(560, 110, 'spinal cord', { t: t0 + 0.3, size: 46, color: SOFT });
    K.path(ell(300, 800, 180, 70), { t: t0 + 0.4, dur: 0.6, width: 5, fill: '#F3C9A8' });
    K.txt(180, 890, 'quadriceps', { t: t0 + 0.6, size: 46, color: SOFT });
    K.path(ell(300, 800, 50, 14), { t: t0 + 0.8, dur: 0.3, width: 3, sfx: false });
    K.arrow(340, 780, 610, 330, t0 + 1, { bend: -0.2, sfx: false }); K.txt(230, 520, 'sensory', { t: t0 + 1.2, size: 46 });
    K.circle(640, 330, 36, 32, t0 + 1.5, { width: 8 });
    K.txt(600, 360, '1 synapse', { t: w(21, 3, 'One synapse'), size: 44, font: 'k' });
    K.arrow(690, 360, 420, 770, t0 + 1.8, { bend: -0.25, sfx: false }); K.txt(640, 560, 'motor', { t: t0 + 2, size: 46 });
    K.txt(160, 960, '(knee jerk)', { t: w(21, 3, 'knee jerk'), size: 44, color: SOFT });
    const XS = 960;
    K.heading('Count the synapses', t0 + 0.2, { x: XS, y: 110 });
    K.txt(XS, 280, 'reflex time − time in nerves', { t: w(21, 2, 'Take away'), size: 52 });
    K.txt(XS, 360, '= central delay', { t: w(21, 2, 'time left'), size: 52 });
    K.txt(XS, 480, 'central delay ÷ 0.5 ms', { t: w(21, 2, 'how many synapses'), size: 58, font: 'k' });
    K.txt(XS, 570, '≈ number of synapses', { t: w(21, 2, 'how many synapses') + 0.4, size: 58, font: 'k' });
    K.txt(XS, 720, 'knee jerk: ≈ 1 delay → 1 synapse', { t: w(21, 3, 'one delay'), size: 52 });
    K.txt(XS, 820, '= [monosynaptic] reflex', { t: w(21, 3, 'monosynaptic'), size: 62, font: 'k' });
  });

  // ===== VO22 fatigue, facilitation and PTP [Notebook bar traces] =====
  card3(K.S[22], next(22), 1, 12);
  K.page(K.S[22], c(22, 4) - 0.1, () => {
    K.heading('Hit it hard and fast', c(22, 0));
    const bx = X + 540, row = (i, title, tT, sub, sT) => { const y0 = 230 + i * 235; K.txt(X, y0, title, { t: tT, size: 56, font: 'k' }); K.txt(X, y0 + 80, sub, { t: sT, size: 44, color: SOFT });
      K.path(`M${bx - 20} ${y0 + 190} L${X + 1040} ${y0 + 190}`, { t: tT, dur: 0.4, width: 3, color: SOFT, sfx: false }); return y0 + 190; };
    const bar = (x, yb, h, t, wd = 14) => K.path(`M${x} ${yb} L${x} ${yb - h}`, { t, dur: 0.15, width: wd, sfx: false });
    const y1 = row(0, 'Facilitation', c(22, 1), 'leftover Ca²⁺ → 2nd is bigger', w(22, 1, 'Calcium from'));
    bar(bx + 40, y1, 60, w(22, 1, 'twice')); bar(bx + 90, y1, 100, w(22, 1, 'second response'));
    const y2 = row(1, 'Post-tetanic potentiation', w(22, 2, 'post-tetanic'), 'Ca²⁺ loaded · seconds–minutes', w(22, 2, 'loaded up'));
    bar(bx + 20, y2, 55, w(22, 2, 'post-tetanic') + 0.3);
    for (let k = 0; k < 16; k++) bar(bx + 80 + k * 9, y2, 55, w(22, 2, 'high-frequency burst') + k * 0.05, 5);
    [0, 1, 2, 3].forEach(k => bar(bx + 300 + k * 60, y2, 105 - k * 8, w(22, 2, 'single stimuli') + k * 0.2));
    K.txt(X, y2 - 60, '(tetanic ≠ the infection)', { t: w(22, 2, 'nothing to do'), size: 40, color: SOFT });
    const y3 = row(2, 'Fatigue', c(22, 3), 'ready vesicles run out', w(22, 3, 'runs low'));
    for (let k = 0; k < 13; k++) bar(bx + 20 + k * 36, y3, 110 - k * 7, w(22, 3, 'Keep going') + k * 0.12, 10);
  });
  K.page(c(22, 4), next(22), () => {
    K.heading('Fatigue protects', c(22, 4));
    K.txt(X, 260, 'overexcited circuit (seizure) → eventually stops', { t: w(22, 4, 'seizure'), size: 50 });
    K.txt(X, 420, 'in time order:', { t: c(22, 5), size: 48, color: SOFT });
    K.mnemonic(X, 500, ['Facilitate', '~→', 'Potentiate', '~→', 'Fatigue'], [w(22, 5, 'Facilitate'), w(22, 5, 'Facilitate') + 0.3, w(22, 5, 'Potentiate'), w(22, 5, 'Potentiate') + 0.3, w(22, 5, 'Fatigue')],
      { size: 66, wrap: 1820, key: 'warmed up → on a roll → tired', keyT: w(22, 5, 'warmed up'), keySize: 50 });
  });

  // ===== VO23 pH, oxygen and drugs [Case file] =====
  K.casePage(K.S[23], c(23, 3) - 0.1, () => {
    K.txt(120, 70, 'pH and excitability', { t: K.S[23] + 0.1, size: 70, font: 'k' });
    const t0 = K.S[23] + 0.4;
    K.arrow(960, 300, 1720, 300, t0, { bend: 0 }); K.arrow(960, 300, 200, 300, t0 + 0.2, { bend: 0 });
    K.path('M960 270 L960 330', { t: t0 + 0.3, dur: 0.2, width: 6, sfx: false });
    K.txt(960, 200, 'pH 7.4', { t: t0 + 0.4, size: 54, font: 'k', align: 'center' });
    K.txt(1300, 360, 'alkalosis', { t: w(23, 0, 'Alkalosis'), size: 64, font: 'k' });
    K.txt(1300, 450, '→ excitable → seizures', { t: w(23, 0, 'more excitable'), size: 50 });
    K.txt(1300, 520, '(hyperventilation)', { t: w(23, 0, 'overbreathes'), size: 44, color: SOFT });
    K.txt(220, 360, 'acidosis', { t: w(23, 1, 'Acidosis'), size: 64, font: 'k' });
    K.txt(220, 450, '→ depressed → coma', { t: w(23, 1, 'depresses'), size: 50 });
    K.txt(220, 520, '(e.g. DKA)', { t: w(23, 1, 'diabetic ketoacidosis'), size: 44, color: SOFT });
    K.caseCard(120, 650, 860, 300, { title: 'Hypoxia', t: c(23, 2), rot: -1, lines: [['brain blood flow stops', w(23, 2, 'Stop blood')], ['→ unconscious in seconds', w(23, 2, 'lose consciousness'), { color: RED }]] });
  });
  K.casePage(c(23, 3), next(23), () => {
    K.caseCard(120, 110, 700, 300, { title: 'Drugs', t: c(23, 3), lines: [['caffeine → excitability ↑', w(23, 3, 'Caffeine')]] });
    K.compare(960, 150, { title: 'Tetanus', t: w(23, 3, 'Tetanus stops'), items: [['blocks glycine RELEASE', w(23, 3, 'being released')]] },
      { title: 'Strychnine', t: w(23, 3, 'Strychnine blocks'), items: [['blocks glycine RECEPTOR', w(23, 3, 'glycine receptors')]] }, { w: 400, size: 44, titleSize: 60 });
    K.box(940, 480, 880, 120, w(23, 3, 'Both cause'), { width: 6, color: RED });
    K.txt(980, 500, 'both → convulsions', { t: w(23, 3, 'Both cause') + 0.2, size: 66, font: 'k', color: RED });
  });

  // ===== VO24 convergence and divergence [Cinema Flow 04 → Flow 01 → Notebook] =====
  FL(K.S[24], c(24, 1), 4);
  K.cine(K.S[24], c(24, 1) - 0.1, () => K.cineTitle(K.S[24] + 0.2, 'How neurons are [wired]', { part: 'Last property' }));
  const t24 = c(24, 1, 0.4);
  FL(c(24, 1), t24, 1);
  K.cine(c(24, 1), t24 - 0.1, () => K.txt(120, 820, 'many → [one]', { t: c(24, 1) + 0.2, size: 96, font: 'k' }));
  card(t24, next(24), 4, 50);
  K.page(t24, next(24), () => {
    const cy = 340, tc = t24;
    [-160, -80, 0, 80, 160].forEach((dy, i) => { dot(X + 40, cy + dy, 20, tc + i * 0.08, '#F6E7D8', { width: 4 }); K.arrow(X + 70, cy + dy, X + 350, cy + dy * 0.25, tc + 0.3 + i * 0.08, { bend: 0, sfx: false }); });
    dot(X + 410, cy, 56, tc + 0.6, '#F6E7D8', { width: 5 });
    K.txt(X + 520, cy - 150, 'CONVERGENCE', { t: tc, size: 60, font: 'k' });
    K.txt(X + 520, cy - 60, '→ spatial summation', { t: w(24, 1, 'spatial summation'), size: 50 });
    K.txt(X + 520, cy + 10, 'motor neuron: thousands of knobs', { t: w(24, 1, 'thousands'), size: 42, color: SOFT });
    const dy0 = 740, td = c(24, 2);
    dot(X + 60, dy0, 56, td, '#F6E7D8', { width: 5 });
    [-160, -80, 0, 80, 160].forEach((dy, i) => { K.arrow(X + 120, dy0 + dy * 0.25, X + 380, dy0 + dy, td + 0.3 + i * 0.08, { bend: 0, sfx: false }); dot(X + 410, dy0 + dy, 20, td + 0.4 + i * 0.08, '#F6E7D8', { width: 4 }); });
    K.txt(X + 520, dy0 - 150, 'DIVERGENCE', { t: td, size: 60, font: 'k' });
    K.txt(X + 520, dy0 - 60, '→ amplification', { t: w(24, 2, 'amplifies'), size: 50 });
    K.txt(X + 520, dy0 + 10, 'cortex → many motor neurons', { t: w(24, 2, 'motor cortex'), size: 42, color: SOFT });
    K.txt(X + 520, cy + 100, 'Converge to [C]ollect', { t: w(24, 3, 'Converge to'), size: 58, font: 'k' });
    K.txt(X + 520, dy0 + 100, 'Diverge to [D]istribute', { t: w(24, 3, 'Diverge to'), size: 58, font: 'k' });
  });

  // ===== VO25 exam trap 3 [Notebook] =====
  card(K.S[25], next(25), 5, 60);
  K.trap({ t0: K.S[25], t1: next(25), wrong: 'acidosis → more excitable', wrongT: w(25, 0, 'Acidosis makes'), right: ['Alkalosis = Alert (seizures)', 'Acidosis = Asleep (coma)'], rightT: w(25, 1, 'Acidosis depresses'),
    why: [['alkalosis: alert and twitchy · acidosis: asleep', w(25, 2, 'alert and twitchy')]] });

  // ===== VO26 viva [Notebook: question card, 5-s countdown, 3 marking points] =====
  K.theoOut(K.S[26] - 0.2, next(26));
  K.page(K.S[26] - 0.2, next(26), () => {
    const t0 = K.S[26], p = K.pause(26);
    K.theo('think', 90, 1060 - 520 * 1.45 - 20, 520 * 1.45, { t: t0 - 0.1 });
    K.txt(860, 80, 'VIVA', { t: t0, size: 60, font: 'k', color: RED });
    K.txt(1060, 96, 'answer out loud', { t: w(26, 0, 'out loud'), size: 44, color: SOFT });
    K.box(860, 170, 980, 200, c(26, 1) - 0.2, { fill: '#FFFDF7' });
    K.txt(900, 195, 'What is synaptic delay, what', { t: c(26, 1), size: 58, font: 'k' });
    K.txt(900, 275, 'causes it, and how is it used?', { t: w(26, 1, 'causes it'), size: 58, font: 'k', silent: true });
    if (p) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(1350, 520, n, { t: p.t0 + i, size: 220, font: 'k', pop: true, out: p.t0 + i + 0.8, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    K.txt(860, 430, 'marking points', { t: c(26, 3), size: 48, color: SOFT });
    [['≥ 0.5 ms · minimum time to cross', 4], ['Ca²⁺ entry + fusion, not diffusion', 5], ['counts synapses (knee jerk = 1)', 6]]
      .forEach(([s, l], i) => { const t = c(26, l) + 0.3; K.tick(880, 560 + i * 130, t); K.txt(950, 515 + i * 130, s, { t: t + 0.1, size: 56 }); });
  });

  // ===== VO27 checkpoint 3 [mcq + the PTP trace on the left] =====
  K.theoOut(K.S[27] - 0.3, next(27));
  K.mcq({ v: 27, t0: K.S[27], t1: next(27), title: 'Checkpoint 3', q: ['10 s of high-frequency stimulation. Then', 'single stimuli → bigger, for ~1 min. Why?'], qT: c(27, 1), qSize: 48,
    opts: [['A', 'fatigue'], ['B', 'facilitation (two close spikes)'], ['C', 'post-tetanic potentiation'], ['D', 'spatial summation']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(27, 1, s)), answer: 2,
    why: [['long burst → Ca²⁺ builds up in the terminal', w(27, 3, 'built up')]] });
  K.page(K.S[27], next(27), () => {
    const yb = 620, t = c(27, 1), bar = (x, h, tt, wd = 12) => K.path(`M${x} ${yb} L${x} ${yb - h}`, { t: tt, dur: 0.15, width: wd, sfx: false });
    K.path(`M170 ${yb} L690 ${yb}`, { t, dur: 0.4, width: 3, color: SOFT, sfx: false });
    bar(200, 70, t + 0.3);
    for (let k = 0; k < 18; k++) bar(250 + k * 9, 70, t + 0.6 + k * 0.04, 5);
    [0, 1, 2, 3].forEach(k => bar(470 + k * 60, 130 - k * 8, t + 1.6 + k * 0.2));
    K.txt(180, 640, 'before', { t: t + 0.3, size: 40, color: SOFT });
    K.txt(260, 400, '10 s burst', { t: t + 0.8, size: 42 });
    K.txt(460, 640, 'after: bigger', { t: t + 1.8, size: 40, color: SOFT });
    stk(170, 790, 520, 170, w(27, 3, 'Facilitation is'), 'Facilitate → Potentiate\n→ Fatigue', { size: 46, gap: 60 });
  });

  // ===== VO28 recap, final question and next video =====
  K.theoOut(K.S[28] - 0.3, c(28, 6));
  K.page(K.S[28], c(28, 6) - 0.1, () => {
    K.txt(130, 40, 'Recap', { t: c(28, 0), size: 72, font: 'k' });
    K.chain(720, 60, [{ label: 'Ca²⁺ in', t: c(28, 1) }, { label: 'SNARE zip', t: w(28, 1, 'SNAREs') }, { label: 'receptor', t: c(28, 2) }, { label: 'DUE off', t: w(28, 2, 'DUE') }], { step: 330, size: 48 });
    const G = mkG(200, 690, 300, 760, 0, 40, -80, -46), tg = c(28, 3);
    axes(G, tg, { labels: false }); restLine(G, tg + 0.1, { size: 38 }); thLine(G, tg + 0.2, { size: 38 });
    const ev = [[3, 7], [5, 7], [7, 7]]; let ts = 0; for (let a = 0; a < 40; a += 0.1) if (V(ev, a) >= -55) { ts = a; break; }
    K.path(trace(G, ev, 0, ts, 40) + ` L${G.X(ts + 0.6)} ${G.yTop - 60} L${G.X(ts + 1.6)} ${G.Y(-76)} L${G.X(ts + 4)} ${G.Y(-70)} L${G.X(26)} ${G.Y(-70)}`, { t: w(28, 3, 'summate'), dur: 1.4, width: 6, sfx: false });
    K.path(trace(G, [[28, -4]], 26, 40, 30), { t: w(28, 3, 'pull away'), dur: 0.6, width: 6, sfx: false });
    K.txt(G.X(ts) + 40, G.yTop - 40, 'EPSPs sum → AP', { t: w(28, 3, 'summate') + 0.8, size: 42 });
    K.txt(G.X(24), G.Y(-74) + 24, 'IPSP', { t: w(28, 3, 'pull away') + 0.3, size: 42 });
    K.txt(200, 770, 'at the axon hillock', { t: w(28, 3, 'axon hillock'), size: 44, color: SOFT });
    const S = [['No Ca²⁺,\nno release', c(28, 1)], ['V = vesicle\nS = surface', w(28, 1, 'V for vesicle')], ['Brakes vs\naccelerator', w(28, 1, 'Tetanus cuts')],
      ['IS the channel ·\nsends a Message', c(28, 2)], ['DUE: Diffusion,\nUptake, Enzymes', w(28, 2, 'DUE')], ['EPSPs push,\nIPSPs pull', c(28, 3)],
      ['Facilitate →\nPotentiate →\nFatigue', w(28, 4, 'Facilitate')], ['Alkalosis: Alert\nAcidosis: Asleep', w(28, 4, 'Alkalosis')], ['Converge: Collect\nDiverge: Distribute', w(28, 4, 'Converge')]];
    S.forEach(([s, t], i) => { const x = 780 + (i % 3) * 365, y = 210 + Math.floor(i / 3) * 195; stk(x, y, 340, 160, t, s, { size: 36, gap: s.split('\n').length > 2 ? 40 : 50 }); });
    K.txt(960, 830, 'cleft 20–30 nm · gap junction 2–4 nm · delay ≥ 0.5 ms · EPSP ≈ 15 ms · −70 / −55 mV', { t: w(28, 4, 'One-way'), size: 44, font: 'k', align: 'center' });
    K.txt(960, 930, 'free mnemonic sheet: link in the description ↓', { t: c(28, 5), size: 50, align: 'center' });
  });
  card3(c(28, 6), c(28, 7), 1, 17);
  K.page(c(28, 6), c(28, 7) - 0.1, () => {
    const s = K.sticky(X + 20, 160, 1000, 560, c(28, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Tetanus and strychnine both', { t: w(28, 6, 'Tetanus and strychnine'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 100, 'cause convulsions. Block entry', { t: w(28, 6, 'convulsions'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 180, 'into neurons: which still works,', { t: w(28, 6, 'entering neurons'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 260, 'and why?', { t: w(28, 6, 'and why'), size: 54, font: 'k', silent: true });
    K.txt(X + 20, 820, 'answer in the comments ↓', { t: w(28, 6, 'for the comments'), size: 60 });
  });
  K.endScreen(c(28, 7), { title: 'Neurotransmitters\n& the NMJ', titleT: w(28, 7, 'transmitters themselves'), sub: 'myasthenia gravis · Lambert–Eaton · botulinum', bye: 'See you there.', byeT: w(28, 7, 'See you'),
    sources: 'Guyton & Hall 14e · Ganong 26e · Boron & Boulpaep 3e · Katzung 15e' });
  K.page(c(28, 7), K.END + 1, () => K.txt(560, 715, 'free mnemonic sheet in the description ↓', { t: c(28, 7) + 1.8, size: 42, color: SOFT, align: 'center', silent: true }));
});
