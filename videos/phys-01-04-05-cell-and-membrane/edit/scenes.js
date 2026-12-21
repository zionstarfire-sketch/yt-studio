// The Cell and Its Membrane (VO01-VO23). Data only: builders live in tools/kit.js.
// Templates rotate: Cinema (K.full + K.cine, white ink on footage/3D), Case file (K.casePage), Notebook (K.page + clip card).
// 3D frame sets (renders/p010405/3d, 24 fps) come from edit/3d.html:
//   c01 = A cell cutaway, 6 held shots × 5 s: 0 whole cell · 1 nucleus · 2 rough ER · 3 Golgi · 4 mitochondrion · 5 lysosome + peroxisome
//   c02 = B motors: 0-8 s kinesin (→ + end) · 8-14 s dynein (→ − end)
//   c03 = C membrane, 3 held shots × 6 s: 0 cross-section · 1 channel + peripheral protein · 2 sugar coat, PS flips out at 13-15.5 s
//   c04 = D normal red cell vs spherocyte (10 s)
// Label arrow targets come from `node tools/proj3d.js "<3d.html>?s=A" <times>` (1920×1080 coordinates).
Kit({
  vid: '/videos/phys-01-04-05-cell-and-membrane', n: 23,
  sets: {
    new: { frames: '/renders/p010405', clips: 'videos/phys-01-04-05-cell-and-membrane/clips' },
    '3d': { frames: '/renders/p010405/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK } = K;
  const next = v => K.next(v);
  // play footage seconds [from, to] of a 3D set across [t0, t1] (slow motion when the span is longer)
  const F3 = (t0, t1, n, from, to, o = {}) => K.full(t0, t1, '3d:0' + n, { speed: Math.min(1, (to - from) / Math.max(0.1, t1 - t0)), off: Math.round(from * 24), label: o.label || `3D ${n}` });
  const A = (t0, t1, shot, o) => F3(t0, t1, 1, shot * 5 + 0.2, shot * 5 + 4.8, o);
  const Cm = (t0, t1, shot, o) => F3(t0, t1, 3, shot * 6 + 0.2, shot * 6 + 5.8, o);
  const card = (t0, t1, ref, o = {}) => K.clip(t0, t1, ref, o);            // notebook clip card for exactly this span
  const card3 = (t0, t1, n, from) => K.clip(t0, t1, '3d:0' + n, { speed: 0.4, off: Math.round(from * 24) });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });

  // ===== VO01 hook: the missing tag [Case file] =====
  K.casePage(K.S[1], c(1, 4) - 0.1, () => {
    K.caseCard(120, 130, 800, 470, { title: 'Case 1', t: c(1, 0), lines: [
      ['a child', w(1, 0, 'A child')], ['cells slowly fill with junk', w(1, 0, 'slowly fill')],
      ['clean-up enzymes: present', w(1, 1, 'They work')], ['...but they never arrive', w(1, 1, 'never arrive'), { color: RED }]] });
    K.polaroid(1080, 110, 620, 349, 'new:01', c(1, 0) + 0.8, { caption: 'cells under a microscope', rot: 3 });
    K.txt(1080, 600, 'one missing [label]', { t: w(1, 2, 'one missing label'), size: 66, font: 'k' });
    K.txt(120, 780, 'Which [room] made the mistake?', { t: w(1, 3, 'which room'), size: 90, font: 'k' });
  });
  card3(c(1, 4), next(1), 1, 0.5);
  K.page(c(1, 4), next(1), () => {
    K.heading('Four parts today', c(1, 4));
    [['1  Production line', 'production line'], ['2  Power & clean-up', 'Power and'], ['3  The skeleton', 'skeleton'], ['4  The membrane', 'membrane']]
      .forEach(([s, cue], i) => K.txt(X, 280 + i * 110, s, { t: w(1, 4, cue), size: 66, font: 'k' }));
    K.txt(X, 760, '+ a checkpoint after each', { t: w(1, 4, 'checkpoint'), size: 54, color: SOFT });
    K.theo('wave', 1490, 600, 440, { t: c(1, 4) + 0.4 });
  });

  // ===== VO02 Part 1: the cell is a factory [Cinema] =====
  K.full(K.S[2], c(2, 2), 'new:05', { label: 'shot 05 microscope' });
  K.cine(K.S[2], c(2, 2) - 0.1, () => {
    K.cineTitle(K.S[2] + 0.2, 'The [production line]', { part: 'Part 1' });
    K.txt(120, 700, 'cell = a small [factory]', { t: w(2, 1, 'small factory'), size: 66 });
  });
  A(c(2, 2), next(2), 1);
  K.cine(c(2, 2), next(2), () => {
    lab(120, 160, 'nucleus = control room (DNA)', 1180, 640, w(2, 2, 'nucleus'));
    lab(120, 330, 'nuclear pore', 950, 350, w(2, 3, 'pores'));
    K.txt(120, 420, 'DNA stays in · [mRNA] goes out', { t: w(2, 3, 'messenger RNA'), size: 54 });
    lab(120, 600, 'nucleolus → makes rRNA', 1300, 545, w(2, 4, 'nucleolus'));
  });

  // ===== VO03 ribosomes + rough ER [Cinema → Notebook flash] =====
  A(K.S[3], c(3, 4), 2);
  K.cine(K.S[3], c(3, 4) - 0.1, () => {
    K.txt(120, 120, 'ribosomes read mRNA → build protein', { t: c(3, 0), size: 56 });
    K.txt(120, 260, 'free ribosome → stays inside', { t: w(3, 1, 'float free'), size: 54 });
    lab(120, 400, 'rough ER', 1380, 480, w(3, 2, 'rough ER'));
    lab(120, 520, 'ribosomes (dots)', 1500, 330, w(3, 2, 'Those ribosomes'), { size: 48 });
    K.txt(120, 680, 'on RER → [out] · membrane · lysosome', { t: w(3, 3, 'going somewhere'), size: 54 });
  });
  card3(c(3, 4), next(3), 1, 11);
  K.page(c(3, 4), next(3), () => {
    K.heading('Packed with rough ER', c(3, 4));
    K.bullets(X + 40, 280, [['plasma cells (antibodies)', w(3, 4, 'Plasma cells')], ['pancreatic acinar cells (enzymes)', w(3, 4, 'Pancreatic')],
      ['neurons → [Nissl bodies]', w(3, 4, 'neurons')]], { dot: true, gap: 110, size: 58 });
  });

  // ===== VO04 Golgi + shipping route [Cinema → Notebook] =====
  A(K.S[4], c(4, 4), 3);
  K.cine(K.S[4], c(4, 4) - 0.1, () => {
    K.cineTitle(K.S[4], 'The [post office]', { part: 'Golgi apparatus' });
    lab(120, 160, 'cis face = receives', 880, 430, w(4, 1, 'cis face'));
    lab(120, 280, 'trans face = ships', 1390, 420, w(4, 1, 'trans face'));
    K.txt(120, 420, 'packed into [vesicles]', { t: w(4, 1, 'vesicles'), size: 54 });
    const s = K.sticky(1240, 640, 560, 150, w(4, 2, 'mannose'), { ding: false });
    K.txt(s.x, s.y, 'M6P tag → lysosome', { t: w(4, 2, 'mannose') + 0.2, size: 60, font: 'k', color: INK, silent: true });
    K.txt(120, 560, 'export: vesicle fuses → [exocytosis]', { t: w(4, 3, 'exocytosis'), size: 54 });
  });
  card3(c(4, 4), next(4), 1, 16);
  K.page(c(4, 4), next(4), () => {
    K.heading('The route', c(4, 4));
    K.chain(X + 60, 300, [{ label: 'N', t: w(4, 4, 'Nucleus') }, { label: 'RER', t: w(4, 4, 'rough ER') }, { label: 'G', t: w(4, 4, 'Golgi') },
      { label: 'SV', t: w(4, 4, 'secretory') }, { label: 'M', t: w(4, 4, 'membrane') }], { step: 235, size: 66 });
    K.mnemonic(X, 520, ['Nice', 'Rough', 'Guys', 'Ship', 'Mail'], ['Nice', 'Rough', 'Guys', 'Ship', 'Mail'].map(s => w(4, 5, s)),
      { size: 88, wrap: 1820, key: 'nucleus · rough ER · Golgi · secretory vesicle · membrane', keyT: w(4, 5, 'Mail') + 0.6 });
  });

  // ===== VO05 smooth ER [Notebook] =====
  card3(K.S[5], next(5), 1, 11.5);
  K.page(K.S[5], next(5), () => {
    K.compare(X, 110, { title: 'Rough ER', t: c(5, 0), items: [['ribosomes on it', c(5, 0) + 0.6], ['makes protein', w(5, 1, "doesn't make")]] },
      { title: 'Smooth ER', t: w(5, 0, 'smooth ER'), items: [['lipids + steroids', w(5, 2, 'makes lipids')], ['(adrenal cortex, gonads)', w(5, 2, 'adrenal')],
        ['detox: liver, CYP450', w(5, 3, 'detoxifies')], ['Ca²⁺ store (muscle)', w(5, 4, 'stores calcium')], ['= sarcoplasmic reticulum', w(5, 4, 'sarcoplasmic')]] },
      { w: 460, size: 46, gap: 72 });
    K.txt(X, 840, 'Rough → [Protein] · Smooth → [Steroids]', { t: w(5, 5, 'rough makes'), size: 60, font: 'k' });
  });

  // ===== VO06 back to the case: I-cell disease [Case file] =====
  K.casePage(K.S[6], next(6), () => {
    K.caseCard(120, 110, 780, 590, { title: 'Case 1: I-cell disease', t: c(6, 0), lines: [
      ['Golgi enzyme missing', w(6, 1, 'an enzyme')], ['→ no M6P tag', w(6, 1, 'adds the')], ['enzymes shipped OUT', w(6, 2, 'ships them out'), { color: RED }],
      ['↑ lysosomal enzymes in blood', w(6, 3, 'Blood levels')], ['empty lysosomes', w(6, 3, 'sit empty')], ['→ inclusion bodies', w(6, 3, 'inclusion bodies')]] });
    const t1 = w(6, 1, 'an enzyme');
    K.circle(1380, 420, 330, 290, t1 - 0.4, { color: INK, width: 5, hl: false, sfx: false });            // the cell
    [0, 1, 2].forEach(i => K.path(`M${1180 + i * 26} ${330} Q ${1150 + i * 26} ${420} ${1180 + i * 26} ${510}`, { t: t1 + i * 0.15, width: 7, sfx: false }));
    K.txt(1150, 530, 'Golgi', { t: t1 + 0.4, size: 44, silent: true });
    K.circle(1330, 420, 34, 34, w(6, 1, 'adds the'), { color: INK, width: 5, hl: false });                    // vesicle
    K.txt(1300, 330, 'M6P', { t: w(6, 1, 'adds the'), size: 46, silent: true });
    K.cross(1336, 352, w(6, 1, 'adds the') + 0.5);
    K.arrow(1380, 420, 1840, 300, w(6, 2, 'ships them out'), { width: 6 });
    K.txt(1650, 220, 'OUT → blood', { t: w(6, 2, 'ships them out') + 0.3, size: 50, color: RED });
    K.circle(1420, 600, 60, 50, w(6, 3, 'sit empty'), { color: INK, width: 5, hl: false });
    K.txt(1500, 640, 'empty lysosome', { t: w(6, 3, 'sit empty') + 0.3, size: 44 });
    K.txt(120, 790, 'I-cell = Golgi [tagging defect] (no M6P)', { t: w(6, 4, "That's I-cell"), size: 70, font: 'k' });
    K.txt(120, 920, 'The room that made the mistake: the post office.', { t: c(6, 5), size: 56, color: SOFT });
  });

  // ===== VO07 checkpoint 1 =====
  card3(K.S[7], next(7), 1, 17);
  K.mcq({ v: 7, t0: K.S[7], t1: next(7), title: 'Checkpoint 1', q: ['Which organelle adds the M6P tag', 'to lysosomal enzymes?'], qT: c(7, 1),
    opts: [['A', 'rough ER'], ['B', 'smooth ER'], ['C', 'Golgi apparatus'], ['D', 'lysosome']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(7, 1, s)), answer: 2,
    why: [['RER builds the enzymes, the Golgi labels them', w(7, 3, 'rough ER builds')], ['no tag → shipped out = I-cell disease', w(7, 3, 'No tag')]] });

  // ===== VO08 Part 2: mitochondria [Cinema] =====
  K.full(K.S[8], c(8, 2), 'new:02', { label: 'shot 02 mitochondria' });
  K.cine(K.S[8], c(8, 2) - 0.1, () => {
    K.cineTitle(K.S[8] + 0.2, 'The [power plants]', { part: 'Part 2 · power and clean-up' });
    K.txt(120, 720, 'most ATP · oxidative phosphorylation', { t: w(8, 1, 'most of'), size: 56 });
  });
  A(c(8, 2), c(8, 5), 4);
  K.cine(c(8, 2), c(8, 3) - 0.1, () => {
    lab(120, 170, 'outer membrane', 960, 360, w(8, 2, 'two membranes'));
    lab(120, 330, 'inner membrane → [cristae]', 1240, 560, w(8, 2, 'cristae'));
    K.txt(120, 500, 'more folds = more surface = more ATP', { t: w(8, 2, 'More folds'), size: 52 });
  });
  K.cine(c(8, 3), c(8, 5) - 0.1, () => {
    K.txt(120, 130, 'own DNA: small + [circular]', { t: w(8, 3, 'circular'), size: 60 });
    K.txt(120, 230, 'inherited from mum only', { t: w(8, 3, 'only from your mother'), size: 56 });
    const t = w(8, 4, 'from a mother');                                    // pedigree: affected mother → all children
    K.path('M220 400 m -42 0 a 42 42 0 1 0 84 0 a 42 42 0 1 0 -84 0', { t, dur: 0.4, width: 5, fill: '#FFFFFF', sfx: false });
    K.path('M360 358 l 84 0 l 0 84 l -84 0 Z', { t: t + 0.2, dur: 0.4, width: 5, sfx: false });
    K.path('M262 400 L 360 400 M 310 400 L 310 500 M 170 500 L 470 500 M 170 500 L 170 540 M 320 500 L 320 540 M 470 500 L 470 540', { t: t + 0.4, dur: 0.6, width: 4, sfx: false });
    [[170, 'c'], [320, 's'], [470, 'c']].forEach(([x, k], i) => K.path(k === 'c' ? `M${x} 580 m -38 0 a 38 38 0 1 0 76 0 a 38 38 0 1 0 -76 0` : `M${x - 38} 542 l 76 0 l 0 76 l -76 0 Z`,
      { t: t + 0.8 + i * 0.2, dur: 0.35, width: 5, fill: '#FFFFFF', sfx: false }));
    K.txt(560, 520, 'mother → [all] children', { t: t + 0.5, size: 52 });
    K.txt(560, 600, 'father → none', { t: w(8, 4, 'never from a father'), size: 52 });
    K.txt(120, 700, 'e.g. [MELAS]', { t: w(8, 4, 'MELAS'), size: 60 });
  });
  K.full(c(8, 5), next(8), 'new:02', { off: 70, label: 'shot 02 mitochondria' });
  K.cine(c(8, 5), next(8), () => {
    K.txt(120, 700, 'badly damaged cell', { t: w(8, 5, 'badly damaged'), size: 60 });
    K.txt(120, 790, '→ [cytochrome c] released → apoptosis', { t: w(8, 5, 'cytochrome c'), size: 60 });
  });

  // ===== VO09 lysosomes [Cinema → Case file] =====
  K.full(K.S[9], c(9, 2), 'new:03', { label: 'shot 03 lysosome' });
  K.cine(K.S[9], c(9, 2) - 0.1, () => {
    K.cineTitle(K.S[9] + 0.2, 'The [recycling centre]', { part: 'Lysosomes' });
    K.txt(120, 180, '~50 acid hydrolases', { t: w(9, 1, 'about fifty'), size: 60 });
    K.txt(120, 280, 'work best at pH [4.5–5]', { t: w(9, 1, 'pH of about four'), size: 60 });
    K.txt(120, 380, 'H⁺ pumped in', { t: w(9, 1, 'pumps in'), size: 54 });
  });
  A(c(9, 2), c(9, 4), 5);
  K.cine(c(9, 2), c(9, 4) - 0.1, () => {
    lab(120, 160, 'lysosome', 980, 690, c(9, 2));
    K.txt(120, 300, 'leak → cytosol pH 7.2', { t: w(9, 2, 'seven point two'), size: 58 });
    K.txt(120, 390, '→ enzymes barely work = safety switch', { t: w(9, 2, 'barely work'), size: 52 });
    K.txt(120, 560, '[autophagy] = digesting worn-out organelles', { t: w(9, 3, 'autophagy'), size: 52 });
    K.txt(120, 650, '+ anything swallowed (bacteria)', { t: w(9, 3, 'bacteria'), size: 52 });
  });
  K.casePage(c(9, 4), next(9), () => {
    K.txt(120, 90, 'one enzyme missing → its target piles up', { t: c(9, 4), size: 58, font: 'k' });
    K.txt(120, 170, '= lysosomal storage diseases', { t: w(9, 4, 'storage'), size: 52, color: SOFT });
    K.caseCard(120, 300, 900, 600, { title: 'Tay-Sachs disease', t: c(9, 5), rot: -1, lines: [
      ['hexosaminidase A ↓', w(9, 5, 'hexosaminidase')], ['GM2 ganglioside in neurons', w(9, 5, 'GM2')],
      ['cherry-red spot (retina)', w(9, 5, 'cherry-red')], ['NO big liver or spleen', w(9, 5, 'no enlarged'), { color: RED }]] });
    K.polaroid(1180, 260, 560, 315, '3d:01', c(9, 4) + 0.6, { caption: 'lysosome (3D model)', rot: 3, speed: 0.3, off: 25 * 24 });
  });

  // ===== VO10 peroxisomes + proteasome [Cinema → Notebook] =====
  A(K.S[10], c(10, 3), 5);
  K.cine(K.S[10], c(10, 3) - 0.1, () => {
    K.cineTitle(K.S[10] + 0.2, 'Two smaller [clean-up crews]', { part: 'Peroxisomes', size: 84 });
    lab(120, 150, 'peroxisome', 1430, 420, w(10, 1, 'Peroxisomes'));
    K.txt(120, 280, '[VLCFA] → broken down', { t: w(10, 1, 'very-long-chain'), size: 56 });
    K.txt(120, 370, 'H₂O₂ (toxic) → catalase → H₂O + O₂', { t: w(10, 1, 'catalase'), size: 52 });
    K.txt(120, 520, 'Zellweger: peroxisomes don\'t form', { t: w(10, 2, 'Zellweger'), size: 56 });
  });
  card3(c(10, 3), next(10), 1, 26);
  K.page(c(10, 3), next(10), () => {
    K.heading('Single faulty proteins', c(10, 3));
    K.chain(X + 120, 330, [{ label: 'protein', t: c(10, 3) + 0.4 }, { label: '+ ubiquitin', t: w(10, 3, 'ubiquitin') }, { label: 'proteasome', t: w(10, 3, 'proteasome'), sub: 'the shredder' }],
      { step: 380, size: 60 });
    K.path('M1580 520 l 0 220 M1700 520 l 0 220 M1580 520 q 60 -30 120 0 M1580 740 q 60 30 120 0', { t: w(10, 3, 'barrel-shaped'), dur: 0.6, width: 6 });
  });

  // ===== VO11 one table for Part 2 [Notebook] =====
  card3(K.S[11], c(11, 5), 1, 21);
  K.page(K.S[11], c(11, 5) - 0.1, () => {
    K.heading('Organelle → disease', c(11, 0));
    K.table(X, 230, [{ cells: ['Organelle', 'What goes wrong', 'Exam disease'], t: c(11, 0) + 0.8 },
      { cells: ['Golgi', 'no M6P tag', 'I-cell'], t: c(11, 1) }, { cells: ['Lysosome', 'one enzyme missing', 'Tay-Sachs'], t: c(11, 2) },
      { cells: ['Peroxisome', 'VLCFA build up', 'Zellweger'], t: c(11, 3) }, { cells: ['Mitochondria', 'maternal mtDNA', 'MELAS'], t: c(11, 4) }],
      { cols: [290, 430, 320], rowH: 100, size: 46 });
  });
  K.tipPage(c(11, 5), next(11), { title: 'EXAM TIP', h: 420, lines: [['Match the organelle', c(11, 5)], ['to the disease', w(11, 5, 'to the disease')], ['= easy marks', w(11, 5, 'easy marks'), { indent: 40 }]] });

  // ===== VO12 Part 3: the skeleton [Notebook] =====
  card3(K.S[12], next(12), 2, 1);
  K.partTitle(K.S[12], c(12, 1) - 0.1, 3, 'The\nskeleton', 'cytoskeleton = a network of protein fibres', w(12, 1, 'network'));
  K.page(c(12, 1), next(12), () => {
    K.heading('Named by size', c(12, 2));
    const row = (y, wd, t, a, b) => { K.path(`M${X} ${y} C ${X + 90} ${y - 4}, ${X + 200} ${y + 4}, ${X + 280} ${y}`, { t, dur: 0.4, width: wd, sfx: false });
      K.txt(X + 330, y - 45, a, { t: t + 0.2, size: 56, font: 'k' }); K.txt(X + 330, y + 20, b, { t: t + 0.8, size: 44, color: SOFT }); };
    row(330, 6, w(12, 3, 'Microfilaments'), 'microfilaments · [7 nm] · actin', 'crawl · change shape · pinch in two · muscle');
    row(540, 12, w(12, 4, 'Intermediate'), 'intermediate · [10 nm]', 'tough ropes that resist pulling');
    row(750, 24, w(12, 5, 'Microtubules'), 'microtubules · [25 nm]', 'hollow tubulin tubes = railway tracks');
    const s = K.sticky(1350, 880, 480, 130, w(12, 6, 'Small'), { ding: false });
    K.txt(s.x, s.y - 10, '7 · 10 · 25', { t: w(12, 6, 'Seven'), size: 64, font: 'k', silent: true });
  });

  // ===== VO13 microtubules + motor proteins [Cinema → Notebook] =====
  F3(K.S[13], c(13, 2), 2, 0.2, 7.8);
  K.cine(K.S[13], c(13, 2) - 0.1, () => {
    K.cineTitle(K.S[13] + 0.2, 'Trains on a [track]', { part: 'Motor proteins', y: 700 });
    K.txt(120, 960, '← − end', { t: w(13, 0, 'minus'), size: 60 });
    K.txt(1600, 960, '+ end →', { t: w(13, 0, 'plus'), size: 60 });
    K.txt(120, 160, '[kinesin] → + end', { t: w(13, 1, 'Kinesin'), size: 64 });
    K.txt(120, 250, 'out to the edge · down the axon (anterograde)', { t: w(13, 1, 'out towards'), size: 48 });
  });
  F3(c(13, 2), c(13, 5), 2, 8.2, 13.8);
  K.cine(c(13, 2), c(13, 5) - 0.1, () => {
    K.txt(120, 160, '[dynein] → − end', { t: w(13, 2, 'Dynein'), size: 64 });
    K.txt(120, 250, 'back to the centre (retrograde)', { t: w(13, 2, 'back towards'), size: 48 });
    K.txt(120, 620, '[K]inesin [K]icks it out', { t: w(13, 3, 'kinesin kicks'), size: 76, font: 'k' });
    K.txt(120, 720, '[D]ynein [D]rags it in', { t: w(13, 3, 'dynein drags'), size: 76, font: 'k' });
    K.txt(120, 380, 'rabies · tetanus toxin · herpes ride dynein to the CNS', { t: w(13, 4, 'Rabies'), size: 46 });
  });
  card3(c(13, 5), next(13), 2, 9);
  K.page(c(13, 5), next(13), () => {
    K.heading('Cilia: 9 + 2', c(13, 5));
    const cx = 1580, cy = 360, t = w(13, 5, 'nine pairs');
    K.circle(cx, cy, 210, 200, t - 0.3, { color: INK, width: 4, hl: false, sfx: false });
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 - Math.PI / 2, x = cx + 150 * Math.cos(a), y = cy + 150 * Math.sin(a);
      [-14, 14].forEach((d, j) => K.path(`M${x + d * Math.sin(a) - 15} ${y - d * Math.cos(a)} a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0`, { t: t + 0.1 * i, dur: 0.2, width: 4, sfx: false }));
      K.path(`M${x - 30 * Math.cos(a)} ${y - 30 * Math.sin(a)} l ${-18 * Math.sin(a)} ${18 * Math.cos(a)}`, { t: w(13, 5, 'dynein arms'), dur: 0.2, width: 5, color: '#FFD45C', sfx: false }); }
    [-20, 20].forEach(d => K.path(`M${cx + d - 15} ${cy} a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0`, { t: w(13, 5, 'two in the middle'), dur: 0.2, width: 4, sfx: false }));
    K.txt(X, 280, '9 pairs around 2', { t: w(13, 5, 'nine pairs'), size: 56, font: 'k' });
    K.txt(X, 360, 'dynein arms → beat', { t: w(13, 5, 'dynein arms'), size: 52 });
    K.txt(X, 620, 'faulty dynein → [primary ciliary dyskinesia]', { t: w(13, 6, 'primary ciliary'), size: 52, font: 'k' });
    K.bullets(X + 40, 710, [['mucus not cleared → chest infections', w(13, 6, 'Mucus')], ["sperm can't swim → male infertility", w(13, 6, 'sperm')],
      ['+ organs flipped = [Kartagener]', w(13, 6, 'Kartagener')]], { dot: true, gap: 78, size: 46 });
  });

  // ===== VO14 intermediate filaments + drugs [Notebook] =====
  card3(K.S[14], next(14), 2, 3);
  K.page(K.S[14], c(14, 5) - 0.1, () => {
    K.heading('Tumour markers', c(14, 0));
    K.table(X, 230, [{ cells: ['Filament', 'Cell', 'Points to'], t: c(14, 0) + 0.8 },
      { cells: ['keratin', 'epithelium', 'carcinoma'], t: c(14, 1) }, { cells: ['vimentin', 'connective tissue', 'sarcoma'], t: c(14, 2) },
      { cells: ['desmin', 'muscle', ''], t: c(14, 3) }, { cells: ['GFAP', 'glia (brain)', ''], t: c(14, 4) }], { cols: [280, 430, 330], rowH: 100, size: 48 });
  });
  K.page(c(14, 5), next(14), () => {
    K.heading('Drugs that hit microtubules', c(14, 5), { size: 64 });
    K.bullets(X + 40, 260, [['colchicine (gout): stops them forming', w(14, 5, 'Colchicine')], ['vincristine (cancer): same', w(14, 5, 'Vincristine')],
      ['paclitaxel: [freezes] them', w(14, 5, 'Paclitaxel')]], { dot: true, gap: 100, size: 54 });
    K.txt(X, 650, 'either way → no spindle → no division', { t: w(14, 5, 'Either way'), size: 58, font: 'k' });
    K.underline(X, 735, 880, w(14, 5, 'division stops'));
  });

  // ===== VO15 checkpoint 2 =====
  card3(K.S[15], next(15), 2, 10);
  K.mcq({ v: 15, t0: K.S[15], t1: next(15), title: 'Checkpoint 2', q: ['Rabies travels from a bite up the nerve', 'to the brain. Which motor carries it?'], qT: c(15, 1),
    opts: [['A', 'kinesin'], ['B', 'dynein'], ['C', 'myosin'], ['D', 'actin']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(15, 1, s)), answer: 1,
    why: [['nerve ending → cell body = towards the − end', w(15, 3, 'back towards')], ['that is dynein; kinesin goes the other way', w(15, 3, 'Kinesin')]] });

  // ===== VO16 Part 4: the membrane [Cinema] =====
  Cm(K.S[16], c(16, 3), 0);
  K.cine(K.S[16], c(16, 3) - 0.1, () => {
    K.cineTitle(K.S[16] + 0.2, 'The [cell membrane]', { part: 'Part 4 · the wall' });
    K.txt(120, 160, 'only [7.5–10 nm] thin', { t: w(16, 1, 'seven and a half'), size: 60 });
    lab(120, 330, 'hydrophilic head (likes water)', 1060, 280, w(16, 2, 'head'), { size: 50 });
    lab(120, 450, 'hydrophobic tails (avoid water)', 1160, 480, w(16, 2, 'two tails'), { size: 50 });
    K.txt(120, 600, 'heads out on both sides, tails in the middle', { t: w(16, 2, 'heads facing'), size: 46 });
  });
  Cm(c(16, 3), next(16), 1);
  K.cine(c(16, 3), c(16, 4) - 0.1, () => {
    K.txt(120, 160, 'the oily middle decides:', { t: c(16, 3), size: 60 });
    K.txt(120, 260, 'fat-soluble → [crosses]', { t: w(16, 3, 'dissolves in fat'), size: 60 });
    K.txt(120, 350, 'charged → struggles', { t: w(16, 3, 'charged'), size: 60 });
  });
  K.cine(c(16, 4), next(16), () => {
    K.txt(120, 140, '[fluid mosaic] model', { t: w(16, 4, 'fluid mosaic'), size: 76, font: 'k' });
    K.txt(120, 250, 'Singer & Nicolson, 1972', { t: w(16, 4, 'Singer'), size: 52 });
    K.txt(120, 400, 'fluid = lipids drift sideways', { t: w(16, 4, 'Fluid, because'), size: 52 });
    K.txt(120, 480, 'mosaic = proteins scattered like tiles', { t: w(16, 4, 'Mosaic'), size: 52 });
  });

  // ===== VO17 composition [Notebook → Cinema] =====
  card3(K.S[17], c(17, 1), 3, 3);
  K.page(K.S[17], c(17, 1) - 0.1, () => {
    K.heading('By weight', c(17, 0));
    [['55%', 'protein', 'fifty-five'], ['25%', 'phospholipid', 'twenty-five'], ['13%', 'cholesterol', 'thirteen']].forEach(([n, s, cue], i) => {
      K.txt(X, 260 + i * 130, n, { t: w(17, 0, cue), size: 96, font: 'k' }); K.txt(X + 230, 290 + i * 130, s, { t: w(17, 0, cue) + 0.3, size: 60 }); });
    K.txt(X, 680, '+ a little other lipid and carbohydrate', { t: w(17, 0, 'small amounts'), size: 48, color: SOFT });
  });
  Cm(c(17, 1), c(17, 2), 0);
  K.cine(c(17, 1), c(17, 2) - 0.1, () => {
    lab(120, 160, 'cholesterol', 1260, 410, w(17, 1, 'Cholesterol'));
    K.txt(120, 320, '= [fluidity buffer]', { t: w(17, 1, 'fluidity buffer'), size: 64, font: 'k' });
    K.txt(120, 440, 'warm → less runny', { t: w(17, 1, 'warm'), size: 54 });
    K.txt(120, 520, 'cold → less stiff', { t: w(17, 1, 'cold'), size: 54 });
  });
  Cm(c(17, 2), next(17), 1);
  K.cine(c(17, 2), next(17), () => {
    lab(120, 140, 'integral: right through', 1440, 370, w(17, 2, 'Integral'));
    K.txt(120, 230, 'channels · carriers · receptors', { t: w(17, 2, 'channels'), size: 48 });
    lab(120, 400, 'peripheral: one surface', 980, 850, w(17, 2, 'Peripheral'));
    K.txt(120, 490, 'enzymes · cytoskeleton anchors', { t: w(17, 2, 'enzymes'), size: 48 });
    K.txt(120, 680, '[spectrin]: on the inside surface', { t: w(17, 3, 'spectrin'), size: 56 });
    K.txt(120, 760, '(it comes back later)', { t: w(17, 3, 'comes back'), size: 46 });
  });

  // ===== VO18 sugar coat + "eat me" [Cinema] =====
  F3(K.S[18], c(18, 3), 3, 12.1, 12.9);
  K.cine(K.S[18], c(18, 2) - 0.1, () => {
    lab(120, 120, 'outer face only: [glycocalyx]', 930, 180, w(18, 0, 'glycocalyx'));
    K.txt(120, 300, '− charge: repels', { t: w(18, 1, 'negative charge'), size: 56 });
    K.txt(120, 380, 'helps cells stick', { t: w(18, 1, 'stick'), size: 56 });
    K.txt(120, 460, 'ID badge: [ABO] antigens', { t: w(18, 1, 'ID badge'), size: 56 });
  });
  K.cine(c(18, 2), c(18, 3) - 0.1, () => {
    K.txt(120, 160, 'the two layers are not identical', { t: c(18, 2), size: 56 });
    lab(120, 600, 'phosphatidylserine: inner layer', 1310, 915, w(18, 2, 'phosphatidylserine'), { size: 50 });
  });
  F3(c(18, 3), next(18), 3, 12.9, 17.6);
  K.cine(c(18, 3), next(18), () => {
    K.txt(120, 160, 'apoptosis → PS [flips out]', { t: w(18, 3, 'flips'), size: 62 });
    const s = K.sticky(1440, 160, 360, 150, w(18, 3, 'eat me') - 0.2, { ding: false });
    K.txt(s.x + 10, s.y - 4, 'EAT ME', { t: w(18, 3, 'eat me'), size: 72, font: 'k', color: INK, silent: true });
    K.txt(120, 820, 'macrophages clear it quietly: no inflammation', { t: w(18, 3, 'quietly'), size: 52 });
  });

  // ===== VO19 what can cross [Notebook] =====
  card3(K.S[19], next(19), 3, 1);
  K.page(K.S[19], next(19), () => {
    K.heading('What crosses on its own?', c(19, 0));
    const y0 = 560; K.path(`M${X} ${y0} L1840 ${y0 - 4} M${X} ${y0 + 60} L1840 ${y0 + 56}`, { t: c(19, 0) + 0.5, dur: 0.6, width: 6, sfx: false });
    K.txt(X, y0 + 4, 'lipid bilayer', { t: c(19, 0) + 0.9, size: 40, color: SOFT });
    [['O₂', 'Oxygen'], ['CO₂', 'Carbon dioxide'], ['steroids', 'Steroid'], ['alcohol', 'Alcohol']].forEach(([s, cue], i) => { const x = [830, 950, 1090, 1280][i], t = w(19, 1, cue);
      K.txt(x, 330, s, { t, size: 50, font: 'k' }); K.arrow(x + 30, 410, x + 30, 720, t + 0.2, { bend: 0, sfx: false }); K.tick(x + 10, 790, t + 0.5, { sfx: false }); });
    [['Na⁺', 'sodium'], ['K⁺', 'potassium'], ['glucose', 'glucose']].forEach(([s, cue], i) => { const x = [1490, 1600, 1710][i], t = w(19, 2, cue);
      K.txt(x, 330, s, { t, size: 46, font: 'k', color: RED }); K.arrow(x + 30, 410, x + 40, 530, t + 0.2, { bend: 0.3, sfx: false }); K.cross(x + 40, 470, t + 0.5); });
    K.txt(X, 820, 'water: mostly through [aquaporins]', { t: w(19, 3, 'aquaporins'), size: 52 });
    K.txt(X, 910, '[Small] and [greasy] gets through', { t: w(19, 4, 'small and greasy'), size: 70, font: 'k' });
    K.txt(X, 1010, 'everything else needs a channel or carrier → next video', { t: c(19, 5), size: 40, color: SOFT });
  });

  // ===== VO20 case 2: the round red cells [Case file → Cinema → Notebook] =====
  K.casePage(K.S[20], c(20, 2) - 0.1, () => {
    K.caseCard(120, 140, 820, 520, { title: 'Case 2', t: c(20, 0) + 0.5, lines: [
      ['young adult, tired for years', w(20, 1, 'young adult')], ['yellow eyes (jaundice)', w(20, 1, 'yellow')],
      ['big spleen', w(20, 1, 'spleen is enlarged')], ['dad: spleen removed as a teen', w(20, 1, 'their dad'), { color: RED }]] });
    K.polaroid(1100, 140, 620, 349, 'new:04', c(20, 0) + 1.0, { caption: 'red cells in a capillary', rot: 2.5 });
  });
  F3(c(20, 2), c(20, 3), 4, 0.3, 9.7);
  K.cine(c(20, 2), c(20, 3) - 0.1, () => {
    lab(120, 120, 'normal: biconcave disc', 860, 360, c(20, 2) + 0.3);
    lab(120, 860, 'spherocyte: small sphere, no pale centre', 1450, 690, w(20, 2, 'small spheres'), { size: 50 });
  });
  card(c(20, 3), c(20, 5), 'new:04', { label: 'shot 04 red cells' });
  K.page(c(20, 3), c(20, 5) - 0.1, () => {
    K.heading('Why it rounds up', c(20, 3));
    const t = w(20, 3, 'protein skeleton'), y = 300;
    K.path(`M${X} ${y} C 1100 ${y - 10}, 1500 ${y + 10}, 1840 ${y}`, { t, dur: 0.5, width: 8, sfx: false });
    K.txt(1620, y - 70, 'membrane', { t: t + 0.3, size: 44, color: SOFT });
    K.path(`M${X + 20} 460 L 940 400 L 1080 470 L 1220 400 L 1360 470 L 1500 400 L 1640 470 L 1800 410`, { t: w(20, 3, 'spectrin'), dur: 0.8, width: 5, sfx: false });
    K.txt(X, 490, 'spectrin net', { t: w(20, 3, 'spectrin') + 0.4, size: 46 });
    [940, 1220, 1500].forEach((x, i) => K.path(`M${x} 400 L ${x} ${y + 6}`, { t: w(20, 3, 'ankyrin') + i * 0.15, dur: 0.25, width: 9, color: '#FFD45C', sfx: false }));
    K.txt(965, 335, 'ankyrin anchors', { t: w(20, 3, 'ankyrin') + 0.4, size: 40 });
    K.cross(1500, 350, w(20, 3, 'faulty'));
    K.chain(X + 170, 640, [{ label: 'loses anchor', t: w(20, 3, 'loses its anchor') }, { label: 'sheds membrane', t: w(20, 3, 'shed') }, { label: 'sphere', t: w(20, 3, 'rounds up') }], { step: 390, size: 46 });
    K.txt(X, 790, "a sphere can't bend → [trapped in the spleen]", { t: w(20, 4, "can't bend"), size: 50, font: 'k' });
    K.txt(X, 890, 'anaemia · jaundice · big spleen', { t: w(20, 4, 'anaemia'), size: 52 });
  });
  K.tipPage(c(20, 5), next(20), { title: 'EXAM CLUES', h: 640, lines: [['spherocytes on the film', w(20, 5, 'spherocytes')], ['↑ MCHC', w(20, 5, 'MCHC')],
    ['family history', w(20, 5, 'family history')], ['Coombs NEGATIVE', w(20, 5, 'Coombs')], ['= the cell, not the immune system', w(20, 5, 'not the immune'), { size: 50, indent: 20 }]] });

  // ===== VO21 checkpoint 3 =====
  card3(K.S[21], next(21), 3, 7);
  K.mcq({ v: 21, t0: K.S[21], t1: next(21), title: 'Checkpoint 3', q: ['Why can oxygen cross the membrane', "on its own, but sodium can't?"], qT: c(21, 1),
    opts: [['A', 'oxygen is bigger'], ['B', 'sodium is charged'], ['C', 'oxygen uses aquaporins'], ['D', 'sodium is fat-soluble']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(21, 1, s)), answer: 1,
    why: [["charged → can't pass the oily middle", w(21, 3, 'Sodium is charged')], ['small + uncharged → slips through', w(21, 3, 'Oxygen is small')]] });

  // ===== VO22 recap + final question [Notebook] =====
  card3(K.S[22], next(22), 1, 1);
  K.page(K.S[22], c(22, 6) - 0.1, () => {
    K.heading('One-minute recap', c(22, 0));
    [['[N]ice [R]ough [G]uys [S]hip [M]ail', c(22, 1)], ['Golgi tags with M6P · no tag = I-cell', c(22, 2)], ['mito: ATP · from mum · cytochrome c', c(22, 3)],
      ['7 · 10 · 25 nm · kinesin out, dynein in', c(22, 4)], ['[Small and greasy] gets through', c(22, 5)]]
      .forEach(([s, t], i) => K.txt(X, 250 + i * 130, s, { t, size: i === 0 || i === 4 ? 64 : 54, font: 'k' }));
  });
  K.page(c(22, 6), next(22), () => {
    const s = K.sticky(X + 20, 180, 1000, 520, c(22, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'A drug stops microtubules forming.', { t: w(22, 6, 'A drug'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'Why would a cancer cell', { t: w(22, 6, 'Why would'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 190, 'stop dividing?', { t: w(22, 6, 'dividing'), size: 54, font: 'k', silent: true });
    K.txt(X + 20, 800, 'answer in the comments ↓', { t: w(22, 6, 'Write your'), size: 60 });
  });

  // ===== VO23 end screen =====
  K.endScreen(K.S[23], { title: 'Transport I\ndiffusion & Fick\'s law', titleT: w(23, 0, 'how everything'), sub: 'how things cross the membrane', bye: 'See you there.', byeT: w(23, 1, 'See you'),
    sources: 'Guyton & Hall 14th ed. · Alberts, Molecular Biology of the Cell 6th ed. · Robbins & Cotran 10th ed.' });
});
