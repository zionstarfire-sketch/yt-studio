// Water: osmosis, osmolarity, tonicity, cell volume (VO01-VO26). Data only: builders live in tools/kit.js.
// Main look = Notebook (counting particles, two worked calculations). Breaks: Cinema (K.full + K.cine, white ink) and Case file.
// Flow frame sets (renders/phys-01-10-18-water-osmosis/flow, 1280x720, 24 fps, 6 s each):
//   01 wilted plant reviving · 02 IV drip bag · 03 ocean waves · 04 salt dissolving in a glass · 05 a cell swelling and recovering
// 3D frame sets (renders/phys-01-10-18-water-osmosis/3d, 24 fps) from edit/3d.html:
//   c01 = A osmosis chamber (26 s): 0-3 tank · 3-8 water crosses both ways · 8-13 right level rises · 14-16 piston lowers · 16-21 piston pushes level back · 21-26 equilibrium
//   c02 = B four beakers (30 s): 0-2.4 wide ISO|HYPO|HYPER|UREA · 3.4-7.4 iso · 8.4-12.6 hypo swells · 12.6 bursts · 13-15 ghost · 15.4-20.4 hyper crenates · 21.4-27.8 urea: slips in, swells, bursts · 28-30 ghost
//   c03 = C pump-leak cell (30 s): 0-3.5 wide · 3.5-7.5 leak · 7.6-13 pump (3 Na+ out, 2 K+ in) · 13-15 pump greys out · 15-21.5 swells · 21.5-23 channels open · 23-28.5 RVD shrinks back
// Label arrow targets: `node tools/proj3d.js "videos/phys-01-10-18-water-osmosis/edit/3d.html?s=B" <times>` (1920×1080).
// No viva moment: the script has no viva section (needs a spoken "Viva question" + 5 s pause); add one to script.md first.
Kit({
  vid: '/videos/phys-01-10-18-water-osmosis', n: 26,
  sets: {
    new: { frames: '/renders/phys-01-10-18-water-osmosis/flow', clips: 'videos/phys-01-10-18-water-osmosis/clips' },
    '3d': { frames: '/renders/phys-01-10-18-water-osmosis/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const next = v => K.next(v);
  const WAT = '#7FB9E6', NA = '#F2A03D', CL = '#5FBF7F', PROT = '#E9DCC7';
  const F3 = (t0, t1, n, from, to, o = {}) => K.full(t0, t1, '3d:0' + n, { speed: Math.min(1, (to - from) / Math.max(0.1, t1 - t0)), off: Math.round(from * 24), label: o.label || `3D ${n}` });
  const card = (t0, t1, ref, o = {}) => K.clip(t0, t1, ref, o);
  const card3 = (t0, t1, n, from) => K.clip(t0, t1, '3d:0' + n, { speed: 0.4, off: Math.round(from * 24) });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 `;
  const dot = (cx, cy, r, t, fill, o = {}) => K.path(ell(cx, cy, r, r), { t, dur: 0.25, width: 3, fill, sfx: false, ...o });
  // a lipid bilayer band from x0 to x1 (skipping [g0,g1]), heads on rows yT and yB
  const bilayer = (x0, x1, yT, yB, t, gaps = []) => { let h = '', tl = '';
    for (let x = x0; x <= x1; x += 34) { if (gaps.some(([a, b]) => x > a - 20 && x < b + 20)) continue;
      h += ell(x, yT, 13, 13) + ell(x, yB, 13, 13); tl += `M${x - 5} ${yT + 13} L${x - 5} ${yT + 48} M${x + 5} ${yT + 13} L${x + 5} ${yT + 48} M${x - 5} ${yB - 13} L${x - 5} ${yB - 48} M${x + 5} ${yB - 13} L${x + 5} ${yB - 48} `; }
    K.path(tl, { t: t + 0.3, dur: 0.8, width: 2.5, color: SOFT, sfx: false }); K.path(h, { t, dur: 1.0, width: 3, fill: '#F3C9A8' }); };

  // ===== VO01 hook: the plant and the runner [Cinema → Case file] =====
  K.full(K.S[1], c(1, 1), 'new:01', { speed: Math.min(1, 6 / (c(1, 1) - K.S[1])), label: 'Flow 01 plant' });
  K.cine(K.S[1], c(1, 1) - 0.1, () => {
    K.cineTitle(K.S[1] + 0.3, 'Nobody pumps the [water]', { y: 120 });
    K.txt(120, 280, 'wilted → standing in an hour', { t: w(1, 0, 'within an hour'), size: 54 });
  });
  K.casePage(c(1, 1), next(1), () => {
    K.caseCard(120, 110, 820, 430, { title: 'Marathon runner', t: c(1, 1), lines: [
      ['plain water at every station', w(1, 1, 'plain water')], ['1 h after the finish:', w(1, 1, 'An hour after')], ['confused · vomiting', w(1, 1, 'confused')],
      ['Na⁺ 125 mmol/L', w(1, 1, 'Sodium'), { color: RED }]] });
    K.txt(1060, 140, 'same physics as the plant', { t: w(1, 2, 'Same physics'), size: 58 });
    K.txt(1060, 240, '→ [brain cells swell]', { t: w(1, 2, 'brain cells'), size: 62, font: 'k' });
    K.txt(1060, 350, 'inside a closed skull', { t: w(1, 2, 'closed skull'), size: 54, color: SOFT });
    K.txt(120, 640, 'normal Na⁺ 135–145', { t: w(1, 1, 'Sodium') + 0.6, size: 50, color: SOFT });
    K.theo('surprised', 1420, 500, 540, { t: w(1, 1, 'confused') });
  });

  // ===== VO02 roadmap [Notebook] =====
  card(K.S[2], next(2), 'new:05', { speed: 0.4 });
  K.page(K.S[2], next(2), () => {
    K.heading('By the end you can…', c(2, 0));
    K.bullets(X + 60, 260, [['calculate osmolarity', w(2, 1, 'Work out')], ['predict swell / shrink / stay', w(2, 2, 'Predict')], ['explain volume regulation', w(2, 3, 'explain how')]], { tick: true, size: 58, gap: 95 });
    [['1  Osmosis', 'Osmosis and'], ['2  Tonicity', 'Tonicity.'], ['3  Cell volume', 'Cell volume']].forEach(([s, cue], i) => K.txt(X, 610 + i * 105, s, { t: w(2, 4, cue), size: 64, font: 'k' }));
    K.txt(X, 930, '+ a checkpoint after each', { t: w(2, 4, 'Checkpoint'), size: 48, color: SOFT });
    K.theo('explain', 1490, 600, 440, { t: c(2, 0) + 0.4 });
  });

  // ===== VO03 quick recall =====
  card(K.S[3], next(3), 'new:04', { speed: 0.4 });
  K.recall({ v: 3, t0: K.S[3], t1: next(3), items: [
    ['Na⁺ out / K⁺ in per ATP?', w(3, 1, 'One.'), '3 Na⁺ out · 2 K⁺ in · per ATP', w(3, 5, 'Three sodium')],
    ['Gut glucose uptake rides on Na⁺: which transporter?', w(3, 2, 'Two.'), 'SGLT = secondary active', w(3, 6, 'SGLT')],
    ['Membrane twice as thick: diffusion rate?', w(3, 3, 'Three.'), 'thickness ×2 → rate ÷2', w(3, 7, 'halves')]] });
  K.page(w(3, 5, 'comes back'), next(3), () => {
    K.txt(X + 760, 398, 'back today!', { t: w(3, 5, 'comes back'), size: 48 });
    K.circle(X + 860, 428, 130, 44, w(3, 5, 'comes back') + 0.4);
  });

  // ===== VO04 Part 1: water chases particles [Notebook → Cinema 3D A → Notebook] =====
  card(K.S[4], c(4, 2), 'new:02', { speed: 0.4 });
  K.partTitle(K.S[4], c(4, 2) - 0.1, 1, 'Osmosis', 'from a drip bag to a swollen brain', w(4, 1, 'drip bag'));
  F3(c(4, 2), c(4, 3), 1, 0.2, 8);
  F3(c(4, 3), c(4, 4), 1, 8, 13.5);
  K.cine(c(4, 2), c(4, 4) - 0.1, () => {
    lab(760, 110, 'membrane', 1070, 300, w(4, 2, 'by a membrane'));
    K.txt(120, 330, 'water ✓', { t: w(4, 2, 'Water can cross'), size: 64, font: 'k' });
    K.txt(120, 420, 'salt [✗]', { t: w(4, 2, "Salt can't"), size: 64, font: 'k' });
    lab(120, 560, 'pure\nwater', 650, 650, w(4, 2, 'Pure water'));
    K.txt(1420, 120, 'salt water', { t: w(4, 2, 'salt water on'), size: 54, color: INK });
    K.arrow(1500, 190, 1380, 560, w(4, 2, 'salt water on') + 0.4, { sfx: false, color: INK });
    K.txt(1660, 330, 'level ↑', { t: w(4, 3, 'level rises'), size: 64, font: 'k', color: INK });
    K.arrow(1720, 420, 1640, 570, w(4, 3, 'level rises') + 0.3, { sfx: false, color: INK });
    K.txt(120, 820, 'water → towards the salt', { t: w(4, 3, 'towards the salt'), size: 58 });
  });
  card3(c(4, 4), next(4), 1, 5);
  K.page(c(4, 4), c(4, 5) - 0.1, () => {
    K.heading('Why? Less free water', c(4, 4));
    const bx = X, by = 270, bw = 960, bh = 400, mx = bx + bw / 2;
    K.box(bx, by, bw, bh, w(4, 4, 'cross both'), { width: 5 });
    K.path(`M${mx} ${by - 10} L${mx} ${by + bh + 10}`, { t: w(4, 4, 'cross both') + 0.3, dur: 0.4, width: 5, dash: '14 12' });
    const L = [], R = []; for (let i = 0; i < 24; i++) L.push([bx + 50 + (i % 6) * 66 + (Math.floor(i / 6) % 2) * 30, by + 60 + Math.floor(i / 6) * 85]);
    for (let i = 0; i < 12; i++) R.push([mx + 60 + (i % 4) * 100, by + 60 + Math.floor(i / 4) * 125]);
    K.path(L.map(([x, y]) => ell(x, y, 13, 13)).join(''), { t: w(4, 4, 'Water molecules'), dur: 0.8, width: 3, fill: WAT, sfx: false });
    K.path(R.map(([x, y]) => ell(x, y, 13, 13)).join(''), { t: w(4, 4, 'Water molecules') + 0.3, dur: 0.8, width: 3, fill: WAT, sfx: false });
    const S = []; for (let i = 0; i < 9; i++) S.push([mx + 105 + (i % 3) * 120, by + 115 + Math.floor(i / 3) * 125]);
    K.path(S.map(([x, y]) => ell(x, y, 26, 26)).join(''), { t: w(4, 4, 'taken up by salt'), dur: 0.8, width: 4, fill: NA, sfx: false });
    K.txt(mx + 40, by + bh + 20, 'salt takes up space', { t: w(4, 4, 'taken up by salt') + 0.3, size: 46 });
    K.txt(bx + 20, by + bh + 20, 'all free water', { t: w(4, 4, 'less free water'), size: 46 });
    [0, 1, 2].forEach(i => K.arrow(mx - 90, by + 120 + i * 60, mx + 90, by + 120 + i * 60, w(4, 4, 'More water crosses') + i * 0.2, { bend: 0, width: 7, sfx: i ? false : undefined }));
    K.arrow(mx + 70, by + 330, mx - 70, by + 330, w(4, 4, 'comes back'), { bend: 0, width: 4, sfx: false, color: SOFT });
    K.txt(bx, 800, 'more go L → R than come back = [net flow]', { t: w(4, 4, 'comes back') + 0.4, size: 48, font: 'k' });
  });
  card3(c(4, 5), next(4), 1, 12);
  K.page(c(4, 5), next(4), () => {
    K.txt(X, 140, 'Water [chases] particles', { t: w(4, 5, 'water chases'), size: 92, font: 'k' });
    K.txt(X, 270, '(analogy)', { t: w(4, 5, 'water chases') + 0.5, size: 44, color: SOFT });
    stk(X - 20, 420, 1000, 330, w(4, 5, 'In your exam'), 'osmosis = net movement of water\nacross a semipermeable membrane\nlow solute → high solute', { size: 56, ding: true, gap: 82 });
  });

  // ===== VO05 through what? [Notebook: 2D membrane + aquaporin] =====
  card3(K.S[5], next(5), 1, 5);
  K.page(K.S[5], next(5), () => {
    K.heading('Through what?', c(5, 0));
    const yT = 400, yB = 520, gx = X + 720;
    bilayer(X + 20, X + 1000, yT, yB, c(5, 0) + 0.6, [[gx - 70, gx + 70]]);
    K.txt(X, 250, 'lipid bilayer: [slow]', { t: w(5, 0, 'lipid bilayer'), size: 54 });
    dot(X + 250, yT + 60, 13, w(5, 0, 'slowly'), WAT);
    K.path(`M${X + 250} ${yT - 70} L${X + 250} ${yB + 70}`, { t: w(5, 0, 'slowly') + 0.2, width: 4, dash: '6 12', color: SOFT });
    K.path(`M${gx - 70} ${yT - 30} C ${gx - 30} ${yT + 20}, ${gx - 30} ${yB - 20}, ${gx - 70} ${yB + 30} L${gx - 110} ${yB + 30} L${gx - 110} ${yT - 30} Z M${gx + 70} ${yT - 30} C ${gx + 30} ${yT + 20}, ${gx + 30} ${yB - 20}, ${gx + 70} ${yB + 30} L${gx + 110} ${yB + 30} L${gx + 110} ${yT - 30} Z`,
      { t: w(5, 1, 'aquaporins'), dur: 0.7, width: 5, fill: '#C9DDE6' });
    K.path([0, 1, 2, 3, 4, 5].map(i => ell(gx, yT - 80 + i * 52, 12, 12)).join(''), { t: w(5, 1, 'aquaporins') + 0.6, dur: 0.6, width: 3, fill: WAT, sfx: false });
    K.arrow(gx + 150, yT - 60, gx + 150, yB + 60, w(5, 1, 'aquaporins') + 0.9, { bend: 0, width: 6 });
    K.txt(gx - 160, 250, 'aquaporin: [fast]', { t: w(5, 1, 'water channels'), size: 54 });
    K.txt(X, 650, 'packed in red cells · kidney tubules', { t: w(5, 1, 'Red cells'), size: 54 });
    K.txt(X, 750, 'AQP2 + ADH → concentrated urine', { t: w(5, 2, 'antidiuretic'), size: 60, font: 'k' });
    K.txt(X, 850, '(kidney course)', { t: w(5, 2, 'kidney course'), size: 46, color: SOFT });
  });

  // ===== VO06 osmotic pressure [Cinema 3D A → Notebook] =====
  F3(K.S[6], c(6, 2), 1, 13.5, 22.5);
  K.cine(K.S[6], c(6, 2) - 0.1, () => {
    lab(780, 110, 'piston: push', 1350, 240, w(6, 0, 'piston'));
    K.txt(120, 330, 'push hard enough', { t: w(6, 0, 'Push hard'), size: 54 });
    K.txt(120, 410, '→ water stops', { t: w(6, 0, 'stops moving'), size: 54 });
    K.txt(120, 860, 'pressure to stop it = [osmotic pressure]', { t: w(6, 1, 'osmotic pressure'), size: 72, font: 'k' });
  });
  card3(c(6, 2), next(6), 1, 23);
  K.page(c(6, 2), next(6), () => {
    K.heading("Van 't Hoff", c(6, 2));
    K.txt(X, 250, 'π = nCRT', { t: w(6, 2, 'Hoff'), size: 110, font: 'k' });
    K.txt(X + 560, 250, 'n = particles per molecule', { t: w(6, 2, 'number of dissolved'), size: 44 });
    K.txt(X + 560, 310, 'C = concentration', { t: w(6, 2, 'number of dissolved') + 0.4, size: 44 });
    K.txt(X + 560, 370, 'T = temperature', { t: w(6, 2, 'temperature'), size: 44 });
    K.txt(X, 470, 'number, [not size]', { t: w(6, 2, 'Not their size'), size: 70, font: 'k' });
    K.underline(X, 560, 560, w(6, 2, 'Just how many'));
    K.txt(X, 650, '1 mOsm/L ≈ 19.3 mmHg  (37 °C)', { t: w(6, 3, 'nineteen'), size: 58 });
    K.txt(X, 740, 'plasma ≈ 300 → ≈ [5,400 mmHg] ≈ 7 atm', { t: w(6, 4, 'five and a half'), size: 58 });
    K.txt(X, 860, 'tiny change in particles → lots of water', { t: w(6, 5, 'tiny change'), size: 50, color: SOFT });
  });

  // ===== VO07 counting particles [Cinema Flow 04 → Notebook] =====
  K.full(K.S[7], c(7, 1), 'new:04', { speed: 0.8, label: 'Flow 04 salt' });
  K.cine(K.S[7], c(7, 1) - 0.1, () => {
    K.cineTitle(K.S[7] + 0.2, 'The [osmole] counts particles', { part: 'Counting particles' });
    K.txt(120, 640, 'NaCl → Na⁺ + Cl⁻', { t: w(7, 0, 'osmole'), size: 70, font: 'k' });
  });
  card(c(7, 1), next(7), 'new:04', { speed: 0.4, off: 100 });
  K.page(c(7, 1), next(7), () => {
    K.heading('Count the pieces', c(7, 1));
    const row = (y, name, cue, dots, n, sub) => { K.txt(X, y, name, { t: cue, size: 60, font: 'k' });
      dots.forEach(([dx, r, f], i) => dot(X + 400 + dx, y + 38, r, cue + 0.3 + i * 0.25, f));
      K.txt(X + 720, y, '= ' + n, { t: cue + 0.9, size: 64, font: 'k' });
      if (sub) K.txt(X + 340, y + 78, sub, { t: cue + 0.6, size: 38, color: SOFT }); };
    row(250, 'glucose', w(7, 1, 'Glucose'), [[0, 22, '#B9A88E']], 1);
    row(400, 'NaCl', w(7, 2, 'Salt does split'), [[0, 22, NA], [60, 22, CL]], 2, 'Na⁺ + Cl⁻');
    row(550, 'CaCl₂', w(7, 3, 'Calcium chloride'), [[0, 22, '#E7E2D8'], [60, 22, CL], [120, 22, CL]], 3, 'Ca²⁺ + 2 Cl⁻');
    row(700, 'albumin', w(7, 4, 'albumin'), [[40, 55, PROT]], 1, '');
    K.highlight(X + 720, 790, 90, w(7, 4, 'still counts') + 0.2, 16);
    K.mnemonic(X, 860, ['Count', '~the', 'pieces,', '~not', '~the', 'weight'], [w(7, 5, 'count'), w(7, 5, 'the'), w(7, 5, 'pieces'), w(7, 5, 'not'), w(7, 5, 'the weight'), w(7, 5, 'weight')], { size: 64 });
  });

  // ===== VO08 osmolarity vs osmolality [Notebook] =====
  card(K.S[8], next(8), 'new:04', { speed: 0.4, off: 40 });
  K.page(K.S[8], next(8), () => {
    K.txt(X, 60, 'Two words examiners swap', { t: c(8, 0), size: 52, color: SOFT });
    const y = 160, rx = X + 530;
    K.compare(X, y, { title: 'Osmolarity', t: w(8, 1, 'Osmolarity'), items: [['per [L] of solution', w(8, 1, 'per litre')], ['R → litRe', w(8, 2, 'litRe')]] },
      { title: 'Osmolality', t: w(8, 1, 'Osmolality'), items: [['per [kg] of water', w(8, 1, 'per kilogram')], ['L → kiLogram', w(8, 2, 'kiLogram')]] }, { w: 470, size: 54 });
    const rw = K.measure('R', 66, 'k'), lw = K.measure('l', 66, 'k');
    K.circle(X + K.measure('Osmola', 66, 'k') + rw / 2, y + 42, 32, 46, w(8, 2, 'Osmola-R-ity'));
    K.circle(rx + K.measure('Osmola', 66, 'k') + lw / 2, y + 42, 26, 46, w(8, 2, 'Osmola-L-ity'));
    K.txt(X, 560, 'body fluids: ≈ the same number', { t: w(8, 3, 'almost the same'), size: 56 });
    K.txt(X, 650, 'labs measure osmolality (osmometer)', { t: w(8, 3, 'osmometer'), size: 56 });
    K.txt(X, 790, 'normal plasma: [275–295 mOsm/kg]', { t: w(8, 4, 'two hundred'), size: 66, font: 'k' });
  });

  // ===== VO09 worked example: the drip bag [Cinema Flow 02 → Notebook] =====
  K.full(K.S[9], c(9, 1), 'new:02', { speed: 0.6, label: 'Flow 02 drip' });
  K.cine(K.S[9], c(9, 1) - 0.1, () => {
    K.cineTitle(K.S[9] + 0.2, '[0.9%] NaCl', { part: 'Worked example' });
    K.txt(120, 700, '"normal saline"', { t: w(9, 0, 'Normal saline'), size: 64 });
  });
  card(c(9, 1), next(9), 'new:02', { speed: 0.4, off: 80 });
  K.worked({ t0: c(9, 1), t1: next(9), title: 'Worked example: 0.9% saline', given: [['NaCl ≈ 58.5 g/mol · splits into 2 ions', w(9, 2, 'One mole')]],
    steps: [['0.9% = 9 g per litre', w(9, 1, 'nine grams')], ['9 ÷ 58.5 ≈ 154 mmol/L', w(9, 2, 'one hundred and fifty-four')], ['154 × 2 = 308 mOsm/L (on paper)', w(9, 3, 'splits into two')],
      ['× 0.93 (ions stick together) ≈ 286', w(9, 4, 'stick together'), { note: 'real', noteT: w(9, 4, 'effective value') }]],
    answer: ['≈ plasma → isotonic', w(9, 5, 'particle count matches')] });

  // ===== VO10 worked example: plasma osmolality [Notebook] =====
  card(K.S[10], next(10), 'new:02', { speed: 0.4, off: 20 });
  K.worked({ t0: K.S[10], t1: next(10), title: 'Estimate plasma osmolality', steps: [
    ['Posm ≈ [2 × Na⁺] + glucose + urea', w(10, 1, 'Two times'), { note: '(mmol/L)', noteT: w(10, 1, 'millimoles') }],
    ['2 × counts the partner anions (Cl⁻, HCO₃⁻)', w(10, 2, 'negative partner')],
    ['2 × 140 + 5 + 5', w(10, 3, 'Sodium one hundred')]],
    answer: ['= 290 mOsm/kg ✓ normal', w(10, 3, 'Two hundred and ninety')] });
  K.page(c(10, 4), next(10), () => {
    K.txt(X, 650, 'mg/dL?  glucose ÷ 18 · BUN ÷ 2.8', { t: w(10, 4, 'milligrams'), size: 48, color: SOFT });
    stk(X - 20, 760, 1000, 220, w(10, 5, 'measured value'), 'measured − calculated > ~10\n= osmolar gap → think alcohols', { size: 54, ding: true, gap: 78 });
  });

  // ===== VO11 exam trap 1: the big molecule [Notebook] =====
  card(K.S[11], next(11), 'new:04', { speed: 0.4, off: 120 });
  K.trap({ t0: K.S[11], t1: c(11, 3) - 0.1, wrong: ['albumin = biggest molecule', '→ biggest osmotic effect'], wrongT: w(11, 1, 'albumin'),
    right: ['osmotic pressure =', 'number of particles'], rightT: w(11, 2, 'Wrong'),
    why: [['albumin: huge but few (< 1 mmol/L)', w(11, 2, 'huge but few')], ['Na⁺: 140 mmol/L', w(11, 2, 'Sodium is')]] });
  K.page(c(11, 3), next(11), () => {
    K.heading('Count them', c(11, 3));
    let d = ''; for (let i = 0; i < 140; i++) d += ell(X + 30 + (i % 14) * 30, 300 + Math.floor(i / 14) * 30, 9, 9);
    K.path(d, { t: c(11, 3) + 0.3, dur: 1.4, width: 2, fill: NA });
    K.txt(X, 610, 'Na⁺  140', { t: c(11, 3) + 0.6, size: 60, font: 'k' });
    dot(X + 700, 420, 60, c(11, 3) + 1.2, PROT, { width: 4 });
    K.txt(X + 610, 610, 'albumin  < 1', { t: c(11, 3) + 1.4, size: 60, font: 'k' });
    K.txt(X, 730, 'proteins ≈ [1] of ~300 mOsm', { t: w(11, 3, 'one milliosmole'), size: 62, font: 'k' });
    K.txt(X, 860, '(capillary wall: oncotic pressure, later video)', { t: w(11, 4, 'capillary wall'), size: 46, color: SOFT });
  });

  // ===== VO12 checkpoint 1 =====
  card(K.S[12], next(12), 'new:04', { speed: 0.4, off: 60 });
  K.mcq({ v: 12, t0: K.S[12], t1: next(12), title: 'Checkpoint 1', q: ['Which solution has the', 'highest osmolarity?'], qT: c(12, 1),
    opts: [['A', '150 mM NaCl'], ['B', '250 mM glucose'], ['C', '120 mM CaCl₂'], ['D', '280 mM urea']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(12, 1, s)), answer: 2 });
  K.page(c(12, 3), next(12), () => {
    const oy = i => 190 + 70 + 124 + i * 95;
    [['× 2 = 300', 'Sodium chloride gives'], ['× 1 = 250', 'Glucose and urea'], ['× 3 = [360]', 'one hundred and twenty times'], ['× 1 = 280', 'Glucose and urea']]
      .forEach(([s, cue], i) => K.txt(X + 500, oy(i), s, { t: w(12, 3, cue) + (i === 3 ? 0.4 : 0), size: 52 }));
    K.txt(X, 880, 'count the pieces', { t: w(12, 3, 'Count the pieces'), size: 52, color: SOFT });
  });

  // ===== VO13 Part 2: tonicity [Notebook → Cinema 3D B] =====
  card(K.S[13], c(13, 2), 'new:05', { speed: 0.4 });
  K.partTitle(K.S[13], c(13, 2) - 0.1, 2, 'Tonicity', 'will I swell or shrink?', w(13, 1, 'swell'));
  F3(c(13, 2), c(13, 3), 2, 0.2, 2.4);
  F3(c(13, 3), c(13, 4), 2, 3.4, 7.4);
  F3(c(13, 4), c(13, 5), 2, 8.4, 15);
  F3(c(13, 5), c(13, 6), 2, 15.4, 20.4);
  K.cine(c(13, 2), c(13, 3) - 0.05, () => {
    [['ISO', 650], ['HYPO', 972], ['HYPER', 1293], ['UREA', 1612]].forEach(([s, x], i) => K.txt(x, 190, s, { t: w(13, 2, 'three beakers') + i * 0.3, size: 54, font: 'k', align: 'center' }));
    K.txt(1612, 120, '(later)', { t: w(13, 2, 'red cells'), size: 40, align: 'center' });
  });
  K.cine(c(13, 3), c(13, 4) - 0.05, () => {
    K.txt(120, 110, '[ISOTONIC] = same', { t: w(13, 3, 'matches'), size: 80, font: 'k' });
    K.txt(120, 240, 'water in = water out', { t: w(13, 3, 'in and out'), size: 54 });
    lab(120, 400, 'unchanged', 1150, 430, w(13, 3, 'Nothing happens'));
  });
  K.cine(c(13, 4), c(13, 5) - 0.05, () => {
    K.txt(120, 110, '[HYPOTONIC]', { t: w(13, 4, 'pure water'), size: 80, font: 'k' });
    K.txt(120, 240, 'water rushes in → swells', { t: w(13, 4, 'rushes in'), size: 54 });
    K.txt(120, 330, '→ bursts (lysis)', { t: w(13, 4, 'bursts'), size: 54 });
    lab(120, 640, 'ghost', 1150, 470, w(13, 4, 'ghosts'));
  });
  K.cine(c(13, 5), c(13, 6) - 0.05, () => {
    K.txt(120, 110, '[HYPERTONIC]', { t: w(13, 5, 'strong salt'), size: 80, font: 'k' });
    K.txt(120, 240, 'water leaves → shrivels', { t: w(13, 5, 'Water leaves'), size: 54 });
    lab(120, 400, 'crenated', 1170, 430, w(13, 5, 'crenated'));
  });
  card3(c(13, 6), next(13), 2, 11.5);
  K.page(c(13, 6), next(13), () => {
    K.heading('Memory trick', c(13, 6));
    K.txt(X, 270, 'Hypo, hippo: [swells]', { t: w(13, 6, 'Hypo'), size: 80, font: 'k' });
    const hx = X + 300, hy = 520;
    K.path(ell(hx, hy, 160, 95) + ell(hx + 165, hy - 35, 80, 62), { t: w(13, 6, 'hippo'), dur: 0.9, width: 5, fill: '#D9D3E6' });
    K.path(`M${hx - 100} ${hy + 80} l0 50 M${hx - 40} ${hy + 90} l0 45 M${hx + 50} ${hy + 90} l0 45 M${hx + 110} ${hy + 80} l0 50 ` + ell(hx + 135, hy - 100, 14, 14) + ell(hx + 200, hy - 95, 14, 14) + ell(hx + 220, hy - 35, 5, 5) + ell(hx + 195, hy - 55, 6, 6),
      { t: w(13, 6, 'hippo') + 0.6, dur: 0.6, width: 5, sfx: false });
    K.txt(X, 720, 'Hyper: [shrivels]', { t: w(13, 6, 'Hyper'), size: 80, font: 'k' });
    let sp = ''; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, r = i % 2 ? 46 : 64; sp += (i ? 'L' : 'M') + (X + 760 + r * Math.cos(a)) + ' ' + (760 + r * Math.sin(a)) + ' '; }
    K.path(sp + 'Z', { t: w(13, 6, 'shrivels'), dur: 0.6, width: 5, color: '#A8443C', fill: '#E58C82' });
  });

  // ===== VO14 only the particles that stay outside count [Notebook: mini cells + σ scale] =====
  card3(K.S[14], c(14, 2), 2, 1.2);
  K.page(K.S[14], c(14, 2) - 0.1, () => {
    K.heading('What decides it?', c(14, 0));
    K.txt(X, 230, 'only particles that [can\'t cross]', { t: w(14, 0, "can't cross"), size: 58 });
    const cell = (cx, cy, t, inside) => { K.doodle.cell(cx, cy, 170, 150, t, { fill: '#FBEAE0' }); };
    const t1 = w(14, 1, "can't get in"), t2 = w(14, 1, 'If a particle can cross');
    cell(X + 230, 560, t1);
    [[X + 30, 440], [X + 20, 640], [X + 440, 470], [X + 450, 650]].forEach(([x, y], i) => dot(x, y, 18, t1 + 0.4 + i * 0.15, NA));
    K.arrow(X + 15, 520, X + 75, 560, t1 + 1, { bend: 0.4, width: 4, sfx: false }); K.arrow(X + 75, 560, X + 10, 590, t1 + 1.3, { bend: 0.4, width: 4, sfx: false });
    K.txt(X + 40, 760, 'stays out', { t: w(14, 1, 'stays outside'), size: 50 });
    K.txt(X + 40, 830, '→ holds water outside', { t: w(14, 1, 'holding water'), size: 46, color: SOFT });
    cell(X + 760, 560, t2);
    [[X + 560, 470], [X + 700, 520], [X + 820, 620], [X + 960, 470]].forEach(([x, y], i) => dot(x, y, 18, t2 + 0.4 + i * 0.15, '#E98BB0'));
    K.arrow(X + 560, 560, X + 690, 600, t2 + 1, { bend: 0, width: 4, sfx: false });
    K.txt(X + 580, 760, 'walks in → sides even', { t: w(14, 1, 'even out'), size: 50 });
    K.txt(X + 580, 830, '→ no lasting effect', { t: w(14, 1, 'where it started'), size: 46, color: SOFT });
  });
  card3(c(14, 2), next(14), 2, 22);
  K.page(c(14, 2), next(14), () => {
    K.heading('Reflection coefficient σ', c(14, 2));
    const x0 = X + 60, x1 = X + 900, y = 380;
    K.path(`M${x0} ${y} L${x1} ${y - 3}`, { t: w(14, 2, 'zero to one'), dur: 0.6, width: 7 });
    K.path(`M${x0} ${y - 22} l0 44 M${x1} ${y - 25} l0 44`, { t: w(14, 2, 'zero to one') + 0.4, dur: 0.3, width: 6, sfx: false });
    K.txt(x0, y + 30, '0', { t: w(14, 2, 'zero to one') + 0.4, size: 60, font: 'k', align: 'center' });
    K.txt(x1, y + 30, '1', { t: w(14, 2, 'zero to one') + 0.6, size: 60, font: 'k', align: 'center' });
    K.txt(x1, y + 110, '1 = reflected → full effect', { t: w(14, 2, 'One means'), size: 48, align: 'right' });
    K.txt(x0 - 40, y + 180, '0 = crosses freely → no lasting effect', { t: w(14, 2, 'Zero means'), size: 48 });
    K.txt(x1 - 40, 235, 'NaCl ≈ 1', { t: w(14, 3, 'sodium chloride'), size: 54, font: 'k' });
    K.arrow(x1 - 20, 300, x1 - 10, y - 30, w(14, 3, 'sodium chloride') + 0.3, { bend: 0, sfx: false });
    K.txt(x0 + 60, 235, 'urea: low', { t: w(14, 3, 'Urea'), size: 54, font: 'k' });
    K.arrow(x0 + 110, 300, x0 + 120, y - 30, w(14, 3, 'Urea') + 0.3, { bend: 0, sfx: false });
    stk(X - 20, 680, 1000, 250, w(14, 4, 'In your exam'), 'tonicity = effect on cell volume\ndepends only on non-penetrating solutes', { size: 52, ding: true, gap: 80 });
  });

  // ===== VO15 the drip bags [Cinema Flow 02] =====
  K.full(K.S[15], next(15), 'new:02', { speed: 0.45, off: 30, label: 'Flow 02 drip' });
  K.cine(K.S[15], next(15), () => {
    K.txt(120, 60, 'Choosing a drip', { t: K.S[15] + 0.2, size: 46, color: YEL, silent: true });
    const a = c(15, 2) - 0.2;
    K.txt(120, 150, '0.9% saline', { t: w(15, 1, 'Normal saline'), size: 72, font: 'k', out: a });
    K.txt(120, 260, 'stays outside cells', { t: w(15, 1, 'stays outside'), size: 54, out: a });
    K.txt(120, 350, '= [isotonic]', { t: w(15, 1, 'isotonic'), size: 64, font: 'k', out: a });
    K.txt(120, 150, '5% dextrose', { t: w(15, 2, 'Five percent'), size: 72, font: 'k' });
    K.txt(120, 260, 'bag ≈ 278 mOsm/L', { t: w(15, 2, 'two hundred'), size: 54 });
    K.txt(120, 340, '≈ isosmotic', { t: w(15, 2, 'Isosmotic'), size: 54 });
    K.txt(120, 450, '↓ glucose taken up + burned', { t: w(15, 3, 'take up the glucose'), size: 50 });
    K.txt(120, 540, '→ free water', { t: w(15, 3, 'plain water'), size: 54 });
    K.txt(120, 630, '= [hypotonic] in the body', { t: w(15, 3, 'is hypotonic'), size: 58, font: 'k' });
    stk(110, 780, 620, 150, w(15, 4, 'So five percent'), 'isosmotic ≠ isotonic', { size: 62, ding: true });
  });

  // ===== VO16 why seawater dehydrates you [Cinema Flow 03] =====
  K.full(K.S[16], next(16), 'new:03', { speed: 0.5, label: 'Flow 03 ocean' });
  K.cine(K.S[16], next(16), () => {
    K.cineTitle(K.S[16] + 0.2, 'Why seawater [dehydrates] you', { y: 100, size: 84 });
    K.txt(120, 300, 'seawater ≈ [1,000–1,200] mOsm/L', { t: w(16, 0, 'three to four'), size: 60 });
    K.txt(120, 390, 'plasma ≈ 290', { t: w(16, 0, 'your plasma'), size: 56 });
    K.txt(120, 530, 'kidney needs MORE water', { t: w(16, 1, "can't make urine"), size: 58 });
    K.txt(120, 615, 'to excrete the salt', { t: w(16, 1, "can't make urine") + 0.4, size: 58 });
    K.txt(120, 800, '→ [net water loss]', { t: w(16, 2, 'less water'), size: 80, font: 'k' });
  });

  // ===== VO17 exam trap 2: isosmotic is not isotonic [Notebook → Cinema 3D B urea → Notebook] =====
  card3(K.S[17], w(17, 2, 'It moves'), 2, 21);
  K.trap({ t0: K.S[17], t1: w(17, 2, 'It moves') - 0.1, wrong: ['300 mOsm urea = isosmotic', '→ nothing happens'], wrongT: w(17, 1, 'three hundred'),
    right: ['urea crosses the membrane'], rightT: w(17, 2, 'Wrong') });
  F3(w(17, 2, 'It moves'), c(17, 4), 2, 21.4, 29.8);
  K.cine(w(17, 2, 'It moves'), c(17, 4) - 0.1, () => {
    K.txt(120, 110, 'UREA beaker', { t: w(17, 2, 'It moves'), size: 46, color: YEL, silent: true });
    lab(120, 200, 'urea slips in', 1180, 430, w(17, 2, 'It moves') + 0.2);
    K.txt(120, 330, 'inside: own particles + urea', { t: w(17, 2, 'Now the inside'), size: 52 });
    K.txt(120, 420, '→ water follows in → swells', { t: w(17, 2, 'water follows'), size: 52 });
    K.txt(120, 510, '→ bursts', { t: w(17, 3, 'bursts'), size: 52 });
    K.txt(120, 860, 'isosmotic but [hypotonic]', { t: w(17, 3, 'isosmotic'), size: 80, font: 'k' });
  });
  card3(c(17, 4), next(17), 2, 28.5);
  K.page(c(17, 4), next(17), () => {
    stk(X - 20, 110, 1000, 170, c(17, 4), 'isosmotic ≠ isotonic · urea penetrates', { size: 56 });
    K.txt(X, 380, 'Blood test', { t: c(17, 4) + 0.4, size: 66, font: 'k' });
    K.txt(X, 490, 'plasma osmolality = 2 Na⁺ + glucose + urea', { t: w(17, 4, 'Urea counts'), size: 52 });
    K.txt(X, 610, 'effective osmolality = 2 Na⁺ + glucose', { t: w(17, 4, 'Effective osmolality'), size: 56, font: 'k' });
    K.highlight(X, 660, K.measure('effective osmolality = 2 Na⁺ + glucose', 56, 'k'), w(17, 4, 'Effective osmolality') + 0.6, 14);
    K.txt(X, 720, '(no urea: it crosses cells)', { t: w(17, 4, 'without the urea'), size: 48, color: SOFT });
  });

  // ===== VO18 checkpoint 2 =====
  card3(K.S[18], next(18), 2, 1.2);
  K.mcq({ v: 18, t0: K.S[18], t1: next(18), title: 'Checkpoint 2', q: ['Red cells in 150 mM NaCl + 100 mM urea', '(≈ 400 mOsm). What happens?'], qT: c(18, 1),
    opts: [['A', 'shrink and stay small'], ['B', 'swell and burst'], ['C', 'brief change, then normal size'], ['D', 'crenate permanently']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(18, 1, s)), answer: 2, optGap: 80,
    why: [['NaCl 150 × 2 = 300 → isotonic', w(18, 3, 'sodium chloride gives')], ['urea 100 → penetrates → no lasting effect', w(18, 3, 'urea walks in')], ['hyperosmotic but isotonic', w(18, 3, 'Hyperosmotic')]] });

  // ===== VO19 Part 3: why cells don't just swell [Notebook → Cinema 3D C → Notebook] =====
  card(K.S[19], w(19, 1, 'Every cell'), 'new:05', { speed: 0.4, off: 40 });
  K.partTitle(K.S[19], w(19, 1, 'Every cell') - 0.1, 3, 'Cell volume', 'why cells don\'t just swell', c(19, 0) + 0.8);
  F3(w(19, 1, 'Every cell'), c(19, 2), 3, 0.2, 3.5);
  F3(c(19, 2), c(19, 3), 3, 7.6, 13);
  F3(c(19, 3), c(19, 4), 3, 3.5, 7.5);
  K.cine(w(19, 1, 'Every cell'), c(19, 2) - 0.05, () => {
    lab(120, 160, 'trapped proteins (−)', 1000, 550, w(19, 1, 'proteins'));
    K.txt(120, 300, "can't leave", { t: w(19, 1, "can't leave"), size: 54 });
    K.txt(120, 390, '→ pull water in', { t: w(19, 1, 'pull water'), size: 54 });
    K.txt(120, 860, 'should swell until it [bursts]?', { t: w(19, 1, 'In theory'), size: 72, font: 'k' });
  });
  K.cine(c(19, 2), c(19, 3) - 0.05, () => {
    lab(1000, 120, 'Na⁺/K⁺ pump', 1620, 470, c(19, 2) + 0.3);
    K.txt(120, 820, '3 Na⁺ out · 2 K⁺ in', { t: w(19, 2, 'Three sodium'), size: 80, font: 'k' });
  });
  K.cine(c(19, 3), c(19, 4) - 0.05, () => {
    lab(120, 140, 'leak: Na⁺ in', 1100, 410, w(19, 3, 'leaks'));
    K.txt(120, 600, 'pump throws it straight out', { t: w(19, 3, 'throws it'), size: 54 });
    K.txt(120, 690, 'Na⁺ effectively [can\'t get in]', { t: w(19, 3, 'as if'), size: 58 });
    K.txt(120, 780, '→ balances the trapped proteins', { t: w(19, 3, 'balances'), size: 52 });
  });
  card3(c(19, 4), next(19), 3, 9);
  K.page(c(19, 4), next(19), () => {
    const t = w(19, 4, 'leaky boat');
    K.path(`M${X + 80} 230 L${X + 720} 230 C ${X + 660} 360, ${X + 560} 400, ${X + 400} 400 C ${X + 260} 400, ${X + 140} 360, ${X + 80} 230 Z`, { t, dur: 0.8, width: 6, fill: '#E6D3B8' });
    K.path(`M${X + 20} 330 q 60 -25 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`, { t: t + 0.4, dur: 0.8, width: 4, color: '#4F8FC0', sfx: false });
    K.path(ell(X + 300, 370, 8, 12) + ell(X + 320, 410, 6, 9), { t: w(19, 4, 'leak never'), dur: 0.3, width: 3, fill: WAT, sfx: false });
    K.txt(X + 230, 430, 'leak', { t: w(19, 4, 'leak never'), size: 44 });
    K.path(`M${X + 560} 330 L${X + 560} 170 Q ${X + 600} 110 ${X + 700} 130`, { t: w(19, 4, 'bilge pump'), dur: 0.5, width: 6 });
    K.arrow(X + 700, 130, X + 820, 170, w(19, 4, 'bilge pump') + 0.4, { bend: 0.2 });
    K.txt(X + 760, 230, 'pump', { t: w(19, 4, 'bilge pump') + 0.4, size: 44 });
    K.txt(X, 510, 'leaky boat + bilge pump  (analogy)', { t: w(19, 4, 'leaky boat') + 0.3, size: 54 });
    K.txt(X, 590, 'afloat only while the pump runs', { t: w(19, 4, 'stays afloat'), size: 48, color: SOFT });
    stk(X - 20, 700, 1000, 280, w(19, 5, 'In your exam'), 'Na⁺/K⁺ pump keeps Na⁺\neffectively impermeant\n= [pump–leak] mechanism', { size: 54, ding: true, gap: 74 });
  });

  // ===== VO20 when the pump stops [Cinema 3D C → Case file] =====
  F3(K.S[20], c(20, 3), 3, 13, 21.5);
  K.cine(K.S[20], c(20, 3) - 0.1, () => {
    K.chain(120, 70, [{ label: 'no O₂', t: w(20, 1, 'No oxygen') }, { label: 'no ATP', t: w(20, 1, 'no ATP') }, { label: 'pump stops', t: w(20, 1, 'no pump') },
      { label: 'Na⁺ leaks in', t: w(20, 1, 'Sodium leaks') }, { label: 'Cl⁻ follows', t: w(20, 1, 'Chloride') }, { label: 'water follows', t: w(20, 1, 'Water follows') },
      { label: '[cell swells]', t: w(20, 2, 'swells') }], { dir: 'v', step: 132, size: 54 });
    K.txt(1500, 140, 'pump off', { t: w(20, 1, 'no pump'), size: 58, font: 'k', color: INK });
    K.arrow(1600, 220, 1640, 470, w(20, 1, 'no pump') + 0.4, { sfx: false, color: INK });
  });
  K.casePage(c(20, 3), next(20), () => {
    K.caseCard(120, 110, 820, 470, { title: 'Stroke', t: c(20, 3), lines: [
      ['first minutes – hours', w(20, 3, 'first minutes')], ['brain cells swell', w(20, 3, 'brain cells')], ['= cytotoxic oedema', w(20, 3, 'cytotoxic'), { color: RED }]] });
    K.polaroid(1080, 130, 620, 349, '3d:03', w(20, 3, 'brain cells'), { caption: 'pump stopped: cell swells', rot: 3, off: 19 * 24, speed: 0.3 });
    K.txt(120, 760, 'swelling [inside] cells, not between them', { t: w(20, 3, 'inside the cells'), size: 62, font: 'k' });
  });

  // ===== VO21 how cells fight back [Cinema Flow 05 → Notebook ×3] =====
  K.full(K.S[21], c(21, 1), 'new:05', { speed: 0.9, label: 'Flow 05 cell' });
  K.cine(K.S[21], c(21, 1) - 0.1, () => {
    K.txt(120, 120, 'swell → dump particles', { t: w(21, 0, 'fight back'), size: 58 });
    K.txt(120, 210, '→ back to size', { t: w(21, 0, 'fight back') + 0.4, size: 58 });
    K.cineTitle(K.S[21] + 0.2, 'Cells [fight back]', {});
    K.txt(120, 990, 'in minutes', { t: w(21, 0, 'in minutes'), size: 50 });
  });
  card3(c(21, 1), c(21, 2), 3, 23);
  K.page(c(21, 1), c(21, 2) - 0.1, () => {
    K.heading('Swollen → RVD', c(21, 1));
    K.bullets(X + 40, 260, [['K⁺ + Cl⁻ channels open', w(21, 1, 'potassium channels')], ['→ KCl leaves', w(21, 1, 'Potassium chloride leaves')],
      ['osmolytes out (taurine, inositol)', w(21, 1, 'osmolytes')], ['water follows out → shrinks back', w(21, 1, 'Water follows')]], { dot: true, size: 52, gap: 90 });
    const cx = 1650, cy = 360; K.doodle.cell(cx, cy, 110, 100, w(21, 1, 'When a cell swells'), { fill: '#FBEAE0' });
    [[-1, -1, 'K⁺'], [1, -1, 'Cl⁻'], [1, 1, 'H₂O']].forEach(([dx, dy, s], i) => { const t = [w(21, 1, 'Potassium chloride'), w(21, 1, 'Potassium chloride') + 0.3, w(21, 1, 'Water follows')][i];
      K.arrow(cx + dx * 60, cy + dy * 55, cx + dx * 150, cy + dy * 140, t, { bend: 0, sfx: false }); K.txt(cx + dx * 165 - (dx < 0 ? 60 : 0), cy + dy * 160 - 30, s, { t: t + 0.2, size: 44 }); });
    K.txt(X, 720, '= regulatory volume [decrease]', { t: w(21, 1, 'regulatory volume decrease'), size: 66, font: 'k' });
  });
  card3(c(21, 2), c(21, 3), 3, 16);
  K.page(c(21, 2), c(21, 3) - 0.1, () => {
    K.heading('Shrunken → RVI', c(21, 2));
    const yT = 400, yB = 500, n1 = X + 260, n2 = X + 700;
    bilayer(X + 20, X + 1000, yT, yB, c(21, 2) + 0.4, [[n1 - 70, n1 + 70], [n2 - 60, n2 + 60]]);
    K.txt(X + 900, 300, 'outside', { t: c(21, 2) + 0.6, size: 42, color: SOFT });
    K.txt(X + 900, 530, 'inside', { t: c(21, 2) + 0.6, size: 42, color: SOFT });
    const tN = w(21, 2, 'sodium, potassium'), tH = w(21, 2, 'swapping');
    K.box(n1 - 65, yT - 35, 130, yB - yT + 70, tN - 0.3, { fill: '#C9DDE6', sfx: false });
    [-40, 0, 40].forEach((dx, i) => K.arrow(n1 + dx, 300, n1 + dx, 590, tN + i * 0.2, { bend: 0, width: 4, sfx: false }));
    K.txt(n1, 230, 'Na⁺ · K⁺ · 2Cl⁻', { t: tN, size: 44, align: 'center' });
    K.txt(n1, 610, 'NKCC1', { t: tN + 0.5, size: 56, font: 'k', align: 'center' });
    K.box(n2 - 55, yT - 35, 110, yB - yT + 70, tH - 0.3, { fill: '#D9EBD0', sfx: false });
    K.arrow(n2 - 25, 300, n2 - 25, 590, tH, { bend: 0, width: 4, sfx: false });
    K.arrow(n2 + 25, 590, n2 + 25, 300, tH + 0.4, { bend: 0, width: 4, sfx: false });
    K.txt(n2 - 50, 230, 'Na⁺ in', { t: tH, size: 44, align: 'right' });
    K.txt(n2 + 50, 230, 'H⁺ out', { t: tH + 0.4, size: 44 });
    K.txt(n2, 610, 'Na⁺/H⁺ exchange', { t: tH + 0.6, size: 50, font: 'k', align: 'center' });
    K.txt(X, 760, 'water follows in', { t: w(21, 2, 'Water follows'), size: 54 });
    K.txt(X, 860, '= regulatory volume [increase]', { t: w(21, 2, 'regulatory volume increase'), size: 66, font: 'k' });
  });
  card3(c(21, 3), next(21), 3, 27);
  K.page(c(21, 3), next(21), () => {
    const t = c(21, 3);
    K.compare(X, 110, { title: 'RVD · swollen', t, items: [['KCl + osmolytes out', t + 0.3], ['water out', t + 0.6]] },
      { title: 'RVI · shrunken', t: t + 0.8, items: [['NKCC1 · Na⁺/H⁺ in', t + 1.1], ['water in', t + 1.4]] }, { w: 470, size: 52 });
    K.txt(X, 470, 'hours–days: osmolytes made / taken up', { t: w(21, 3, 'hours to days'), size: 52, color: SOFT });
    K.mnemonic(X, 620, ['Decrease', '~=', 'Dump'], [w(21, 4, 'Decrease'), w(21, 4, 'Decrease') + 0.3, w(21, 4, 'dump')], { size: 80 });
    K.mnemonic(X, 750, ['Increase', '~=', 'Import'], [w(21, 4, 'Increase'), w(21, 4, 'Increase') + 0.3, w(21, 4, 'import')], { size: 80 });
  });

  // ===== VO22 exam trap 3: no water pump =====
  card(K.S[22], next(22), 'new:05', { speed: 0.4, off: 90 });
  K.trap({ t0: K.S[22], t1: next(22), wrong: ['a swollen cell pumps', 'the extra water out'], wrongT: w(22, 1, 'swollen cell'),
    right: ['no water pump', 'cells move solutes · water follows'], rightT: w(22, 2, 'Wrong'),
    why: [['water only ever moves by osmosis', w(22, 2, 'only ever')]] });

  // ===== VO23 case: back to the runner [Case file → Cinema 3D C → Notebook → Theo tip] =====
  K.casePage(K.S[23], c(23, 3) - 0.1, () => {
    K.caseCard(120, 110, 820, 380, { title: 'The runner', t: c(23, 0), lines: [
      ['drank more than lost', w(23, 1, 'drank more')], ['ADH stays on → kidneys keep water', w(23, 1, 'ADH stays')], ['Na⁺ 125 mmol/L', w(23, 1, 'one hundred and twenty-five'), { color: RED }]] });
    K.txt(1060, 150, 'Posm ≈ 2 × 125 + 5 + 5', { t: w(23, 2, 'Two times'), size: 60, font: 'k' });
    K.txt(1060, 260, '= [260] mOsm/kg', { t: w(23, 2, 'Two hundred and sixty'), size: 76, font: 'k' });
    K.txt(1060, 380, 'normal 275–295 → [low]', { t: w(23, 2, 'below normal'), size: 56, color: RED });
  });
  F3(c(23, 3), c(23, 4), 3, 15, 21.5);
  K.cine(c(23, 3), c(23, 4) - 0.1, () => {
    K.path('M1210 70 C 1650 60, 1760 380, 1700 640 C 1680 760, 1600 820, 1560 900 L 1540 1010 L 880 1010 L 860 900 C 740 820, 640 700, 660 520 C 680 260, 860 80, 1210 70 Z', { t: w(23, 3, "skull can't"), dur: 1.0, width: 8, dash: '22 14' });
    K.txt(120, 120, 'plasma [hypotonic]', { t: w(23, 3, 'hypotonic'), size: 64, font: 'k' });
    K.txt(120, 230, '→ water into brain cells', { t: w(23, 3, 'Water moves'), size: 52 });
    K.txt(120, 320, '→ brain swells', { t: w(23, 3, 'brain swells'), size: 52 });
    K.txt(120, 410, "skull can't stretch", { t: w(23, 3, "skull can't"), size: 52 });
    K.txt(120, 620, 'headache · confusion', { t: w(23, 3, 'Headache'), size: 50 });
    K.txt(120, 700, 'vomiting · [seizures]', { t: w(23, 3, 'seizures'), size: 50 });
  });
  card3(c(23, 4), c(23, 6), 3, 25);
  K.page(c(23, 4), c(23, 6) - 0.1, () => {
    K.txt(X, 60, 'The twist', { t: c(23, 4), size: 70, font: 'k' });
    K.chain(X, 190, [{ label: 'slow fall (~2 days)', t: w(23, 4, 'slowly') }, { label: 'cells dump osmolytes', t: w(23, 4, 'dump osmolytes'), sub: '→ normal size' },
      { label: 'fast rise in Na⁺', t: w(23, 5, 'too fast') }, { label: 'cells shrink', t: w(23, 5, 'they shrink'), sub: "can't import fast" },
      { label: 'myelin lost (pons)', t: w(23, 5, 'myelin') }], { dir: 'v', step: 125, size: 54 });
    K.txt(X, 860, '= osmotic demyelination syndrome', { t: w(23, 5, 'osmotic demyelination'), size: 62, font: 'k' });
    K.highlight(X, 912, K.measure('= osmotic demyelination syndrome', 62, 'k'), w(23, 5, 'osmotic demyelination') + 0.6, 14);
  });
  K.tipPage(c(23, 6), next(23), { title: 'EXAM TIP', h: 520, lines: [['chronic low Na⁺:', c(23, 6)], ['raise it slowly', w(23, 6, 'how fast'), { indent: 40 }],
    ['≈ 8–10 mmol/L in 24 h', w(23, 6, 'eight to ten'), { indent: 40 }], ['(guidelines · mechanism, not advice)', w(23, 6, 'first day'), { size: 44, font: 'c' }]] });

  // ===== VO24 checkpoint 3 =====
  card3(K.S[24], next(24), 3, 24);
  K.mcq({ v: 24, t0: K.S[24], t1: next(24), title: 'Checkpoint 3', q: ['Hypotonic: a cell swells, then partly', 'returns to normal size. Mainly why?'], qT: c(24, 1),
    opts: [['A', 'aquaporins pump water out'], ['B', 'K⁺ + Cl⁻ leave through channels'], ['C', 'NKCC1 brings ions in'], ['D', 'the Na⁺/K⁺ pump stops']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(24, 1, s)), answer: 1, optGap: 80,
    why: [['A: aquaporins are channels, not pumps', w(24, 3, "Aquaporins don't")], ['C: NKCC1 works in shrunken cells', w(24, 3, 'The cotransporter')], ['D: a stopped pump makes swelling worse', w(24, 3, 'stopped pump')]] });

  // ===== VO25 recap (one screenshot-able page) =====
  K.theoOut(K.S[25] - 0.2, next(25));
  K.page(K.S[25], next(25), () => {
    K.heading('Recap', c(25, 0), { x: 130, y: 30, size: 64 });
    const cells = [['Water chases particles', 'count the pieces, not the weight', c(25, 1)], ['osmolaRity = per litRe', 'osmolaLity = per kiLogram', c(25, 2)],
      ['Posm ≈ 2 Na⁺ + glu + urea', 'normal 275–295 mOsm/kg', w(25, 3, 'Estimate')], ['0.9% saline ≈ 308 ideal', '≈ 286 real → isotonic', w(25, 3, 'Normal saline')],
      ['tonicity: non-penetrating only', 'Hypo, hippo: swells · Hyper: shrivels', c(25, 4)], ['isosmotic ≠ isotonic', 'urea · 5% dextrose', w(25, 4, 'Isosmotic')],
      ['pump–leak keeps volume', '3 Na⁺ out · 2 K⁺ in', c(25, 5)], ['Decrease = Dump', 'Increase = Import', w(25, 5, 'Decrease')]];
    cells.forEach(([a, b, t], i) => { const x = 130 + (i % 2) * 870, y = 170 + Math.floor(i / 2) * 215;
      const s = K.sticky(x, y, 790, 165, t, { ding: false });
      K.txt(s.x, y + 22, a, { t: t + 0.2, size: 54, font: 'k', silent: true }); K.txt(s.x, y + 92, b, { t: t + 0.5, size: 48, silent: true }); });
  });

  // ===== VO26 final question + end screen =====
  card(K.S[26], c(26, 1), 'new:02', { speed: 0.4, off: 50 });
  K.page(K.S[26], c(26, 1) - 0.1, () => {
    const s = K.sticky(X + 20, 150, 1000, 560, c(26, 0), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Patient already has low Na⁺.', { t: w(26, 0, 'low sodium'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'Lots of 5% dextrose →', { t: w(26, 0, 'five percent'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'why worse brain swelling,', { t: w(26, 0, 'brain swelling'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 290, 'if the bag is isosmotic?', { t: w(26, 0, 'isosmotic'), size: 54, font: 'k', silent: true });
    K.txt(X + 20, 800, 'answer in the comments ↓', { t: w(26, 0, 'Write your'), size: 60 });
  });
  K.endScreen(c(26, 1), { title: 'Junctions &\nsignalling', titleT: w(26, 1, 'hold on'), sub: 'how cells stick together and talk', bye: 'See you there.', byeT: w(26, 2, 'See you'),
    sources: 'Guyton & Hall · Boron & Boulpaep · Ganong · Spasovski 2014 · Verbalis 2013' });
  K.page(c(26, 1) + 1.8, K.END + 1, () => K.txt(960, 875, 'free mnemonic sheet: link in the description', { t: c(26, 1) + 1.8, size: 44, color: SOFT, align: 'center', silent: true }));
});
