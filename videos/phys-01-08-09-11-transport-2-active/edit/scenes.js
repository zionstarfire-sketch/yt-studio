// Transport II: the Na⁺/K⁺ pump, secondary active transport, vesicles (VO01-VO25). Data only: builders live in tools/kit.js.
// Main look = Notebook (lecture v2: recall, worked example, three exam traps, three checkpoints). Breaks: Cinema (K.full + K.cine,
// white ink on Flow footage / 3D) and Case file (K.casePage).
// Flow frame sets (renders/<id>/flow, 1280x720 at 24 fps; 6 s each, 03 = 8 s):
//   01 pump rocking in a membrane · 02 foxglove · 03 hands making ORS · 04 white cell engulfing bacteria (engulfs ~3-6 s) · 05 nerve ending releasing vesicles (release ~5-6 s)
// 3D frame sets (renders/<id>/3d, 24 fps, 30 s each) come from edit/3d.html (Na⁺ is yellow there → white ink circles on Na⁺, never yellow):
//   c01 = A pump cycle: 0-7 3 Na⁺ bind inside · 7-10 ATP, P stays · 10-13 flip out · 13-16 Na⁺ leave · 16-19 2 K⁺ bind · 19-22 P off · 22-25 flip back · 25-28 K⁺ inside
//   c02 = B gut cell: 0-4 wide · 4-10 SGLT1 close · 10-16 pull back, glucose piles up · 16-22 GLUT2 close · 22-28 pump close · 28-30 wide
//   c03 = C LDL endocytosis: 0-3 flat · 3-7 LDL docks · 7-10 cluster + clathrin · 10-14 pit sinks · 14-20 bud, dynamin pinches 19.5 · 20-26 uncoat, LDL released · 26-30 receptor returns
// Label arrow targets: `node tools/proj3d.js "videos/phys-01-08-09-11-transport-2-active/edit/3d.html?s=B" <times>` (1920×1080).
// Voice timings are placeholders until the owner's recording (voice/PLACEHOLDER): every cue is K.w / K.c, so the edit re-times itself.
const ID = 'phys-01-08-09-11-transport-2-active';
Kit({
  vid: '/videos/' + ID, n: 25,
  sets: {
    fl: { frames: `/renders/${ID}/flow`, clips: `videos/${ID}/clips` },
    '3d': { frames: `/renders/${ID}/3d`, clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const next = v => K.next(v);
  const WH = '#FFFFFF';
  // 3D full frame: play footage seconds from→to over t0→t1 (speed clamped so it never crawls or races)
  const F3 = (t0, t1, n, from, to, o = {}) => K.full(t0, t1, '3d:0' + n, { speed: Math.min(2, Math.max(0.3, (to - from) / Math.max(0.1, t1 - t0))), off: Math.round(from * 24), label: o.label || `3D ${'ABC'[n - 1]}` });
  const FF = (t0, t1, n, o = {}) => K.full(t0, t1, 'fl:0' + n, { speed: o.speed ?? 0.5, off: Math.round((o.from || 0) * 24), label: o.label || `Flow shot 0${n}` });
  const card = (t0, t1, n, from = 0, sp = 0.4) => K.clip(t0, t1, 'fl:0' + n, { speed: sp, off: Math.round(from * 24) });
  const card3 = (t0, t1, n, from, sp = 0.4) => K.clip(t0, t1, '3d:0' + n, { speed: sp, off: Math.round(from * 24) });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const lab2 = (x, y, s, tx, ty, t, out, o = {}) => { const size = o.size || 56; K.txt(x, y, s, { t, size, out });   // label + arrow that both leave at `out`
    const sy = y + size * 0.6, wd = K.measure(s, size); K.arrow(tx < x ? x - 20 : x + wd + 20, sy, tx, ty, t + 0.4, { width: 5, sfx: false, out }); };
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const ring = (cx, cy, rx, ry, t, o = {}) => K.circle(cx, cy, rx, ry, t, { color: WH, hl: false, width: 6, sfx: false, ...o });   // white ink circle (Na⁺ on 3D)
  const dot = (x, y, r, t, col, o = {}) => K.path(`M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, { t, dur: 0.3, width: 3, color: INK, fill: col, instantFill: true, sfx: false, ...o });
  const stick = (x, y, t, s = 1) => K.path(`M${x + 16 * s} ${y} a${16 * s} ${16 * s} 0 1 0 ${-32 * s} 0 a${16 * s} ${16 * s} 0 1 0 ${32 * s} 0 M${x} ${y + 16 * s} L${x} ${y + 80 * s} M${x} ${y + 36 * s} L${x + 44 * s} ${y + 30 * s} M${x} ${y + 80 * s} L${x - 22 * s} ${y + 130 * s} M${x} ${y + 80 * s} L${x + 26 * s} ${y + 128 * s}`, { t, dur: 0.5, width: 5, sfx: false });

  // ===== VO01 hook: the flower and the heart [Cinema] =====
  FF(K.S[1], next(1), 2, { speed: 0.45 });
  K.cine(K.S[1], next(1), () => {
    K.cineTitle(K.S[1] + 0.3, 'One flower. One [pump].', { y: 140 });
    K.txt(120, 400, 'foxglove → digoxin', { t: w(1, 0, 'A drug'), size: 60 });
    K.txt(120, 500, 'a little: stronger beat', { t: w(1, 0, 'beat harder'), size: 60 });
    K.txt(120, 590, 'too much: dangerous rhythm', { t: w(1, 1, 'dangerously'), size: 60 });
    K.txt(120, 760, 'one tiny pump · every cell · all day', { t: w(1, 2, 'one tiny pump'), size: 56 });
    K.txt(120, 850, '= a big share of your energy', { t: w(1, 2, 'big share'), size: 56 });
    K.theo('think', 1540, 660, 400, { t: w(1, 1, 'same drug') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 1, 0);
  K.page(K.S[2], c(2, 4) - 0.1, () => {
    K.heading('By the end you can explain', c(2, 0));
    K.txt(X, 280, '1  how the Na⁺/K⁺ pump works', { t: w(2, 1, 'Explain how'), size: 58, font: 'k' });
    K.txt(X + 60, 360, 'why digoxin → stronger squeeze', { t: w(2, 1, 'digoxin'), size: 50, color: SOFT });
    K.txt(X, 470, '2  glucose into gut cells, uphill', { t: w(2, 2, 'Explain how'), size: 58, font: 'k' });
    K.txt(X + 60, 550, 'why salt + sugar water saves lives in cholera', { t: w(2, 2, 'salt and sugar'), size: 50, color: SOFT });
    K.txt(X, 660, '3  how cells swallow + release packages', { t: w(2, 3, 'swallow'), size: 58, font: 'k' });
    K.txt(X + 60, 740, 'and what goes wrong when they can\'t', { t: w(2, 3, 'goes wrong'), size: 50, color: SOFT });
  });
  K.page(c(2, 4), next(2), () => {
    K.heading('Three parts', c(2, 4));
    [['1  Pumps', 'Pumps.'], ['2  Riding on sodium', 'Hitching'], ['3  Vesicles', 'vesicles']]
      .forEach(([s, cue], i) => K.txt(X, 300 + i * 140, s, { t: w(2, 4, cue), size: 74, font: 'k' }));
    K.txt(X, 760, '+ a checkpoint after each', { t: w(2, 4, 'vesicles') + 0.6, size: 52, color: SOFT });
    K.theo('wave', 1500, 600, 440, { t: c(2, 4) + 0.4 });
  });

  // ===== VO03 quick recall [Notebook] =====
  card(K.S[3], next(3), 1, 2);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), items: [
    ['What does STAGS stand for?', c(3, 1), 'size · thickness · area · gradient · solubility', c(3, 5)],
    ['Which GLUT needs insulin? What else moves it?', c(3, 2), 'GLUT4 · exercise moves it too', c(3, 6)],
    ['Lysosome pH? How does it stay acidic?', c(3, 3), 'pH ≈ 4.5–5 · H⁺ pumped in', c(3, 7)]] });
  { const x0 = X + 70 + K.measure('pH ≈ 4.5–5 · H⁺ ', 50), ww = K.measure('pumped', 50);
    K.circle(x0 + ww / 2 + 10, 780 + 106, ww / 2 + 18, 38, w(3, 7, 'A pump'), { color: INK, hl: false, width: 5, out: next(3) }); }

  // ===== VO04 Part 1: why a cell needs to go uphill [Notebook] =====
  K.partTitle(K.S[4], c(4, 1) - 0.1, 1, 'Pumps', 'going uphill', c(4, 0) + 0.8);
  card(c(4, 1), next(4), 1, 3);
  K.page(c(4, 1), c(4, 4) - 0.1, () => {
    K.txt(X, 90, 'last video: everything downhill, no energy', { t: w(4, 1, 'downhill'), size: 48, color: SOFT });
    const t2 = c(4, 2), mx = 1300;
    K.path(`M${mx} 230 C ${mx + 8} 380, ${mx - 8} 560, ${mx} 790`, { t: t2, dur: 0.6, width: 6, sfx: false });
    K.path(`M${mx + 26} 230 C ${mx + 34} 380, ${mx + 18} 560, ${mx + 26} 790`, { t: t2 + 0.15, dur: 0.6, width: 6, sfx: false });
    K.txt(880, 220, 'OUTSIDE', { t: t2 + 0.2, size: 50, color: SOFT });
    K.txt(1400, 220, 'INSIDE', { t: t2 + 0.2, size: 50, color: SOFT });
    K.txt(880, 330, 'Na⁺ ≈ 142', { t: w(4, 2, 'ten times'), size: 70, font: 'k' });
    K.txt(1400, 330, 'Na⁺ ≈ 14', { t: w(4, 2, 'ten times') + 0.4, size: 70, font: 'k' });
    K.txt(880, 470, 'K⁺ ≈ 4', { t: w(4, 2, 'thirty-five'), size: 70, font: 'k' });
    K.txt(1400, 470, 'K⁺ ≈ 140', { t: w(4, 2, 'thirty-five') + 0.4, size: 70, font: 'k' });
    K.txt(1100, 228, '(mmol/L)', { t: t2 + 0.4, size: 40, color: SOFT });
    K.txt(880, 570, '[Na⁺ ×10 outside]', { t: w(4, 2, 'sodium outside'), size: 50 });
    K.txt(1400, 570, '[K⁺ ×35 inside]', { t: w(4, 2, 'potassium inside'), size: 50 });
    K.arrow(1160, 690, 1450, 690, w(4, 3, 'leaking in'), { bend: 0, dash: '12 10' });
    K.txt(1480, 660, 'Na⁺ leaks in', { t: w(4, 3, 'leaking in') + 0.2, size: 48 });
    K.arrow(1450, 770, 1160, 770, w(4, 3, 'leaking out'), { bend: 0, dash: '12 10' });
    K.txt(880, 740, 'K⁺ leaks out', { t: w(4, 3, 'leaking out') + 0.2, size: 48 });
    K.txt(X, 880, 'something has to push them back', { t: w(4, 3, 'push them back'), size: 60, font: 'k' });
  });
  K.page(c(4, 4), next(4), () => {
    K.heading('Going uphill costs energy', c(4, 4));
    K.path(`M${X + 40} 640 Q ${X + 400} 620 ${X + 760} 300`, { t: c(4, 4) + 0.3, dur: 0.7, width: 6 });
    dot(X + 140, 600, 26, w(4, 4, 'against its gradient'), YEL);
    K.arrow(X + 200, 560, X + 560, 380, w(4, 4, 'against its gradient') + 0.3, { width: 7 });
    K.txt(X, 250, 'uphill = needs ATP', { t: w(4, 4, 'costs energy'), size: 64, font: 'k' });
    K.underline(X, 330, K.measure('uphill = needs ATP', 64, 'k'), w(4, 4, 'costs energy') + 0.5);
    stk(X - 10, 720, 1000, 190, w(4, 4, 'primary active'), 'primary active = energy\ndirectly from ATP', { size: 56, ding: true });
  });

  // ===== VO05 picture the pump [Cinema: Flow 01 analogy → 3D A synced] =====
  FF(K.S[5], c(5, 1), 1, { speed: 0.5 });
  K.cine(K.S[5], c(5, 1) - 0.1, () => {
    K.txt(120, 120, 'analogy', { t: K.S[5] + 0.2, size: 50, color: YEL });
    K.txt(120, 600, 'a bouncer at the door', { t: w(5, 0, 'bouncer'), size: 66, font: 'k' });
    K.txt(120, 720, '3 out · 2 in', { t: w(5, 0, 'three people'), size: 72 });
    K.txt(120, 830, '1 coin per swap', { t: w(5, 0, 'one coin'), size: 72 });
  });
  F3(c(5, 1), c(5, 2), 1, 0, 7);
  F3(c(5, 2), c(5, 3), 1, 7, 13);
  F3(c(5, 3), c(5, 4), 1, 13, 19.5);
  F3(c(5, 4), c(5, 5), 1, 19.5, 28);
  F3(c(5, 5), next(5), 1, 27, 30);
  K.cine(c(5, 1), next(5), () => {
    K.txt(560, 70, 'outside', { t: c(5, 1) + 0.3, size: 50 });
    K.txt(560, 980, 'inside', { t: c(5, 1) + 0.5, size: 50 });
    K.txt(120, 250, '1  faces in · grabs 3 Na⁺', { t: w(5, 1, 'faces the inside'), size: 52 });
    ring(950, 920, 95, 70, w(5, 1, 'grabs'), { out: c(5, 2) });
    K.txt(120, 340, '2  ATP split · P sticks · flips out', { t: w(5, 2, 'split one ATP'), size: 52 });
    ring(1280, 815, 60, 55, w(5, 2, 'phosphate sticks'), { out: c(5, 3) });
    K.txt(1350, 860, 'P', { t: w(5, 2, 'phosphate sticks') + 0.3, size: 70, font: 'k', out: c(5, 3) });
    K.txt(120, 430, '3  3 Na⁺ off outside · 2 K⁺ bind', { t: w(5, 3, 'drop off'), size: 52 });
    ring(1420, 200, 110, 70, w(5, 3, 'drop off') + 0.5, { out: c(5, 4) });
    K.txt(120, 520, '4  P off · flips back · 2 K⁺ inside', { t: w(5, 4, 'phosphate falls'), size: 52 });
    ring(950, 900, 90, 70, w(5, 4, 'released inside'));
    K.txt(120, 680, 'one turn:', { t: c(5, 5), size: 60, font: 'k' });
    K.txt(120, 770, '[3 Na⁺ out · 2 K⁺ in · 1 ATP]', { t: w(5, 5, 'Three sodium'), size: 66 });
  });

  // ===== VO06 name it: what the pump is for [Theo tip → Notebook] =====
  K.tipPage(K.S[6], c(6, 1) - 0.1, { title: 'IN YOUR EXAM', h: 400, lines: [['Na⁺/K⁺ ATPase:', w(6, 0, 'sodium–potassium ATPase')], ['3 Na⁺ out · 2 K⁺ in', w(6, 0, 'three sodium'), { indent: 40 }], ['for each ATP used', w(6, 0, 'for each ATP'), { indent: 40 }]] });
  card3(c(6, 1), next(6), 1, 14);
  K.page(c(6, 1), c(6, 2) - 0.1, () => {
    K.heading('Memory trick', c(6, 1));
    K.txt(X, 300, '3 [s]alts out', { t: w(6, 1, 'three salts'), size: 96, font: 'k' });
    K.txt(X, 520, '2 [b]ananas in', { t: w(6, 1, 'two bananas'), size: 96, font: 'k' });
    const sx = 1560, sy = 270, tS = w(6, 1, 'three salts') + 0.4;   // salt shaker
    K.path(`M${sx} ${sy + 40} L${sx + 120} ${sy + 40} L${sx + 105} ${sy + 170} L${sx + 15} ${sy + 170} Z M${sx + 10} ${sy + 40} Q ${sx + 60} ${sy - 30} ${sx + 110} ${sy + 40}`, { t: tS, dur: 0.6, width: 5, fill: '#FFFDF7', sfx: false });
    [[40, 15], [60, 5], [80, 15]].forEach(([dx, dy]) => dot(sx + dx, sy + dy, 4, tS + 0.4, INK));
    const bx = 1540, by = 520, tB = w(6, 1, 'two bananas') + 0.4;   // bananas
    [0, 34].forEach((o, i) => K.path(`M${bx + o} ${by} Q ${bx + 40 + o} ${by + 150} ${bx + 190 + o} ${by + 110} Q ${bx + 60 + o} ${by + 100} ${bx + 20 + o} ${by - 6} Z`, { t: tB + i * 0.2, dur: 0.6, width: 5, fill: YEL, sfx: false }));
    K.txt(X, 740, 'salt = sodium · bananas = potassium', { t: w(6, 1, 'two bananas') + 0.8, size: 50, color: SOFT });
  });
  K.page(c(6, 2), c(6, 6) - 0.1, () => {
    K.heading('Three jobs', c(6, 2));
    K.txt(X, 250, '1  GRADIENTS', { t: c(6, 3), size: 64, font: 'k' });
    K.txt(X + 70, 330, 'nerves · muscle · co-transport need them', { t: w(6, 3, 'Nerves'), size: 46, color: SOFT });
    K.txt(X, 430, '2  ELECTROGENIC', { t: c(6, 4), size: 64, font: 'k' });
    K.txt(X + 70, 510, '3 + out · 2 + in → [net 1 + out] per turn', { t: w(6, 4, 'every turn'), size: 48 });
    K.txt(X + 70, 580, '→ inside slightly more −', { t: w(6, 4, 'more negative'), size: 46, color: SOFT });
    K.txt(X, 680, '3  CELL VOLUME', { t: c(6, 5), size: 64, font: 'k' });
    K.txt(X + 70, 760, 'pump stops → Na⁺ in', { t: w(6, 5, 'Stop the pump'), size: 46, color: SOFT });
    K.txt(X + 70, 830, '→ water follows → swells', { t: w(6, 5, 'water follows'), size: 46, color: SOFT });
    const cx = 1640, cy = 790;
    K.doodle.cell(cx, cy, 70, 55, c(6, 5) + 0.4, { width: 5 });
    K.cross(cx, cy, w(6, 5, 'Stop the pump'));
    K.doodle.cell(cx, cy, 120, 95, w(6, 5, 'swells'), { width: 4, dash: '12 10' });
  });
  K.page(c(6, 6), next(6), () => {
    K.heading('Expensive', c(6, 6));
    const bx = X, bw = 900;
    K.txt(bx, 270, 'typical cell', { t: w(6, 6, 'typical cell'), size: 56 });
    K.box(bx, 350, bw, 80, w(6, 6, 'typical cell') + 0.2, { fill: '#FFFDF7', sfx: false });
    K.path(`M${bx + 6} 390 L ${bx + bw * 0.25} 390`, { t: w(6, 6, 'quarter'), dur: 0.6, width: 66, color: '#F2B6A0', sfx: false });
    K.txt(bx + bw * 0.25 + 30, 360, '≈ [25%] of ATP', { t: w(6, 6, 'quarter') + 0.3, size: 56 });
    K.txt(bx, 520, 'neurons', { t: w(6, 6, 'In neurons'), size: 56 });
    K.box(bx, 600, bw, 80, w(6, 6, 'In neurons') + 0.2, { fill: '#FFFDF7', sfx: false });
    K.path(`M${bx + 6} 640 L ${bx + bw * 0.6} 640`, { t: w(6, 6, 'well over half'), dur: 0.8, width: 66, color: '#F2B6A0', sfx: false });
    K.txt(bx + bw * 0.6 + 30, 610, '[> 50%]', { t: w(6, 6, 'well over half') + 0.4, size: 56 });
    K.txt(X, 790, 'one of the cell\'s biggest ATP costs', { t: w(6, 6, 'well over half') + 1.0, size: 48, color: SOFT });
  });

  // ===== VO07 worked example: counting the pump [Notebook] =====
  card3(K.S[7], next(7), 1, 6);
  K.worked({ t0: K.S[7], t1: next(7), title: 'Worked example: count the pump', given: [['600 Na⁺ pumped out', w(7, 1, 'six hundred')], ['K⁺ in?  ATP used?  net charge?', w(7, 1, 'How many potassium')]],
    steps: [['600 Na⁺ ÷ 3 = 200 turns', c(7, 2)], ['K⁺ = 200 × 2 = 400 in', c(7, 3)], ['ATP = 200 × 1 = 200', c(7, 4)], ['net = 600 − 400 = 200 + out', c(7, 5)]],
    answer: ['find the turns first', c(7, 6)] });
  { const x0 = X + 60 + K.measure('600 Na⁺ ÷ 3 = ', 50), ww = K.measure('200 turns', 50);
    K.circle(x0 + ww / 2, 448 + 32, ww / 2 + 24, 40, w(7, 2, 'two hundred turns'), { out: next(7) }); }

  // ===== VO08 case: digoxin and the foxglove [Notebook → Case file] =====
  card(K.S[8], c(8, 1), 2, 1);
  K.page(K.S[8], c(8, 1) - 0.1, () => {
    K.heading('Foxglove → digoxin', c(8, 0));
    K.txt(X, 300, 'a cardiac glycoside', { t: w(8, 0, 'cardiac glycosides'), size: 66, font: 'k' });
    K.txt(X, 420, '(ouabain: a relative used in the lab)', { t: w(8, 0, 'Ouabain'), size: 52, color: SOFT });
  });
  K.casePage(c(8, 1), c(8, 5) - 0.1, () => {
    K.txt(120, 60, 'Digoxin: the chain', { t: c(8, 1), size: 70, font: 'k' });
    K.chain(150, 200, [{ label: 'Na⁺/K⁺ pump blocked ✗', t: w(8, 1, 'blocks'), color: RED },
      { label: 'Na⁺ inside ↑', t: w(8, 2, 'sodium builds up') },
      { label: 'Na⁺/Ca²⁺ exchanger slows', t: w(8, 4, 'gradient is smaller') },
      { label: 'Ca²⁺ inside ↑ (more stored)', t: w(8, 4, 'less calcium leaves') },
      { label: 'stronger contraction', t: w(8, 4, 'contracts harder') }], { dir: 'v', step: 170, size: 60 });
    K.underline(150, 960, K.measure('stronger contraction', 60, 'k'), w(8, 4, 'contracts harder') + 0.4);
    K.polaroid(1260, 100, 480, 270, 'fl:02', c(8, 1) + 0.3, { caption: 'foxglove', rot: 3 });
    K.box(1130, 560, 680, 330, w(8, 3, 'sodium–calcium exchanger'), { fill: '#FFFDF7', width: 4 });
    K.txt(1160, 580, 'Na⁺/Ca²⁺ exchanger', { t: w(8, 3, 'sodium–calcium exchanger') + 0.2, size: 56, font: 'k' });
    K.txt(1160, 670, 'Na⁺ in · Ca²⁺ out', { t: w(8, 3, 'lets sodium in'), size: 52 });
    K.txt(1160, 750, 'powered by the Na⁺ gradient', { t: w(8, 3, 'powered by'), size: 48 });
    K.txt(1160, 820, '(more in part 2)', { t: w(8, 3, 'part two'), size: 42, color: SOFT });
  });
  K.casePage(c(8, 5), next(8), () => {
    K.caseCard(120, 110, 820, 400, { title: 'Two exam facts', t: c(8, 5), lines: [
      ['digoxin sits on the K⁺ site', w(8, 5, 'where potassium')], ['low blood K⁺ → more toxicity', w(8, 5, 'low blood potassium'), { color: RED }],
      ['classic: diuretic lowers K⁺', w(8, 5, 'diuretic')]] });
    stk(1060, 150, 760, 300, w(8, 5, 'low blood potassium') + 0.5, 'low K⁺ → more toxicity\n(K⁺ competes for\nthe same site)', { size: 52, gap: 66 });
    K.txt(120, 680, 'Toxicity:', { t: c(8, 6), size: 66, font: 'k' });
    [['nausea', 'nausea'], ['yellow-green vision', 'yellow-green'], ['arrhythmias', 'dangerous heart']]
      .forEach(([s, cue], i) => K.txt(160 + i * 560, 800, '• ' + s, { t: w(8, 6, cue), size: 58, color: i === 2 ? RED : INK }));
  });

  // ===== VO09 two more pumps [Notebook] =====
  card(K.S[9], next(9), 1, 4);
  K.page(K.S[9], next(9), () => {
    K.heading('The pump family', c(9, 0));
    K.table(X - 20, 200, [{ cells: ['Pump', 'Key facts'], t: c(9, 0) + 0.6 },
      { cells: ['Na⁺/K⁺', 'every cell · 3 out, 2 in'], t: c(9, 0) + 1.2 },
      { cells: ['Ca²⁺', 'inside ≈ 10,000× lower · SR (SERCA)'], t: c(9, 1) },
      { cells: ['H⁺/K⁺', 'parietal cells → acid · PPIs block it'], t: c(9, 2) }], { cols: [260, 780], rowH: 115, size: 48 });
    K.txt(X + 254, 670, '(PPI = omeprazole)', { t: w(9, 2, 'omeprazole'), size: 44, color: SOFT });
    K.mnemonic(X, 780, ['Salt', '~·', 'Calm', '~·', 'Acid'], [w(9, 3, 'salt,'), w(9, 3, 'salt,') + 0.3, w(9, 3, 'calm,'), w(9, 3, 'calm,') + 0.3, w(9, 3, 'acid.')], { size: 84, key: 'salt balance · calm cell · stomach acid', keyT: w(9, 3, 'Sodium–potassium keeps') });
  });

  // ===== VO10 exam trap 1 [Notebook] =====
  card(K.S[10], next(10), 1, 1);
  K.trap({ t0: K.S[10], t1: next(10), wrong: 'The pump creates the resting potential', wrongT: w(10, 0, 'the sodium'), right: ['K⁺ leak creates it', 'the pump keeps the gradient'], rightT: c(10, 2),
    why: [['pump\'s own charge: only a few mV', w(10, 1, 'few millivolts')]] });
  { const y = 840, bw = 900, t = w(10, 1, 'minus seventy'), o = { sfx: false, out: next(10) };
    K.box(X, y, bw, 60, t, { fill: '#FFFDF7', ...o });
    K.path(`M${X + 4} ${y + 30} L ${X + bw - 50} ${y + 30}`, { t: w(10, 2, 'potassium leaking'), dur: 0.8, width: 48, color: '#F2B6A0', ...o });
    K.path(`M${X + bw - 46} ${y + 30} L ${X + bw - 6} ${y + 30}`, { t: t + 0.6, dur: 0.3, width: 48, color: YEL, ...o });
    K.txt(X, y + 80, 'resting potential −70 to −90 mV', { t: t + 0.3, size: 42, color: SOFT, out: next(10) });
    K.txt(X + bw - 60, y + 80, 'pump', { t: t + 0.9, size: 42, out: next(10) }); }

  // ===== VO11 checkpoint 1 =====
  card3(K.S[11], next(11), 1, 17);
  K.mcq({ v: 11, t0: K.S[11], t1: next(11), title: 'Checkpoint 1', q: ['On digoxin + a diuretic that lowers K⁺.', 'Why is toxicity now more likely?'], qT: c(11, 1),
    opts: [['A', 'K⁺ activates digoxin'], ['B', 'less K⁺ competes for its site'], ['C', 'low K⁺ makes the pump faster'], ['D', 'K⁺ is needed to break it down']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(11, 1, s)), answer: 1,
    why: [['digoxin and K⁺ share one site outside the pump', w(11, 3, 'same site')], ['less K⁺ → more digoxin binds', w(11, 3, 'Less potassium')]] });

  // ===== VO12 Part 2: getting glucose in, uphill [Notebook → Cinema 3D B → Notebook] =====
  K.partTitle(K.S[12], c(12, 1) - 0.1, 2, 'Riding on sodium', 'glucose in, uphill', c(12, 0) + 0.8);
  F3(c(12, 1), c(12, 2), 2, 11, 16);
  K.cine(c(12, 1), c(12, 2), () => {
    K.txt(120, 110, 'a gut cell', { t: c(12, 1) + 0.2, size: 56, color: YEL });
    lab(120, 560, 'glucose piles up inside', 1100, 610, w(12, 1, 'more glucose inside'), { size: 52 });
    K.txt(120, 800, 'glucose: inside > gut → [uphill]', { t: w(12, 1, "That's uphill"), size: 62 });
    K.txt(120, 900, 'yet this carrier uses no ATP', { t: w(12, 1, 'no ATP'), size: 58 });
  });
  card3(c(12, 2), next(12), 2, 5);
  K.page(c(12, 2), c(12, 3) - 0.1, () => {
    K.txt(X, 90, 'analogy', { t: c(12, 2), size: 50, color: SOFT });
    K.txt(X, 170, 'a revolving door that needs two pushers', { t: w(12, 2, 'revolving door'), size: 56, font: 'k' });
    const dx = 1450, dy = 560, r = 190, tD = w(12, 2, 'revolving door') + 0.3;
    K.path(`M${dx + r} ${dy} a${r} ${r} 0 1 0 ${-2 * r} 0 a${r} ${r} 0 1 0 ${2 * r} 0`, { t: tD, dur: 0.7, width: 5, dash: '14 12' });
    K.path(`M${dx - r * 0.9} ${dy - r * 0.3} L${dx + r * 0.9} ${dy + r * 0.3} M${dx - r * 0.3} ${dy + r * 0.9} L${dx + r * 0.3} ${dy - r * 0.9}`, { t: tD + 0.3, dur: 0.6, width: 7, sfx: false });
    const tP = w(12, 2, 'same side');
    stick(1080, 400, tP); stick(1080, 600, tP + 0.3);
    K.arrow(1140, 470, 1250, 470, tP + 0.5, { bend: 0 }); K.arrow(1140, 670, 1250, 670, tP + 0.6, { bend: 0, sfx: false });
    K.txt(860, 400, 'Na⁺', { t: w(12, 2, 'in a hurry'), size: 60, font: 'k' });
    K.txt(840, 480, 'in a hurry', { t: w(12, 2, 'in a hurry') + 0.2, size: 44, color: SOFT });
    K.txt(840, 620, 'glucose', { t: w(12, 2, 'Sodium is the one'), size: 56, font: 'k' });
    K.txt(X, 860, 'turns only if both push from the same side', { t: w(12, 2, 'Sodium is the one') + 0.6, size: 50, color: SOFT });
  });
  K.page(c(12, 3), next(12), () => {
    K.heading('Sodium is desperate to get in', c(12, 3));
    K.bullets(X + 40, 240, [['far more Na⁺ outside', w(12, 3, 'far more')], ['inside is negative', w(12, 3, 'negative')]], { dot: true, size: 54, gap: 76 });
    K.txt(X + 560, 280, '← the pump did both', { t: w(12, 3, 'pump made'), size: 50, color: SOFT });
    K.txt(X, 440, 'one carrier couples them', { t: c(12, 4), size: 58, font: 'k' });
    K.arrow(880, 560, 1220, 880, w(12, 4, 'rushes in'), { bend: -0.05, width: 16, head: 46 });
    K.txt(860, 930, 'Na⁺ in: downhill', { t: w(12, 4, 'downhill'), size: 52 });
    K.path('M1235 885 L1340 885', { t: w(12, 4, 'drags glucose'), dur: 0.3, width: 4, dash: '10 10', sfx: false });
    K.arrow(1350, 880, 1700, 600, w(12, 4, 'drags glucose') + 0.2, { bend: 0.05, width: 6 });
    K.txt(1480, 520, 'glucose: uphill', { t: w(12, 4, 'uphill'), size: 52 });
  });

  // ===== VO13 the gut cell from one side to the other [Cinema 3D B → Theo tip → Notebook] =====
  F3(K.S[13], c(13, 1), 2, 0, 4);
  F3(c(13, 1), c(13, 2), 2, 4, 10);
  F3(c(13, 2), c(13, 3), 2, 13, 22);
  F3(c(13, 3), c(13, 4), 2, 22, 28);
  K.cine(K.S[13], c(13, 1), () => {
    K.txt(120, 900, 'follow one glucose', { t: K.S[13] + 0.3, size: 62, font: 'k' });
    K.txt(120, 100, 'gut', { t: K.S[13] + 0.6, size: 56, color: YEL });
    K.txt(1680, 100, 'blood', { t: K.S[13] + 0.9, size: 56, color: YEL });
  });
  K.cine(c(13, 1), c(13, 2), () => {
    lab(120, 300, 'SGLT1 (gut side)', 1100, 440, w(13, 1, 'SGLT1'), { size: 64 });
    K.txt(120, 760, '2 Na⁺ : 1 glucose', { t: w(13, 1, 'Two sodiums'), size: 66 });
    ring(500, 900, 110, 80, w(13, 1, 'Two sodiums') + 0.4);
    K.txt(120, 860, '(+ galactose)', { t: w(13, 1, 'Galactose'), size: 54 });
  });
  K.cine(c(13, 2), c(13, 3), () => {
    K.txt(120, 140, 'glucose piles up inside', { t: c(13, 2), size: 58 });
    lab(300, 700, 'GLUT2: out, downhill', 1380, 430, w(13, 2, 'GLUT2'), { size: 62 });
    K.txt(300, 800, '= facilitated diffusion', { t: w(13, 2, 'facilitated'), size: 54 });
  });
  K.cine(c(13, 3), c(13, 4), () => {
    lab(120, 300, 'Na⁺/K⁺ pump (blood side)', 1320, 620, w(13, 3, 'sodium–potassium pump'), { size: 60 });
    K.txt(120, 760, 'keeps Na⁺ low inside', { t: w(13, 3, 'keeps sodium low'), size: 62 });
    K.txt(120, 860, '→ SGLT1 keeps working', { t: w(13, 3, 'keep working'), size: 58 });
  });
  K.tipPage(c(13, 4), c(13, 5) - 0.1, { title: 'IN YOUR EXAM', h: 560, lines: [['glucose IN: SGLT1', w(13, 4, 'enters')], ['secondary active transport', w(13, 4, 'secondary active'), { indent: 40, size: 50 }],
    ['glucose OUT: GLUT2', w(13, 4, 'leaves into'), { y: 200 }], ['facilitated diffusion', w(13, 4, 'facilitated diffusion'), { indent: 40, size: 50, y: 280 }]] });
  card3(c(13, 5), next(13), 2, 25);
  K.page(c(13, 5), next(13), () => {
    K.heading('Why "secondary"?', c(13, 5));
    K.txt(X, 300, 'energy is second-hand', { t: w(13, 5, 'second-hand'), size: 66, font: 'k' });
    K.txt(X, 470, 'primary', { t: w(13, 5, 'The pump spends'), size: 70, font: 'k' });
    K.txt(X + 330, 480, '= the pump spends [ATP]', { t: w(13, 5, 'The pump spends') + 0.3, size: 60 });
    K.txt(X, 610, 'secondary', { t: w(13, 5, 'SGLT1 spends'), size: 70, font: 'k' });
    K.txt(X + 330, 620, '= SGLT1 spends the [gradient]', { t: w(13, 5, 'SGLT1 spends') + 0.3, size: 60 });
  });

  // ===== VO14 symport and antiport [Notebook] =====
  card3(K.S[14], c(14, 2), 2, 6);
  K.page(K.S[14], c(14, 2) - 0.1, () => {
    K.heading('Two ways to ride on sodium', c(14, 0));
    K.txt(X, 260, 'Symport', { t: w(14, 1, 'Symport'), size: 84, font: 'k' });
    K.arrow(X + 380, 300, X + 600, 300, w(14, 1, 'same way'), { bend: 0, width: 6 });
    K.arrow(X + 380, 350, X + 600, 350, w(14, 1, 'same way') + 0.2, { bend: 0, width: 6, sfx: false });
    K.txt(X + 640, 290, 'same way', { t: w(14, 1, 'same way') + 0.4, size: 54 });
    K.txt(X, 440, 'SGLT1: gut', { t: w(14, 1, 'SGLT is'), size: 58 });
    K.txt(X, 530, 'SGLT2: kidney, takes back most glucose', { t: w(14, 1, 'SGLT2'), size: 58 });
    K.box(X - 10, 660, 960, 170, w(14, 1, 'Remember'), { width: 4, color: SOFT, sfx: false });
    K.txt(X + 20, 680, 'from last video:', { t: w(14, 1, 'Remember') + 0.2, size: 44, color: SOFT });
    K.txt(X + 20, 745, 'renal threshold ≈ 10 mmol/L = [SGLT2 full]', { t: w(14, 1, 'ten millimoles'), size: 54 });
  });
  card(c(14, 2), next(14), 1, 3);
  K.page(c(14, 2), next(14), () => {
    K.txt(X, 90, 'Antiport', { t: c(14, 2), size: 84, font: 'k' });
    K.arrow(X + 380, 130, X + 600, 130, w(14, 2, 'opposite'), { bend: 0, width: 6 });
    K.arrow(X + 600, 180, X + 380, 180, w(14, 2, 'opposite') + 0.2, { bend: 0, width: 6, sfx: false });
    K.txt(X + 640, 120, 'opposite ways', { t: w(14, 2, 'opposite') + 0.4, size: 54 });
    K.txt(X, 290, 'Na⁺/Ca²⁺ exchanger', { t: c(14, 3), size: 60, font: 'k' });
    K.txt(X + 40, 370, '3 Na⁺ in · 1 Ca²⁺ out', { t: w(14, 3, 'three sodium'), size: 54 });
    K.txt(X + 40, 440, '← the one digoxin slows', { t: w(14, 3, 'digoxin'), size: 46, color: SOFT });
    K.txt(X, 540, 'Na⁺/H⁺ exchanger', { t: c(14, 4), size: 60, font: 'k' });
    K.txt(X + 40, 620, 'Na⁺ in · H⁺ out → pH control', { t: w(14, 4, 'hydrogen ions out'), size: 54 });
    K.txt(X + 40, 690, 'kidney: secretes acid', { t: w(14, 4, 'secretes acid'), size: 46, color: SOFT });
    K.txt(X, 810, '[Sym] = same · [Anti] = away', { t: w(14, 5, 'sym is same'), size: 76, font: 'k' });
    K.txt(X, 920, 'sugar rides along · Ca²⁺ and acid get thrown out', { t: w(14, 5, 'Sugar rides'), size: 46, color: SOFT });
  });

  // ===== VO15 case: cholera and a glass of salt and sugar [Case file → Cinema Flow 03 → Notebook] =====
  K.casePage(K.S[15], c(15, 3) + 0.2, () => {
    K.caseCard(120, 110, 760, 400, { title: 'Case: cholera', t: c(15, 0), lines: [
      ['severe watery diarrhoea', c(15, 0) + 0.8], ['many litres a day', w(15, 2, 'many litres'), { color: RED }], ['CFTR = the CF channel', w(15, 1, 'cystic fibrosis')]] });
    K.chain(1000, 110, [{ label: 'cholera toxin', t: c(15, 1) },
      { label: 'cAMP ↑', t: w(15, 1, 'cyclic AMP') },
      { label: 'CFTR forced open', t: w(15, 1, 'forces the CFTR') },
      { label: 'Cl⁻ pours into the gut', t: c(15, 2) },
      { label: 'Na⁺ + water follow', t: w(15, 2, 'Sodium and water'), color: RED }], { dir: 'v', step: 155, size: 56 });
    K.txt(120, 760, 'but SGLT1 still works', { t: c(15, 3), size: 72, font: 'k' });
    K.tick(820, 800, c(15, 3) + 0.6, { width: 9 });
    K.underline(120, 860, K.measure('but SGLT1 still works', 72, 'k'), c(15, 3) + 0.5);
  });
  FF(c(15, 3) + 0.2, c(15, 6), 3, { speed: 0.45 });
  K.cine(c(15, 3) + 0.2, c(15, 4) - 0.1, () => {
    K.txt(120, 560, 'glucose + Na⁺ by mouth', { t: w(15, 3, 'glucose and sodium'), size: 66, font: 'k' });
    K.txt(120, 680, '→ absorbed together (SGLT1)', { t: w(15, 3, 'absorbed together'), size: 60 });
    K.txt(120, 780, '→ [water follows] them back in', { t: w(15, 3, 'water follows'), size: 60 });
  });
  K.cine(c(15, 4), c(15, 6) - 0.1, () => {
    K.cineTitle(c(15, 4), 'Oral rehydration [solution]', { y: 100, size: 84 });
    stk(120, 300, 760, 190, w(15, 4, 'seventy-five'), 'ORS ≈ 75 Na⁺ · 75 glucose\n(mmol/L)', { size: 54, ding: true });
    K.txt(120, 580, 'credited with saving', { t: w(15, 4, 'credited'), size: 54 });
    K.txt(120, 660, 'tens of millions of lives', { t: w(15, 4, 'tens of millions'), size: 62, font: 'k' });
    K.txt(120, 820, 'sugar is the key', { t: c(15, 5), size: 70, font: 'k' });
    K.txt(120, 920, 'salt water alone: absorbed far less', { t: w(15, 5, 'Salt water alone'), size: 54 });
  });
  card3(c(15, 6), next(15), 2, 6);
  K.page(c(15, 6), next(15), () => {
    K.heading('The kidney version', c(15, 6));
    K.txt(X, 280, 'SGLT2 inhibitors', { t: w(15, 6, 'SGLT2 inhibitors'), size: 72, font: 'k' });
    K.txt(X, 380, '= the [-gliflozins]', { t: w(15, 6, 'gliflozins'), size: 60 });
    K.txt(X, 500, 'block glucose reabsorption', { t: w(15, 6, 'block glucose'), size: 56 });
    K.txt(X, 580, '→ glucose in the urine', { t: w(15, 6, 'in the urine'), size: 56 });
    K.txt(X, 700, 'used in type 2 diabetes', { t: w(15, 6, 'type 2'), size: 56, color: SOFT });
  });

  // ===== VO16 exam trap 2 [Notebook] =====
  card3(K.S[16], next(16), 2, 7);
  K.trap({ t0: K.S[16], t1: c(16, 2) - 0.1, wrong: ['SGLT1 is primary active,', 'because glucose moves uphill'], wrongT: c(16, 0) + 0.6, right: ['secondary: no ATP of its own', 'runs on the Na⁺ gradient'], rightT: c(16, 1) + 0.7,
    why: [['uphill ≠ primary', w(16, 1, 'Uphill')]] });
  K.page(c(16, 2), next(16), () => {
    K.heading('Proof: block the pump', c(16, 2));
    const ox = X + 40, oy = 660, gw = 820, gh = 340, t0 = c(16, 2) + 0.4;
    K.path(`M${ox} ${oy - gh} L ${ox} ${oy} L ${ox + gw} ${oy}`, { t: t0, dur: 0.5, width: 5 });
    K.txt(ox - 20, oy - gh - 60, 'glucose uptake', { t: t0 + 0.3, size: 40, color: SOFT, silent: true });
    K.txt(ox + gw - 100, oy + 15, 'time →', { t: t0 + 0.3, size: 40, color: SOFT, silent: true });
    K.path(`M${ox + 300} ${oy - gh} L ${ox + 300} ${oy}`, { t: w(16, 2, 'Block the'), dur: 0.4, width: 4, dash: '10 10', sfx: false });
    K.txt(ox + 310, oy - gh - 10, 'pump blocked', { t: w(16, 2, 'Block the') + 0.2, size: 44, color: RED });
    K.path(`M${ox} ${oy - 250} L ${ox + 300} ${oy - 250} C ${ox + 400} ${oy - 250}, ${ox + 470} ${oy - 220}, ${ox + 540} ${oy - 130} S ${ox + 700} ${oy - 20}, ${ox + gw - 20} ${oy - 15}`, { t: w(16, 2, 'still works'), dur: 1.6, width: 7, sfx: false });
    K.txt(ox + 560, oy - 200, 'slows as Na⁺ builds up', { t: w(16, 2, 'slows down'), size: 44 });
    K.txt(X, 740, 'the energy always came from the pump', { t: w(16, 2, 'energy was always'), size: 52, font: 'k' });
    K.txt(X, 880, '2nd trap:', { t: c(16, 3), size: 52, color: SOFT });
    stk(X + 260, 860, 640, 120, c(16, 3), 'out to blood = GLUT2', { size: 56 });
  });

  // ===== VO17 checkpoint 2 =====
  card3(K.S[17], next(17), 2, 6);
  K.mcq({ v: 17, t0: K.S[17], t1: next(17), title: 'Checkpoint 2', q: ['Why does oral rehydration solution', 'contain glucose as well as salt?'], qT: c(17, 1),
    opts: [['A', 'glucose kills the bacteria'], ['B', 'glucose closes CFTR'], ['C', 'SGLT1: Na⁺ + glucose in, water follows'], ['D', 'it replaces energy lost']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(17, 1, s)), answer: 2,
    why: [['cholera toxin leaves SGLT1 alone', w(17, 3, 'untouched')], ['glucose drags Na⁺ in → water follows', w(17, 3, 'water follows')]] });

  // ===== VO18 Part 3: when the cargo is too big [Notebook → Cinema Flow 04 → Notebook] =====
  K.partTitle(K.S[18], c(18, 1) - 0.1, 3, 'Vesicles', 'whole packages, in and out', c(18, 0) + 0.8);
  FF(c(18, 1), c(18, 4), 4, { speed: 0.4 });
  K.cine(c(18, 1), c(18, 3) - 0.1, () => {
    K.txt(120, 120, 'too big for any channel or carrier', { t: w(18, 1, 'too big'), size: 58 });
    K.txt(120, 220, '→ wrap it in membrane', { t: w(18, 1, 'wraps'), size: 58 });
    K.cineTitle(c(18, 2), '[Endocytosis]', { y: 700 });
    K.txt(120, 840, 'in, inside a vesicle · 3 kinds', { t: w(18, 2, 'vesicle'), size: 58 });
  });
  K.cine(c(18, 3), c(18, 4) - 0.1, () => {
    K.txt(120, 120, 'phagocytosis = [cell eating]', { t: c(18, 3), size: 70, font: 'k' });
    K.txt(120, 260, 'neutrophils · macrophages', { t: w(18, 3, 'Neutrophils'), size: 58 });
    K.txt(120, 350, 'actin-driven arms wrap it', { t: w(18, 3, 'actin'), size: 58 });
    K.txt(120, 820, '→ phagosome + lysosome', { t: w(18, 3, 'lysosome'), size: 62 });
    K.txt(120, 910, '→ acid enzymes digest it', { t: w(18, 3, 'acid enzymes'), size: 58 });
  });
  card(c(18, 4), next(18), 4, 2);
  K.page(c(18, 4), next(18), () => {
    K.heading('Three ways in', c(18, 4));
    const cols = [960, 1310, 1660], iy = 250;
    const f0 = c(18, 4) + 0.3, fx = cols[0];   // fork (eat)
    K.path(`M${fx} ${iy + 200} L${fx} ${iy + 80} M${fx - 30} ${iy} L${fx - 30} ${iy + 60} Q ${fx} ${iy + 100} ${fx + 30} ${iy + 60} L${fx + 30} ${iy} M${fx} ${iy} L${fx} ${iy + 70}`, { t: f0, dur: 0.6, width: 7, sfx: false });
    K.txt(fx, iy + 230, 'Phagocytosis', { t: f0 + 0.2, size: 46, font: 'k', align: 'center' });
    K.txt(fx, iy + 300, 'cell eating', { t: f0 + 0.4, size: 44, color: SOFT, align: 'center' });
    const cx = cols[1], t1 = w(18, 4, 'cell drinking');   // cup (drink)
    K.path(`M${cx - 60} ${iy + 40} L${cx + 60} ${iy + 40} L${cx + 45} ${iy + 200} L${cx - 45} ${iy + 200} Z M${cx + 58} ${iy + 80} q 50 10 40 50 q -8 30 -50 30`, { t: t1, dur: 0.6, width: 6, fill: '#FFFDF7', sfx: false });
    K.txt(cx, iy + 230, 'Pinocytosis', { t: t1 + 0.2, size: 46, font: 'k', align: 'center' });
    K.txt(cx, iy + 300, 'small sips, always', { t: w(18, 4, 'Small sips'), size: 44, color: SOFT, align: 'center' });
    const mx = cols[2], t2 = w(18, 5, 'Receptor-mediated');   // menu (order)
    K.box(mx - 65, iy + 10, 130, 190, t2, { width: 6, fill: '#FFFDF7', sfx: false });
    [50, 90, 130, 165].forEach((dy, i) => K.path(`M${mx - 40} ${iy + dy} L${mx + (i === 0 ? 40 : 25)} ${iy + dy}`, { t: t2 + 0.3 + i * 0.1, dur: 0.2, width: i === 0 ? 6 : 4, sfx: false }));
    K.txt(mx, iy + 230, 'Receptor-', { t: t2 + 0.2, size: 46, font: 'k', align: 'center' });
    K.txt(mx, iy + 285, 'mediated', { t: t2 + 0.4, size: 46, font: 'k', align: 'center', silent: true });
    K.txt(mx, iy + 355, 'the precise one', { t: w(18, 5, 'precise'), size: 44, color: SOFT, align: 'center' });
    K.mnemonic(X + 40, 760, ['Eat', '~·', 'Drink', '~·', 'Order'], [w(18, 6, 'eat,'), w(18, 6, 'eat,') + 0.3, w(18, 6, 'drink,'), w(18, 6, 'drink,') + 0.3, w(18, 6, 'order.')], { size: 96 });
  });

  // ===== VO19 ordering cholesterol: the LDL receptor [Cinema 3D C → Case file] =====
  F3(K.S[19], c(19, 1), 3, 0, 3);
  F3(c(19, 1), c(19, 2), 3, 3, 14);
  F3(c(19, 2), c(19, 3), 3, 14, 30);
  K.cine(K.S[19], c(19, 1) - 0.1, () => {
    K.txt(120, 90, 'receptor-mediated endocytosis', { t: K.S[19] + 0.2, size: 54, color: YEL });
    lab2(120, 420, 'LDL (carries cholesterol)', 1170, 330, w(19, 0, 'LDL'), c(19, 1) - 0.1);
  });
  K.cine(c(19, 1), c(19, 2) - 0.1, () => {
    lab2(120, 340, 'LDL receptor', 840, 500, w(19, 1, 'LDL receptors'), w(19, 1, 'clathrin-coated') - 0.3, { size: 60 });
    lab2(120, 860, 'clathrin-coated pit', 1380, 680, w(19, 1, 'clathrin-coated'), c(19, 2) - 0.1, { size: 60 });
  });
  K.cine(c(19, 2), c(19, 3) - 0.1, () => {
    K.txt(120, 200, 'pit sinks in', { t: c(19, 2), size: 58 });
    lab2(120, 300, 'dynamin pinches it off', 1300, 520, w(19, 2, 'dynamin'), w(19, 2, 'coat falls') - 0.2, { size: 60 });
    K.txt(120, 820, 'coat off · LDL released inside', { t: w(19, 2, 'coat falls'), size: 56 });
    K.txt(120, 920, 'receptor goes back to the surface: reused', { t: w(19, 2, 'goes back'), size: 56 });
  });
  K.casePage(c(19, 3), next(19), () => {
    K.caseCard(120, 110, 820, 520, { title: 'Case: heart attack at 30', t: c(19, 3), lines: [
      ['30 y · heart attack', w(19, 3, 'thirty-year-old')], ['cholesterol very high', w(19, 3, 'very high'), { color: RED }],
      ['yellow lumps on knuckle tendons', w(19, 3, 'yellow lumps')], ['(tendon xanthomas)', w(19, 3, 'knuckles'), { color: SOFT }], ['father: heart attack young', w(19, 3, 'father')]] });
    K.polaroid(1180, 90, 520, 292, '3d:03', c(19, 3) + 0.4, { caption: 'LDL receptor', rot: 3, off: 5 * 24 });
    K.txt(1060, 520, 'familial', { t: w(19, 4, 'familial'), size: 64, font: 'k' });
    K.txt(1060, 590, 'hypercholesterolaemia', { t: w(19, 4, 'familial') + 0.4, size: 64, font: 'k' });
    K.box(1040, 700, 760, 110, w(19, 4, 'faulty'), { width: 7, color: RED });
    K.txt(1075, 720, 'LDL receptor faulty', { t: w(19, 4, 'faulty') + 0.2, size: 62, font: 'k', color: RED });
    K.txt(120, 760, 'LDL stays in the blood', { t: w(19, 4, 'stays in the blood'), size: 54 });
    K.txt(120, 840, '→ builds up in artery walls', { t: w(19, 4, 'artery walls'), size: 54 });
    stk(1040, 880, 760, 120, c(19, 5), 'statins → more LDL receptors', { size: 52, ding: true });
  });

  // ===== VO20 exocytosis: calcium opens the door [Cinema Flow 05 → Notebook] =====
  FF(K.S[20], c(20, 4), 5, { speed: 0.4 });
  K.cine(K.S[20], c(20, 2) - 0.1, () => {
    K.cineTitle(K.S[20] + 0.2, '[Exocytosis]', { part: 'the reverse', y: 160 });
    K.txt(120, 330, 'vesicle fuses → contents out', { t: w(20, 0, 'fuses'), size: 60 });
    K.txt(120, 640, 'some: all the time (membrane proteins)', { t: w(20, 1, 'all the time'), size: 54 });
    K.txt(120, 730, 'others: stored, wait for a signal', { t: w(20, 1, 'store'), size: 54 });
    K.txt(120, 860, 'the signal = [Ca²⁺]', { t: w(20, 1, 'almost always calcium'), size: 72, font: 'k' });
  });
  K.cine(c(20, 2), c(20, 4) - 0.1, () => {
    K.txt(120, 70, 'at a nerve ending', { t: c(20, 2), size: 54, color: YEL });
    K.chain(120, 170, [{ label: 'impulse arrives', t: w(20, 2, 'impulse') },
      { label: 'Ca²⁺ channels open', t: w(20, 2, 'voltage-gated') },
      { label: 'Ca²⁺ rushes in', t: w(20, 2, 'Calcium rushes') },
      { label: 'SNAREs zip', t: w(20, 3, 'SNAREs') },
      { label: 'membranes fuse → release', t: w(20, 3, 'membranes fuse') }], { dir: 'v', step: 170, size: 58 });
  });
  card(c(20, 4), next(20), 5, 4);
  K.page(c(20, 4), next(20), () => {
    K.heading('Botulinum toxin', c(20, 4));
    stk(X - 10, 250, 1000, 300, w(20, 4, 'cuts the SNAREs'), 'cuts SNAREs → no ACh release\n→ limp muscle\n= flaccid paralysis (botulism)', { size: 56, ding: true });
    K.txt(X, 640, 'nerve–muscle junction: ACh can\'t get out', { t: w(20, 4, 'acetylcholine can'), size: 50 });
    K.txt(X, 760, 'tiny doses → relax overactive muscles', { t: w(20, 4, 'tiny doses'), size: 54, color: SOFT });
  });

  // ===== VO21 transcytosis, and one table [Notebook] =====
  card3(K.S[21], c(21, 2), 3, 21);
  K.page(K.S[21], c(21, 2) - 0.1, () => {
    K.heading('Transcytosis', c(21, 0));
    const t0 = w(21, 0, 'taken in'), y0 = 330, y1 = 640;
    K.box(1080, y0, 480, y1 - y0, c(21, 0) + 0.6, { width: 6, fill: '#FFFDF7' });
    K.txt(1320, y0 - 70, 'one cell', { t: c(21, 0) + 0.8, size: 44, color: SOFT, align: 'center' });
    dot(940, 485, 34, t0, '#BFE3E6');
    K.arrow(990, 485, 1150, 485, t0 + 0.2, { bend: 0 });
    dot(1320, 485, 34, w(21, 0, 'carried across'), '#BFE3E6');
    K.arrow(1210, 485, 1270, 485, w(21, 0, 'carried across') + 0.1, { bend: 0, sfx: false });
    K.arrow(1370, 485, 1490, 485, w(21, 0, 'released'), { bend: 0, sfx: false });
    K.arrow(1560, 485, 1630, 485, w(21, 0, 'released') + 0.3, { bend: 0, sfx: false });
    dot(1690, 485, 34, w(21, 0, 'released') + 0.4, '#BFE3E6');
    K.txt(X + 20, 700, 'in → across → out', { t: w(21, 0, 'other side'), size: 60, font: 'k' });
    K.txt(X + 20, 820, 'mother\'s IgG crosses the placenta', { t: w(21, 1, 'IgG'), size: 56 });
    K.txt(X + 20, 900, '→ protects the baby', { t: w(21, 1, 'protect the baby'), size: 50, color: SOFT });
  });
  K.theoOut(c(21, 2) - 0.2, next(21));
  K.page(c(21, 2), next(21), () => {
    K.heading('Everything on one page', c(21, 2), { x: 170 });
    const xs = [520, 960, 1400], rows = [340, 460, 580], t0 = c(21, 2) + 0.4;
    ['energy', 'example', 'key fact'].forEach((s, i) => K.txt(170, rows[i], s, { t: t0 + i * 0.2, size: 46, font: 'k', color: SOFT, silent: true }));
    K.path('M170 320 L1840 316', { t: t0, dur: 0.5, width: 4, sfx: false });
    [[w(21, 2, 'Primary active'), 'Primary', ['ATP directly', 'Na⁺/K⁺ pump', '3 Na⁺ out : 2 K⁺ in']],
      [c(21, 3), 'Secondary', ['Na⁺ gradient', 'SGLT1 · Na⁺/Ca²⁺', 'sym / anti']],
      [c(21, 4), 'Vesicular', ['ATP moves membrane', 'LDL in · ACh out', 'Ca²⁺ triggers release']]]
      .forEach(([t, head, cells], j) => { K.txt(xs[j], 225, head, { t, size: 62, font: 'k' });
        if (j) K.path(`M${xs[j] - 30} 220 L${xs[j] - 28} 660`, { t, dur: 0.4, width: 3, color: '#9a938a', sfx: false });
        cells.forEach((s, i) => K.txt(xs[j], rows[i], s, { t: t + 0.6 + i * 0.5, size: 48, silent: true })); });
    K.txt(170, 760, 'all three need energy = [active]', { t: c(21, 5), size: 72, font: 'k' });
    K.txt(170, 880, 'spends ATP · borrows from the pump · bends membrane', { t: w(21, 5, 'The first spends'), size: 50, color: SOFT });
  });

  // ===== VO22 exam trap 3 [Notebook] =====
  card(K.S[22], next(22), 5, 2);
  K.trap({ t0: K.S[22], t1: c(22, 2) - 0.1, wrong: ['Botulinum toxin blocks', 'the ACh receptor on the muscle'], wrongT: c(22, 0) + 0.6, right: ['works inside the nerve ending:', 'ACh is never released'], rightT: c(22, 1) + 0.6 });
  K.page(c(22, 2), next(22), () => {
    K.heading('Sending or receiving?', c(22, 2), { y: 60 });
    const t0 = c(22, 2) + 0.3;
    K.path('M820 300 C 1000 260, 1180 300, 1220 420 C 1240 520, 1180 640, 1000 660 C 900 670, 840 640, 820 600', { t: t0, dur: 0.8, width: 6, fill: '#FFFDF7' });
    [[960, 420], [1060, 500], [940, 560]].forEach(([x, y], i) => dot(x, y, 26, t0 + 0.5 + i * 0.1, '#BFE3E6'));
    K.path('M1300 260 L1300 700', { t: t0 + 0.3, dur: 0.4, width: 4, dash: '10 12', sfx: false });
    K.txt(1300, 720, 'gap', { t: t0 + 0.5, size: 42, color: SOFT, align: 'center' });
    K.path('M1380 280 L1820 276 L1824 680 L1378 684 Z', { t: t0 + 0.4, dur: 0.7, width: 6, fill: '#F6E1DA' });
    [340, 450, 560].forEach((y, i) => K.path(`M1380 ${y} l 24 0 m -24 26 l 24 0`, { t: t0 + 0.8 + i * 0.1, dur: 0.2, width: 5, sfx: false }));
    K.txt(840, 190, 'SENDING', { t: t0 + 0.2, size: 54, font: 'k' });
    K.txt(1400, 190, 'RECEIVING', { t: t0 + 0.4, size: 54, font: 'k' });
    K.txt(820, 760, 'botulinum: SNAREs cut', { t: t0 + 0.6, size: 50 });
    K.cross(1150, 430, t0 + 0.8);
    K.txt(1440, 400, 'myasthenia', { t: w(22, 2, 'myasthenia gravis'), size: 52, font: 'k' });
    K.txt(1440, 470, 'gravis', { t: w(22, 2, 'myasthenia gravis') + 0.2, size: 52, font: 'k', silent: true });
    K.txt(1440, 560, 'antibodies vs', { t: w(22, 2, 'antibodies'), size: 46 });
    K.txt(1440, 615, 'the receptor', { t: w(22, 2, 'antibodies') + 0.2, size: 46, silent: true });
    stk(X + 160, 860, 760, 120, c(22, 3), 'sending or receiving?', { size: 60, ding: true });
  });

  // ===== VO23 checkpoint 3 =====
  card3(K.S[23], next(23), 3, 12);
  K.mcq({ v: 23, t0: K.S[23], t1: next(23), title: 'Checkpoint 3', q: ['Very high LDL from birth: cells can\'t', 'take LDL in. Which process is faulty?'], qT: c(23, 1),
    opts: [['A', 'phagocytosis'], ['B', 'pinocytosis'], ['C', 'receptor-mediated endocytosis'], ['D', 'exocytosis']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(23, 1, s)), answer: 2,
    why: [['LDL binds its receptor in clathrin-coated pits', w(23, 3, 'clathrin-coated')], ['faulty receptor = familial hypercholesterolaemia', w(23, 3, 'familial')]] });

  // ===== VO24 recap + final question [Notebook: one screenshot-able page] =====
  K.theoOut(K.S[24] - 0.2, c(24, 6));
  K.page(K.S[24], c(24, 6) - 0.1, () => {
    K.heading('Recap', c(24, 0), { x: 170, y: 60 });
    const xs = [150, 720, 1290], ys = [230, 590];
    [['3 Na⁺ out · 2 K⁺ in · 1 ATP', 'gradients · −charge · cell volume', w(24, 1, 'three sodium')],
      ['3 salts out, 2 bananas in', 'digoxin → Ca²⁺ ↑ → stronger beat', w(24, 1, 'Three salts')],
      ['Salt · Calm · Acid', 'Na⁺/K⁺ · Ca²⁺ · H⁺/K⁺ pumps', c(24, 3)],
      ['Sym = same · Anti = away', 'runs on the Na⁺ gradient', w(24, 4, 'Sym is same')],
      ['SGLT1 in · GLUT2 out', 'why ORS needs sugar', w(24, 4, 'Glucose enters')],
      ['Eat · Drink · Order', 'LDL pits · Ca²⁺ → exocytosis', c(24, 5)]]
      .forEach(([s, cap, t], i) => { const x = xs[i % 3], y = ys[Math.floor(i / 3)], m = K.measure(s, 54, 'k');
        stk(x, y, 540, 140, t, s, { size: m > 460 ? Math.floor(54 * 460 / m) : 54 });
        K.txt(x + 10, y + 180, cap, { t: t + 0.6, size: 42, color: SOFT }); });
    K.txt(990, 960, 'low K⁺ → digoxin toxicity · botulinum stops exocytosis', { t: w(24, 2, 'Low potassium'), size: 44, align: 'center' });
  });
  card3(c(24, 6), next(24), 1, 2);
  K.page(c(24, 6), next(24), () => {
    const s = K.sticky(X + 20, 150, 1000, 560, c(24, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Every Na⁺/K⁺ pump stops.', { t: w(24, 6, 'every sodium'), size: 58, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'Why does the cell', { t: w(24, 6, 'slowly swell'), size: 58, font: 'k', silent: true });
    K.txt(s.x, s.y + 190, 'slowly swell?', { t: w(24, 6, 'slowly swell') + 0.3, size: 58, font: 'k', silent: true });
    K.doodle.cell(X + 820, 560, 60, 48, w(24, 6, 'stopped'), { width: 5 });
    K.doodle.cell(X + 820, 560, 100, 80, w(24, 6, 'slowly swell') + 0.5, { width: 4, dash: '12 10' });
    K.txt(X + 20, 800, 'answer in the comments ↓', { t: w(24, 6, 'Write your'), size: 60 });
  });

  // ===== VO25 end screen =====
  K.endScreen(K.S[25], { title: 'Water\nosmosis & tonicity', titleT: w(25, 0, 'Water.'), sub: 'and how cells keep their size', bye: 'See you there.', byeT: w(25, 1, 'See you'),
 });
  K.txt(800, 978, 'Sources: Guyton & Hall 14e · Boron & Boulpaep 3e · Ganong 26e', { t: K.S[25] + 1.6, size: 32, color: SOFT, align: 'center', silent: true, out: K.END + 1 });
  K.txt(800, 1018, 'WHO/UNICEF ORS (2006) · Goldstein & Brown, ATVB 2009', { t: K.S[25] + 1.8, size: 32, color: SOFT, align: 'center', silent: true, out: K.END + 1 });
  K.txt(560, 705, 'free mnemonic sheet in the description ↓', { t: K.S[25] + 1.2, size: 44, color: SOFT, align: 'center', out: K.END + 1 });
});
