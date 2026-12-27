// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// Anatomical terminology: what anatomy is, position + planes, terms of relationship, terms of movement (VO01-VO28). Data only: builders live in tools/kit.js.
// The channel's first ANATOMY video = memorisation: a running "terms N / 50" counter (top right), every new term labelled the moment it is said,
// three rapid-fire recall rounds (big picture + 2-s countdown ring each, then a 5-card answer grid), mnemonics as big as possible.
// Main look = Notebook (the 3D mannequin on the left card, hand-drawn notes on the right). Breaks: Cinema (3D mannequin / Flow) and Case file ("if you damage this").
// Flow frame sets (renders/ana-01-01-04-terminology/flow, 24 fps; placeholders until the owner's clips arrive):
//   01 CT scanner (hook) · 02 dancer silhouette (Part 3) · 03 loaf sliced (planes analogy)
// 3D frame sets (renders/ana-01-01-04-terminology/3d, 24 fps, 1280x720) from edit/3d.html (beats in its header):
//   c01 A1 (22 s) attention → palms forward 1-3 · hold 3-5 · turntable 5-11 · lies down 11-12.8 · SUPINE 12.8-16 · rolls · PRONE 17.4-20 · stands 20-22
//   c02 A2 (18 s) median sheet 0-2 · hold · parasagittal 4.5-6 · camera side 8-8.8 · arrow flies 8.8-10.4 · coronal sheet 12-14 · crown band 13.5-14.3 · front half forward 15-16.2
//   c03 A3 (16 s) transverse sheet 0-2 · belt 2-3 · upper half lifts 5-6.5 · camera below the feet 8.5-11 · disc → axial CT slice 11.8-12.8 · hold
//   c04 B1 (28 s, hard cuts) shoulder flex/ext 0-6 · elbow flexion 6-10.5 · shoulder abd/add 10.5-16.5 · fingers spread 16.5-21.5 · rotation (elbow 90°) 21.5-28
//   c05 B2 (26 s) circumduction 0-6 · bowl: pronation 8.3-10 pours, supination 11.4-13 · ankle dorsi/plantar 14-19.5 · foot inversion/eversion 19.5-26
//   c06 B3 (20 s) scapula protraction/retraction 0-7 · shrug 7-12.5 · mandible protraction/retraction 13-15.4, depression 16-16.8
//   c07 C  (20 s) see-through forearm: pronation 0.8-3 (radius crosses), supination 4.2-6.4, yellow RUJ rings + red wrist ring · thumb ext/flex 9.6-14.6 · thumb abd/add 15.6-19
// No text in 3D: the kit writes every label; arrows point at anchors from `node tools/proj3d.js "videos/ana-01-01-04-terminology/edit/3d.html?s=A1" <t>`.
// Yellow 3D props (crown band, belt, RUJ rings, humerus axis) are circled in WHITE ink; the red wrist ring gets an ink ✗ (VO20).
// F3 returns at3(x) = the video time at which the 3D clip reaches its own second x. card3 = a (mostly still) 3D frame on the left card.
Kit({
  vid: '/videos/ana-01-01-04-terminology', n: 28,
  sets: {
    flow: { frames: '/renders/ana-01-01-04-terminology/flow', clips: 'videos/ana-01-01-04-terminology/clips' },
    '3d': { frames: '/renders/ana-01-01-04-terminology/3d', clips: null },
    blank: { frames: '/renders/none', clips: null },   // empty photo frames for hand-drawn recall pictures
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const WH = '#FFFFFF', TAN = '#E6CFAE', SHADE = '#F2C98B', LIGHT = '#FBEFE4';
  const next = v => K.next(v);
  const N3 = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C'];
  const FLOW = { 1: 'CT scanner', 2: 'dancer silhouette', 3: 'loaf sliced' };
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: 0.5, label: `Flow 0${n} ${FLOW[n]}`, ...o });
  const F3 = (t0, t1, n, from, to, o = {}) => { const speed = Math.max(0.01, Math.min(1, (to - from) / Math.max(0.1, t1 - t0)));
    K.full(t0, t1, '3d:0' + n, { speed, off: Math.round(from * 24), label: o.label || `3D ${N3[n - 1]} ${from}-${to} s` }); return x => t0 + (x - from) / speed; };
  const card3 = (t0, t1, n, from, o = {}) => K.clip(t0, t1, '3d:0' + n, { speed: o.speed ?? 0, off: Math.round(from * 24), label: `3D ${N3[n - 1]}\n@ ${from} s` });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const P = (d, o = {}) => K.path(d, { sfx: false, dur: 0.4, ...o });
  const ring = (cx, cy, rx, ry = rx) => `M${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy}`;
  const tp = (d, ox, oy, s) => d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (m, a, b) => `${(ox + a * s).toFixed(1)},${(oy + b * s).toFixed(1)}`);
  const fit = (x, y, wd, h) => { const s = Math.min(wd, h) / 100, ox = x + (wd - 100 * s) / 2, oy = y + (h - 100 * s) / 2;
    return { s, d: str => tp(str, ox, oy, s), X: u => ox + u * s, Y: v => oy + v * s }; };
  const tx = (x, y, s, t, o = {}) => K.txt(x, y, s, { t, size: 54, ...o });
  const big = (x, y, s, t, o = {}) => K.txt(x, y, s, { t, size: 90, font: 'k', ...o });
  // sticky with lines cued to words: lines [[text, t], ...]
  const stkL = (x, y, wd, h, t, lines, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false, title: o.title });
    lines.forEach(([s, tt], i) => K.txt(p.x, p.y + i * (o.gap || 70), s, { t: tt, size: o.size || 52, font: 'k', color: INK, silent: true })); };
  const examLine = (y, t) => K.txt(X, y, 'In your exam, write:', { t, size: 46, color: SOFT });
  const solid = { dur: 0.01 };   // appears at once (repeated titles across back-to-back cine pages)

  // ---------------- hand-drawn pictures (each fills a box x, y, w, h) ----------------
  const D = {
    microscope: (x, y, wd, h, t) => { const f = fit(x, y, wd, h), W = Math.max(3, f.s * 1.4);
      P(f.d('M18,94 L82,94 L80,86 L20,86 Z'), { t, width: W, fill: '#D9CBB5', instantFill: true });
      P(f.d('M70,86 C74,66 76,46 60,32'), { t: t + 0.15, width: W * 2.4 });
      P(f.d('M38,10 L54,6 L63,42 L47,46 Z'), { t: t + 0.3, width: W, fill: '#EFE6D6', instantFill: true });
      P(f.d('M35,6 L52,1'), { t: t + 0.45, dur: 0.2, width: W * 2.6 });
      P(f.d('M51,46 L53,56'), { t: t + 0.5, dur: 0.2, width: W * 1.8 });
      P(f.d('M24,62 L76,62'), { t: t + 0.55, dur: 0.3, width: W * 1.8 });
      P(f.d('M40,57 L58,57 L58,61 L40,61 Z'), { t: t + 0.7, dur: 0.2, width: W * 0.8, color: RED, fill: '#F0A39A', instantFill: true }); },
    hand: (x, y, wd, h, t, o = {}) => { const f = fit(x, y, wd, h), W = Math.max(3, f.s * 1.1);
      P(f.d('M30,96 L30,60 L16,46 C11,41 17,34 22,38 L32,47 L32,16 C32,9 41,9 41,16 L42,42 L45,8 C45,1 54,1 54,8 L54,42 L57,12 C57,5 66,5 66,12 L64,46 L70,26 C71,19 79,20 78,27 L73,62 C72,78 70,88 68,96 Z'),
        { t, dur: 0.6, width: W, fill: o.dorsum ? SHADE : LIGHT, instantFill: true });
      if (o.dorsum) ['M33,15 C34,11 39,11 40,15', 'M46,8 C47,4 52,4 53,8', 'M58,12 C59,8 64,8 65,12', 'M71,26 C72,22 76,22 77,26', 'M38,60 L44,60', 'M48,58 L54,58', 'M58,59 L63,59']
        .forEach((s, i) => P(f.d(s), { t: t + 0.4 + i * 0.05, dur: 0.15, width: W * 0.8 }));
      else ['M36,66 C46,62 58,62 70,58', 'M38,76 C48,72 58,74 68,72', 'M46,58 C40,70 40,82 42,92'].forEach((s, i) => P(f.d(s), { t: t + 0.4 + i * 0.1, dur: 0.2, width: W * 0.7, color: '#9a7d62' })); },
    foot: (x, y, wd, h, t, o = {}) => { const f = fit(x, y, wd, h), W = Math.max(3, f.s * 1.1), col = o.sole ? SHADE : LIGHT;
      P(f.d('M38,30 C34,48 34,66 38,82 C41,96 60,98 64,86 C67,74 70,56 68,34 C66,26 42,22 38,30 Z'), { t, dur: 0.6, width: W, fill: col, instantFill: true });
      [[43, 18, 7.5], [54, 14, 5], [62, 15, 4.5], [68, 19, 4], [72, 25, 3.5]].forEach(([u, v, r], i) =>
        P(ring(f.X(u), f.Y(v), r * f.s), { t: t + 0.3 + i * 0.06, dur: 0.2, width: W, fill: col, instantFill: true }));
      if (!o.sole) [[43, 15, 4], [54, 12, 2.6], [62, 13, 2.3], [68, 17, 2], [72, 23, 1.8]].forEach(([u, v, r], i) =>
        P(`M${f.X(u - r)} ${f.Y(v)} C ${f.X(u - r)} ${f.Y(v - r)}, ${f.X(u + r)} ${f.Y(v - r)}, ${f.X(u + r)} ${f.Y(v)}`, { t: t + 0.6 + i * 0.05, dur: 0.15, width: W * 0.7 })); },
    body: (x, y, wd, h, t) => { const sc = h * 0.9 / 550, bx = x + wd / 2, by = y + h / 2 + 8 * sc; K.doodle.body(bx, by, sc, t); return { bx, by, sc }; },
    medial: (x, y, wd, h, t) => { const { bx, by, sc } = D.body(x, y, wd, h, t);
      P(`M${bx} ${by - 285 * sc} L${bx} ${by + 270 * sc}`, { t: t + 0.4, width: 3, color: SOFT, dash: '10 10' });
      K.arrow(bx - 150 * sc, by - 120 * sc, bx - 20 * sc, by - 120 * sc, t + 0.7, { bend: 0, width: 6, color: RED, head: Math.max(12, 30 * sc), sfx: false }); },
    contra: (x, y, wd, h, t) => { const { bx, by, sc } = D.body(x, y, wd, h, t), hy = by - 230 * sc, r = 42 * sc;
      P(`M${bx} ${hy - r} A ${r} ${r} 0 0 1 ${bx} ${hy + r} Z`, { t: t + 0.5, width: 2, color: RED, fill: '#E58C82', instantFill: true });
      P(`M${bx - 100 * sc} ${by - 140 * sc} L${bx - 124 * sc} ${by + 35 * sc}`, { t: t + 0.7, width: 26 * sc, color: '#E58C82', hl: true });
      P(`M${bx - 48 * sc} ${by + 90 * sc} L${bx - 80 * sc} ${by + 245 * sc}`, { t: t + 0.8, width: 26 * sc, color: '#E58C82', hl: true });
      P(`M${bx + 20 * sc} ${hy} L${bx - 14 * sc} ${by - 175 * sc} L${bx - 96 * sc} ${by - 140 * sc}`, { t: t + 1, width: Math.max(3, 7 * sc), color: RED, dash: '8 8' }); },
    elbow: (x, y, wd, h, t) => { const f = fit(x, y, wd, h);
      P(f.d('M14,30 L48,58 L86,52'), { t, dur: 0.6, width: 11 * f.s, color: TAN });
      P(ring(f.X(14), f.Y(30), 7 * f.s), { t: t + 0.2, width: 3, fill: '#C9AB84', instantFill: true });
      P(ring(f.X(92), f.Y(51), 7 * f.s, 5 * f.s), { t: t + 0.3, width: 3, fill: TAN, instantFill: true });
      K.circle(f.X(48), f.Y(58), 11 * f.s, 11 * f.s, t + 0.6, { sfx: false });
      K.arrow(f.X(42), f.Y(72), f.X(14), f.Y(48), t + 0.9, { bend: -0.1, width: 5, head: 16, sfx: false }); },
    arrowD: (x, y, wd, h, t) => { const f = fit(x, y, wd, h);
      P(f.d('M8,50 L84,50 M70,38 L86,50 L70,62'), { t, dur: 0.5, width: 7 });
      P(f.d('M10,50 L2,40 M10,50 L2,60 M20,50 L12,40 M20,50 L12,60'), { t: t + 0.3, dur: 0.3, width: 5 }); },
    crownD: (x, y, wd, h, t) => { const f = fit(x, y, wd, h);
      P(f.d('M12,80 L12,34 L31,58 L50,22 L69,58 L88,34 L88,80 Z'), { t, dur: 0.6, width: 6, fill: YEL });
      [[12, 30], [50, 18], [88, 30]].forEach(([u, v], i) => P(ring(f.X(u), f.Y(v), 4 * f.s), { t: t + 0.4 + i * 0.1, dur: 0.15, width: 4, fill: INK, instantFill: true })); },
    beltD: (x, y, wd, h, t) => { const f = fit(x, y, wd, h);
      P(f.d('M6,44 C30,34 70,34 94,44 L94,60 C70,50 30,50 6,60 Z'), { t, dur: 0.6, width: 6, fill: TAN });
      P(f.d('M41,36 L59,36 L59,58 L41,58 Z'), { t: t + 0.4, dur: 0.3, width: 7, color: '#C9952A' }); },
    bowl: (x, y, wd, h, t, o = {}) => { const f = fit(x, y, wd, h);
      if (!o.spilled) { P(f.d('M16,46 C16,82 84,82 84,46 Z'), { t, width: 5, fill: '#FFFDF7', instantFill: true });
        P(f.d('M20,46 C32,40 68,40 80,46 C68,52 32,52 20,46 Z'), { t: t + 0.3, width: 3, color: '#8a5a36', fill: '#B5835A', instantFill: true }); return; }
      P(f.d('M16,40 C16,6 84,6 84,40 Z'), { t, width: 5, fill: '#FFFDF7', instantFill: true });
      P(f.d('M44,46 L44,56 M56,48 L56,60 M50,50 L50,64'), { t: t + 0.3, width: 5, color: '#8a5a36' });
      P(f.d('M20,84 C30,76 70,76 82,84 C70,92 30,92 20,84 Z'), { t: t + 0.5, width: 3, color: '#8a5a36', fill: '#B5835A', instantFill: true }); },
  };

  // ---------------- terms counter: "terms N / 50", top right, ticks up as terms are met ----------------
  const counter = list => list.forEach(([n, t], i) => { const t1 = i + 1 < list.length ? list[i + 1][1] : K.S[27] - 0.3, prev = i ? list[i - 1][0] : null;
    K.page(t, t1, () => {
      K.box(1555, 18, 320, 84, t, { dur: 0.01, width: 4, fill: '#FFFDF7', sfx: false });
      K.txt(1570, 42, 'terms', { t, size: 32, color: SOFT, dur: 0.01 });
      K.txt(1858, 22, `${n} / 50`, { t, size: 54, font: 'k', align: 'right', pop: true, silent: prev === null });
      if (prev !== null) { K.highlight(1740, 66, 120, t + 0.1, 46, { out: t + 2.6 });
        K.txt(1858, 118, `+${n - prev}`, { t: t + 0.1, size: 48, font: 'k', align: 'right', pop: true, silent: true, out: t + 2.6 }); }
    }); });

  // ---------------- recall round: big picture per number + 2-s ring, then the five answers as a grid ----------------
  // pics: [[draw(x, y, w, h, t), ...]]; names: [[name lines, cue word in the answer line, sub]]
  const pol3 = (n, from, speed = 0, rot = 1.5) => (x, y, wd, h, t) => K.polaroid(x, y, wd - 40, h - 106, '3d:0' + n, t, { off: Math.round(from * 24), speed, rot });
  const polD = draw => (x, y, wd, h, t) => { K.polaroid(x, y, wd - 40, h - 106, 'blank:01', t, { rot: 0 }); draw(x + 20, y + 20, wd - 40, h - 106, t + 0.15); };
  const round = (v, n, pics, names) => {
    const L = K.T[v], nums = [], pz = []; L.forEach((x, i) => { if (x.pause) pz.push(i); else if (/^(One|Two|Three|Four|Five)\.$/.test(x.text.trim())) nums.push(i); });
    const ans = L.length - 1, tA = c(v, ans), t1 = next(v);
    K.theoOut(K.S[v] - 0.2, t1);
    K.page(K.S[v], tA - 0.05, () => { K.heading(`Recall round ${n}`, K.S[v] + 0.1, { x: 120, y: 50 });
      K.txt(780, 74, 'name it OUT LOUD · 2 seconds each', { t: c(v, 0, 0.4), size: 50, color: SOFT }); });
    nums.forEach((li, i) => { const t0 = c(v, li), te = i < nums.length - 1 ? c(v, nums[i + 1]) - 0.05 : tA - 0.05, p = L[pz[i]];
      K.page(t0, te, () => {
        K.txt(330, 340, String(i + 1), { t: t0, size: 260, font: 'k', align: 'center', pop: true, silent: true });
        if (p) { const ps = K.S[v] + p.start, pe = K.S[v] + p.end;
          P(ring(330, 500, 160), { t: ps, dur: pe - ps, width: 14, color: YEL });
          for (let k = 0; k < Math.round(pe - ps); k++) K.sfx.push({ t: ps + k, s: 'ui/soft-tick', v: 0.6 }); }
        pics[i](600, 230, 1080, 690, t0 + 0.1);
      }); });
    K.page(tA, t1, () => {
      K.heading(`Round ${n}: answers`, tA, { x: 120, y: 50 });
      pics.forEach((pic, i) => { const x = 105 + i * 350, y = 250, [nm, cue, sub] = names[i], t = w(v, ans, cue);
        K.txt(x + 170, 180, String(i + 1), { t: tA + 0.15 * i, size: 56, font: 'k', align: 'center', color: SOFT, silent: true });
        pic(x, y, 340, 275, tA + 0.15 * i);
        const ls = nm.split('\n');
        ls.forEach((s, j) => { const sz = Math.min(60, 60 * 320 / K.measure(s, 60, 'k')); K.txt(x + 170, 575 + j * 70, s, { t: t + j * 0.2, size: sz, font: 'k', align: 'center' }); });
        K.tick(x + 140, 575 + ls.length * 70 + 40, t + 0.3);
        if (sub) K.txt(x + 170, 575 + ls.length * 70 + 70, sub, { t: t + 0.6, size: 42, color: SOFT, align: 'center' });
      });
    });
  };

  counter([[0, w(2, 1, 'more names')], [6, c(4, 6)], [7, w(5, 1, 'anatomical position')], [8, w(5, 5, 'supine')], [9, w(5, 5, 'prone')],
    [10, w(6, 2, 'median plane')], [11, w(6, 3, 'sagittal plane')], [12, w(6, 3, 'parasagittal')], [13, w(6, 4, 'coronal plane')], [14, w(6, 5, 'transverse plane')],
    [16, w(11, 0, 'Inferior')], [18, w(11, 1, 'caudal')], [20, w(11, 2, 'Posterior')], [22, w(11, 2, 'dorsal')], [24, w(11, 3, 'Lateral')],
    [26, w(12, 0, 'Distal')], [28, w(12, 1, 'Deep')], [30, w(12, 2, 'Contralateral')], [33, w(12, 4, 'dorsum is')],
    [35, w(17, 0, 'Extension')], [37, w(17, 2, 'Adduction')], [39, w(18, 0, 'Lateral rotation')], [40, w(18, 3, 'Circumduction')],
    [41, w(19, 1, 'Supination turns')], [42, w(19, 1, 'Pronation turns')], [44, w(21, 0, 'Eversion')], [46, w(21, 2, 'Plantarflexion')],
    [48, w(22, 0, 'Retraction')], [50, w(22, 1, 'Depression')]]);

  // ===== VO01 hook: a report written in directions [Cinema] =====
  FL(K.S[1], next(1), 1);
  K.cine(K.S[1], next(1), () => {
    K.txt(120, 300, 'CT REPORT', { t: w(1, 0, 'The report'), size: 48, color: YEL, silent: true });
    const R = [['A small mass, posterior and lateral,', w(1, 0, 'A small mass'), [['A small mass, ', 'posterior'], ['A small mass, posterior and ', 'lateral']]],
      ['in the upper pole of the left kidney.', w(1, 0, 'in the upper'), [['in the ', 'upper pole'], ['in the upper pole of the ', 'left']]],
      ['Best seen on the coronal slices.', w(1, 0, 'Best seen'), [['Best seen on the ', 'coronal']]]];
    let k = 0; const tc = w(1, 1, 'Every one');
    R.forEach(([s, t, ws], i) => { const y = 380 + i * 90; K.txt(120, y, s, { t, size: 64 });
      ws.forEach(([pre, wd]) => { const x0 = 120 + K.measure(pre, 64), ww = K.measure(wd, 64);
        K.circle(x0 + ww / 2, y + 36, ww / 2 + 16, 38, tc + 0.4 * k, { sfx: k ? false : undefined }); k++; }); });
    K.txt(120, 690, 'not disease: every word is a [direction]', { t: w(1, 1, 'Not one'), size: 62 });
    K.cineTitle(w(1, 2, 'Today') - 0.3, 'The language of [anatomy]', { y: 840 });
    K.theo('point', 1440, 520, 520, { t: w(1, 2, 'learn the language') - 0.3 });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card3(K.S[2], next(2), 1, 5, { speed: 0.12 });
  K.page(K.S[2], next(2), () => {
    K.txt(X, 80, '[NEW: Anatomy]', { t: c(2, 0) + 0.2, size: 76, font: 'k' });
    tx(X, 200, 'fewer mechanisms · more names → tested as we go', w(2, 1, 'Fewer'), { size: 48, color: SOFT });
    K.txt(X, 300, 'By the end you can:', { t: c(2, 2), size: 62, font: 'k' });
    [['1', 'Position + the 4 planes', 'coronal ≠ sagittal', 3], ['2', 'Where anything is', '6 pairs of words', 4], ['3', 'Name every movement', '+ the plane it happens in', 5]]
      .forEach(([n, s, sub, l], i) => { const y = 410 + i * 150; K.txt(X, y, n, { t: c(2, l), size: 72, font: 'k' });
        K.txt(X + 70, y + 6, s, { t: c(2, l) + 0.1, size: 60 }); K.txt(X + 70, y + 76, sub, { t: c(2, l) + 0.8, size: 44, color: SOFT }); });
    K.txt(X, 890, 'recall rounds: say it [OUT LOUD]', { t: c(2, 6), size: 62, font: 'k' });
  });

  // ===== VO03 quick recall [Notebook] =====
  card3(K.S[3], next(3), 1, 4);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), sub: 'from physiology: answer before I do', items: [
    ['Which junction seals, which sticks, which shares?', c(3, 1), 'tight seals · desmosome sticks · gap shares', w(3, 5, 'Tight')],
    ['Gq receptor: which messenger rises?', c(3, 2), 'Gq → PLC → IP3 → Ca²⁺', w(3, 6, 'Calcium')],
    ['Levels of organisation, smallest → biggest?', c(3, 3), 'chemical → cell → tissue → organ → system → organism', c(3, 7)]] });
  K.page(K.S[3], next(3), () => {
    K.txt(X + 70, 460, 'Claudins Close · Cadherins Cling · Connexins Connect', { t: w(3, 5, 'Claudins'), size: 40, color: SOFT });
    K.txt(X + 70, 920, 'Cool Cats Take Over Our Office', { t: w(3, 7, 'Cool Cats'), size: 40, color: SOFT });
    K.txt(X, 990, 'microscope: chemical → tissue', { t: w(3, 8, 'Microscope'), size: 46 });
    K.txt(X + 560, 990, 'eyes: organ → organism', { t: w(3, 8, 'Eyes'), size: 46 });
    K.highlight(X, 1040, 480, w(3, 8, 'Microscope') + 0.3, 14);
    K.highlight(X + 560, 1040, 400, w(3, 8, 'Eyes') + 0.3, 14);
  });

  // ===== VO04 Part 1: what anatomy is [Notebook] =====
  card3(K.S[4], next(4), 1, 5, { speed: 0.08 });
  K.partTitle(K.S[4], c(4, 1) - 0.1, 1, 'What anatomy is', 'and where every description starts', w(4, 0, 'where every'));
  K.page(c(4, 1), c(4, 6) - 0.1, () => {
    K.txt(X, 60, 'ana + tomē = [cutting up]', { t: c(4, 1), size: 58, font: 'k' });
    const row = (y, head, a, as, b, bs, t, ta, tb) => { K.txt(X, y + 8, head, { t, size: 44, color: SOFT });
      K.arrow(X + 190, y + 36, X + 236, y + 34, t + 0.2, { bend: 0, width: 4, head: 14, sfx: false });
      K.txt(X + 255, y - 6, a, { t: ta, size: 64, font: 'k' }); K.txt(X + 255, y + 70, as, { t: ta + 0.4, size: 42, color: SOFT });
      P(`M${X + 610} ${y - 8} L${X + 612} ${y + 110}`, { t: tb - 0.2, width: 3, color: SOFT });
      K.txt(X + 640, y - 6, b, { t: tb, size: 64, font: 'k' }); K.txt(X + 640, y + 70, bs, { t: tb + 0.4, size: 42, color: SOFT }); };
    row(180, 'SIZE', 'gross', 'what your eyes see', 'microscopic', '= histology', w(4, 2, 'two sizes'), w(4, 2, 'Gross anatomy'), w(4, 2, 'Microscopic'));
    row(350, 'ORDER', 'regional', 'region by region', 'systemic', 'one system, whole body', w(4, 3, 'two orders'), w(4, 3, 'Regional'), w(4, 3, 'Systemic'));
    row(520, 'APPLIED', 'surface', 'see + feel (wrist pulse)', 'clinical', 'applied to patients', w(4, 5, 'Two more'), w(4, 5, 'Surface'), w(4, 5, 'Clinical'));
    // city maps (analogy): one district shaded vs one bus line end to end
    const tm = c(4, 4), map = (x0, t) => { K.box(x0, 700, 440, 240, t, { width: 4, sfx: false });
      [1, 2, 3].forEach(k => P(`M${x0 + k * 110} 702 L${x0 + k * 110 + 3} 938`, { t: t + 0.2, width: 2, color: '#9a938a' }));
      [1, 2].forEach(k => P(`M${x0 + 2} ${700 + k * 80} L${x0 + 438} ${700 + k * 80 - 2}`, { t: t + 0.3, width: 2, color: '#9a938a' })); };
    map(X, tm); map(X + 560, tm + 0.2);
    K.txt(X + 900, 650, '(analogy)', { t: w(4, 4, 'analogy'), size: 42, color: SOFT });
    P(`M${X + 112} 784 L${X + 218} 783 L${X + 219} 858 L${X + 112} 859 Z`, { t: w(4, 4, 'Regional is'), width: 3, color: '#C9952A', fill: YEL, instantFill: true });
    P(`M${X + 570} 910 L${X + 680} 860 L${X + 780} 790 L${X + 880} 760 L${X + 990} 712`, { t: w(4, 4, 'Systemic is'), dur: 1.0, width: 9, color: RED });
    [[570, 910], [780, 790], [990, 712]].forEach(([u, v], i) => P(ring(X + u, v, 9), { t: w(4, 4, 'Systemic is') + 0.4 + i * 0.25, dur: 0.1, width: 4, color: RED, fill: '#FFFDF7', instantFill: true }));
    K.txt(X, 955, 'regional = one district', { t: w(4, 4, 'Regional is') + 0.3, size: 46 });
    K.txt(X + 560, 955, 'systemic = one bus line', { t: w(4, 4, 'Systemic is') + 0.3, size: 46 });
  });
  K.page(c(4, 6), next(4), () => {
    K.heading('Memory trick', c(4, 6));
    K.mnemonic(X, 250, ['Grab', 'My', 'Ruler,', 'Scalpel,', 'Stethoscope', '~and', 'Coat'],
      [w(4, 6, 'Grab'), w(4, 6, 'My Ruler'), w(4, 6, 'Ruler'), w(4, 6, 'Scalpel'), w(4, 6, 'Stethoscope'), w(4, 6, 'and Coat'), w(4, 6, 'Coat')],
      { size: 80, wrap: 1840, key: 'Gross · Microscopic · Regional · Systemic · Surface · Clinical', keyT: w(4, 6, 'Gross,'), keySize: 46 });
    examLine(580, c(4, 7));
    stkL(X - 10, 650, 1040, 330, c(4, 7) + 0.2, [['Regional: all structures of ONE part', w(4, 7, 'regional anatomy')], ['of the body, together', w(4, 7, 'one part')],
      ['Systemic: ONE organ system,', w(4, 7, 'Systemic anatomy')], ['throughout the body', w(4, 7, 'throughout')]], { size: 52, gap: 68 });
  });

  // ===== VO05 the anatomical position [Cinema → Notebook] =====
  F3(K.S[5], c(5, 2), 1, 0, 5);
  K.cine(K.S[5], c(5, 2) - 0.1, () => {
    K.txt(120, 70, 'Why one fixed pose?', { t: K.S[5] + 0.2, size: 80, font: 'k' });
    tx(120, 190, 'patients lie down, sit up, curl up', w(5, 0, 'patients lie'), { size: 58 });
    tx(120, 280, '"above" must not change with the bed', w(5, 0, 'changed with'), { size: 58 });
    K.cineTitle(w(5, 1, 'anatomical position') - 0.3, 'The anatomical [position]', { y: 860 });
  });
  F3(c(5, 2), c(5, 4), 1, 4, 4.4);
  K.cine(c(5, 2), c(5, 3) - 0.1, () => {
    tx(120, 50, 'standing upright', c(5, 2), { size: 62, font: 'k' });
    lab(120, 170, 'head + eyes forward', 1180, 168, w(5, 2, 'Head, eyes'));
    lab(120, 360, 'arms by the sides', 1080, 425, w(5, 2, 'Arms by'));
    lab(120, 540, 'palms forward', 1060, 585, w(5, 2, 'Palms facing'));
    K.circle(1090, 590, 40, 52, w(5, 2, 'Palms facing') + 0.6, { color: WH });
    K.circle(1328, 590, 40, 52, w(5, 2, 'Palms facing') + 0.8, { color: WH, sfx: false });
    lab(120, 880, 'toes forward · feet together', 1140, 1000, w(5, 2, 'Feet close'));
  });
  K.cine(c(5, 3), c(5, 4) - 0.1, () => {
    K.txt(120, 120, 'memory trick', { t: c(5, 3), size: 50, color: YEL, silent: true });
    K.txt(120, 200, 'everything', { t: w(5, 3, 'everything'), size: 120, font: 'k' });
    K.txt(120, 340, '[faces you]', { t: w(5, 3, 'faces you'), size: 120, font: 'k' });
    K.txt(120, 560, 'face · palms · toes', { t: w(5, 3, 'Face, palms'), size: 70 });
    K.circle(1207, 170, 50, 60, w(5, 3, 'Face'), { color: WH });
    K.circle(1090, 590, 40, 52, w(5, 3, 'palms'), { color: WH, sfx: false }); K.circle(1328, 590, 40, 52, w(5, 3, 'palms') + 0.2, { color: WH, sfx: false });
    K.circle(1205, 1000, 110, 34, w(5, 3, 'toes'), { color: WH, sfx: false });
  });
  F3(c(5, 4), c(5, 5), 1, 5, 11);
  K.cine(c(5, 4), c(5, 5) - 0.1, () => {
    tx(120, 70, 'any real position → describe them standing', c(5, 4) + 0.2, { size: 56 });
    K.txt(120, 170, "LEFT + RIGHT = the [patient's]", { t: w(5, 4, 'left and right'), size: 80, font: 'k' });
    K.txt(120, 290, 'never yours', { t: w(5, 4, 'Never yours'), size: 80, font: 'k' });
    lab(120, 950, "floor arrow = patient's RIGHT", 1050, 996, c(5, 4) + 0.3);
  });
  const a5 = F3(c(5, 5), c(5, 6), 1, 11, 20), e5 = c(5, 6) - 1;
  K.cine(c(5, 5), c(5, 6) - 0.1, () => {
    const tS = Math.min(e5 - 1.5, Math.max(w(5, 5, 'supine'), a5(12.8))), tP = Math.min(e5, Math.max(w(5, 5, 'prone'), a5(17.4)));
    K.txt(120, 80, '[SUPINE]', { t: tS, size: 120, font: 'k' });
    tx(120, 240, 'face UP · s-UP-ine', w(5, 5, 'Supine has'), { size: 66 });
    K.txt(120, 770, '[PRONE]', { t: tP, size: 120, font: 'k' });
    tx(120, 930, 'face DOWN', tP + 0.4, { size: 66 });
  });
  card3(c(5, 6), next(5), 1, 4);
  K.page(c(5, 6), next(5), () => {
    K.heading('Anatomical position', c(5, 6));
    examLine(250, c(5, 6) + 0.4);
    stkL(X - 10, 320, 620, 470, c(5, 6) + 0.5, [['standing erect', w(5, 6, 'standing erect')], ['head, eyes, toes forward', w(5, 6, 'head, eyes')],
      ['upper limbs by the sides', w(5, 6, 'upper limbs')], ['palms facing anteriorly', w(5, 6, 'palms facing')], ['lower limbs together', w(5, 6, 'lower limbs')]], { size: 46, gap: 76 });
    const bx = 1620, by = 560, sc = 1.25; K.doodle.body(bx, by, sc, c(5, 6) + 0.3);
    K.circle(bx, by - 230 * sc, 62, 62, w(5, 6, 'head, eyes'));
    K.circle(bx - 124 * sc, by + 50 * sc, 34, 40, w(5, 6, 'palms facing'), { sfx: false }); K.circle(bx + 124 * sc, by + 50 * sc, 34, 40, w(5, 6, 'palms facing') + 0.2, { sfx: false });
    K.circle(bx, by + 258 * sc, 130, 30, w(5, 6, 'toes directed'), { sfx: false });
    K.txt(bx, 930, 'everything faces you', { t: w(5, 6, 'toes directed') + 0.5, size: 50, font: 'k', align: 'center' });
  });

  // ===== VO06 the four planes [Cinema → Notebook] =====
  FL(K.S[6], c(6, 1), 1, { off: 72 });
  K.cine(K.S[6], c(6, 1) - 0.1, () => {
    K.cineTitle(K.S[6] + 0.1, 'Now we [slice]', { part: 'The four planes', y: 160 });
    tx(120, 330, 'every CT + MRI = a stack of slices', w(6, 0, 'stack of slices'), { size: 60 });
    tx(120, 420, 'name the slice, or find nothing in it', w(6, 0, 'Name the slice'), { size: 60 });
  });
  FL(c(6, 1), c(6, 2), 3, { speed: 0.3 });   // loaf stays whole (frames 0-80); the knife meets line 1 at x≈1075
  K.cine(c(6, 1), c(6, 2) - 0.1, () => {
    K.txt(120, 60, 'a loaf of bread', { t: c(6, 1) + 0.2, size: 76, font: 'k' });
    K.txt(640, 84, '(analogy)', { t: w(6, 1, 'analogy'), size: 46, color: YEL });
    [['1  down the middle', 'down the middle', 'M1072 330 L1078 990'], ['2  front from back', 'front away', 'M540 880 L1360 470'], ['3  across, like toast', 'cut across', 'M460 690 L1410 700']]
      .forEach(([s, cue, d], i) => { const t = w(6, 1, cue); K.txt(120, 300 + i * 100, s, { t, size: 60 }); P(d, { t: t + 0.2, dur: 0.6, width: 7, color: WH, dash: '22 14' }); });
  });
  F3(c(6, 2), c(6, 3), 2, 0, 4.5);
  K.cine(c(6, 2), c(6, 3) - 0.1, () => {
    tx(120, 50, 'the body: the same cuts', c(6, 2) + 0.2, { size: 56 });
    big(120, 130, '[MEDIAN] plane', w(6, 2, 'median plane'));
    tx(120, 260, 'vertical · straight down the middle', w(6, 2, 'vertical'), { size: 56 });
    const tm = w(6, 2, 'straight down');
    lab(120, 400, 'nose', 1232, 168, tm + 0.3); lab(120, 500, 'sternum', 1232, 335, tm + 0.7); lab(120, 600, 'umbilicus', 1230, 482, tm + 1.1);
    K.txt(120, 760, '→ equal left + right halves', { t: w(6, 2, 'equal left'), size: 66, font: 'k' });
    lab(120, 960, 'between the feet', 1228, 1005, tm + 1.5);
  });
  F3(c(6, 3), w(6, 3, 'Sagitta is'), 2, 4.5, 8);
  K.cine(c(6, 3), w(6, 3, 'Sagitta is') - 0.1, () => {
    big(120, 120, '[SAGITTAL] plane', w(6, 3, 'sagittal plane'));
    tx(120, 250, 'any vertical plane parallel to the median', c(6, 3) + 0.3, { size: 54 });
    K.txt(120, 420, '[PARASAGITTAL]', { t: w(6, 3, 'parasagittal'), size: 80, font: 'k' });
    lab(120, 330, 'off the midline', 1178, 250, w(6, 3, 'Off the midline') + 0.3);
  });
  F3(w(6, 3, 'Sagitta is'), c(6, 4), 2, 8, 11.8);
  K.cine(w(6, 3, 'Sagitta is'), c(6, 4) - 0.1, () => {
    K.txt(120, 110, 'sagitta = [ARROW]', { t: w(6, 3, 'Sagitta is'), size: 110, font: 'k' });
    tx(120, 560, 'in at the chest, straight out of the back', w(6, 3, 'hitting you'), { size: 56 });
    K.txt(120, 880, 'its path = [sagittal]', { t: w(6, 3, 'Its path'), size: 80, font: 'k' });
  });
  F3(c(6, 4), c(6, 5), 2, 11.8, 18);
  K.cine(c(6, 4), c(6, 5) - 0.1, () => {
    big(120, 110, '[CORONAL] plane', w(6, 4, 'coronal plane'));
    tx(120, 240, 'vertical, turned 90° · front | back', w(6, 4, 'right angles'), { size: 56 });
    K.txt(120, 400, 'corona = [CROWN]', { t: w(6, 4, 'Corona means'), size: 84, font: 'k' });
    lab(120, 560, 'ear to ear', 1195, 150, w(6, 4, 'ear to ear'));
    K.circle(1229, 116, 78, 44, w(6, 4, 'headband'), { color: WH });
    K.txt(120, 880, '= frontal plane', { t: w(6, 4, 'frontal plane'), size: 80, font: 'k' });
  });
  F3(c(6, 5), c(6, 6), 3, 0, 8);
  K.cine(c(6, 5), c(6, 6) - 0.1, () => {
    big(120, 110, '[TRANSVERSE]', w(6, 5, 'transverse plane'));
    tx(120, 240, 'horizontal · top | bottom', w(6, 5, 'horizontal'), { size: 56 });
    lab(120, 470, 'a belt', 1090, 526, w(6, 5, 'Picture a belt'));
    K.circle(1225, 526, 120, 36, w(6, 5, 'Picture a belt') + 0.5, { color: WH });
    K.txt(120, 880, 'on CT = [AXIAL]', { t: w(6, 5, 'axial plane'), size: 84, font: 'k' });
  });
  card3(c(6, 6), c(6, 7), 2, 3);
  K.page(c(6, 6), c(6, 7) - 0.1, () => {
    K.heading('Arrow · Crown · Belt', c(6, 6));
    [[X + 10, '[A]RROW', 'sagittal', 'left | right', 'Arrow is', 'Arrow', D.arrowD], [X + 365, '[C]ROWN', 'coronal', 'front | back', 'Crown is', 'Crown', D.crownD],
      [X + 720, '[B]ELT', 'transverse', 'top | bottom', 'Belt is', 'Belt', D.beltD]].forEach(([x, Wd, pl, sp, cue2, cue1, dd]) => { const t1 = w(6, 6, cue1), t2 = w(6, 6, cue2);
      dd(x, 260, 300, 190, t1); K.txt(x, 480, Wd, { t: t1 + 0.2, size: 80, font: 'k' });
      K.txt(x, 600, pl, { t: t2, size: 60 }); K.txt(x, 680, sp, { t: t2 + 0.4, size: 52, color: SOFT }); });
    K.txt(X, 860, 'coronal = frontal · transverse = axial (CT)', { t: w(6, 6, 'Belt is') + 1.5, size: 48, color: SOFT });
  });
  const a6 = F3(c(6, 7), c(6, 8), 3, 8.5, 16);
  K.cine(c(6, 7), c(6, 8) - 0.1, () => {
    tx(120, 50, 'use it: the scanner from the hook', c(6, 7) + 0.2, { size: 54 });
    big(120, 130, '[AXIAL] slices', w(6, 7, 'axial slices'));
    const tv = Math.min(c(6, 8) - 3, Math.max(a6(12.8), w(6, 7, 'axial slices') + 0.8));
    lab(120, 420, "R = patient's right", 830, 540, tv);
    tx(120, 560, 'seen from the feet', tv + 0.5, { size: 54 });
    K.txt(1229, 170, 'anterior', { t: tv + 0.8, size: 50, align: 'center' });
    tx(120, 870, '→ rebuilt into sagittal + coronal views', w(6, 7, 'rebuilds'), { size: 54 });
    tx(120, 960, 'median sagittal: the spine top to bottom', w(6, 7, 'median sagittal'), { size: 54 });
  });
  K.tipPage(c(6, 8), next(6), { title: 'IN YOUR EXAM', h: 560, lines: [
    ['a plane divides the body into…', c(6, 8) + 0.3, { size: 50, color: SOFT }], ['sagittal → right | left', w(6, 8, 'sagittal plane'), { y: 100 }],
    ['coronal → anterior | posterior', w(6, 8, 'coronal plane'), { y: 200 }], ['transverse → superior | inferior', w(6, 8, 'transverse plane'), { y: 300 }]] });

  // ===== VO07 exam trap 1: palms forward [Notebook] =====
  card3(K.S[7], w(7, 1, 'side by side') - 0.3, 7, 3.6);
  card3(w(7, 1, 'side by side') - 0.3, next(7), 7, 4.2, { speed: 0.4 });
  K.trap({ t0: K.S[7], t1: next(7), wrong: ['palms against the thighs', '(soldier at attention)'], wrongT: w(7, 0, 'soldier'), rightT: c(7, 1),
    right: ['PALMS FORWARD', '→ thumb lateral · radius ‖ ulna'], why: [['palms back → thumb points in → forearm words flip', c(7, 2)]] });
  K.page(K.S[7], next(7), () => { K.doodle.body(1690, 330, 0.48, w(7, 0, 'soldier') + 0.3);
    P('M1610 190 L1770 450 M1770 190 L1610 450', { t: c(7, 1) - 0.4, dur: 0.4, width: 9, color: RED }); });

  // ===== VO08 checkpoint 1 =====
  card3(K.S[8], next(8), 2, 14.5);
  K.mcq({ v: 8, t0: K.S[8], t1: next(8), title: 'Checkpoint 1', q: ['An MRI slice divides the body', 'into front and back. Which plane?'], qT: c(8, 1),
    opts: [['A', 'median'], ['B', 'sagittal'], ['C', 'coronal'], ['D', 'transverse']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(8, 1, s)), answer: 2,
    why: [['crown, ear to ear → front | back', w(8, 3, 'The crown')], ['median + sagittal: left | right · transverse: top | bottom', w(8, 3, 'Median and')]] });
  K.page(K.S[8], next(8), () => K.txt(X, 975, 'Arrow · [Crown] · Belt', { t: w(8, 3, 'Arrow, Crown'), size: 66, font: 'k' }));

  // ===== VO09 recall round 1 =====
  round(9, 1, [pol3(1, 4), pol3(3, 4), pol3(1, 14), pol3(2, 3), polD(D.microscope)],
    [['anatomical\nposition', 'One,'], ['transverse', 'Two,', '= axial · belt'], ['supine', 'Three,', 'face UP'], ['median\nplane', 'Four,'], ['microscopic', 'Five,', '= histology']]);

  // ===== VO10 Part 2: six pairs [Notebook] =====
  card3(K.S[10], c(10, 1), 1, 4); card3(c(10, 1), c(10, 2), 1, 18.5); card3(c(10, 2), next(10), 1, 4);
  K.partTitle(K.S[10], c(10, 3) - 0.1, 2, 'Where things are', 'terms of relationship', w(10, 0, 'terms of relationship'));
  K.page(K.S[10], c(10, 3) - 0.1, () => {
    tx(X, 720, '"behind the artery": behind for whom?', w(10, 1, 'means nothing'), { size: 56 });
    tx(X, 810, 'words that only refer to the anatomical position', w(10, 2, 'only refer'), { size: 48, color: SOFT });
    K.txt(X, 900, '[6 pairs]', { t: w(10, 2, 'Six pairs'), size: 76, font: 'k' });
  });
  K.page(c(10, 3), next(10), () => {
    K.heading('Six pairs', c(10, 3));
    const M = ['Silly', 'Ants', 'March', 'Past', 'Sleeping', 'Insects'];
    K.mnemonic(X, 240, M, M.map(s => w(10, 3, s)), { size: 78, wrap: 1840 });
    [['[S]uperior', 'inferior', 'Superior'], ['[A]nterior', 'posterior', 'Anterior'], ['[M]edial', 'lateral', 'Medial'], ['[P]roximal', 'distal', 'Proximal'],
      ['[S]uperficial', 'deep', 'Superficial'], ['[I]psilateral', 'contralateral', 'Ipsilateral']].forEach(([a, b, cue], i) => { const y = 480 + i * 86, t = w(10, 3, cue);
      K.txt(X, y, a, { t, size: 58, font: 'k' }); K.txt(X + 420, y + 4, '↔  ' + b, { t: t + 0.3, size: 56 }); });
  });

  // ===== VO11 up, front, middle [Notebook] =====
  card3(K.S[11], c(11, 2), 1, 4);
  K.page(c(11, 0), c(11, 2) - 0.1, () => {
    big(X, 90, '[SUPERIOR]', w(11, 0, 'Superior'));
    tx(X, 210, 'toward the head', w(11, 0, 'toward the head'));
    tx(X, 290, '= cranial (skull)', w(11, 1, 'cranial'), { size: 50, color: SOFT });
    big(X, 450, '[INFERIOR]', w(11, 0, 'Inferior'));
    tx(X, 570, 'toward the feet', w(11, 0, 'toward the feet'));
    tx(X, 650, '= caudal (cauda = tail)', w(11, 1, 'caudal'), { size: 50, color: SOFT });
    P(`M${X + 470} 690 C ${X + 520} 700, ${X + 540} 650, ${X + 510} 640 C ${X + 480} 630, ${X + 490} 680, ${X + 530} 676`, { t: w(11, 1, 'the tail'), dur: 0.5, width: 5 });
    tx(X, 850, 'heart is superior to the diaphragm', w(11, 0, 'The heart'));
    const bx = 1600, by = 560, sc = 1.3; K.doodle.body(bx, by, sc, c(11, 0) + 0.2);
    K.arrow(1815, 560, 1815, 200, w(11, 0, 'Superior'), { bend: 0, width: 8 }); K.arrow(1815, 560, 1815, 915, w(11, 0, 'Inferior'), { bend: 0, width: 8, sfx: false });
    P(`M${bx + 14} 392 C ${bx - 20} 362, ${bx - 26} 400, ${bx + 10} 420 C ${bx + 44} 400, ${bx + 44} 362, ${bx + 14} 392 Z`, { t: w(11, 0, 'The heart'), width: 4, color: RED, fill: '#F0A39A', instantFill: true });
    P(`M${bx - 80} 455 Q ${bx} 405 ${bx + 80} 455`, { t: w(11, 0, 'diaphragm'), width: 5, color: SOFT });
  });
  card3(c(11, 2), c(11, 3), 2, 10.6);
  K.page(c(11, 2), c(11, 3) - 0.1, () => {
    big(X, 90, '[ANTERIOR]', w(11, 2, 'Anterior'));
    tx(X, 210, 'toward the front', w(11, 2, 'toward the front'));
    tx(X, 290, '= ventral (venter = belly)', w(11, 2, 'ventral'), { size: 50, color: SOFT });
    big(X, 450, '[POSTERIOR]', w(11, 2, 'Posterior'));
    tx(X, 570, 'toward the back', w(11, 2, 'toward the back'));
    tx(X, 650, '= dorsal (dorsum = back)', w(11, 2, 'dorsal'), { size: 50, color: SOFT });
    tx(X, 850, 'sternum is anterior to the heart', w(11, 2, 'sternum is'));
    const px = 1610, t0 = c(11, 2) + 0.2;
    P(ring(px, 250, 56), { t: t0, width: 6 });
    P(`M${px + 22} 304 C ${px + 32} 330, ${px + 76} 350, ${px + 80} 410 C ${px + 86} 470, ${px + 70} 520, ${px + 86} 580 C ${px + 96} 630, ${px + 70} 680, ${px + 60} 720 L ${px + 56} 960`, { t: t0 + 0.3, dur: 0.8, width: 6 });
    P(`M${px - 24} 304 C ${px - 44} 360, ${px - 60} 420, ${px - 50} 500 C ${px - 42} 560, ${px - 62} 620, ${px - 45} 700 L ${px - 30} 960 L ${px + 92} 962`, { t: t0 + 0.4, dur: 0.8, width: 6 });
    P(`M${px + 80} 395 L${px + 84} 470`, { t: w(11, 2, 'sternum is'), width: 16, color: YEL, hl: true });
    P(`M${px + 30} 470 C ${px} 440, ${px - 6} 480, ${px + 26} 500 C ${px + 56} 480, ${px + 56} 440, ${px + 30} 470 Z`, { t: w(11, 2, 'the heart') + 0.2, width: 4, color: RED, fill: '#F0A39A', instantFill: true });
    K.arrow(px + 10, 560, px + 200, 560, w(11, 2, 'Anterior'), { bend: 0, width: 7 }); K.arrow(px + 10, 560, px - 190, 560, w(11, 2, 'Posterior'), { bend: 0, width: 7, sfx: false });
    K.txt(px + 175, 590, 'A', { t: w(11, 2, 'Anterior') + 0.3, size: 56, font: 'k' }); K.txt(px - 200, 590, 'P', { t: w(11, 2, 'Posterior') + 0.3, size: 56, font: 'k' });
  });
  card3(c(11, 3), next(11), 1, 4);
  K.page(c(11, 3), next(11), () => {
    big(X, 90, '[MEDIAL]', w(11, 3, 'Medial'));
    tx(X, 210, 'nearer the midline', w(11, 3, 'nearer the midline'));
    big(X, 320, '[LATERAL]', w(11, 3, 'Lateral'));
    tx(X, 440, 'farther out · latus = side', w(11, 3, 'Latus'));
    tx(X, 580, 'nose: medial to the eyes', w(11, 4, 'nose is'));
    K.txt(X, 680, 'little finger = MEDIAL', { t: w(11, 4, 'little finger'), size: 56, font: 'k' });
    K.txt(X, 770, 'thumb = LATERAL', { t: w(11, 4, 'The thumb'), size: 56, font: 'k' });
    K.txt(X, 900, "that's why the [palms] matter", { t: w(11, 4, 'palms matter'), size: 58, font: 'k' });
    const bx = 1620, by = 580, sc = 1.3, hy = by - 230 * sc; K.doodle.body(bx, by, sc, c(11, 3) + 0.2);
    P(`M${bx} 170 L${bx + 2} 960`, { t: w(11, 3, 'midline'), width: 4, color: SOFT, dash: '14 14' });
    [[bx - 18, hy - 8], [bx + 18, hy - 8]].forEach(([u, v]) => P(ring(u, v, 5), { t: w(11, 4, 'nose is'), width: 5, fill: INK, instantFill: true }));
    P(`M${bx} ${hy} L${bx - 4} ${hy + 18} L${bx + 4} ${hy + 18}`, { t: w(11, 4, 'nose is'), width: 4 });
    K.circle(bx, hy + 10, 16, 16, w(11, 4, 'nose is') + 0.3);
    K.arrow(bx - 70, 470, bx - 14, 470, w(11, 3, 'nearer'), { bend: 0, width: 6, head: 16, sfx: false });
    K.arrow(bx - 70, 470, bx - 160, 470, w(11, 3, 'farther from'), { bend: 0, width: 6, head: 16, sfx: false });
    K.circle(bx - 140 * sc, by + 52 * sc, 20, 26, w(11, 4, 'The thumb'));
    K.txt(bx - 140 * sc, 700, 'thumb', { t: w(11, 4, 'The thumb') + 0.2, size: 40, align: 'center' });
  });

  // ===== VO12 root, surface, side [Notebook → Case file → Notebook] =====
  card3(K.S[12], c(12, 3), 1, 4);
  K.page(c(12, 0), c(12, 3) - 0.1, () => {
    K.txt(X, 60, '[PROXIMAL]', { t: w(12, 0, 'Proximal'), size: 70, font: 'k' });
    tx(X, 150, 'near the root (proximity)', w(12, 0, 'like proximity'), { size: 44, color: SOFT });
    K.txt(X + 440, 60, '[DISTAL]', { t: w(12, 0, 'Distal'), size: 70, font: 'k' });
    tx(X + 440, 150, 'farther (distance)', w(12, 0, 'like distance'), { size: 44, color: SOFT });
    const ta = c(12, 0) + 0.3;
    P(`M${X + 40} 250 L${X + 420} 268 L${X + 790} 258`, { t: ta, dur: 0.7, width: 26, color: TAN });
    P(`M${X + 790} 258 L${X + 880} 256`, { t: ta + 0.5, dur: 0.2, width: 34, color: TAN });
    P(ring(X + 40, 250, 16), { t: ta + 0.2, width: 4, fill: INK, instantFill: true });
    tx(X + 10, 278, 'root', ta + 0.3, { size: 40, color: SOFT });
    K.circle(X + 420, 268, 34, 34, w(12, 0, 'The elbow')); K.circle(X + 790, 258, 30, 30, w(12, 0, 'the wrist'), { sfx: false });
    K.arrow(X + 450, 320, X + 150, 320, w(12, 0, 'nearer the root'), { bend: 0, width: 5, sfx: false });
    K.arrow(X + 450, 320, X + 860, 320, w(12, 0, 'farther away'), { bend: 0, width: 5, sfx: false });
    tx(X + 180, 340, 'elbow is proximal to the wrist', w(12, 0, 'The elbow'), { size: 46 });
    K.txt(X, 450, '[SUPERFICIAL]', { t: w(12, 1, 'Superficial'), size: 64, font: 'k' });
    tx(X + 410, 462, 'nearer the surface', w(12, 1, 'nearer the surface'), { size: 46 });
    K.txt(X, 540, '[DEEP]', { t: w(12, 1, 'Deep'), size: 64, font: 'k' });
    tx(X + 410, 552, 'farther in', w(12, 1, 'farther in'), { size: 46 });
    tx(X, 640, 'skin superficial to muscle · bone deep', w(12, 1, 'Skin is'), { size: 44, color: SOFT });
    const wx = X + 790, tw = w(12, 1, 'Superficial');
    [[440, 480, '#F3C9A8', 'skin'], [480, 600, '#E8A598', 'muscle'], [600, 700, '#F3E8CF', 'bone']].forEach(([y0, y1, col, s], i) => {
      P(`M${wx} ${y0} L${wx + 250} ${y0} L${wx + 250} ${y1} L${wx} ${y1} Z`, { t: tw + i * 0.25, width: 3, fill: col, instantFill: true });
      K.txt(wx + 14, y0 + (y1 - y0) / 2 - 22, s, { t: tw + i * 0.25 + 0.1, size: 38, silent: true }); });
    K.arrow(wx + 215, 450, wx + 215, 690, w(12, 1, 'Deep'), { bend: 0, width: 6 });
    K.txt(X, 750, '[IPSILATERAL]', { t: w(12, 2, 'Ipsilateral'), size: 62, font: 'k' });
    tx(X + 430, 762, 'same side (ipsi = same)', w(12, 2, 'Ipsi, same'), { size: 46 });
    K.txt(X, 850, '[CONTRALATERAL]', { t: w(12, 2, 'Contralateral'), size: 62, font: 'k' });
    tx(X + 500, 862, 'opposite (contra = against)', w(12, 2, 'Contra, against'), { size: 44 });
  });
  K.casePage(c(12, 3), c(12, 4) - 0.1, () => {
    const t0 = c(12, 3);
    K.caseCard(120, 110, 820, 520, { title: 'If you damage this', t: t0 + 0.2, lines: [['stroke: LEFT side of the brain', w(12, 3, 'A stroke')],
      ['→ weak RIGHT arm + leg', w(12, 3, 'weakens')], ['= CONTRALATERAL', w(12, 3, 'contralateral'), { color: RED, font: 'k' }],
      ['motor pathway crosses over', w(12, 3, 'crosses over')], ['in the lower brainstem', w(12, 3, 'lower brainstem')]] });
    const cx = 1300, cy = 320, r = 150;
    K.txt(cx - 150, 110, "pt's R", { t: t0 + 0.6, size: 42, color: SOFT, align: 'center' }); K.txt(cx + 150, 110, "pt's L", { t: t0 + 0.6, size: 42, color: SOFT, align: 'center' });
    P(`M${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`, { t: w(12, 3, 'left side of'), width: 3, color: RED, fill: '#F2B3AA', instantFill: true });
    P(ring(cx, cy, r), { t: t0 + 0.4, dur: 0.6, width: 6 });
    P(`M${cx} ${cy - r} L${cx} ${cy + r * 0.8}`, { t: t0 + 0.7, width: 3, color: SOFT });
    P(`M${cx - 22} ${cy + 130} L${cx - 22} ${cy + 230} M${cx + 22} ${cy + 130} L${cx + 22} ${cy + 230}`, { t: t0 + 0.8, width: 5 });
    P(`M${cx + 70} ${cy - 30} L${cx + 14} ${cy + 160} L${cx - 14} ${cy + 210} L${cx - 14} ${cy + 280} L${1660 - 88} ${640}`, { t: w(12, 3, 'crosses over'), dur: 1.0, width: 7, color: RED });
    K.circle(cx, cy + 185, 34, 30, w(12, 3, 'lower brainstem'));
    tx(cx + 60, cy + 200, 'crosses here', w(12, 3, 'lower brainstem') + 0.2, { size: 44 });
    const { bx, by, sc } = { bx: 1660, by: 760, sc: 0.85 }; K.doodle.body(bx, by, sc, t0 + 0.6);
    P(`M${bx - 100 * sc} ${by - 140 * sc} L${bx - 124 * sc} ${by + 35 * sc}`, { t: w(12, 3, 'right arm'), width: 24, color: '#E58C82', hl: true });
    P(`M${bx - 48 * sc} ${by + 90 * sc} L${bx - 80 * sc} ${by + 245 * sc}`, { t: w(12, 3, 'and leg'), width: 24, color: '#E58C82', hl: true });
    tx(120, 720, 'ipsilateral = same side · contralateral = opposite', w(12, 3, 'contralateral') + 0.8, { size: 50 });
  });
  card3(c(12, 4), c(12, 6), 1, 4);
  K.page(c(12, 4), c(12, 6) - 0.1, () => {
    K.txt(X, 50, 'Three surface words', { t: c(12, 4), size: 62, font: 'k' });
    [[X, 'hand', {}, 'PALMAR', 'palm', 'Palmar'], [X + 265, 'hand', { dorsum: true }, 'DORSUM', 'back of hand', 'back of the hand'],
      [X + 530, 'foot', { sole: true }, 'PLANTAR', 'planta = sole', 'Plantar'], [X + 795, 'foot', {}, 'DORSUM', 'top of foot', 'top of the foot']]
      .forEach(([x, kind, o, nm, sub, cue]) => { const t = w(12, 4, cue); D[kind](x, 150, 240, 250, t, o);
        K.txt(x + 120, 420, nm, { t: t + 0.3, size: 54, font: 'k', align: 'center' }); K.txt(x + 120, 490, sub, { t: t + 0.6, size: 40, color: SOFT, align: 'center' }); });
    // dog: the top of its paw faces the same way as its back
    const cx = X + 330, cy = 800, td = c(12, 5);
    P(`M${cx - 170} ${cy - 10} C ${cx - 170} ${cy - 80}, ${cx + 150} ${cy - 90}, ${cx + 170} ${cy - 20} C ${cx + 180} ${cy + 40}, ${cx - 160} ${cy + 60}, ${cx - 170} ${cy - 10} Z`, { t: td, dur: 0.6, width: 6, fill: TAN, instantFill: true });
    [[-130, -135], [-90, -85], [100, 95], [140, 145]].forEach(([a, b], i) => { P(`M${cx + a} ${cy + 25} L${cx + b} ${cy + 125}`, { t: td + 0.3 + i * 0.08, width: 16, color: '#C9AB84' });
      P(ring(cx + b + 10, cy + 132, 20, 9), { t: td + 0.5 + i * 0.08, dur: 0.2, width: 4, fill: TAN, instantFill: true }); });
    P(ring(cx + 215, cy - 80, 52, 46), { t: td + 0.3, width: 6, fill: TAN, instantFill: true });
    P(`M${cx + 258} ${cy - 98} L${cx + 300} ${cy - 82} L${cx + 262} ${cy - 60} M${cx + 190} ${cy - 118} L${cx + 176} ${cy - 162} L${cx + 216} ${cy - 124}`, { t: td + 0.5, width: 5 });
    P(`M${cx - 170} ${cy - 30} C ${cx - 230} ${cy - 60}, ${cx - 220} ${cy - 120}, ${cx - 190} ${cy - 140}`, { t: td + 0.6, width: 6 });
    K.arrow(cx - 20, cy - 80, cx - 20, cy - 190, w(12, 5, 'top of its paw') - 0.4, { bend: 0, width: 7, color: RED });
    K.arrow(cx + 195, cy + 120, cx + 195, cy + 20, w(12, 5, 'top of its paw'), { bend: 0, width: 7, color: RED, sfx: false });
    tx(cx + 10, cy - 225, 'its back', w(12, 5, 'top of its paw') - 0.2, { size: 44 });
    tx(cx + 230, cy + 10, 'top of the paw', w(12, 5, 'top of its paw') + 0.3, { size: 44 });
    tx(X + 640, 600, '(memory hook)', td + 0.3, { size: 42, color: SOFT });
    tx(X + 560, 890, 'same way as its back', w(12, 5, 'same way'), { size: 50, font: 'k' });
    tx(X + 560, 965, '→ dorsum of the foot', w(12, 5, 'same way') + 0.6, { size: 50, font: 'k' });
  });
  K.tipPage(c(12, 6), next(12), { title: 'IN YOUR EXAM', h: 520, lines: [['proximal + distal =', c(12, 6) + 0.3], ['position relative to', w(12, 6, 'positions relative')],
    ['the attachment of a limb', w(12, 6, 'attachment')], ['or the origin of a structure', w(12, 6, 'origin')]] });

  // ===== VO13 exam trap 2: proximal is for limbs [Notebook] =====
  card3(K.S[13], next(13), 1, 4);
  K.trap({ t0: K.S[13], t1: next(13), wrong: '"Head is PROXIMAL to the chest"', wrongT: w(13, 0, 'The head is'), rightT: c(13, 1),
    right: ['head + trunk → superior / inferior', 'limbs, vessels, nerves, gut', '→ proximal / distal'],
    why: [['head is SUPERIOR to the chest', w(13, 2, 'The head is superior')], ['knee is PROXIMAL to the ankle', w(13, 2, 'The knee')]] });
  K.page(K.S[13], next(13), () => { const t = w(13, 1, 'arteries');
    P('M1560 880 L1640 940 L1680 1030 M1640 940 L1760 960 M1760 960 L1830 930 M1760 960 L1820 1030', { t, dur: 0.8, width: 8, color: RED });
    P(ring(1560, 880, 9), { t, dur: 0.1, width: 4, fill: RED, instantFill: true });
    K.txt(1430, 820, 'proximal', { t: t + 0.5, size: 42 }); K.txt(1700, 1020, 'distal', { t: t + 0.8, size: 42 }); });

  // ===== VO14 checkpoint 2 =====
  card3(K.S[14], next(14), 7, 7);
  K.mcq({ v: 14, t0: K.S[14], t1: next(14), title: 'Checkpoint 2', q: ['Anatomical position: radius vs ulna,', 'and wrist vs elbow?'], qT: c(14, 1),
    opts: [['A', 'lateral, and distal'], ['B', 'medial, and distal'], ['C', 'lateral, and proximal'], ['D', 'medial, and proximal']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(14, 1, s)), answer: 0,
    why: [['palms forward → radius = thumb side = lateral', w(14, 3, 'radius sits')], ['wrist: farther from the shoulder = distal', w(14, 3, 'The wrist')]] });

  // ===== VO15 recall round 2 =====
  round(15, 2, [polD(D.medial), polD((x, y, wd, h, t) => D.foot(x, y, wd, h, t, { sole: true })), polD(D.contra), polD((x, y, wd, h, t) => D.hand(x, y, wd, h, t, { dorsum: true })), pol3(2, 14.5)],
    [['medial', 'One,', 'toward the midline'], ['plantar', 'Two,', 'sole'], ['contra-\nlateral', 'Three,'], ['dorsum\nof the hand', 'Four,'], ['coronal', 'five,', '= crown']]);

  // ===== VO16 Part 3: nine movements [Cinema → Notebook] =====
  FL(K.S[16], c(16, 2), 2, { speed: 0.4 });   // arms rise to a T by ~710 s, crouch ~712-715.6 s
  K.cine(K.S[16], c(16, 2) - 0.1, () => {
    K.cineTitle(K.S[16] + 0.1, '[Movement]', { part: 'Part 3', y: 160 });
    tx(120, 330, 'nerve injured → the exam names', w(16, 1, 'nerve is injured'), { size: 58 });
    tx(120, 410, 'the movement that is lost', w(16, 1, 'movement'), { size: 58 });
    const ta = w(16, 1, 'Why');
    K.arrow(1110, 720, 1370, 410, ta + 0.5, { bend: -0.35, color: WH, width: 6 });               // right arm rising (abduction)
    K.arrow(860, 640, 640, 482, ta + 2, { bend: 0.35, color: WH, width: 6, sfx: false });          // left arm
    K.arrow(770, 720, 800, 940, ta + 3.5, { bend: -0.35, color: WH, width: 6, sfx: false });        // knees bend (crouch)
  });
  card3(c(16, 2), next(16), 4, 0.5, { speed: 0.4 });
  K.page(c(16, 2), next(16), () => {
    K.heading('9 movements · 9 words', c(16, 2));
    const R1 = ['Fold', 'Fly', 'Twist', 'Cone'], R2 = ['Flip', 'Tilt', 'Point', 'Slide', 'Shrug'];
    K.mnemonic(X, 260, R1, R1.map(s => w(16, 2, s)), { size: 84, wrap: 1840 });
    K.txt(X, 390, 'many joints', { t: c(16, 3), size: 50, color: SOFT });
    K.mnemonic(X, 520, R2, R2.map(s => w(16, 2, s)), { size: 76, wrap: 1840 });
    K.txt(X, 650, 'special places:', { t: w(16, 3, 'last five'), size: 50, color: SOFT });
    K.txt(X, 730, 'forearm · foot · shoulder blade · jaw', { t: w(16, 3, 'The forearm'), size: 58, font: 'k' });
  });

  // ===== VO17 Fold and Fly [Cinema → Notebook] =====
  const tE = w(17, 0, 'Bend your elbow');
  F3(K.S[17], tE, 4, 0, 6);
  K.cine(K.S[17], tE - 0.1, () => {
    K.txt(120, 50, '[FOLD]', { t: K.S[17] + 0.1, size: 110, font: 'k' });
    big(120, 260, 'FLEXION', w(17, 0, 'Flexion bends'), { size: 84 });
    tx(120, 370, 'bends · the angle gets smaller', w(17, 0, 'angle smaller'), { size: 56 });
    big(120, 520, 'EXTENSION', w(17, 0, 'Extension'), { size: 84 });
    lab(120, 630, 'straightens', 1030, 750, w(17, 0, 'straightens'), { size: 56 });
  });
  F3(tE, c(17, 2), 4, 6, 10.5);
  K.cine(tE, c(17, 2) - 0.1, () => {
    K.txt(120, 50, '[FOLD]', { t: tE, size: 110, font: 'k', ...solid });
    big(120, 260, 'elbow flexion', tE + 0.2, { size: 84 });
    K.txt(120, 800, 'flex + extend → [SAGITTAL]', { t: c(17, 1), size: 70, font: 'k' });
    tx(120, 910, '(the arrow plane)', w(17, 1, 'arrow plane'), { size: 56 });
  });
  F3(c(17, 2), c(17, 5), 4, 10.5, 16.5);
  K.cine(c(17, 2), c(17, 5) - 0.1, () => {
    K.txt(120, 50, '[FLY]', { t: c(17, 2), size: 110, font: 'k' });
    big(120, 230, 'ABDUCTION', w(17, 2, 'Abduction moves'), { size: 80 });
    tx(120, 330, 'away from the midline', w(17, 2, 'away from'), { size: 54 });
    big(120, 420, 'ADDUCTION', w(17, 2, 'Adduction brings'), { size: 80 });
    tx(120, 520, 'brings it back', w(17, 2, 'brings it back'), { size: 54 });
    K.txt(120, 630, 'AB = take [AWAY]', { t: w(17, 3, 'To abduct'), size: 66, font: 'k' });
    K.txt(120, 720, 'ADD = [add] it back', { t: w(17, 3, 'Adduction adds'), size: 66, font: 'k' });
    K.txt(120, 860, 'ab / adduct → [CORONAL]', { t: c(17, 4), size: 66, font: 'k' });
    tx(120, 960, '(the crown plane)', w(17, 4, 'crown plane'), { size: 54 });
  });
  card3(c(17, 5), next(17), 4, 16.5, { speed: 0.5 });
  K.page(c(17, 5), next(17), () => {
    K.heading('One detail: fingers + toes', c(17, 5));
    const hx = X + 250, ty = c(17, 5) + 0.3, tS = w(17, 5, 'Spreading');
    P(`M${hx - 120} 600 C ${hx - 130} 470, ${hx + 130} 470, ${hx + 120} 600 C ${hx + 120} 700, ${hx - 120} 720, ${hx - 120} 600 Z`, { t: ty, dur: 0.5, width: 5, fill: TAN, instantFill: true });
    [[hx, 500, hx, 280], [hx - 70, 510, hx - 140, 300], [hx + 70, 510, hx + 140, 300], [hx + 115, 545, hx + 220, 390], [hx - 115, 600, hx - 220, 500]]
      .forEach(([a, b, c2, d], i) => P(`M${a} ${b} L${c2} ${d}`, { t: ty + 0.3 + i * 0.1, width: 46, color: TAN }));
    P(`M${hx} 250 L${hx} 740`, { t: w(17, 5, 'middle finger'), width: 6, color: '#C9952A', dash: '16 12' });
    K.arrow(hx - 120, 330, hx - 200, 330, tS, { bend: 0, width: 6, head: 18 });
    K.arrow(hx + 120, 330, hx + 200, 330, tS + 0.2, { bend: 0, width: 6, head: 18, sfx: false });
    K.arrow(hx + 210, 440, hx + 280, 410, tS + 0.4, { bend: 0, width: 6, head: 18, sfx: false });
    const fx = X + 800, fy = 560, tT = w(17, 5, 'second toe');
    P(`M${fx - 90} ${fy - 110} C ${fx - 110} ${fy}, ${fx - 100} ${fy + 150}, ${fx - 40} ${fy + 200} C ${fx + 20} ${fy + 230}, ${fx + 80} ${fy + 180}, ${fx + 80} ${fy + 100} C ${fx + 85} ${fy}, ${fx + 100} ${fy - 60}, ${fx + 90} ${fy - 110} Z`, { t: tT - 0.6, dur: 0.5, width: 5, fill: TAN, instantFill: true });
    [[-70, -160, 30], [-12, -178, 22], [34, -170, 20], [70, -150, 18], [100, -122, 16]].forEach(([a, b, r], i) => P(ring(fx + a, fy + b, r), { t: tT - 0.3 + i * 0.06, dur: 0.2, width: 5, fill: TAN, instantFill: true }));
    P(`M${fx - 12} ${fy - 230} L${fx - 12} ${fy + 240}`, { t: tT, width: 6, color: '#C9952A', dash: '16 12' });
    K.arrow(fx - 104, fy - 190, fx - 160, fy - 210, tT + 0.3, { bend: 0, width: 6, head: 16, sfx: false });
    K.arrow(fx + 92, fy - 175, fx + 150, fy - 190, tT + 0.4, { bend: 0, width: 6, head: 16, sfx: false });
    tx(X, 790, 'middle finger = the midline', w(17, 5, 'middle finger'), { size: 52 });
    K.txt(X, 870, 'spread = [ABDUCTION]', { t: tS, size: 62, font: 'k' });
    tx(X + 600, 830, '2nd toe = the midline', tT, { size: 52 });
  });

  // ===== VO18 Twist and Cone [Cinema → Notebook] =====
  F3(K.S[18], c(18, 1), 4, 21.5, 26.8);
  K.cine(K.S[18], c(18, 1) - 0.1, () => {
    K.txt(120, 50, '[TWIST]', { t: K.S[18] + 0.1, size: 110, font: 'k' });
    big(120, 240, 'ROTATION', w(18, 0, 'Rotation turns'), { size: 80 });
    tx(120, 340, 'turns around its own long axis', w(18, 0, 'long axis'), { size: 54 });
    K.circle(1325, 250, 34, 100, w(18, 0, 'long axis') + 0.3, { color: WH });
    big(120, 480, 'MEDIAL rotation', w(18, 0, 'Medial rotation'), { size: 70 });
    tx(120, 570, 'front of the limb → toward the midline', w(18, 0, 'toward the midline'), { size: 50 });
    big(120, 680, 'LATERAL rotation', w(18, 0, 'Lateral rotation'), { size: 70 });
    tx(120, 770, 'front of the limb → away', w(18, 0, 'turns it away'), { size: 50 });
  });
  const s1 = w(18, 1, 'Swing your hand'), s2 = w(18, 1, 'Swing it out');
  F3(c(18, 1), s1, 4, 21.5, 22.4); F3(s1, s2, 4, 22.6, 24.5); F3(s2, c(18, 3), 4, 24.7, 28);
  K.cine(c(18, 1), c(18, 3) - 0.1, () => {
    K.txt(120, 50, '[TWIST]', { t: c(18, 1), size: 110, font: 'k', ...solid });
    tx(120, 240, 'elbow bent to 90°', w(18, 1, 'ninety degrees'), { size: 60, font: 'k' });
    big(120, 360, 'hand across the belly', s1 + 0.4, { size: 66 });
    K.txt(120, 460, '= [MEDIAL] rotation', { t: w(18, 1, 'medial rotation'), size: 66, font: 'k' });
    big(120, 590, 'swing it out', s2 + 0.2, { size: 66 });
    K.txt(120, 690, '= [LATERAL] rotation', { t: w(18, 1, 'Lateral rotation'), size: 66, font: 'k' });
    K.txt(120, 860, 'rotation → [TRANSVERSE]', { t: c(18, 2), size: 66, font: 'k' });
    tx(120, 960, '(the belt plane)', w(18, 2, 'belt plane'), { size: 54 });
  });
  F3(c(18, 3), c(18, 4), 5, 0, 6);
  K.cine(c(18, 3), c(18, 4) - 0.1, () => {
    K.txt(120, 50, '[CONE]', { t: c(18, 3), size: 110, font: 'k' });
    big(120, 240, 'CIRCUMDUCTION', w(18, 3, 'Circumduction'), { size: 76 });
    tx(120, 360, 'flex → abduct → extend → adduct', w(18, 3, 'Flexion, abduction'), { size: 54 });
    tx(120, 460, 'hand draws a circle', w(18, 3, 'draws a circle'), { size: 54 });
    tx(120, 540, 'the limb traces a cone', w(18, 3, 'traces a cone'), { size: 54 });
    tx(120, 900, 'best: shoulder + hip', w(18, 3, 'shoulder and hip'), { size: 60, font: 'k' });
  });
  card3(c(18, 4), next(18), 5, 2, { speed: 0.3 });
  K.page(c(18, 4), next(18), () => {
    K.heading('The planes come back', c(18, 4));
    [[X + 10, 'FOLD', 'flex / extend', 'ARROW', 'sagittal', 'Fold in'], [X + 365, 'FLY', 'abduct / adduct', 'CROWN', 'coronal', 'Fly in'], [X + 720, 'TWIST', 'rotate', 'BELT', 'transverse', 'Twist in']]
      .forEach(([x, m, sub, pl, nm, cue]) => { const t = w(18, 4, cue);
        K.txt(x, 230, m, { t, size: 76, font: 'k' }); K.txt(x, 330, sub, { t: t + 0.2, size: 44, color: SOFT });
        K.arrow(x + 70, 395, x + 70, 465, t + 0.4, { bend: 0, width: 6, sfx: false });
        K.txt(x, 480, `[${pl}]`, { t: t + 0.6, size: 70, font: 'k' }); K.txt(x, 580, nm, { t: t + 0.8, size: 50 }); });
    examLine(690, c(18, 5));
    stkL(X - 10, 750, 1040, 220, c(18, 5) + 0.2, [['flexion + extension → sagittal planes', w(18, 5, 'flexion and')], ['abduction + adduction → coronal plane', w(18, 5, 'abduction and')]], { size: 52, gap: 72 });
  });

  // ===== VO19 Flip: pronation and supination [Cinema → Notebook] =====
  const p1 = w(19, 1, 'Pronation turns'), p2 = w(19, 2, 'Pronation is pouring');
  F3(K.S[19], p1, 5, 6, 8.2); F3(p1, c(19, 2), 5, 8.2, 10.8); F3(c(19, 2), p2, 5, 7.2, 8.2); F3(p2, c(19, 3), 5, 8.2, 10.8);
  K.cine(K.S[19], c(19, 2) - 0.1, () => {
    K.txt(120, 50, '[FLIP]', { t: K.S[19] + 0.1, size: 110, font: 'k' });
    big(120, 230, 'SUPINATION', w(19, 1, 'Supination turns'), { size: 80 });
    tx(120, 330, 'palm forward (UP if the elbow is bent)', w(19, 1, 'or up'), { size: 50 });
    tx(120, 400, '= the anatomical position', w(19, 1, 'anatomical position'), { size: 50 });
    big(120, 560, 'PRONATION', p1, { size: 80 });
    tx(120, 660, 'palm backward (or DOWN)', w(19, 1, 'or down'), { size: 50 });
  });
  K.cine(c(19, 2), c(19, 3) - 0.1, () => {
    K.txt(120, 60, 'memory trick', { t: c(19, 2), size: 50, color: YEL, silent: true });
    K.txt(120, 150, 'SUP-ination', { t: w(19, 2, 'Supination is'), size: 100, font: 'k' });
    K.txt(120, 280, '= holding [SOUP]', { t: w(19, 2, 'Sup, soup'), size: 100, font: 'k' });
    K.txt(120, 820, 'pronation = pouring it out', { t: p2, size: 66, font: 'k' });
  });
  F3(c(19, 3), c(19, 4), 7, 0.8, 3.5);
  K.cine(c(19, 3), c(19, 4) - 0.1, () => {
    K.txt(120, 50, 'How?', { t: c(19, 3), size: 90, font: 'k' });
    lab(120, 420, 'radius (thumb side)', 1138, 470, w(19, 3, 'radius rotates'));
    tx(120, 560, 'rotates around the ulna', w(19, 3, 'rotates around'), { size: 56 });
    K.txt(120, 700, 'crosses over it in [pronation]', { t: w(19, 3, 'crosses'), size: 66, font: 'k' });
    K.circle(1177, 175, 50, 30, w(19, 3, 'radius rotates') + 0.5, { color: WH }); K.circle(1183, 693, 50, 30, w(19, 3, 'radius rotates') + 0.8, { color: WH, sfx: false });
    tx(120, 900, 'yellow rings = radioulnar joints', w(19, 3, 'crosses') + 0.8, { size: 50 });
  });
  card3(c(19, 4), next(19), 5, 7.5);
  K.page(c(19, 4), next(19), () => {
    K.heading('Use it: biceps', c(19, 4));
    K.txt(X, 240, 'biceps = strong [supinator]', { t: w(19, 4, 'Biceps'), size: 62, font: 'k' });
    tx(X, 340, 'when the elbow is bent', w(19, 4, 'elbow is bent'), { size: 50, color: SOFT });
    const sx = X + 120, sy = 560, ts = w(19, 4, 'drives a screw');
    P(`M${sx} ${sy - 50} L${sx + 220} ${sy - 50} L${sx + 240} ${sy + 50} L${sx} ${sy + 50} Z`, { t: ts - 0.5, width: 5, fill: '#E58C82', instantFill: true });
    P(`M${sx + 240} ${sy} L${sx + 620} ${sy}`, { t: ts - 0.3, width: 14, color: '#8a8f94' });
    P(`M${sx + 620} ${sy - 14} L${sx + 660} ${sy} L${sx + 620} ${sy + 14}`, { t: ts - 0.2, width: 5 });
    K.arrow(sx + 470, sy - 110, sx + 480, sy + 110, ts, { bend: -0.6, width: 7, color: '#C9952A' });
    tx(sx + 560, sy - 150, 'clockwise', ts + 0.3, { size: 46 });
    K.txt(X, 760, 'right hand drives a screw', { t: ts, size: 58, font: 'k' });
    K.txt(X, 850, 'by [supinating] = the power turn', { t: ts + 0.8, size: 58, font: 'k' });
  });

  // ===== VO20 exam trap 3: it isn't the wrist [Notebook] =====
  card3(K.S[20], next(20), 7, 3.5);
  K.trap({ t0: K.S[20], t1: next(20), wrong: '"Supination happens at the wrist"', wrongT: w(20, 0, 'Supination happens'), rightT: c(20, 1),
    right: ['PROXIMAL + DISTAL', 'RADIOULNAR JOINTS'], why: [['radius turns around the ulna · the hand comes along for the ride', w(20, 1, 'The hand')]] });
  K.cine(K.S[20], next(20), () => {   // overlay on the card: white rings on the yellow RUJ rings, ink ✗ on the red wrist ring
    K.circle(391, 214, 46, 28, c(20, 1) + 0.4, { color: WH }); K.circle(397, 676, 46, 28, c(20, 1) + 0.7, { color: WH, sfx: false });
    K.path('M466 702 L522 750 M522 702 L466 750', { t: c(20, 1) - 0.3, dur: 0.35, width: 9, color: INK, sfx: false });
  });
  K.page(K.S[20], next(20), () => {
    D.bowl(X, 770, 140, 140, w(20, 2, 'Supinated is'));
    tx(X + 160, 810, 'supinated = anatomical position', w(20, 2, 'Supinated is'), { size: 48 });
    D.bowl(X, 905, 140, 140, w(20, 2, 'Pronated is'), { spilled: true });
    tx(X + 160, 950, 'pronated = soup on the floor', w(20, 2, 'Soup on the floor'), { size: 48 });
  });

  // ===== VO21 Tilt and Point: the foot [Cinema → Case file] =====
  F3(K.S[21], c(21, 1), 5, 19.5, 26);
  K.cine(K.S[21], c(21, 1) - 0.1, () => {
    K.txt(120, 50, '[TILT]', { t: K.S[21] + 0.1, size: 110, font: 'k' });
    big(120, 240, 'INVERSION', w(21, 0, 'Inversion'), { size: 80 });
    tx(120, 340, 'sole turns IN, to face the other foot · ≈ 30°', w(21, 0, 'turns the sole'), { size: 50 });
    big(120, 480, 'EVERSION', w(21, 0, 'Eversion'), { size: 80 });
    tx(120, 580, 'sole turns OUT · ≈ 15°', w(21, 0, 'outward'), { size: 50 });
  });
  K.casePage(c(21, 1), c(21, 2) - 0.1, () => {
    const t0 = c(21, 1);
    K.caseCard(120, 110, 820, 450, { title: 'If you damage this', t: t0 + 0.2, lines: [['most ankle sprains: INVERSION', w(21, 1, 'Most ankle')],
      ['foot rolls in', w(21, 1, 'rolls in')], ['→ OUTER (lateral) ligaments', w(21, 1, 'outer side'), { color: RED }], ['stretch or tear', w(21, 1, 'stretch')]] });
    const f = fit(1150, 120, 600, 600), W = 6;
    P(f.d('M36,0 L40,56 M64,0 L62,56'), { t: t0 + 0.4, dur: 0.6, width: W });
    P(f.d('M62,52 C70,54 70,62 63,64'), { t: t0 + 0.7, width: W });
    P(f.d('M40,56 C30,64 24,74 28,82 L70,96 C80,98 86,90 80,84 C72,76 68,68 63,64'), { t: t0 + 0.8, dur: 0.6, width: W, fill: TAN, instantFill: true });
    P(f.d('M65,60 L74,72 M67,65 L80,70'), { t: w(21, 1, 'outer side'), width: 16, color: YEL, hl: true });
    K.arrow(f.X(92), f.Y(56), f.X(80), f.Y(98), w(21, 1, 'rolls in'), { bend: -0.3, width: 7, color: RED });
    K.txt(f.X(74), f.Y(40), 'lateral ligaments', { t: w(21, 1, 'outer side') + 0.3, size: 44 });
    K.txt(120, 680, 'inversion sprain → lateral ligaments', { t: w(21, 1, 'stretch') + 0.5, size: 60, font: 'k' });
  });
  F3(c(21, 2), c(21, 3), 5, 14, 19.5);
  K.cine(c(21, 2), c(21, 3) - 0.1, () => {
    K.txt(120, 50, '[POINT]', { t: c(21, 2), size: 110, font: 'k' });
    tx(120, 200, 'at the ankle the words change', w(21, 2, 'the words change'), { size: 52 });
    big(120, 300, 'DORSIFLEXION', w(21, 2, 'Dorsiflexion lifts'), { size: 78 });
    tx(120, 400, 'toes toward the shin · ≈ 20°', w(21, 2, 'Toes toward'), { size: 52 });
    big(120, 540, 'PLANTARFLEXION', w(21, 2, 'Plantarflexion'), { size: 78 });
    tx(120, 640, 'toes point down · tiptoe · ≈ 45°', w(21, 2, 'tiptoe'), { size: 52 });
  });
  K.casePage(c(21, 3), next(21), () => {
    const t0 = c(21, 3);
    K.caseCard(120, 110, 820, 450, { title: 'If you damage this', t: t0 + 0.2, lines: [['common fibular nerve', w(21, 3, 'common fibular')],
      ['wraps round the fibular neck', w(21, 3, 'wraps around')], ['→ no dorsiflexion', w(21, 3, 'dorsiflexion is lost'), { color: RED }], ['toes drag = FOOT DROP', w(21, 3, 'foot drop'), { font: 'k' }]] });
    legSketch(1150, 110, 620, 620, t0 + 0.3, w(21, 3, 'Injure it'), 'x');
    K.chain(120, 680, [{ label: 'nerve hit at fibular neck', t: w(21, 3, 'Injure it') }, { label: 'no dorsiflexion', t: w(21, 3, 'dorsiflexion is lost') },
      { label: 'FOOT DROP', t: w(21, 3, 'foot drop'), color: RED }], { dir: 'v', step: 120, size: 56 });
  });
  function legSketch(x, y, wd, h, t, tMark, mark) { const f = fit(x, y, wd, h), W = 6;
    P(f.d('M30,0 L34,30 M60,0 L58,30 M34,30 C30,36 32,42 36,46 M58,30 C64,36 62,42 58,46 M36,46 L40,90 M58,46 L54,90'), { t, dur: 0.8, width: W });
    P(f.d('M40,90 L40,97 L84,97 C86,92 72,88 54,90'), { t: t + 0.4, width: W, fill: TAN, instantFill: true });
    P(ring(f.X(60), f.Y(48), 4 * f.s), { t: t + 0.5, width: 4 });
    P(f.d('M52,6 C56,22 64,36 66,46 C68,52 62,56 56,54 C52,52 54,62 56,72'), { t: t + 0.7, dur: 0.8, width: 6, color: RED });
    K.txt(f.X(70), f.Y(18), 'nerve', { t: t + 1, size: 44, color: RED });
    K.txt(f.X(70), f.Y(40), 'fibular neck', { t: t + 1.1, size: 44 });
    if (mark === 'x') P(`M${f.X(58)} ${f.Y(46)} L${f.X(70)} ${f.Y(58)} M${f.X(70)} ${f.Y(46)} L${f.X(58)} ${f.Y(58)}`, { t: tMark, dur: 0.35, width: 12, color: '#C9952A' });
    else { const cx = f.X(64), cy = f.Y(52), R = 8 * f.s; let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.45 : R; d += `${i ? 'L' : 'M'}${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)} `; }
      P(d + 'Z', { t: tMark, width: 4, color: '#C9952A', fill: YEL, instantFill: true }); } }

  // ===== VO22 Slide and Shrug [Cinema → Case file] =====
  const j1 = w(22, 0, 'The jaw'), j2 = w(22, 1, 'Opening your mouth');
  F3(K.S[22], j1, 6, 0, 7);
  K.cine(K.S[22], j1 - 0.1, () => {
    K.txt(120, 50, '[SLIDE]', { t: K.S[22] + 0.1, size: 110, font: 'k' });
    big(120, 240, 'PROTRACTION', w(22, 0, 'Protraction'), { size: 78 });
    tx(120, 340, 'moves it forward', w(22, 0, 'moves a structure forward'), { size: 54 });
    big(120, 470, 'RETRACTION', w(22, 0, 'Retraction'), { size: 78 });
    tx(120, 570, 'pulls it back', w(22, 0, 'pulls it back'), { size: 54 });
    tx(120, 700, 'shoulder blades slide round the chest', w(22, 0, 'shoulder blades'), { size: 50 });
    lab(120, 900, 'scapula', 1060, 560, w(22, 0, 'shoulder blades') + 0.4);
  });
  F3(j1, c(22, 1), 6, 12.5, 15.5);
  K.cine(j1, c(22, 1) - 0.1, () => {
    K.txt(120, 50, '[SLIDE]', { t: j1, size: 110, font: 'k', ...solid });
    big(120, 240, 'the jaw too', j1 + 0.1, { size: 78 });
    tx(120, 340, 'mandible: protraction + retraction', j1 + 0.6, { size: 54 });
  });
  F3(c(22, 1), j2, 6, 7, 12.5);
  K.cine(c(22, 1), j2 - 0.1, () => {
    K.txt(120, 50, '[SHRUG]', { t: c(22, 1), size: 110, font: 'k' });
    big(120, 240, 'ELEVATION', w(22, 1, 'Elevation'), { size: 78 });
    tx(120, 340, 'lifts it', w(22, 1, 'lifts a structure'), { size: 54 });
    big(120, 470, 'DEPRESSION', w(22, 1, 'Depression'), { size: 78 });
    tx(120, 570, 'lowers it', w(22, 1, 'lowers it'), { size: 54 });
    tx(120, 700, 'shrug = elevation of the scapula', w(22, 1, 'Shrug your'), { size: 52 });
  });
  F3(j2, c(22, 2), 6, 15.5, 19);
  K.cine(j2, c(22, 2) - 0.1, () => {
    K.txt(120, 50, '[SHRUG]', { t: j2, size: 110, font: 'k', ...solid });
    big(120, 240, 'open the mouth', j2 + 0.1, { size: 78 });
    K.txt(120, 360, '= [depression] of the mandible', { t: w(22, 1, 'depression of the mandible'), size: 66, font: 'k' });
  });
  K.casePage(c(22, 2), next(22), () => {
    const t0 = c(22, 2);
    K.caseCard(120, 110, 820, 450, { title: 'If you damage this', t: t0 + 0.2, lines: [['accessory nerve (CN XI)', w(22, 2, 'accessory nerve')],
      ['supplies trapezius', w(22, 2, 'supplies trapezius')], ['injured in the neck', w(22, 2, 'Injure it')], ['→ weak shrug, that side', w(22, 2, 'shrugging'), { color: RED, font: 'k' }]] });
    const f = fit(1150, 120, 620, 620), W = 6;
    P(ring(f.X(50), f.Y(16), 12 * f.s), { t: t0 + 0.4, width: W, fill: TAN, instantFill: true });
    P(f.d('M44,27 L44,40 M56,27 L56,40 M44,40 C30,42 14,46 6,58 M56,40 C70,42 86,46 94,58'), { t: t0 + 0.5, dur: 0.7, width: W });
    P(f.d('M50,28 L74,46 L50,84 L26,46 Z'), { t: w(22, 2, 'trapezius'), width: 4, color: RED, fill: '#F2B3AA', instantFill: true });
    P(f.d('M45,22 C42,30 40,36 37,46'), { t: w(22, 2, 'accessory nerve'), width: 6, color: RED });
    P(`M${f.X(36)} ${f.Y(28)} L${f.X(46)} ${f.Y(38)} M${f.X(46)} ${f.Y(28)} L${f.X(36)} ${f.Y(38)}`, { t: w(22, 2, 'Injure it'), dur: 0.35, width: 12, color: '#C9952A' });
    K.txt(f.X(64), f.Y(60), 'trapezius', { t: w(22, 2, 'trapezius') + 0.3, size: 46 });
    K.txt(f.X(4), f.Y(10), 'nerve', { t: w(22, 2, 'accessory nerve') + 0.3, size: 44, color: RED });
    K.txt(120, 680, 'accessory nerve → weak shrug', { t: w(22, 2, 'shrugging') + 0.4, size: 64, font: 'k' });
  });

  // ===== VO23 exam trap 4: the thumb is turned [Notebook → Cinema 3D C] =====
  card3(K.S[23], c(23, 2), 7, 9);
  K.trap({ t0: K.S[23], t1: c(23, 2) - 0.1, wrong: ['thumb away from the index finger,', 'flat in the palm = "abduction"'], wrongT: c(23, 0) + 0.6, rightT: w(23, 1, 'So its planes'),
    right: ['palm plane → FLEX / EXTEND', '90° to palm → ABDUCT / ADDUCT'], why: [['the thumb sits turned ~90° to the fingers', w(23, 1, 'ninety')]] });
  const m1 = w(23, 2, 'Moving it away');
  F3(c(23, 2), m1, 7, 8.5, 13.5); F3(m1, c(23, 3), 7, 9.4, 11); F3(c(23, 3), next(23), 7, 14.6, 20);
  K.cine(c(23, 2), c(23, 3) - 0.1, () => {
    K.txt(120, 50, 'thumb', { t: c(23, 2), size: 80, font: 'k' });
    K.txt(120, 170, 'in the plane of the palm:', { t: w(23, 2, 'plane of the palm'), size: 60 });
    big(120, 260, 'FLEX + EXTEND', w(23, 2, 'plane of the palm') + 0.4, { size: 80 });
    tx(120, 500, 'away from the index, flat', m1, { size: 56 });
    K.txt(120, 590, '= [EXTENSION]', { t: w(23, 2, 'is extension'), size: 80, font: 'k' });
    K.txt(120, 720, 'not abduction!', { t: w(23, 2, 'Not abduction'), size: 70, font: 'k', color: YEL });
  });
  K.cine(c(23, 3), next(23), () => {
    K.txt(120, 50, 'thumb', { t: c(23, 3), size: 80, font: 'k', ...solid });
    big(120, 480, 'ABDUCTION', w(23, 3, 'Thumb abduction'), { size: 80 });
    tx(120, 590, 'straight out of the palm', w(23, 3, 'straight out'), { size: 54 });
    tx(120, 670, 'at 90° to it', w(23, 3, 'right angles'), { size: 54 });
  });

  // ===== VO24 checkpoint 3 [Case file] =====
  K.casePage(K.S[24], next(24), () => {
    legSketch(130, 230, 560, 560, K.S[24] + 0.3, w(24, 1, 'just below the knee'), 'star');
    K.txt(160, 850, 'foot drop: toes drag', { t: K.pause(24).t1 + 0.6, size: 50, font: 'k' });
    K.mcq({ v: 24, t0: K.S[24], t1: next(24), title: 'Checkpoint 3', q: ['Hit on the outer side of the leg,', 'just below the knee. Toes drag.', 'Which movement is lost?'], qT: c(24, 1),
      opts: [['A', 'plantarflexion'], ['B', 'dorsiflexion'], ['C', 'inversion'], ['D', 'adduction']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(24, 1, s)), answer: 1,
      why: [['common fibular nerve, at the fibular neck', w(24, 3, 'common fibular')], ['eversion weak too · plantarflexion fine (calf)', w(24, 3, 'Eversion')]] });
  });

  // ===== VO25 recall round 3 =====
  round(25, 3, [pol3(4, 11, 1), pol3(5, 7.5), pol3(5, 20, 1), pol3(5, 0.9, 1), polD(D.elbow)],
    [['abduction', 'One,', 'fly'], ['supination', 'Two,', 'soup in the bowl'], ['inversion', 'Three,', 'tilt'], ['circum-\nduction', 'Four,', 'cone'], ['proximal', 'five,', 'elbow → wrist']]);

  // ===== VO26 viva [Notebook] =====
  card3(K.S[26], next(26), 1, 5, { speed: 0.15 });
  K.page(K.S[26], next(26), () => {
    const t0 = K.S[26], p = K.pause(26);
    K.txt(X, 70, 'VIVA', { t: t0, size: 60, font: 'k', color: RED });
    K.txt(X + 200, 86, 'answer out loud first', { t: t0 + 0.4, size: 46, color: SOFT });
    K.box(X, 170, 1010, 200, c(26, 1) - 0.2, { fill: '#FFFDF7' });
    K.txt(X + 40, 195, 'What is the anatomical position,', { t: c(26, 1), size: 58, font: 'k' });
    K.txt(X + 40, 275, 'and why does every description use it?', { t: w(26, 1, 'why does'), size: 52, font: 'k', silent: true });
    if (p) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(1320, 520, n, { t: p.t0 + i, size: 240, font: 'k', pop: true, out: p.t0 + i + 0.75, silent: true, align: 'center' });
      K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    K.txt(X, 420, 'marking points', { t: c(26, 3), size: 46, color: SOFT });
    [['upright · head, eyes, toes forward', 'upper limbs by the sides, palms forward · lower limbs together', 4],
      ['every term refers to this pose', 'whatever the real position: supine, prone, sitting', 5], ["left + right = the patient's own", '', 6]]
      .forEach(([s, sub, l], i) => { const t = c(26, l), y = 500 + i * 140; K.tick(X + 10, y + 46, t); K.txt(X + 70, y, s, { t: t + 0.1, size: 54, font: 'k' });
        if (sub) K.txt(X + 70, y + 66, sub, { t: t + 1.2, size: 42, color: SOFT }); });
    stkL(X - 10, 920, 1050, 110, c(26, 6) + 1, [['bonus: palms forward → radius ‖ ulna, thumb lateral', c(26, 6) + 1.2]], { size: 40 });
  });

  // ===== VO27 recap [one screenshot page] =====
  K.theoOut(K.S[27] - 0.2, next(27));
  K.page(K.S[27] - 0.2, next(27), () => {
    const t0 = K.S[27];
    K.heading('Recap', t0, { x: 120, y: 40 });
    const bx = 400, by = 560, sc = 1.2; K.doodle.body(bx, by, sc, t0 + 0.3);
    const tp3 = w(27, 3, 'Arrow');
    P(`M${bx} 200 L${bx + 2} 900`, { t: tp3, width: 5, color: '#C9952A', dash: '14 12' });
    P(`M${bx - 60} ${by - 290} Q ${bx} ${by - 330} ${bx + 60} ${by - 290}`, { t: tp3 + 0.3, width: 8, color: '#C9952A' });
    P(`M${bx - 210} ${by - 30} L${bx + 210} ${by - 26}`, { t: tp3 + 0.6, width: 5, color: '#C9952A', dash: '14 12' });
    K.txt(bx + 20, 190, 'arrow', { t: tp3, size: 40, color: SOFT }); K.txt(bx - 230, by - 90, 'belt', { t: tp3 + 0.6, size: 40, color: SOFT });
    K.txt(bx - 200, 215, 'crown', { t: tp3 + 0.3, size: 40, color: SOFT });
    const S = [[740, 120, ['Grab My Ruler,', 'Scalpel, Stethoscope', 'and Coat'], c(27, 1)], [740, 330, ['Everything faces you', "palms forward · pt's L/R", 'sUPine = face UP'], c(27, 2)],
      [740, 540, ['Arrow · Crown · Belt', 'sagittal / coronal /', 'transverse'], c(27, 3)], [740, 750, ['Silly Ants March Past', 'Sleeping Insects', 'proximal/distal = limbs'], c(27, 4)],
      [1300, 120, ['Fold Fly Twist Cone', 'Flip Tilt Point', 'Slide Shrug'], c(27, 5)], [1300, 330, ['SUP = SOUP', 'radioulnar joints'], w(27, 5, 'Supination is')],
      [1300, 540, ['thumb: planes', 'turned 90°'], w(27, 5, 'thumb')]];
    S.forEach(([x, y, ls, t]) => stkL(x, y, 520, 180, t, ls.map((s, i) => [s, t + 0.2 + i * 0.2]), { size: 40, gap: 50 }));
    K.txt(1320, 770, '[50 / 50] terms', { t: c(27, 6), size: 80, font: 'k', pop: true });
    K.txt(1320, 900, 'free mnemonic sheet ↓', { t: c(27, 7), size: 50 });
  });

  // ===== VO28 final question + end screen =====
  card3(K.S[28], c(28, 1) - 0.3, 5, 9.5);
  K.page(K.S[28], c(28, 1) - 0.4, () => {
    const s = K.sticky(X + 10, 150, 1010, 520, c(28, 0), { title: 'Final question' });
    K.txt(s.x, s.y + 10, 'Right hand holds a bowl of soup.', { t: w(28, 0, 'holding a bowl'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 100, 'You tip it onto the floor.', { t: w(28, 0, 'tip it'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'Name: the movement · the joints', { t: w(28, 0, 'Name the movement'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 280, '· the bone that moves', { t: w(28, 0, 'the bone'), size: 54, font: 'k', silent: true });
    D.bowl(X + 760, 700, 220, 220, w(28, 0, 'tip it'), { spilled: true });
    K.txt(X + 10, 790, 'answer in the comments ↓', { t: w(28, 0, 'the bone') + 0.6, size: 62 });
  });
  K.endScreen(c(28, 1) - 0.3, { title: 'Skin, fascia, skeleton,\njoints + muscles', titleT: w(28, 1, 'skin'), sub: 'the structures these words describe', bye: 'See you there.', byeT: c(28, 2),
    sources: "Moore COA 8e · Snell 10e · Gray's for Students 4e · Guyton, Ganong" });
  K.page(c(28, 1), K.END + 1, () => K.txt(960, 872, 'free mnemonic sheet + practice questions in the description', { t: c(28, 1) + 1.2, size: 38, color: SOFT, align: 'center', silent: true }));
});
