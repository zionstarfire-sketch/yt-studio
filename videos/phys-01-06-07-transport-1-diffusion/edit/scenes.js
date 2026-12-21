// Transport I: diffusion, Fick's law, channels and carriers (VO01-VO22). Data only: builders live in tools/kit.js.
// Main look = Notebook (formula- and graph-heavy). Breaks: Cinema (K.full + K.cine, white ink on footage/3D) and Case file (K.casePage).
// Flow frame sets (renders/p010607, 24 fps): 01 ink drop · 02 powder dissolving · 03 alveolus + capillary · 04 ring-shaped pore · 05 runner
// 3D frame sets (renders/p010607/3d, 24 fps) come from edit/3d.html:
//   c01 = A diffusion box (16 s): crowded left → even
//   c02 = B 3 held shots × 7 s: 0 channel + carrier side by side · 1 channel close-up · 2 carrier close-up
//   c03 = C insulin + GLUT4 (18 s): 0-3 insulin arrives · 5-11 vesicles rise · 9-13 fuse · 12-18 glucose enters
// Label arrow targets: `node tools/proj3d.js "<3d.html>?s=B" <times>` (1920×1080).
Kit({
  vid: '/videos/phys-01-06-07-transport-1-diffusion', n: 22,
  sets: {
    new: { frames: '/renders/p010607', clips: 'videos/phys-01-06-07-transport-1-diffusion/clips' },
    '3d': { frames: '/renders/p010607/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK } = K;
  const next = v => K.next(v);
  const F3 = (t0, t1, n, from, to, o = {}) => K.full(t0, t1, '3d:0' + n, { speed: Math.min(1, (to - from) / Math.max(0.1, t1 - t0)), off: Math.round(from * 24), label: o.label || `3D ${n}` });
  const Bs = (t0, t1, shot) => F3(t0, t1, 2, shot * 7 + 0.2, shot * 7 + 6.8);
  const card = (t0, t1, ref, o = {}) => K.clip(t0, t1, ref, o);
  const card3 = (t0, t1, n, from) => K.clip(t0, t1, '3d:0' + n, { speed: 0.4, off: Math.round(from * 24) });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };

  // ===== VO01 hook: nobody pushes the ink [Cinema → roadmap] =====
  K.full(K.S[1], c(1, 3), 'new:01', { speed: 0.5, label: 'shot 01 ink drop' });
  K.cine(K.S[1], c(1, 3) - 0.1, () => {
    K.cineTitle(K.S[1] + 0.3, 'Nobody pushes the [ink]', { y: 160 });
    K.txt(120, 560, 'nobody stirs it · nobody pushes it', { t: w(1, 0, 'Nobody stirs'), size: 54 });
    K.txt(120, 680, 'lungs: ≈ [250 mL O₂ / min] at rest', { t: w(1, 1, 'two hundred'), size: 58 });
    K.txt(120, 770, 'no pump · no energy', { t: w(1, 1, 'No pump'), size: 54 });
    K.txt(120, 900, 'fine sitting down… breathless on the stairs?', { t: w(1, 2, 'feel fine'), size: 52 });
  });
  card(c(1, 3), next(1), 'new:01', { speed: 0.4, off: 60 });
  K.page(c(1, 3), next(1), () => {
    K.heading('Three parts today', c(1, 3));
    [['1  Diffusion + Fick\'s law', 'How diffusion'], ['2  Channels', 'channels that'], ['3  Carriers', 'carriers that']]
      .forEach(([s, cue], i) => K.txt(X, 290 + i * 120, s, { t: w(1, 3, cue), size: 66, font: 'k' }));
    K.txt(X, 700, '+ a checkpoint after each', { t: w(1, 3, 'checkpoint'), size: 54, color: SOFT });
    K.theo('wave', 1490, 600, 440, { t: c(1, 3) + 0.4 });
  });

  // ===== VO02 Part 1: what diffusion is [Cinema] =====
  K.full(K.S[2], c(2, 2), 'new:02', { speed: 0.6, label: 'shot 02 powder dissolving' });
  K.cine(K.S[2], c(2, 2) - 0.1, () => {
    K.cineTitle(K.S[2] + 0.2, '[Diffusion]', { part: 'Part 1' });
    K.txt(120, 600, 'every molecule moves at random', { t: w(2, 1, 'moving all'), size: 56 });
    K.txt(120, 690, '= [random thermal motion] (just heat)', { t: w(2, 1, 'just heat'), size: 56 });
  });
  F3(c(2, 2), next(2), 1, 0.2, 15.8);
  K.cine(c(2, 2), next(2), () => {
    K.txt(120, 140, 'crowded side → empty side', { t: w(2, 2, 'crowded'), size: 58 });
    K.txt(120, 230, 'more cross [high → low]', { t: w(2, 2, 'more cross'), size: 58 });
    K.txt(120, 380, 'net movement = simple diffusion', { t: w(2, 3, 'net movement'), size: 54 });
    K.txt(120, 470, 'no energy · no protein', { t: w(2, 3, 'no energy'), size: 54 });
    K.txt(120, 560, '…until it\'s even', { t: w(2, 3, 'same everywhere'), size: 54 });
    stk(120, 720, 1000, 230, w(2, 4, 'In your exam'), 'net movement down the gradient\nby random thermal motion', { size: 50, ding: true });
  });

  // ===== VO03 distance is everything [Notebook] =====
  card3(K.S[3], next(3), 1, 12);
  K.page(K.S[3], next(3), () => {
    K.heading('Distance is everything', c(3, 0));
    K.txt(X, 260, 'time ∝ [distance²]', { t: w(3, 1, 'square'), size: 80, font: 'k' });
    K.txt(X, 400, '2× distance → 4× time', { t: w(3, 1, 'Twice'), size: 56 });
    K.txt(X, 480, '10× distance → 100× time', { t: w(3, 1, 'Ten times'), size: 56 });
    K.txt(X, 620, 'O₂ · 10 µm (one cell) → ~0.03 s', { t: w(3, 2, 'ten micrometres'), size: 56 });
    K.txt(X, 700, 'O₂ · 1 cm → ~[7 hours]', { t: w(3, 3, 'one centimetre'), size: 56 });
    K.txt(X, 840, 'diffusion = last few µm · blood flow = the rest', { t: w(3, 4, 'last few'), size: 50, font: 'k' });
    K.underline(X, 910, 980, w(3, 4, 'Blood flow'));
  });

  // ===== VO04 Fick's law [Cinema → Notebook] =====
  K.full(K.S[4], c(4, 1), 'new:01', { speed: 0.5, off: 110, label: 'shot 01 ink drop' });
  K.cine(K.S[4], c(4, 1) - 0.1, () => {
    K.cineTitle(K.S[4] + 0.2, 'What sets the [speed]?', {});
    K.txt(120, 700, 'Adolf Fick, 1855', { t: w(4, 0, 'Adolf Fick'), size: 64 });
  });
  card3(c(4, 1), next(4), 1, 4);
  K.page(c(4, 1), next(4), () => {
    K.heading("Fick's law", c(4, 1));
    K.txt(X, 280, 'area ↑ → faster', { t: w(4, 1, 'surface area'), size: 56 });
    K.txt(X, 360, 'concentration difference ↑ → faster', { t: w(4, 1, 'concentration difference'), size: 56 });
    K.txt(X, 440, 'thickness ↑ → [slower]', { t: w(4, 2, 'thickness'), size: 56 });
    K.txt(X, 520, 'P = permeability: small + fat-soluble = high', { t: w(4, 3, 'permeability'), size: 50 });
    const t = w(4, 4, 'Rate of diffusion');
    K.txt(X, 680, 'rate =', { t, size: 76, font: 'k' });
    K.txt(X + 230, 640, 'P × A × (C₁ − C₂)', { t: w(4, 4, 'permeability'), size: 70, font: 'k' });
    K.path(`M${X + 220} 745 L ${X + 860} 742`, { t: w(4, 4, 'divided'), dur: 0.4, width: 6, sfx: false });
    K.txt(X + 420, 765, 'thickness', { t: w(4, 4, 'divided') + 0.2, size: 70, font: 'k' });
    K.highlight(X + 225, 720, 640, w(4, 4, 'thickness') + 0.6, 12);
  });

  // ===== VO05 STAGS [Notebook] =====
  card3(K.S[5], next(5), 1, 8);
  K.page(K.S[5], next(5), () => {
    K.heading('Five factors', c(5, 0));
    K.mnemonic(X, 240, ['STAGS'], [w(5, 0, 'STAGS')], { size: 110 });
    [['S', 'size', 'smaller → faster', 1], ['T', 'thickness', 'thinner → faster', 2], ['A', 'area', 'more → faster', 3], ['G', 'gradient', 'steeper → faster', 4], ['S', 'solubility', 'fat-soluble → faster', 5]]
      .forEach(([L, word, rule, l], i) => { K.txt(X, 420 + i * 100, `[${L}]  ${word}`, { t: c(5, l), size: 60, font: 'k' }); K.txt(X + 420, 428 + i * 100, rule, { t: c(5, l) + 0.4, size: 52, silent: true }); });
    K.txt(X, 930, '(temperature: barely changes in the body)', { t: w(5, 6, 'Temperature'), size: 44, color: SOFT });
  });

  // ===== VO06 the lungs are built for Fick [Cinema] =====
  K.full(K.S[6], next(6), 'new:03', { speed: 0.55, label: 'shot 03 alveolus' });
  K.cine(K.S[6], next(6), () => {
    K.cineTitle(K.S[6] + 0.2, 'Lungs: built for [Fick]', { part: 'Fick in real life', y: 160 });
    K.txt(120, 420, 'area ≈ [70 m²]', { t: w(6, 1, 'seventy'), size: 64 });
    K.txt(120, 510, '(the floor of a small flat)', { t: w(6, 1, 'small flat'), size: 48 });
    K.txt(120, 630, 'barrier ≈ [0.5 µm]', { t: w(6, 2, 'half a'), size: 64 });
    K.txt(120, 780, 'CO₂ is bigger, yet ~[20×] faster than O₂', { t: w(6, 3, 'twenty times'), size: 54 });
    K.txt(120, 870, '→ solubility wins', { t: w(6, 3, 'Solubility wins'), size: 58 });
  });

  // ===== VO07 Case 1: breathless on the stairs [Case file] =====
  K.casePage(K.S[7], c(7, 4) - 0.1, () => {
    K.caseCard(120, 110, 800, 560, { title: 'Case 1', t: c(7, 1), lines: [
      ['60 y · smoked 40 years', w(7, 1, 'sixty-year-old')], ['fine sitting down', w(7, 1, 'feels fine')], ['breathless on one flight', w(7, 1, 'breathless')],
      ['O₂ ↓ on exertion', w(7, 1, 'oxygen level drops'), { color: RED }]] });
    K.txt(1060, 130, 'Emphysema', { t: w(7, 2, 'emphysema'), size: 70, font: 'k' });
    [[1120, 300], [1240, 280], [1180, 400]].forEach(([x, y], i) => K.circle(x, y, 50, 46, w(7, 2, 'walls') + i * 0.15, { color: INK, width: 4, hl: false, sfx: false }));
    K.arrow(1320, 330, 1440, 330, w(7, 2, 'merged'), { bend: 0 });
    K.circle(1600, 330, 130, 110, w(7, 2, 'merged') + 0.3, { color: INK, width: 4, hl: false, sfx: false });
    K.txt(1060, 470, '→ surface [area ↓]', { t: w(7, 2, 'surface area'), size: 58 });
    K.txt(1060, 610, 'Fibrosis / oedema', { t: w(7, 3, 'fibrosis'), size: 66, font: 'k' });
    K.path('M1080 760 L 1500 756', { t: w(7, 3, 'thicker'), dur: 0.4, width: 6, sfx: false });
    K.path('M1080 840 L 1500 836', { t: w(7, 3, 'thicker') + 0.2, dur: 0.4, width: 30, color: '#C9B8A4', sfx: false });
    K.txt(1540, 760, '→ [thickness ↑]', { t: w(7, 3, 'thicker') + 0.3, size: 56 });
    K.txt(120, 800, 'both → slower diffusion', { t: w(7, 3, 'Same result'), size: 60, font: 'k' });
    K.txt(120, 900, 'fluid (pulmonary oedema) does the same', { t: w(7, 3, 'Fluid'), size: 50, color: SOFT });
  });
  K.casePage(c(7, 4), next(7), () => {
    K.txt(120, 90, 'Time in the lung capillary', { t: c(7, 4), size: 70, font: 'k' });
    const t1 = c(7, 4) + 0.3, t2 = w(7, 5, 'quarter of a second');
    K.txt(120, 260, 'rest', { t: t1, size: 56 });
    K.box(330, 250, 1200, 80, t1, { fill: '#FFFDF7' });
    K.path('M330 290 L 730 290', { t: w(7, 4, 'first third'), dur: 0.6, width: 70, color: '#F2B6A0', sfx: false });
    K.txt(1560, 260, '0.75 s', { t: w(7, 4, 'three quarters'), size: 56 });
    K.txt(340, 350, 'O₂ loaded by ~0.25 s → [time to spare]', { t: w(7, 4, 'time to spare'), size: 50 });
    K.txt(120, 520, 'exercise', { t: t2 - 0.3, size: 56 });
    K.box(330, 510, 400, 80, t2, { fill: '#FFFDF7' });
    K.txt(760, 520, '0.25 s', { t: t2 + 0.2, size: 56 });
    K.path('M330 550 L 730 550', { t: w(7, 5, 'disappears'), dur: 0.6, width: 70, color: '#F2B6A0', sfx: false });
    K.txt(340, 620, 'no spare time → O₂ can\'t keep up → [O₂ falls]', { t: w(7, 5, "can't keep up"), size: 50 });
    K.box(1180, 760, 560, 150, w(7, 6, 'DLCO'), { width: 7, color: RED });
    K.txt(1220, 790, 'DLCO ↓', { t: w(7, 6, 'DLCO') + 0.2, size: 72, font: 'k', color: RED });
    K.txt(120, 790, 'diffusing capacity test', { t: w(7, 6, 'diffusing capacity'), size: 54 });
    K.txt(120, 870, 'low in emphysema AND fibrosis', { t: w(7, 6, 'both'), size: 50, color: SOFT });
  });

  // ===== VO08 healthy people and exercise [Cinema] =====
  K.full(K.S[8], next(8), 'new:05', { speed: 0.5, label: 'shot 05 runner' });
  K.cine(K.S[8], next(8), () => {
    K.cineTitle(K.S[8] + 0.2, 'Why a healthy runner [copes]', {});
    K.txt(120, 470, 'area ↑ (closed capillaries open)', { t: w(8, 1, 'closed at rest'), size: 56 });
    K.txt(120, 570, 'gradient ↑ (returning blood has less O₂)', { t: w(8, 2, 'carries less'), size: 56 });
    K.txt(120, 720, 'same equation → [faster diffusion]', { t: w(8, 3, 'Same equation'), size: 62, font: 'k' });
  });

  // ===== VO09 checkpoint 1 =====
  card(K.S[9], next(9), 'new:03', { speed: 0.4, off: 40 });
  K.mcq({ v: 9, t0: K.S[9], t1: next(9), title: 'Checkpoint 1', q: ['In pulmonary fibrosis, which part', "of Fick's law is changed?"], qT: c(9, 1),
    opts: [['A', 'surface area falls'], ['B', 'the membrane gets thicker'], ['C', 'O₂ becomes less soluble'], ['D', 'the gradient disappears']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(9, 1, s)), answer: 1,
    why: [['scar tissue thickens the barrier: rate ÷ thickness', w(9, 3, 'Scar tissue')], ['emphysema: area falls', w(9, 3, 'In emphysema')]] });

  // ===== VO10 Part 2: why we need proteins [Notebook] =====
  K.partTitle(K.S[10], c(10, 1) - 0.1, 2, 'Channels', 'how ions get through', c(10, 0) + 0.8);
  card3(c(10, 1), next(10), 2, 0.5);
  K.page(c(10, 1), next(10), () => {
    K.txt(X, 120, 'small + greasy ✓', { t: w(10, 1, 'small and greasy'), size: 58 });
    K.txt(X + 450, 120, 'ions ✗ · glucose ✗', { t: w(10, 1, "Ions don't"), size: 58 });
    K.txt(X, 220, 'transport proteins: downhill, no energy', { t: w(10, 2, 'transport proteins'), size: 52, color: SOFT });
    K.compare(X, 330, { title: 'Channel', t: w(10, 3, 'A channel'), items: [['a tunnel', w(10, 3, 'tunnel')], ['open → ions flood through', w(10, 3, 'flood')]] },
      { title: 'Carrier', t: w(10, 4, 'A carrier'), items: [['a revolving door', w(10, 4, 'revolving door')], ['grabs one · turns · releases', w(10, 4, 'turns')]] }, { w: 470, size: 46, gap: 70 });
    K.txt(X, 760, 'both [passive]: still high → low', { t: w(10, 5, 'Both are passive'), size: 60, font: 'k' });
    K.underline(X, 840, 860, w(10, 5, 'gives it a route'));
  });

  // ===== VO11 how channels work [Cinema] =====
  K.full(K.S[11], c(11, 2), 'new:04', { speed: 0.55, label: 'shot 04 pore' });
  K.cine(K.S[11], c(11, 2) - 0.1, () => {
    K.cineTitle(K.S[11] + 0.2, 'A [water-filled pore]', { part: 'Channels' });
    K.txt(120, 360, 'selective: pore size + lining charges', { t: w(11, 1, 'selective'), size: 54 });
    K.txt(120, 460, 'K⁺ channel: K⁺ [yes] · Na⁺ no', { t: w(11, 1, 'potassium channel'), size: 58 });
    K.txt(120, 550, '(even though Na⁺ is smaller)', { t: w(11, 1, 'smaller ion'), size: 48 });
    K.txt(120, 650, 'fits K⁺ once its water is stripped off', { t: w(11, 1, 'water is stripped'), size: 50 });
  });
  Bs(c(11, 2), next(11), 1);
  K.cine(c(11, 2), next(11), () => {
    K.txt(120, 180, 'fast:', { t: c(11, 2), size: 64, font: 'k' });
    K.txt(120, 290, 'up to ~[10 million] ions / s', { t: w(11, 2, 'ten million'), size: 62 });
    K.txt(120, 380, 'per open channel', { t: w(11, 2, 'ten million') + 0.4, size: 50 });
  });

  // ===== VO12 gates [Notebook] =====
  card3(K.S[12], next(12), 2, 8);
  K.page(K.S[12], next(12), () => {
    K.heading('Gates: three signals', c(12, 0));
    K.boxes(X, 250, [{ title: 'Voltage', sub: 'nerve Na⁺\nchannels', t: w(12, 1, 'Voltage-gated') },
      { title: 'Ligand', sub: 'ACh receptor\nnerve–muscle', t: w(12, 2, 'Ligand-gated') },
      { title: 'Mechanical', sub: 'inner-ear hair\ncells · touch', t: w(12, 3, 'Mechanically') }], { w: 320, h: 260, gap: 30, size: 52, subSize: 40 });
    K.path(`M${X + 175} 560 l -30 50 l 36 0 l -30 50`, { t: w(12, 1, 'voltage across'), dur: 0.4, width: 6, sfx: false });
    K.path(`M${X + 455} 600 m -26 0 a 26 26 0 1 0 52 0 a 26 26 0 1 0 -52 0 M ${X + 481} 600 l 90 0 m -24 0 l 0 22 m -26 -22 l 0 18`, { t: w(12, 2, 'binds'), dur: 0.5, width: 5, sfx: false });
    K.path(`M${X + 820} 560 l 0 70 m -18 -20 l 18 22 l 18 -22`, { t: w(12, 3, 'stretched'), dur: 0.4, width: 6, sfx: false });
    K.txt(X, 700, '+ leak channels (no gate): K⁺ → resting potential', { t: w(12, 4, 'leak'), size: 48 });
    K.mnemonic(X, 800, ['Volts,', '~Keys', '~and', 'Pokes'], [w(12, 5, 'volts'), w(12, 5, 'keys'), w(12, 5, 'keys') + 0.2, w(12, 5, 'pokes')], { size: 76 });
  });

  // ===== VO13 Case 2: the salty kiss [Case file] =====
  K.casePage(K.S[13], c(13, 3) - 0.1, () => {
    K.caseCard(120, 110, 800, 620, { title: 'Case 2', t: c(13, 1), lines: [
      ['2 y', w(13, 1, 'two-year-old')], ['repeated chest infections', w(13, 1, 'chest infections')], ['not gaining weight', w(13, 1, 'gaining weight')],
      ['greasy stools', w(13, 1, 'greasy')], ['"tastes salty"', w(13, 1, 'salty'), { color: RED }]] });
    K.polaroid(1080, 130, 620, 349, 'new:04', c(13, 0) + 0.5, { caption: 'a channel in the membrane', rot: 3 });
    K.txt(1080, 600, 'Cystic fibrosis', { t: w(13, 2, 'cystic fibrosis'), size: 72, font: 'k' });
    K.box(1060, 700, 700, 120, w(13, 2, 'CFTR'), { width: 7, color: RED });
    K.txt(1090, 725, 'CFTR = Cl⁻ channel', { t: w(13, 2, 'chloride channel'), size: 62, font: 'k', color: RED });
  });
  K.casePage(c(13, 3), next(13), () => {
    K.txt(120, 90, 'Airway', { t: c(13, 3), size: 70, font: 'k' });
    K.txt(120, 200, 'Cl⁻ out → water follows → thin mucus', { t: w(13, 3, 'water follows'), size: 50 });
    K.txt(120, 280, 'no CFTR → [thick, sticky] mucus', { t: w(13, 3, 'thick and sticky'), size: 50 });
    K.txt(120, 360, '→ trapped bacteria · infections', { t: w(13, 3, 'Bacteria'), size: 48 });
    K.txt(120, 440, '→ blocked pancreas · fat not digested', { t: w(13, 3, 'pancreas'), size: 48 });
    K.txt(1000, 90, 'Sweat duct', { t: c(13, 4), size: 70, font: 'k' });
    K.txt(1000, 200, 'normally: Cl⁻ taken back', { t: w(13, 4, 'takes chloride back'), size: 50 });
    K.txt(1000, 280, 'no CFTR → [salty sweat]', { t: w(13, 4, 'salt stays'), size: 50 });
    K.path('M960 90 L 956 520', { t: c(13, 4), dur: 0.4, width: 4, dash: '10 14', sfx: false });
    stk(120, 640, 900, 170, w(13, 5, 'sweat chloride'), 'sweat Cl⁻ ≥ 60 mmol/L → CF', { size: 58, ding: true });
    K.txt(1180, 660, 'autosomal recessive', { t: w(13, 6, 'autosomal'), size: 54 });
    K.txt(1180, 750, 'commonest: [F508del]', { t: w(13, 6, 'F508del'), size: 54 });
  });

  // ===== VO14 checkpoint 2 =====
  card3(K.S[14], next(14), 2, 7.5);
  K.mcq({ v: 14, t0: K.S[14], t1: next(14), title: 'Checkpoint 2', q: ['ACh binds its receptor at the nerve–muscle', 'junction and the channel opens. Type?'], qT: c(14, 1),
    opts: [['A', 'voltage-gated'], ['B', 'ligand-gated'], ['C', 'mechanically gated'], ['D', 'a leak channel']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(14, 1, s)), answer: 1,
    why: [['a chemical (ACh) is the key', w(14, 3, 'A chemical')], ['volts, keys and pokes', w(14, 3, 'Volts')]] });

  // ===== VO15 Part 3: carriers [Cinema] =====
  K.partTitle(K.S[15], c(15, 1) - 0.1, 3, 'Carriers', 'how glucose gets in', c(15, 0) + 0.8);
  Bs(c(15, 1), next(15), 2);
  K.cine(c(15, 1), next(15), () => {
    K.txt(120, 140, 'bind → change shape → release', { t: w(15, 1, 'binds'), size: 58 });
    K.txt(120, 300, 'facilitated diffusion =', { t: w(15, 2, 'facilitated diffusion'), size: 58 });
    K.txt(160, 390, 'carrier + downhill + no energy', { t: w(15, 2, 'no energy'), size: 54 });
    K.txt(120, 480, '(glucose into most cells)', { t: w(15, 2, 'Glucose'), size: 48 });
    K.txt(120, 680, 'channel ~10⁷ / s', { t: w(15, 3, 'much slower'), size: 56 });
    K.txt(120, 770, 'carrier ~[10²–10⁴] / s', { t: w(15, 3, 'Hundreds'), size: 56 });
  });

  // ===== VO16 saturation, Vmax, Km [Notebook] =====
  card3(K.S[16], next(16), 2, 15);
  K.page(K.S[16], next(16), () => {
    K.heading('Carriers saturate', c(16, 0));
    const ox = X + 60, oy = 900, gw = 760, gh = 560, t0 = c(16, 1);
    K.path(`M${ox} ${oy - gh} L ${ox} ${oy} L ${ox + gw} ${oy}`, { t: t0, dur: 0.5, width: 5 });
    K.txt(ox + gw - 260, oy + 20, 'concentration →', { t: t0 + 0.3, size: 40, color: SOFT, silent: true });
    K.txt(ox - 30, oy - gh - 60, 'rate', { t: t0 + 0.3, size: 40, color: SOFT, silent: true });
    K.path(`M${ox} ${oy} L ${ox + gw * 0.62} ${oy - gh}`, { t: w(16, 1, 'straight line'), dur: 0.7, width: 6, sfx: false });
    K.txt(ox + gw * 0.62 + 10, oy - gh - 10, 'simple diffusion', { t: w(16, 1, 'straight line') + 0.4, size: 42 });
    let d = `M${ox} ${oy}`; for (let i = 1; i <= 30; i++) { const x = i / 30 * gw, y = 380 * x / (x + 170); d += ` L ${ox + x} ${oy - y}`; }
    K.path(d, { t: w(16, 2, 'rises'), dur: 1.4, width: 7, color: RED, sfx: false });
    K.txt(ox + gw - 120, oy - 380 * gw / (gw + 170) + 20, 'carrier', { t: w(16, 2, 'levels off'), size: 44, color: RED });
    K.path(`M${ox} ${oy - 380} L ${ox + gw} ${oy - 380}`, { t: w(16, 2, 'Vmax'), dur: 0.5, width: 4, dash: '14 12', sfx: false });
    K.txt(ox + gw + 10, oy - 410, 'Vmax', { t: w(16, 2, 'Vmax') + 0.2, size: 54, font: 'k' });
    K.path(`M${ox} ${oy - 190} L ${ox + 170} ${oy - 190} L ${ox + 170} ${oy}`, { t: w(16, 3, 'half'), dur: 0.6, width: 4, dash: '10 10', sfx: false });
    K.txt(ox + 140, oy + 20, 'Km', { t: w(16, 3, 'Km'), size: 54, font: 'k' });
    K.txt(ox - 170, oy - 220, '½ Vmax', { t: w(16, 3, 'half') + 0.3, size: 42 });
    stk(1430, 160, 400, 230, w(16, 4, 'Memory trick'), 'low Km\n= keen', { size: 62, ding: true, gap: 80 });
    K.txt(1440, 430, '(grabs tightly)', { t: w(16, 4, 'keen') + 0.3, size: 42, color: SOFT });
  });

  // ===== VO17 specificity, competition, the kidney [Notebook → Case file] =====
  card(K.S[17], c(17, 3), 'new:02', { speed: 0.4 });
  K.page(K.S[17], c(17, 3) - 0.1, () => {
    K.heading('Two more carrier rules', c(17, 0));
    K.txt(X, 280, '[Specificity]', { t: w(17, 1, 'Specificity'), size: 66, font: 'k' });
    K.txt(X, 380, 'D-glucose ✓ · L-glucose ✗ (mirror image)', { t: w(17, 1, 'D-glucose'), size: 52 });
    K.path(`M${X + 800} 470 L ${X + 800} 330`, { t: w(17, 1, 'mirror'), dur: 0.3, width: 4, dash: '8 10', sfx: false });
    K.txt(X, 560, '[Competition]', { t: w(17, 2, 'Competition'), size: 66, font: 'k' });
    K.txt(X, 660, 'look-alikes share the carrier', { t: w(17, 2, 'similar shape'), size: 52 });
    K.txt(X, 740, '→ lots of one slows the other', { t: w(17, 2, 'slows'), size: 52 });
  });
  K.casePage(c(17, 3), next(17), () => {
    K.caseCard(120, 110, 900, 620, { title: 'The kidney', t: c(17, 3), lines: [
      ['carriers take glucose back from urine', w(17, 3, 'taken back')], ['blood glucose > ~10 mmol/L', w(17, 3, 'ten millimoles')], ['(≈ 180 mg/dL)', w(17, 3, 'one hundred and eighty')],
      ['carriers full → glucose in urine', w(17, 3, 'spills'), { color: RED }], ['= untreated diabetes', w(17, 3, 'untreated diabetes')]] });
    K.txt(1120, 300, 'saturation', { t: w(17, 3, 'are full'), size: 70, font: 'k' });
    K.txt(1120, 400, 'in real life', { t: w(17, 3, 'are full') + 0.3, size: 60 });
    K.txt(1120, 820, '(kidney carriers: next video)', { t: w(17, 3, 'slightly different'), size: 46, color: SOFT });
  });

  // ===== VO18 GLUTs and insulin [Cinema → Notebook] =====
  F3(K.S[18], c(18, 1), 3, 0.2, 3, { label: '3D C insulin' });
  K.cine(K.S[18], c(18, 1) - 0.1, () => K.cineTitle(K.S[18] + 0.2, 'The [GLUT] family', { part: 'Learn four' }));
  card3(c(18, 1), c(18, 4), 3, 14);
  K.page(c(18, 1), c(18, 4) - 0.1, () => {
    K.table(X - 20, 150, [{ cells: ['GLUT', 'Where', 'Key fact'], t: c(18, 1) - 0.3 },
      { cells: ['1', 'red cells · BBB', 'always on'], t: w(18, 1, 'GLUT1') },
      { cells: ['2', 'liver · β-cells', 'high Km = sensor'], t: w(18, 2, 'GLUT2') },
      { cells: ['3', 'neurons', 'low Km'], t: w(18, 3, 'GLUT3') }], { cols: [160, 420, 460], rowH: 110, size: 50 });
    K.highlight(X + 560, 435, 300, w(18, 2, 'high Km'), 14);
    K.txt(X, 700, 'brain keeps getting glucose', { t: w(18, 3, 'brain keeps'), size: 50, color: SOFT });
  });
  F3(c(18, 4), c(18, 6), 3, 1, 17.5, { label: '3D C GLUT4' });
  K.cine(c(18, 4), c(18, 6) - 0.1, () => {
    K.txt(120, 120, 'GLUT4 · muscle + fat', { t: w(18, 4, 'GLUT4'), size: 64, font: 'k' });
    K.txt(120, 230, 'at rest: inside, in vesicles', { t: w(18, 4, 'At rest'), size: 52 });
    K.txt(120, 320, '[insulin] → GLUT4 to the membrane', { t: w(18, 4, 'insulin binds'), size: 54 });
    K.txt(120, 410, 'fuse → glucose rushes in', { t: w(18, 4, 'rushes in'), size: 52 });
    stk(120, 760, 1000, 180, w(18, 5, 'exam fact'), 'exercise moves GLUT4 too (no insulin)', { size: 50, ding: true });
  });
  card3(c(18, 6), next(18), 3, 16);
  K.page(c(18, 6), next(18), () => {
    K.heading('Memory trick', c(18, 6));
    [['1', 'blood', 'one for blood'], ['2', 'liver', 'two for'], ['3', 'brain', 'three for'], ['4', 'insulin', 'four for']]
      .forEach(([n, s, cue], i) => K.txt(X + (i % 2) * 520, 300 + Math.floor(i / 2) * 170, `[${n}]  ${s}`, { t: w(18, 6, cue), size: 84, font: 'k' }));
  });

  // ===== VO19 one table [Notebook] =====
  card3(K.S[19], next(19), 2, 1);
  K.page(K.S[19], c(19, 4) - 0.1, () => {
    K.heading('All three on one page', c(19, 0));
    K.table(X - 40, 220, [{ cells: ['', 'Simple', 'Channel', 'Carrier'], t: c(19, 0) + 0.6 },
      { cells: ['protein?', 'no', 'tunnel', 'revolving door'], t: c(19, 1) },
      { cells: ['energy?', 'no', 'no', 'no (facilitated)'], t: w(19, 2, 'no energy') },
      { cells: ['speed', '–', 'very fast', 'slower'], t: w(19, 2, 'very fast') },
      { cells: ['saturates?', 'no', 'no', 'YES'], t: w(19, 3, 'saturate') },
      { cells: ['example', 'O₂, CO₂', 'ions', 'glucose (GLUT)'], t: w(19, 3, 'Glucose') }], { cols: [230, 220, 260, 360], rowH: 110, size: 46 });
  });
  K.tipPage(c(19, 4), next(19), { title: 'EXAM TIP', h: 440, lines: [['Vmax · Km · saturation', c(19, 4)], ['→ it\'s a carrier', w(19, 4, 'carrier'), { indent: 40 }]] });

  // ===== VO20 checkpoint 3 =====
  card3(K.S[20], next(20), 2, 15.5);
  K.mcq({ v: 20, t0: K.S[20], t1: next(20), title: 'Checkpoint 3', q: ['Glucose uptake rises, then levels off', 'as concentration rises. Why?'], qT: c(20, 1),
    opts: [['A', 'the membrane gets thicker'], ['B', 'the carriers are saturated'], ['C', 'glucose becomes less soluble'], ['D', 'the channels close']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(20, 1, s)), answer: 1,
    why: [['every carrier busy → plateau = Vmax', w(20, 3, 'Every carrier')], ['simple diffusion keeps rising', w(20, 3, 'Simple diffusion')]] });

  // ===== VO21 recap + final question [Notebook] =====
  card3(K.S[21], next(21), 1, 2);
  K.page(K.S[21], c(21, 6) - 0.1, () => {
    K.heading('Recap', c(21, 0));
    [['high → low · fast over µm, useless over cm', c(21, 1)], ['rate = P × A × ΔC / thickness · [STAGS]', c(21, 2)], ['emphysema: area ↓ · fibrosis: thickness ↑', c(21, 3)],
      ['channels: fast + gated · [Volts, Keys, Pokes] · CF', c(21, 4)], ['carriers saturate · Vmax · Km · GLUT4: insulin', c(21, 5)]]
      .forEach(([s, t], i) => K.txt(X - 20, 250 + i * 130, s, { t, size: 50, font: 'k' }));
  });
  K.page(c(21, 6), next(21), () => {
    const s = K.sticky(X + 20, 180, 1000, 520, c(21, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Mild lung fibrosis:', { t: w(21, 6, 'mild lung'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'normal O₂ at rest,', { t: w(21, 6, 'at rest'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 190, 'low O₂ in exercise. Why?', { t: w(21, 6, 'exercise'), size: 54, font: 'k', silent: true });
    K.txt(X + 20, 800, 'answer in the comments ↓', { t: w(21, 6, 'Write your'), size: 60 });
  });

  // ===== VO22 end screen =====
  K.endScreen(K.S[22], { title: 'Transport II\npumps & vesicles', titleT: w(22, 0, 'uphill'), sub: 'the Na⁺/K⁺ pump, cotransport, endocytosis', bye: 'See you there.', byeT: w(22, 1, 'See you'),
    sources: 'Guyton & Hall 14th ed. · Boron & Boulpaep 3rd ed. · Farrell et al., J Pediatr 2017 (CF sweat test)' });
});
