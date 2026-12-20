// Physiology Foundations (VO01-VO24): one block of data per voice section. Builders live in tools/kit.js.
// Flow shots 01-06 show as placeholder cards until renders/p010103/counts.json exists (bash tools/clipframes.sh).
Kit({
  vid: '/videos/phys-01-01-03-foundations', n: 24,
  sets: {
    v1: { frames: '/renders/p0101', clips: 'videos/phys-01-01-what-is-physiology/clips' },
    new: { frames: '/renders/p010103', clips: 'videos/phys-01-01-03-foundations/clips' },
  },
}).run(K => {
  const { c, w, lineEnd, X, SOFT, RED, INK, BLUE, PEACH } = K;
  const E = v => v < 24 ? K.S[v + 1] : K.END;        // clips run until the next section starts
  const next = v => K.next(v);                        // pages fade just before the next section
  const LAB = { 1: 'hot sun, sweating', 2: 'cold morning,\ngoosebumps', 3: 'hypothalamus', 4: 'blood clot forming', 5: 'fever chill', 6: 'insulin release' };
  // stand-ins from video 1 until the Flow clips arrive (they drop in by themselves once renders/p010103 exists)
  const FB = { 1: ['v1:18', 0], 2: ['v1:17', 0], 3: ['v1:11', 100], 4: ['v1:13', 60], 5: ['v1:17', 40], 6: ['v1:16', 50] };
  const F = n => ['new:0' + n, { label: 'shot 0' + n + '\n' + LAB[n], fallback: FB[n][0], fbOff: FB[n][1] }];
  const V1 = (n, o = {}) => ['v1:' + String(n).padStart(2, '0'), o];
  const cut = (v, list) => K.cuts(list.map(([t, r]) => [t, r[0], r[1]]), E(v));

  // ===== VO01 hook + roadmap =====
  cut(1, [[0, V1(1)], [c(1, 1), V1(11, { off: 30 })], [w(1, 2, 'One:'), V1(16)], [c(1, 3), V1(3)]]);
  K.page(c(1, 0), c(1, 2) - 0.1, () => {
    K.txt(X, 150, 'Physiology in one sentence:', { t: c(1, 0), size: 50, color: SOFT });
    K.txt(X, 240, 'Your body works hard', { t: w(1, 0, 'Your body'), size: 74, font: 'k' });
    K.txt(X, 340, 'to keep the [inside] the same', { t: w(1, 0, 'keep the inside'), size: 74, font: 'k' });
    K.txt(X, 470, 'while the outside', { t: w(1, 0, 'while'), size: 64, color: SOFT });
    K.txt(X, 545, 'keeps changing.', { t: w(1, 0, 'keeps changing'), size: 64, color: SOFT });
    K.txt(X, 720, 'Everything else is detail.', { t: c(1, 1), size: 62, font: 'k' });
    K.underline(X, 805, 640, c(1, 1, 0.6));
  });
  K.page(c(1, 2), next(1), () => {
    K.heading('The 3 foundations', c(1, 2));
    [['1  Organisation', 'One:'], ['2  Internal environment', 'Two:'], ['3  Homeostasis & feedback', 'Three:']]
      .forEach(([s, cue], i) => K.txt(X, 270 + i * 105, s, { t: w(1, 2, cue), size: 66, font: 'k' }));
    K.txt(X, 630, '+ mnemonics', { t: w(1, 3, 'mnemonics'), size: 54 });
    K.txt(X, 700, '+ numbers examiners love', { t: w(1, 3, 'numbers'), size: 54 });
    K.txt(X, 770, '+ checkpoint quiz after each part', { t: w(1, 3, 'checkpoint'), size: 54 });
    K.underline(X + 30, 845, 560, w(1, 3, 'checkpoint') + 0.8);
    K.theo('wave', 1490, 600, 440, { t: w(1, 3, 'Let') - 0.6 });
  });

  // ===== VO02 Part 1: what physiology is =====
  cut(2, [[K.S[2], V1(2)], [c(2, 2), V1(4)], [c(2, 3), V1(5)], [c(2, 4), V1(3, { off: 30 })]]);
  K.partTitle(K.S[2], c(2, 2) - 0.1, 1, 'What is\nphysiology?', '= how the normal body works', w(2, 1, 'how the normal'));
  K.page(c(2, 2), c(2, 4) - 0.1, () => {
    K.boxes(X, 200, [
      { title: 'Anatomy', sub: 'what it is\n+ where', note: 'the map', t: w(2, 2, 'Anatomy'), noteT: w(2, 3, 'map') },
      { title: 'Physiology', sub: 'what it does\n+ how', note: 'the traffic', t: w(2, 2, 'Physiology tells'), noteT: w(2, 3, 'traffic') },
      { title: 'Pathology', sub: 'when it goes\nwrong', note: 'the accident', t: w(2, 2, 'Pathology'), noteT: w(2, 3, 'accident') },
    ], { w: 320, h: 260, gap: 30 });
    K.circle(X + 350 + 160, 330, 195, 165, w(2, 2, 'Pathology') - 0.3, { width: 10 });
  });
  K.page(c(2, 4), next(2), () => {
    const s = K.sticky(X, 220, 1000, 460, c(2, 4), { title: 'In your exam, write:' });
    ['"Physiology is the study of the', 'normal functions of living', 'organisms and their parts."'].forEach((l, i) =>
      K.txt(s.x, s.y + 20 + i * 85, l, { t: w(2, 4, ['physiology is', 'normal functions', 'organisms'][i]), size: 62, font: 'k', silent: i > 0 }));
  });

  // ===== VO03 levels of organisation =====
  cut(3, [[K.S[3], V1(11)], [c(3, 1), V1(6)], [c(3, 2), V1(7)], [c(3, 3), V1(8)], [c(3, 4), V1(4, { off: 40 })], [c(3, 5), V1(10)], [c(3, 6), V1(11, { off: 80 })], [c(3, 7), V1(2, { off: 40 })]]);
  K.page(K.S[3], c(3, 7) - 0.1, () => {
    K.heading('Levels of organisation', c(3, 0));
    const cues = [1, 2, 3, 4, 5, 6].map(l => c(3, l));
    K.ladder(X - 30, 1010, ['chemical', 'cell', 'tissue', 'organ', 'system', 'organism'], cues, { dx: 180, dy: 115, size: 40 });
    K.highlight(X - 30 + 5 * 180 + 5, 1010 - 6 * 115 - 22, 200, w(3, 6, 'You'), 34);
    const facts = [['atoms + molecules', 'water, glucose, protein'], ['smallest living unit', '~30 trillion in an adult'], ['similar cells,', 'one job'],
      ['different tissues', 'working together'], ['organs that', 'share one job'], ['you', '']];
    facts.forEach(([a, b], i) => { const t = c(3, i + 1) + 0.4, out = i < 5 ? c(3, i + 2) : undefined;
      K.txt(X, 300, a, { t, size: 50, color: SOFT, out }); if (b) K.txt(X, 360, b, { t: t + 0.4, size: 50, color: SOFT, out, silent: true }); });
  });
  K.page(c(3, 7), next(3), () => {
    K.heading('Memory trick', c(3, 7));
    K.mnemonic(X, 280, ['Cool', 'Cats', 'Take', 'Over', 'Our', 'Office'], ['Cool', 'Cats', 'Take', 'Over', 'Our', 'Office'].map(s => w(3, 7, s)),
      { size: 92, wrap: 1820, key: 'chemical · cell · tissue · organ · organ system · organism', keyT: w(3, 7, 'Chemical, cell') });
    K.txt(X, 720, '2 C  ·  1 T  ·  3 O', { t: w(3, 7, 'Two C'), size: 72, font: 'k' });
    K.underline(X, 815, 560, w(3, 7, 'in that order'));
  });

  // ===== VO04 the four tissues =====
  cut(4, [[K.S[4], V1(8, { off: 60 })], [c(4, 1), V1(15)], [c(4, 2), V1(12)], [c(4, 3), V1(9)], [c(4, 4), F(3)], [c(4, 5), V1(7, { off: 50 })], [c(4, 6), V1(15, { off: 40 })]]);
  K.page(K.S[4], c(4, 5) - 0.1, () => {
    K.heading('Only 4 tissue types', c(4, 0));
    const sub = { subY: 105, subSize: 44, size: 56 };
    K.boxes(X, 230, [{ title: 'Epithelial', sub: 'covers + lines\nskin, gut lining', t: c(4, 1) }, { title: 'Connective', sub: 'supports + connects\nbone, fat, tendon, BLOOD', t: c(4, 2) }], { w: 490, h: 250, gap: 40, ...sub });
    K.boxes(X, 530, [{ title: 'Muscle', sub: 'contracts\nskeletal · cardiac · smooth', t: c(4, 3) }, { title: 'Nervous', sub: 'sends + processes\nsignals', t: c(4, 4) }], { w: 490, h: 250, gap: 40, ...sub });
    const s = K.sticky(X + 180, 840, 780, 150, w(4, 2, 'Blood is'), { title: 'Blood = connective tissue!', titleSize: 56 });
  });
  K.page(c(4, 5), c(4, 6) - 0.1, () => {
    K.heading('Mnemonic', c(4, 5));
    K.mnemonic(X, 300, ['Every', 'Cell', 'Makes', 'Noise'], ['Every', 'Cell', 'Makes', 'Noise'].map(s => w(4, 5, s)),
      { size: 100, wrap: 1820, key: 'epithelial · connective · muscle · nervous', keyT: w(4, 5, 'Epithelial'), keySize: 52 });
  });
  K.page(c(4, 6), next(4), () => {
    K.heading('Four tissues, one organ', c(4, 6));
    const st = 'M930 300 C 890 400, 870 520, 910 620 C 960 740, 1120 770, 1200 700 C 1260 650, 1240 590, 1180 600 C 1110 610, 1060 590, 1040 520 C 1020 450, 1020 370, 1010 300';
    K.path(st, { t: c(4, 6), dur: 0.9, width: 7, color: '#A8443C', fill: '#F3C9A8' });
    K.path('M950 330 C 920 420, 905 520, 940 610 C 980 710, 1110 735, 1175 680', { t: c(4, 6) + 0.6, dur: 0.6, width: 4, color: '#C46A60', dash: '8 10' });
    const lab = [['epithelium lines it', 'epithelium', 330, [985, 380]], ['smooth muscle churns', 'smooth muscle', 440, [1030, 600]],
      ['connective tissue holds it', 'connective tissue', 550, [1150, 690]], ['nerves control it', 'nerves', 660, [1215, 650]]];
    lab.forEach(([s, cue, y, [ax, ay]]) => { const t = w(4, 6, cue); K.txt(1300, y, s, { t, size: 50 }); K.arrow(1290, y + 30, ax + 15, ay, t + 0.2, { sfx: false, width: 4 }); });
    K.txt(X, 820, 'stomach + mouth + intestines + liver + pancreas', { t: w(4, 6, 'And the stomach'), size: 46, color: SOFT });
    K.txt(X, 885, '= digestive system', { t: w(4, 6, 'digestive'), size: 66, font: 'k' });
    K.underline(X + 30, 970, 480, w(4, 6, 'digestive') + 0.6);
  });

  // ===== VO05 why the levels matter: sickle cell =====
  cut(5, [[K.S[5], V1(11)], [w(5, 1, 'At the chemical'), V1(6, { off: 30 })], [w(5, 1, 'At the cell'), V1(12)], [w(5, 1, 'At the tissue'), V1(13)],
    [w(5, 1, 'At the organ'), V1(10)], [w(5, 1, 'organism level'), V1(11, { off: 60 })], [c(5, 2), V1(4)]]);
  K.page(K.S[5], next(5), () => {
    K.heading('One problem, every level', c(5, 0));
    K.txt(X, 240, 'sickle cell disease', { t: w(5, 1, 'sickle cell'), size: 50, color: RED });
    const rows = [['chemical', '[Glu] swapped for [Val]', 'chemical level'], ['cell', 'stiff, sickle-shaped red cells', 'cell level'], ['tissue', 'block small vessels', 'tissue level'],
      ['organ', 'spleen + kidneys damaged', 'organ level'], ['organism', 'pain crises + anaemia', 'organism level']];
    rows.forEach(([lv, d, cue], i) => { const y = 880 - i * 120, t = w(5, 1, cue);
      K.txt(X + 20, y, lv, { t, size: 54, font: 'k' }); K.txt(X + 290, y + 4, d, { t: t + 0.5, size: 52, silent: true });
      if (i) K.arrow(X - 10, y + 150, X - 10, y + 60, t - 0.1, { bend: 0, sfx: false, width: 4 }); });
    K.doodle.sickle(1720, 795, 70, w(5, 1, 'sickle shaped'));
    K.path('M1800 930 L1800 360 M1782 385 L1800 360 L1818 385 M1782 905 L1800 930 L1818 905', { t: w(5, 2, 'both directions'), dur: 0.6, width: 6, color: RED });
    K.txt(1640, 290, 'both ways!', { t: w(5, 2, 'both directions') + 0.3, size: 50, color: RED });
  });

  // ===== VO06 structure fits function =====
  cut(6, [[K.S[6], V1(8)], [c(6, 1), V1(12)], [w(6, 1, 'bend'), V1(13)], [c(6, 2), V1(14)], [c(6, 3), V1(15)], [c(6, 4), V1(7)]]);
  K.page(K.S[6], c(6, 1) - 0.1, () => {
    K.txt(X, 330, 'STRUCTURE', { t: w(6, 0, 'structure'), size: 80, font: 'k' });
    K.arrow(X + 440, 375, X + 560, 375, w(6, 0, 'fits') - 0.1, { width: 6, bend: 0 }); K.arrow(X + 560, 400, X + 440, 400, w(6, 0, 'fits'), { width: 6, bend: 0, sfx: false });
    K.txt(X + 590, 330, 'FUNCTION', { t: w(6, 0, 'function'), size: 80, font: 'k' });
    K.txt(X, 520, 'The shape tells you the job.', { t: w(6, 0, 'The shape'), size: 64 });
    K.highlight(X, 610, 700, w(6, 0, 'its job'), 16);
  });
  K.page(c(6, 1), c(6, 2) - 0.1, () => {
    K.txt(X, 110, 'Red blood cell', { t: c(6, 1), size: 72, font: 'k' });
    K.doodle.rbc(1000, 400, 120, w(6, 1, 'biconcave')); K.doodle.rbcSide(1000, 680, 130, w(6, 1, 'discs') + 0.3);
    K.txt(X, 380, 'top', { t: w(6, 1, 'biconcave') + 0.6, size: 40, color: SOFT }); K.txt(X, 660, 'side', { t: w(6, 1, 'discs') + 0.8, size: 40, color: SOFT });
    K.txt(1200, 300, 'biconcave disc', { t: w(6, 1, 'biconcave'), size: 58, font: 'k' });
    K.txt(1200, 380, 'no nucleus', { t: w(6, 1, 'no nucleus'), size: 58, font: 'k' });
    K.bullets(1250, 560, [['big surface: gas exchange', w(6, 1, 'large surface')], ['bends through capillaries', w(6, 1, 'bend')], ['more room for haemoglobin', w(6, 1, 'more room')]], { tick: true, size: 48, gap: 85 });
  });
  K.page(c(6, 2), c(6, 3) - 0.1, () => {
    K.path('M1000 260 L1000 380 M1000 380 C 980 420, 930 440, 900 470 M1000 380 C 1020 420, 1070 440, 1100 470', { t: c(6, 2), dur: 0.6, width: 7 });
    [[880, 500], [930, 540], [860, 560], [910, 600], [1120, 500], [1070, 540], [1140, 560], [1090, 600], [1000, 620], [960, 660], [1040, 660]]
      .forEach(([x, y], i) => K.path(`M${x + 38} ${y} a38 38 0 1 0 -76 0 a38 38 0 1 0 76 0`, { t: c(6, 2) + 0.4 + i * 0.08, dur: 0.3, color: '#B5615B', width: 4, fill: '#F6CFC8', sfx: i ? false : undefined }));
    K.txt(1230, 260, 'alveoli', { t: w(6, 2, 'Alveoli'), size: 72, font: 'k' });
    K.txt(1230, 380, 'wall ~0.5 µm', { t: w(6, 2, 'half a micrometre'), size: 58 });
    K.txt(1230, 470, 'area ~70 m²', { t: w(6, 2, 'seventy'), size: 58 });
    K.txt(X, 800, 'thin wall + huge area = fast diffusion', { t: w(6, 2, 'Thin wall'), size: 60, font: 'k' });
    K.highlight(X, 900, 900, w(6, 2, 'fast diffusion'), 14);
  });
  K.page(c(6, 3), c(6, 4) - 0.1, () => {
    const base = 760;
    K.path(`M840 ${base} C 880 ${base - 20}, 920 ${base + 20}, 960 ${base} C 1000 ${base - 20}, 1040 ${base + 20}, 1080 ${base} C 1120 ${base - 20}, 1160 ${base + 20}, 1200 ${base} C 1240 ${base - 20}, 1280 ${base + 20}, 1320 ${base}`, { t: w(6, 3, 'folds'), dur: 0.7, width: 6 });
    [900, 1020, 1140, 1260].forEach((x, i) => { K.path(`M${x - 34} ${base} L${x - 34} ${base - 260} C ${x - 34} ${base - 330}, ${x + 34} ${base - 330}, ${x + 34} ${base - 260} L${x + 34} ${base}`, { t: w(6, 3, 'villi') + i * 0.15, dur: 0.5, color: '#B5615B', width: 5, fill: '#F8D8C8', sfx: i ? false : undefined });
      let fr = ''; for (let a = 0; a <= 12; a++) { const th = Math.PI * (a / 12), px = x - 34 * Math.cos(th), py = base - 280 - 36 * Math.sin(th); fr += `M${px} ${py} L${px - 10 * Math.cos(th)} ${py - 14 * Math.sin(th)} `; }
      K.path(fr, { t: w(6, 3, 'microvilli') + i * 0.12, dur: 0.4, color: '#B5615B', width: 3, sfx: i ? false : undefined }); });
    K.txt(X, 110, 'Small intestine', { t: c(6, 3), size: 72, font: 'k' });
    K.bullets(1420, 330, [['folds', w(6, 3, 'folds')], ['villi', w(6, 3, 'villi')], ['microvilli', w(6, 3, 'microvilli')]], { size: 58, gap: 90, dot: true });
    K.txt(X, 850, 'each one multiplies the surface', { t: w(6, 3, 'multiplies'), size: 60, font: 'k' });
    K.underline(X, 940, 820, w(6, 3, 'absorption'));
  });
  K.page(c(6, 4), next(6), () => {
    K.txt(X, 360, 'Odd shape?', { t: c(6, 4), size: 100, font: 'k' });
    K.txt(X, 510, 'Ask: what job does', { t: w(6, 4, 'ask'), size: 76 });
    K.txt(X, 600, 'this make easier?', { t: w(6, 4, 'make easier'), size: 76 });
    K.highlight(X, 705, 480, w(6, 4, 'make easier') + 0.5, 16);
  });

  // ===== VO07 checkpoint 1 =====
  cut(7, [[K.S[7], V1(8, { off: 100 })], [c(7, 3), V1(12, { off: 40 })]]);
  K.mcq({ v: 7, t0: K.S[7], t1: next(7), title: 'Checkpoint 1', q: ['Which of these is a connective tissue?'], qT: c(7, 1),
    opts: [['A', 'skin epidermis'], ['B', 'blood'], ['C', 'cardiac muscle'], ['D', 'the gut lining']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(7, 1, s)), answer: 1,
    why: [['cells in a liquid matrix (plasma) = connective', w(7, 3, 'Its cells')], ['epidermis + gut lining = epithelium', w(7, 3, 'Skin epidermis')]] });

  // ===== VO08 Part 2: body water =====
  cut(8, [[K.S[8], V1(16)], [c(8, 1), V1(11)], [c(8, 2), V1(7, { off: 20 })], [c(8, 3), V1(13)], [c(8, 4), V1(3, { off: 60 })]]);
  K.partTitle(K.S[8], c(8, 1) - 0.1, 2, 'The internal\nenvironment');
  K.page(c(8, 1), c(8, 2) - 0.1, () => {
    K.doodle.body(1600, 610, 1.3, c(8, 1), { fill: 0.6, fillT: w(8, 1, 'sixty') });
    K.txt(X, 200, 'about', { t: w(8, 1, 'sixty') - 0.3, size: 54 });
    K.txt(X, 260, '60%', { t: w(8, 1, 'sixty'), size: 160, font: 'k', pop: true });
    K.txt(X, 450, 'of body weight is water', { t: w(8, 1, 'body weight'), size: 56 });
    K.underline(X + 330, 525, 170, w(8, 1, 'water') + 0.3);
    K.txt(X, 610, '70 kg man = ~42 L', { t: w(8, 1, 'seventy'), size: 64, font: 'k' });
    K.txt(X, 740, 'a bit less in women', { t: w(8, 1, 'Women'), size: 46, color: SOFT });
    K.txt(X, 795, '+ older people', { t: w(8, 1, 'older'), size: 46, color: SOFT });
    K.txt(X, 850, '(more fat, and fat holds little water)', { t: w(8, 1, 'fat holds'), size: 46, color: SOFT });
  });
  K.page(c(8, 2), c(8, 4) - 0.1, () => {
    const bx = X, by = 230, W = 1000, H = 120;
    K.txt(X, 120, 'Where the water sits', { t: c(8, 2), size: 64, font: 'k' });
    K.box(bx, by, W, H, c(8, 2) + 0.3, { width: 6 });
    K.path(`M${bx + W * 2 / 3} ${by - 10} L${bx + W * 2 / 3} ${by + H + 10}`, { t: w(8, 2, 'two-thirds'), dur: 0.3, width: 6 });
    K.path(`M${bx + 20} ${by + 60} L${bx + W * 2 / 3 - 20} ${by + 60}`, { t: w(8, 2, 'inside cells'), dur: 0.7, hl: true, color: PEACH, width: 90, sfx: 'ui/marker-underline' });
    K.path(`M${bx + W * 2 / 3 + 20} ${by + 60} L${bx + W - 20} ${by + 60}`, { t: w(8, 2, 'one-third'), dur: 0.5, hl: true, color: BLUE, width: 90, sfx: 'ui/marker-underline' });
    K.txt(bx + W / 3, by + 22, 'ICF  2/3', { t: w(8, 2, 'intracellular'), size: 64, font: 'k', align: 'center' });
    K.txt(bx + W * 5 / 6, by + 22, 'ECF  1/3', { t: w(8, 2, 'extracellular'), size: 64, font: 'k', align: 'center' });
    K.txt(bx + W / 3, by + H + 20, 'inside cells · 40% · ~28 L', { t: w(8, 2, 'ICF') + 0.3, size: 46, color: SOFT, align: 'center' });
    K.txt(bx + W * 5 / 6, by + H + 20, '20% · ~14 L', { t: w(8, 2, 'ECF') + 0.3, size: 46, color: SOFT, align: 'center' });
    K.arrow(1633, by + H + 90, 1420, by + H + 200, w(8, 3, 'splits'));
    K.arrow(1633, by + H + 90, 1720, by + H + 200, w(8, 3, 'splits') + 0.2, { sfx: false });
    K.txt(1400, by + H + 215, 'interstitial ¾', { t: w(8, 3, 'interstitial'), size: 54, font: 'k', align: 'center' });
    K.txt(1400, by + H + 285, '~11 L, between cells', { t: w(8, 3, 'between cells'), size: 42, color: SOFT, align: 'center' });
    K.txt(1745, by + H + 215, 'plasma ¼', { t: w(8, 3, 'plasma'), size: 54, font: 'k', align: 'center' });
    K.txt(1745, by + H + 285, '~3 L, in blood', { t: w(8, 3, 'liquid part'), size: 42, color: SOFT, align: 'center' });
    K.doodle.cell(1000, 790, 150, 110, w(8, 2, 'inside cells') + 0.4, { color: '#A8443C', width: 5, fill: '#F3C9A8' });
    K.txt(1000, 760, 'ICF', { t: w(8, 2, 'inside cells') + 0.8, size: 52, font: 'k', align: 'center', silent: true });
    K.txt(1000, 935, 'ECF all around', { t: w(8, 2, 'outside cells'), size: 42, color: SOFT, align: 'center' });
  });
  K.page(c(8, 4), next(8), () => {
    const s = K.sticky(X, 220, 1000, 560, c(8, 4), { title: 'The 60 - 40 - 20 rule', titleSize: 70 });
    [['60%', 'total body water', 'Total body'], ['40%', 'intracellular fluid (ICF)', 'Intracellular fluid'], ['20%', 'extracellular fluid (ECF)', 'Extracellular fluid']]
      .forEach(([n, l, cue], i) => { const t = w(8, 4, cue); K.txt(s.x, s.y + 30 + i * 120, n, { t, size: 80, font: 'k', pop: true }); K.txt(s.x + 220, s.y + 50 + i * 120, l, { t: t + 0.2, size: 60, silent: true }); });
    K.txt(X, 860, 'of body weight', { t: w(8, 4, 'body weight'), size: 50, color: SOFT });
  });

  // ===== VO09 inside vs outside: the ions =====
  cut(9, [[K.S[9], V1(7, { off: 120 })], [c(9, 1), V1(16, { off: 40 })], [c(9, 3), V1(17)], [c(9, 4), V1(9)]]);
  K.page(K.S[9], c(9, 3) - 0.1, () => {
    K.heading('Inside vs outside', c(9, 0));
    K.doodle.cell(1060, 600, 250, 230, c(9, 0) + 0.8, { color: '#A8443C', width: 6, fill: '#FBE4D6' });
    K.txt(1060, 500, 'INSIDE', { t: c(9, 0) + 1.3, size: 44, color: SOFT, align: 'center' });
    K.txt(1060, 570, 'K+  ~140', { t: w(9, 2, 'Inside cells'), size: 76, font: 'k', align: 'center' });
    K.txt(1390, 280, 'OUTSIDE (plasma)', { t: c(9, 1), size: 44, color: SOFT });
    K.txt(1390, 350, 'Na+  135-145', { t: w(9, 1, 'Plasma sodium'), size: 66, font: 'k' });
    K.txt(1390, 450, 'K+  3.5-5.0', { t: w(9, 2, 'plasma potassium'), size: 66, font: 'k' });
    K.txt(1390, 550, 'mmol/L', { t: w(9, 1, 'millimoles'), size: 44, color: SOFT });
    K.highlight(1390, 520, 330, w(9, 2, 'only about') + 0.3, 14);
  });
  K.page(c(9, 3), c(9, 4) - 0.1, () => {
    K.txt(X, 140, 'K+ = the king who stays inside', { t: w(9, 3, 'potassium'), size: 66, font: 'k' });
    const cx = 1300, b = 700;
    K.path(`M${cx - 260} ${b} L${cx - 260} ${b - 260} l 0 -50 l 50 0 l 0 50 l 50 0 l 0 -50 l 50 0 l 0 50 l 120 0 l 0 -50 l 50 0 l 0 50 l 50 0 l 0 -50 l 50 0 l 0 50 L${cx + 260} ${b - 260} L${cx + 260} ${b} Z`, { t: w(9, 3, 'king'), dur: 0.9, width: 6, fill: '#EFE6D4' });
    K.path(`M${cx - 50} ${b} L${cx - 50} ${b - 90} C ${cx - 50} ${b - 150}, ${cx + 50} ${b - 150}, ${cx + 50} ${b - 90} L${cx + 50} ${b}`, { t: w(9, 3, 'castle'), dur: 0.5, width: 5, sfx: false });
    K.txt(cx, b - 230, 'K+', { t: w(9, 3, 'castle'), size: 90, font: 'k', align: 'center', pop: true });
    for (let r = 0; r < 3; r++) { let d = `M840 ${b + 40 + r * 50}`; for (let i = 0; i < 16; i++) d += ` q 30 ${i % 2 ? 22 : -22} 60 0`; K.path(d, { t: w(9, 3, 'sea') + r * 0.2, dur: 0.6, width: 5, color: '#4E9BA8', sfx: r ? false : undefined }); }
    K.txt(X, 900, 'Na+ = the salty sea outside the walls', { t: w(9, 3, 'Sodium'), size: 60, font: 'k' });
  });
  K.page(c(9, 4), next(9), () => {
    K.heading('This difference drives:', c(9, 4));
    K.bullets(X + 60, 270, [['nerve signals', w(9, 4, 'nerve')], ['muscle contraction', w(9, 4, 'muscle')], ['the heartbeat', w(9, 4, 'heart beat')], ['kidney function', w(9, 4, 'kidney')]], { tick: true, size: 62, gap: 95 });
    K.txt(X, 720, 'the Na+/K+ pump keeps it this way', { t: w(9, 4, 'the pump'), size: 56, font: 'k' });
    K.txt(X, 800, '(own video, coming up)', { t: w(9, 4, 'own video'), size: 46, color: SOFT });
  });

  // ===== VO10 Bernard, Cannon, homeostasis =====
  cut(10, [[K.S[10], V1(16, { off: 20 })], [c(10, 1), V1(17)], [c(10, 2), V1(18)], [c(10, 3), V1(2, { off: 20 })], [c(10, 4), V1(18, { off: 50 })]]);
  K.page(K.S[10], c(10, 1) - 0.1, () => {
    K.txt(X, 230, 'Your cells never touch', { t: w(10, 0, 'Your cells'), size: 64 });
    K.txt(X, 310, 'the outside world.', { t: w(10, 0, 'outside world'), size: 64 });
    K.txt(X, 480, 'internal environment', { t: w(10, 0, 'They live'), size: 80, font: 'k' });
    K.txt(X, 590, '= ECF', { t: w(10, 0, 'extracellular'), size: 120, font: 'k' });
    K.highlight(X + 80, 730, 250, w(10, 0, 'entire environment'), 18);
  });
  K.page(c(10, 1), c(10, 3) - 0.1, () => {
    K.box(X, 150, 1000, 330, c(10, 1), { fill: '#FFFDF7' });
    K.txt(X + 50, 175, 'Claude Bernard', { t: w(10, 1, 'Claude Bernard'), size: 74, font: 'k' });
    K.txt(X + 50, 280, '1800s · French', { t: w(10, 1, 'French'), size: 48, color: SOFT });
    K.txt(X + 50, 355, 'milieu intérieur = internal environment', { t: w(10, 1, 'milieu'), size: 54, font: 'k' });
    K.box(X, 540, 1000, 380, c(10, 2), { fill: '#FFFDF7', sfx: false });
    K.txt(X + 50, 565, 'Walter Cannon', { t: w(10, 2, 'Walter Cannon'), size: 74, font: 'k' });
    K.txt(X + 50, 670, '1926 · American', { t: w(10, 2, 'nineteen twenty-six'), size: 48, color: SOFT });
    K.txt(X + 50, 745, 'named it: HOMEOSTASIS', { t: w(10, 2, 'homeostasis'), size: 62, font: 'k' });
    K.highlight(X + 280, 840, 380, w(10, 2, 'homeostasis') + 0.6, 14);
    K.txt(X + 50, 850, 'book: The Wisdom of the Body', { t: w(10, 2, 'Wisdom'), size: 44, color: SOFT });
  });
  K.page(c(10, 3), c(10, 4) - 0.1, () => {
    K.heading('Memory trick', c(10, 3));
    K.txt(X, 280, '[B] before [C]', { t: w(10, 3, 'B before'), size: 140, font: 'k' });
    K.txt(X, 520, 'Bernard first: the environment', { t: w(10, 3, 'Bernard came'), size: 60 });
    K.txt(X, 610, 'Cannon later: named the process', { t: w(10, 3, 'Cannon came'), size: 60 });
  });
  K.page(c(10, 4), next(10), () => {
    K.txt(X, 140, 'relatively constant, not frozen', { t: w(10, 4, 'relatively'), size: 66, font: 'k' });
    const y1 = 360, y2 = 660;
    K.path(`M${X} ${y1} L${X + 960} ${y1}`, { t: w(10, 4, 'not frozen'), dur: 0.5, width: 4, dash: '14 14' });
    K.path(`M${X} ${y2} L${X + 960} ${y2}`, { t: w(10, 4, 'not frozen') + 0.2, dur: 0.5, width: 4, dash: '14 14', sfx: false });
    let d = `M${X} 510`; for (let i = 1; i <= 38; i++) { const x = X + i * 25, y = 510 + Math.sin(i * 0.55) * 70 + (i > 8 && i < 16 ? -50 * Math.sin((i - 8) / 8 * Math.PI) : 0) + (i > 24 && i < 32 ? 45 * Math.sin((i - 24) / 8 * Math.PI) : 0); d += ` L${x} ${y.toFixed(1)}`; }
    K.path(d, { t: w(10, 4, 'Values move'), dur: 4, width: 7, color: '#B5615B' });
    K.txt(X + 340, 700, 'normal range', { t: w(10, 4, 'normal range'), size: 54, color: SOFT });
  });

  // ===== VO11 checkpoint 2 =====
  cut(11, [[K.S[11], V1(16, { off: 60 })], [c(11, 2), V1(13, { off: 30 })]]);
  K.mcq({ v: 11, t0: K.S[11], t1: next(11), title: 'Checkpoint 2', q: ['70 kg man: roughly how much', 'fluid is extracellular?'], qT: w(11, 0, 'In a seventy'),
    opts: [['A', 'about 3 L'], ['B', 'about 14 L'], ['C', 'about 28 L'], ['D', 'about 42 L']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(11, 0, s)), answer: 1,
    why: [['20% of body weight (60-40-20)', w(11, 2, 'twenty percent')], ['28 L = ICF · 42 L = total · 3 L = plasma', w(11, 2, 'Twenty-eight')]] });

  // ===== VO12 Part 3: set points and normal ranges =====
  cut(12, [[K.S[12], V1(18)], [c(12, 2), V1(11, { off: 120 })], [c(12, 3), F(6)], [c(12, 4), V1(13, { off: 50 })], [c(12, 5), V1(16, { off: 70 })], [c(12, 6), V1(3)]]);
  K.partTitle(K.S[12], c(12, 1) - 0.1, 3, 'Homeostasis\n& feedback');
  K.page(c(12, 1), next(12), () => {
    K.txt(X, 100, 'set point = the target', { t: w(12, 1, 'set point'), size: 64, font: 'k' });
    K.txt(X, 180, '+ a normal range around it', { t: w(12, 1, 'normal range'), size: 52, color: SOFT });
    K.table(X, 270, [
      { cells: ['', 'normal range'], t: c(12, 2) - 0.3 },
      { cells: ['core temp', '36.5 - 37.5 °C'], t: c(12, 2) },
      { cells: ['fasting glucose', '4 - 5.5 mmol/L  (70-100 mg/dL)'], t: c(12, 3) },
      { cells: ['arterial pH', '7.35 - 7.45'], t: c(12, 4) },
      { cells: ['plasma Na+', '135 - 145 mmol/L'], t: c(12, 5) },
      { cells: ['plasma K+', '3.5 - 5.0 mmol/L'], t: w(12, 5, 'Plasma potassium') },
    ], { cols: [400, 620], rowH: 92, size: 52 });
    K.txt(X, 885, 'fasting = no food for 8+ hours (morning test)', { t: w(12, 3, 'eight hours'), size: 52, color: RED, out: c(12, 6) - 0.2 });
    K.txt(X, 880, 'learn these now', { t: c(12, 6), size: 70, font: 'k' });
    K.highlight(X, 970, 440, w(12, 6, 'learn them'), 16);
  });

  // ===== VO13 the control loop =====
  cut(13, [[K.S[13], F(3)], [c(13, 4), V1(9, { off: 20 })], [c(13, 6), V1(2, { off: 60 })], [c(13, 7), F(3)]]);
  K.page(K.S[13], c(13, 6) - 0.1, () => {
    K.heading('The control loop', c(13, 0));
    K.loop(1320, 600, 400, 290, [
      { label: 'Stimulus', sub: 'a change (temp rises)', t: c(13, 1) }, { label: 'Sensor', sub: 'receptor detects it', t: c(13, 2) },
      { label: 'Integrator', sub: 'compares with set point', t: c(13, 3) }, { label: 'Effector', sub: 'muscle or gland', t: c(13, 4) },
      { label: 'Response', sub: 'value comes back', t: c(13, 5) }], { size: 54, close: lineEnd(13, 5) - 0.3 });
  });
  K.page(c(13, 6), next(13), () => {
    K.mnemonic(X, 120, ['Silly', 'Students', 'Insist', '~on', 'Eating', 'Rice'], ['Silly', 'Students', 'Insist', 'on Eating', 'Eating', 'Rice'].map(s => w(13, 6, s)),
      { size: 84, wrap: 1830, key: 'stimulus · sensor · integrator · effector · response', keyT: w(13, 6, 'Stimulus') });
    const y = 640, t = c(13, 7);
    K.txt(X, y, 'sensor', { t, size: 60, font: 'k' }); K.txt(X + 370, y, 'integrator', { t: t + 0.3, size: 60, font: 'k', silent: true }); K.txt(X + 800, y, 'effector', { t: t + 0.6, size: 60, font: 'k', silent: true });
    K.arrow(X + 200, y + 40, X + 355, y + 40, w(13, 7, 'afferent pathway'), { bend: 0 }); K.arrow(X + 660, y + 40, X + 785, y + 40, w(13, 7, 'efferent pathway'), { bend: 0 });
    K.txt(X + 200, y - 65, 'afferent', { t: w(13, 7, 'afferent pathway'), size: 46, color: SOFT }); K.txt(X + 660, y - 65, 'efferent', { t: w(13, 7, 'efferent pathway'), size: 46, color: SOFT });
    K.txt(X, 830, '[A]fferent [a]rrives,  [E]fferent [e]xits', { t: w(13, 7, 'Afferent arrives'), size: 68, font: 'k' });
  });

  // ===== VO14 example: temperature =====
  cut(14, [[K.S[14], F(1)], [w(14, 1, 'Thermoreceptors'), F(3)], [w(14, 1, 'Sweat glands'), F(1)], [c(14, 2), F(2)]]);
  K.clips[K.clips.length - 1].t1 = c(14, 3) - 0.2;
  K.page(K.S[14], c(14, 2) - 0.1, () => {
    K.heading('Hot afternoon sun', c(14, 0));
    K.loop(1320, 610, 390, 290, [
      { label: 'core temp\nrises', sub: 'stimulus', t: w(14, 1, 'Your core') }, { label: 'thermoreceptors', sub: 'sensors: skin + brain', t: w(14, 1, 'Thermoreceptors') },
      { label: 'hypothalamus', sub: 'integrator: vs 37 °C', t: w(14, 1, 'The hypothalamus') }, { label: 'sweat glands', sub: '+ skin vessels dilate', t: w(14, 1, 'Sweat glands') },
      { label: 'temp falls\nto 37', sub: 'response', t: w(14, 1, 'temperature falls') }], { size: 48, close: lineEnd(14, 1) - 0.3, ar: 0.7 });
  });
  K.page(c(14, 2), c(14, 3) - 0.1, () => {
    K.compare(X, 150, { title: 'HOT', color: RED, t: c(14, 2), items: [['sweat glands secrete', c(14, 2) + 0.3], ['skin vessels dilate', c(14, 2) + 0.7]] },
      { title: 'COLD', color: '#3E7F8C', t: w(14, 2, 'Same sensors'), items: [['skin vessels constrict', w(14, 2, 'constrict')], ['muscles shiver', w(14, 2, 'shiver')], ['hair stands up', w(14, 2, 'Hair')], ['= goosebumps', w(14, 2, 'goosebumps')]] }, { w: 470, size: 52, gap: 85 });
    K.txt(X, 800, 'same sensors, same integrator,', { t: w(14, 2, 'Same sensors'), size: 56, font: 'k' });
    K.txt(X, 880, 'OPPOSITE effectors', { t: w(14, 2, 'opposite effectors'), size: 56, font: 'k' });
    K.underline(X, 965, 520, w(14, 2, 'opposite effectors') + 0.6);
  });
  K.tipPage(c(14, 3), next(14), { title: 'EXAM TIP: name every part', lines: [
    ['"The body cools down"', w(14, 3, 'The body cools')], ['= almost no marks', w(14, 3, 'almost no marks'), { color: RED, size: 52, indent: 40 }],
    ['Thermoreceptors detect,', w(14, 3, 'Thermoreceptors detect'), { y: 200 }], ['hypothalamus integrates,', w(14, 3, 'hypothalamus integrates'), { y: 280 }],
    ['sweat glands + vessels respond', w(14, 3, 'sweat glands'), { y: 360 }], ['= full marks', w(14, 3, 'full marks'), { y: 450, indent: 40, size: 60 }]] });

  // ===== VO15 regulated vs controlled =====
  cut(15, [[K.S[15], V1(10)], [w(15, 2, 'heart rate'), V1(1, { off: 30 })], [c(15, 3), V1(18, { off: 20 })]]);
  K.page(K.S[15], next(15), () => {
    K.heading('Regulated vs controlled', c(15, 0));
    K.compare(X, 260, { title: 'REGULATED', t: c(15, 1), items: [['kept stable, sensors watch', w(15, 1, 'kept near')], ['blood pressure', w(15, 1, 'Blood pressure')], ['body temperature', w(15, 1, 'body temperature')], ['blood glucose', w(15, 1, 'blood glucose')]] },
      { title: 'CONTROLLED', t: c(15, 2), items: [['changed to keep it stable', w(15, 2, 'the body changes')], ['heart rate', w(15, 2, 'heart rate')], ['force of each beat', w(15, 2, 'strength')], ['vessel diameter', w(15, 2, 'diameter')]] }, { w: 480, size: 50, gap: 78, titleSize: 62 });
    K.txt(X, 840, "HR swings so BP doesn't have to", { t: c(15, 3), size: 62, font: 'k' });
    K.highlight(X, 935, 860, w(15, 3, "doesn't have to"), 14);
  });

  // ===== VO16 negative feedback =====
  cut(16, [[K.S[16], V1(18, { off: 70 })], [w(16, 1, 'Temperature control'), F(3)], [w(16, 1, 'blood pressure'), V1(10, { off: 40 })], [w(16, 1, 'blood glucose'), F(6)], [c(16, 2), F(3)], [c(16, 3), V1(3, { off: 20 })]]);
  K.page(K.S[16], c(16, 1) - 0.1, () => {
    K.heading('Negative feedback', c(16, 0));
    K.txt(X, 250, 'the response OPPOSES the change', { t: w(16, 0, 'opposes'), size: 66, font: 'k' });
    K.path('M1150 760 L1230 640 L1310 760 Z', { t: w(16, 0, 'Value goes up'), dur: 0.5, width: 6, fill: '#EFE6D4' });
    K.path('M900 560 L1560 720', { t: w(16, 0, 'Value goes up') + 0.3, dur: 0.5, width: 9 });
    K.arrow(960, 465, 960, 560, w(16, 0, 'pushes it down'), { bend: 0, color: RED, width: 7 });
    K.arrow(1500, 820, 1500, 720, w(16, 0, 'pushes it up'), { bend: 0, color: '#3E7F8C', width: 7 });
    K.txt(X, 380, 'up?  push it down', { t: w(16, 0, 'Value goes up'), size: 52 });
    K.txt(1380, 850, 'down?  push it up', { t: w(16, 0, 'Value goes down'), size: 52 });
  });
  K.page(c(16, 1), c(16, 2) - 0.1, () => {
    K.heading('By far the most common', c(16, 1));
    K.bullets(X + 60, 250, [['body temperature', w(16, 1, 'Temperature control')], ['blood pressure (baroreceptors)', w(16, 1, 'baroreceptors')], ['blood glucose:', w(16, 1, 'blood glucose')]], { tick: true, size: 56, gap: 90 });
    const r = (y, a, b, cc, t0, t1, t2) => K.chain(X + 130, y, [{ label: a, t: t0 }, { label: b, t: t1 }, { label: cc, t: t2 }], { step: 390, size: 50 });
    r(600, 'glucose high', 'insulin', 'glucose falls', w(16, 1, 'glucose rises'), w(16, 1, 'insulin'), w(16, 1, 'glucose falls'));
    r(730, 'glucose low', 'glucagon', 'glucose rises', w(16, 1, 'Glucose drops'), w(16, 1, 'glucagon'), w(16, 1, 'glucose rises', 1));
  });
  K.page(c(16, 2), c(16, 3) - 0.1, () => {
    const t0 = c(16, 2);
    K.chain(X + 40, 130, [{ label: 'hypothalamus', t: w(16, 2, 'hypothalamus') }, { label: 'TRH', t: w(16, 2, 'TRH'), font: 'c', color: SOFT }, { label: 'pituitary', t: w(16, 2, 'pituitary') },
      { label: 'TSH', t: w(16, 2, 'TSH'), font: 'c', color: SOFT }, { label: 'thyroid', t: w(16, 2, 'TSH') + 0.4 }, { label: 'T3 + T4', t: w(16, 2, 'TSH') + 0.8 }], { dir: 'v', step: 145, size: 56 });
    K.txt(X + 40, 130 + 5 * 145, 'T3 + T4', { t: c(16, 2) + 0.3, size: 56, font: 'k', out: w(16, 2, 'TSH') + 0.8, silent: true });
    K.path(`M${X + 260} ${130 + 5 * 145 + 30} C ${X + 560} ${700}, ${X + 560} ${300}, ${X + 380} ${165} M${X + 380} ${165} l 30 -2 M${X + 380} ${165} l 12 26`, { t: w(16, 2, 'switch off'), dur: 0.8, width: 7, color: RED });
    K.txt(X + 500, 420, '–', { t: w(16, 2, 'switch off') + 0.6, size: 140, font: 'k', color: RED, pop: true });
    K.txt(X + 590, 300, 'T3 + T4 switch off', { t: w(16, 2, 'switch off'), size: 52, font: 'k' });
    K.txt(X + 590, 370, 'hypothalamus + pituitary', { t: w(16, 2, 'hypothalamus and'), size: 46 });
    K.txt(X + 590, 440, '= less TRH + TSH', { t: w(16, 2, 'less TRH'), size: 52, font: 'k' });
    K.txt(X + 590, 600, 'thyroid hormone low?', { t: w(16, 2, 'When thyroid'), size: 48, color: SOFT });
    K.txt(X + 590, 665, 'the brake comes off', { t: w(16, 2, 'brake'), size: 52, font: 'k' });
  });
  K.page(c(16, 3), next(16), () => {
    const s = K.sticky(X, 240, 1000, 430, c(16, 3), { title: 'Exam wording' });
    ['Negative feedback restores the', 'variable toward its set point', 'and keeps the system stable.'].forEach((l, i) =>
      K.txt(s.x, s.y + 20 + i * 85, l, { t: w(16, 3, ['negative feedback', 'variable', 'keeps the'][i]), size: 60, font: 'k', silent: i > 0 }));
  });

  // ===== VO17 gain =====
  cut(17, [[K.S[17], V1(10, { off: 60 })], [c(17, 2), V1(13, { off: 70 })], [c(17, 3), F(1)], [c(17, 4), V1(3, { off: 50 })]]);
  K.page(K.S[17], c(17, 2) - 0.1, () => {
    K.heading('Gain of a control system', c(17, 0));
    K.txt(X, 270, 'how well a feedback system works', { t: w(17, 0, 'how well'), size: 54, color: SOFT });
    K.txt(X, 440, 'gain = correction ÷ error', { t: c(17, 1), size: 92, font: 'k' });
    K.highlight(X, 570, 960, w(17, 1, 'error that remains'), 16);
  });
  K.page(c(17, 2), c(17, 4) - 0.1, () => {
    K.txt(X, 90, 'Guyton: big blood transfusion', { t: c(17, 2), size: 58, font: 'k' });
    K.table(X, 190, [{ cells: ['', 'mean BP'], t: w(17, 2, 'Inject') },
      { cells: ['no baroreceptors', '100  >  175'], t: w(17, 2, 'no working') }, { cells: ['with baroreceptors', '100  >  125'], t: w(17, 2, 'With working') }], { cols: [520, 400], rowH: 90, size: 54 });
    K.bullets(X, 500, [['correction = -50', w(17, 2, 'correction')], ['error left = +25', w(17, 2, 'remaining error')], ['gain = -50 / 25 = -2', w(17, 2, 'So the gain')]], { size: 60, gap: 85, font: 'k' });
    K.circle(X + K.measure('gain = -50 / 25 = -2', 60, 'k') - 40, 705, 70, 46, w(17, 2, 'minus two'), { width: 8 });
    K.txt(X, 830, 'temperature control: about -33', { t: c(17, 3), size: 60, font: 'k' });
    K.txt(X + 40, 910, '(much stronger)', { t: w(17, 3, 'much stronger') + 0.3, size: 46, color: SOFT });
  });
  K.page(c(17, 4), next(17), () => {
    K.heading('Two things to remember', c(17, 4));
    K.bullets(X + 70, 280, [['minus sign = negative feedback', w(17, 4, 'The minus')], ['no system is perfect:', w(17, 4, 'no feedback')], ['some error always remains', w(17, 4, 'always some')]], { size: 62, gap: 100 });
    K.txt(X + 20, 280, '1', { t: w(17, 4, 'The minus'), size: 62, font: 'k', silent: true }); K.txt(X + 20, 380, '2', { t: w(17, 4, 'no feedback'), size: 62, font: 'k', silent: true });
    K.txt(X + 70, 640, 'the error drives the correction', { t: w(17, 4, 'drives'), size: 56, font: 'k' });
    K.underline(X + 70, 725, 700, w(17, 4, 'drives') + 0.8);
  });

  // ===== VO18 positive feedback =====
  cut(18, [[K.S[18], V1(1, { off: 50 })], [c(18, 1), V1(13, { off: 20 })], [w(18, 1, 'The heart gets'), V1(1, { off: 10 })], [c(18, 2), V1(18, { off: 30 })], [w(18, 3, 'C: clotting'), F(4)],
    [w(18, 3, 'O: oxytocin'), V1(11, { off: 140 })], [w(18, 3, 'L: the LH'), V1(7, { off: 160 })], [w(18, 3, 'A: the action'), V1(9, { off: 40 })], [c(18, 4), F(4)]]);
  K.page(K.S[18], c(18, 1) - 0.1, () => {
    K.heading('Positive feedback', c(18, 0));
    K.txt(X, 250, 'the response AMPLIFIES the change', { t: w(18, 0, 'amplifies'), size: 64, font: 'k' });
    let d = 'M860 820'; for (let i = 1; i <= 10; i++) d += ` L${860 + i * 85} ${820 - i * i * 4.5 - (i % 2 ? 0 : 40 + i * 6)}`;
    K.path(d, { t: w(18, 0, 'bigger and bigger'), dur: 1.4, width: 8, color: RED });
    K.arrow(1620, 415, 1700, 340, w(18, 0, 'bigger and bigger') + 1.3, { bend: 0, color: RED, width: 8, sfx: false });
    K.txt(X, 900, 'bigger and bigger', { t: w(18, 0, 'bigger and bigger'), size: 56, color: SOFT });
  });
  K.page(c(18, 1), c(18, 2) - 0.1, () => {
    K.txt(X, 140, 'severe bleed', { t: w(18, 1, 'severe bleed'), size: 58, font: 'k' });
    K.arrow(X + 330, 180, 1180, 260, w(18, 1, 'severe bleed') + 0.5, { bend: -0.15 });
    K.loop(1320, 580, 360, 270, [{ label: 'low BP', t: w(18, 1, 'low blood pressure') }, { label: 'less flow to\nheart muscle', t: w(18, 1, 'less blood flows') },
      { label: 'weaker heart', t: w(18, 1, 'The heart gets weaker') }], { size: 54, close: w(18, 1, 'pressure falls further'), arrowColor: RED, start: -Math.PI / 2 });
    K.txt(X, 920, 'vicious cycle', { t: w(18, 1, 'vicious cycle'), size: 72, font: 'k', color: RED });
  });
  K.page(c(18, 2), c(18, 4) - 0.1, () => {
    K.txt(X, 90, 'used on purpose: fast, then finish', { t: c(18, 2), size: 60, font: 'k' });
    K.txt(X, 180, 'positive feedback is', { t: w(18, 3, 'COLA') - 0.8, size: 50, color: SOFT });
    K.txt(X + 380, 160, '[COLA]', { t: w(18, 3, 'COLA'), size: 80, font: 'k' });
    [['C', 'clotting', 'thrombin activates more clotting factors', 'C: clotting'], ['O', 'oxytocin in labour', 'stretch, harder contractions, more stretch', 'O: oxytocin'],
     ['L', 'LH surge', 'before ovulation, triggered by high oestrogen', 'L: the LH'], ['A', 'action potential', 'Na+ entering opens more Na+ channels', 'A: the action']]
      .forEach(([L, a, b, cue], i) => { const y = 300 + i * 165, t = w(18, 3, cue);
        K.txt(X, y, `[${L}]`, { t, size: 96, font: 'k', pop: true }); K.txt(X + 120, y + 4, a, { t: t + 0.2, size: 58, font: 'k', silent: true }); K.txt(X + 120, y + 78, b, { t: t + 0.8, size: 44, color: SOFT }); });
  });
  K.page(c(18, 4), next(18), () => {
    K.heading('Every useful loop has an off switch', c(18, 4), { size: 62 });
    K.bullets(X + 70, 290, [['clot seals the wound', w(18, 4, 'The clot')], ['baby is born', w(18, 4, 'The baby')], ['egg is released', w(18, 4, 'The egg')], ['Na+ channels inactivate', w(18, 4, 'sodium channels')]], { tick: true, size: 62, gap: 110 });
  });

  // ===== VO19 feedforward =====
  cut(19, [[K.S[19], F(6)], [w(19, 1, 'And your heart'), V1(18, { off: 60 })], [c(19, 2), V1(1, { off: 70 })]]);
  K.page(K.S[19], next(19), () => {
    K.heading('Feedforward', c(19, 0));
    K.txt(X, 260, 'acts BEFORE the change', { t: w(19, 0, 'before the change'), size: 72, font: 'k' });
    K.highlight(X + 150, 360, 280, w(19, 0, 'anticipation'), 14);
    const ch = (y, a, b, t0, t1, sub, subT) => K.chain(X + 220, y, [{ label: a, t: t0 }, { label: b, t: t1, sub, subT }], { step: 560, size: 54 });
    ch(450, 'smell food', 'insulin up', w(19, 1, 'smell food'), w(19, 1, 'insulin starts'), 'before glucose rises: cephalic phase', w(19, 1, 'cephalic'));
    ch(640, 'starting line', 'HR + breathing up', w(19, 1, 'before a race'), w(19, 1, 'heart rate and'), 'before muscles need O2', w(19, 1, 'before your muscles'));
    K.txt(X, 840, 'feedforward shrinks the change,', { t: c(19, 2), size: 54, font: 'k' });
    K.txt(X, 910, 'negative feedback cleans up the rest', { t: w(19, 2, 'Negative feedback'), size: 54, font: 'k' });
  });

  // ===== VO20 fever vs hyperthermia =====
  cut(20, [[K.S[20], F(5)], [c(20, 1), F(3)], [c(20, 2), F(5)], [c(20, 3), F(1)], [c(20, 4), F(1)]]);
  K.clips[K.clips.length - 1].t1 = c(20, 5) - 0.2;
  K.page(K.S[20], c(20, 1) - 0.1, () => {
    K.txt(X, 280, 'Fever', { t: w(20, 0, 'fever'), size: 120, font: 'k' });
    K.txt(X + 330, 320, 'vs', { t: w(20, 0, 'fever') + 0.4, size: 70, color: SOFT });
    K.txt(X, 430, 'hyperthermia', { t: w(20, 0, 'hyperthermia'), size: 120, font: 'k' });
    K.txt(X, 640, 'tests if you really get set points', { t: w(20, 0, 'tests whether'), size: 54, color: SOFT });
  });
  K.page(c(20, 1), c(20, 4) - 0.1, () => {
    const needle = K.doodle.thermo(1000, 440, 190, c(20, 1));
    needle(37, c(20, 1) + 0.5, INK);
    needle(39, w(20, 1, 'raises the thermostat'), RED);
    K.txt(1000, 470, 'set point 37 > 39 °C', { t: w(20, 1, 'raises the thermostat') + 0.3, size: 46, font: 'k', align: 'center', color: RED });
    K.chain(1300, 170, [{ label: 'infection', t: w(20, 1, 'An infection') }, { label: 'pyrogens', t: w(20, 1, 'pyrogens') }, { label: 'hypothalamus: PGE2', t: w(20, 1, 'prostaglandin') }], { dir: 'v', step: 105, size: 50 });
    // timeline: real temp (ink) chases the set point (red dashes)
    const y37 = 890, y39 = 650;
    K.path(`M800 ${y37} L900 ${y37} L900 ${y39} L1450 ${y39} L1450 ${y37} L1820 ${y37}`, { t: c(20, 2), dur: 0.8, width: 5, color: RED, dash: '14 12' });
    K.txt(905, y39 - 60, 'set point', { t: c(20, 2) + 0.3, size: 42, color: RED });
    K.path(`M800 ${y37} L900 ${y37} C 1000 ${y37}, 1050 ${y39 + 10}, 1150 ${y39 + 10} L1300 ${y39 + 10}`, { t: w(20, 2, 'below the new'), dur: 2, width: 7 });
    K.path(`M1300 ${y39 + 10} L1450 ${y39 + 10} C 1520 ${y39 + 10}, 1560 ${y37}, 1680 ${y37} L1820 ${y37}`, { t: w(20, 3, 'drops back'), dur: 1.6, width: 7, sfx: false });
    K.txt(1020, 920, 'chill', { t: w(20, 2, 'shiver'), size: 52, font: 'k', align: 'center' });
    K.txt(1020, 980, 'shiver, feel cold', { t: w(20, 2, 'feel cold'), size: 40, color: SOFT, align: 'center' });
    K.txt(1300, 920, 'plateau', { t: w(20, 3, 'When the infection'), size: 52, font: 'k', align: 'center' });
    K.txt(1580, 920, 'crisis', { t: w(20, 3, 'crisis'), size: 52, font: 'k', align: 'center' });
    K.txt(1580, 980, 'sweat, flush', { t: w(20, 3, 'sweat and flush'), size: 40, color: SOFT, align: 'center' });
    K.txt(1300, 520, 'paracetamol / ibuprofen', { t: w(20, 3, 'paracetamol'), size: 44 });
    K.txt(1300, 570, 'block PGE2: set point falls', { t: w(20, 3, 'block'), size: 44 });
  });
  K.page(c(20, 4), c(20, 5) - 0.1, () => {
    K.compare(X, 170, { title: 'FEVER', t: c(20, 4), items: [['set point UP', c(20, 4) + 0.4], ['pyrogens, PGE2', c(20, 4) + 0.8], ['antipyretics work', c(20, 4) + 1.2]] },
      { title: 'HYPERTHERMIA', t: w(20, 4, 'In hyperthermia'), items: [['set point normal (37)', w(20, 4, 'still thirty-seven')], ['heat gain beats loss', w(20, 4, 'heat gain')], ['cool them physically', w(20, 4, 'cool the person')]] }, { w: 470, size: 50, gap: 85, titleSize: 58 });
    K.txt(X, 720, "paracetamol won't fix heat stroke", { t: w(20, 4, "That's why"), size: 58, font: 'k', color: RED });
  });
  K.tipPage(c(20, 5), next(20), { title: 'EXAM LINE', lines: [
    ['Fever =', w(20, 5, 'fever is')], ['a RAISED set point.', w(20, 5, 'raised'), { y: 80, indent: 40 }],
    ['Hyperthermia =', w(20, 5, 'Hyperthermia is'), { y: 220 }], ['a NORMAL set point', w(20, 5, 'normal set point'), { y: 300, indent: 40 }], ["the body can't defend.", w(20, 5, "can't defend"), { y: 380, indent: 40 }]] });

  // ===== VO21 when homeostasis fails =====
  cut(21, [[K.S[21], V1(11, { off: 100 })], [c(21, 1), F(6)], [c(21, 2), F(1)], [w(21, 2, 'Osmoreceptors'), F(3)], [c(21, 3), V1(13, { off: 40 })], [c(21, 4), V1(3, { off: 80 })]]);
  K.page(K.S[21], c(21, 2) - 0.1, () => {
    K.heading('Disease = failed homeostasis', c(21, 0), { size: 64 });
    K.txt(X, 230, 'Diabetes mellitus', { t: c(21, 1), size: 54, font: 'k', color: RED });
    K.loop(1300, 560, 320, 220, [{ label: 'glucose high', t: c(21, 1) + 0.5 }, { label: 'pancreas:\ninsulin', t: c(21, 1) + 0.9 }, { label: 'cells take\nup glucose', t: c(21, 1) + 1.3 }, { label: 'glucose falls', t: c(21, 1) + 1.7 }], { size: 48, close: c(21, 1) + 2.1 });
    K.cross(1725, 600, w(21, 1, 'type one')); K.txt(1700, 650, 'type 1: no insulin', { t: w(21, 1, 'type one') + 0.2, size: 42, color: RED, align: 'center' });
    K.cross(1105, 795, w(21, 1, 'type two')); K.txt(1100, 865, "type 2: cells don't respond", { t: w(21, 1, 'type two') + 0.2, size: 42, color: RED, align: 'center' });
    K.txt(X, 950, 'fasting glucose 7.0+ mmol/L (126+ mg/dL), twice', { t: w(21, 1, 'fasting glucose'), size: 48, font: 'k' });
  });
  K.page(c(21, 2), c(21, 4) - 0.1, () => {
    K.heading('Dehydration', c(21, 2));
    K.chain(X + 40, 240, [{ label: 'water loss', sub: 'sweat, vomiting, diarrhoea', t: w(21, 2, 'You lose') }, { label: 'ECF more concentrated', t: w(21, 2, 'more concentrated') },
      { label: 'osmoreceptors', sub: 'in the hypothalamus', t: w(21, 2, 'Osmoreceptors') }, { label: 'ADH + thirst', sub: 'two effectors at once', subT: w(21, 2, 'two effectors'), t: w(21, 2, 'antidiuretic') },
      { label: 'kidneys keep water, you drink', t: w(21, 2, 'kidneys keep') }], { dir: 'v', step: 120, size: 52 });
    K.txt(X, 880, 'too big or too fast?  BP falls: vicious cycle', { t: c(21, 3), size: 52, font: 'k', color: RED });
  });
  K.page(c(21, 4), next(21), () => {
    const s = K.sticky(X, 220, 1000, 480, c(21, 4), { title: 'For any disease, ask:' });
    K.txt(s.x, s.y + 20, 'which variable is out of range?', { t: w(21, 4, 'which variable'), size: 62, font: 'k' });
    K.txt(s.x, s.y + 120, 'which part of the loop broke?', { t: w(21, 4, 'which part'), size: 62, font: 'k' });
    K.txt(s.x + 40, s.y + 230, 'sensor · integrator · effector', { t: w(21, 4, 'Sensor'), size: 58 });
  });

  // ===== VO22 checkpoint 3 =====
  cut(22, [[K.S[22], F(5)], [c(22, 2), F(3)]]);
  K.mcq({ v: 22, t0: K.S[22], t1: next(22), title: 'Checkpoint 3', q: ['Infection. Shivering, feels cold,', 'temp 38.5 °C and rising. Why?'], qT: w(22, 0, 'A patient'), qSize: 50,
    opts: [['A', 'the set point has fallen'], ['B', 'set point risen above current temp'], ['C', 'thermoreceptors have failed'], ['D', 'this is heat stroke']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(22, 0, s)), answer: 1, optSize: 50,
    why: [['pyrogens raised the set point:', w(22, 2, 'Pyrogens')], ['the chill phase of a fever', w(22, 2, 'chill phase')]] });

  // ===== VO23 recap + final question =====
  cut(23, [[K.S[23], V1(3, { off: 10 })], [c(23, 2), V1(16, { off: 30 })], [c(23, 3), V1(18, { off: 40 })], [c(23, 4), V1(11, { off: 20 })]]);
  K.page(K.S[23], c(23, 4) - 0.1, () => {
    K.heading('Quick recap', c(23, 0));
    const blk = (n, y, lines) => { K.txt(X, y, n, { t: lines[0][1], size: 70, font: 'k', color: SOFT, silent: true });
      lines.forEach(([s, t, big], i) => K.txt(X + 70, y + (i ? 10 + i * 58 : 0), s, { t, size: big ? 56 : 46, font: big ? 'k' : 'c' })); };
    blk('1', 230, [['[C]ool [C]ats [T]ake [O]ver [O]ur [O]ffice', w(23, 1, 'Cool Cats'), 1], ['Every Cell Makes Noise · structure fits function', w(23, 1, 'Every Cell')]]);
    blk('2', 450, [['60 - 40 - 20 · Na+ out, K+ in', w(23, 2, 'sixty'), 1], ['ECF = internal environment · B before C', w(23, 2, 'Cells live')]]);
    blk('3', 670, [['[S]illy [S]tudents [I]nsist on [E]ating [R]ice', w(23, 3, 'Silly'), 1], ['negative opposes · positive amplifies: COLA', w(23, 3, 'Negative feedback')],
      ['feedforward acts early · fever = raised set point', w(23, 3, 'Feedforward')]]);
  });
  K.mcq({ v: 23, t0: c(23, 4), t1: next(23), title: 'Final question', q: ['Which is positive feedback?'], qT: w(23, 4, 'Which of these'),
    opts: [['A', "sweating when you're hot"], ['B', 'insulin release after a meal'], ['C', 'oxytocin release in labour'], ['D', 'shivering in the cold']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(23, 4, s)), answer: 2,
    why: [['the others oppose the change = negative feedback', w(23, 6, 'The others')]] });

  // ===== VO24 end screen =====
  K.endScreen(K.S[24], { title: 'The cell\n& its membrane', titleT: w(24, 0, 'the cell'), sub: 'what makes it all possible', bye: 'See you there.', byeT: w(24, 0, 'See you'), sources: 'Guyton & Hall, Textbook of Medical Physiology, 14th ed. · ADA Standards of Care (glucose)' });
});
