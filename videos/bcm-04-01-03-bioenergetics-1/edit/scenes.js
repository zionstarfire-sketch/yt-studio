// Bioenergetics I as one lecture (VO01-VO13): why a sugar cube doesn't burn on the table but burns inside you.
// Data only: builders live in tools/kit.js. One picture runs through it all: height = free energy, everything runs downhill.
// Every "pause" line gets think(v, line): the question stays up with a countdown before the answer.
// Flow frame sets (renders/bcm-04-01-03-bioenergetics-1/flow, 16:9):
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
  vid: '/videos/bcm-04-01-03-bioenergetics-1', n: 13,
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

  const wide = (t0, t1, fn) => { K.theoOut(t0 - 0.3, t1 + 0.1); return K.page(t0, t1, fn); };
  const T = (x, y, s, t, size = 60, o = {}) => K.txt(x, y, s, { t, size, align: 'center', ...o });          // centred Caveat
  const B = (x, y, s, t, size = 80, o = {}) => T(x, y, s, t, size, { font: 'k', ...o });                    // centred Kalam
  const think = (v, i, x = 1790, y = 300) => { const p = K.T[v][i], t0 = K.S[v] + p.start, n = Math.round(p.end - p.start);
    for (let k = 0; k < n; k++) { K.txt(x, y, String(n - k), { t: t0 + k, size: 200, font: 'k', pop: true, out: t0 + k + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: t0 + k, s: 'ui/soft-tick', v: 0.5 }); } };
  const E = '#FFD45C', SUG = '#FFFFFF', PH = '#F2A03D';
  const cube = (x, y, a, t) => { K.path(`M${x} ${y} L${x + a} ${y - 4} L${x + a} ${y + a} L${x} ${y + a} Z`, { t, dur: 0.5, width: 5, fill: '#FFFFFF' });
    K.path(`M${x} ${y} L${x + a * 0.35} ${y - a * 0.3} L${x + a * 1.35} ${y - a * 0.33} L${x + a} ${y - 4} Z M${x + a} ${y - 4} L${x + a * 1.35} ${y - a * 0.33} L${x + a * 1.35} ${y + a * 0.68} L${x + a} ${y + a} Z`, { t: t + 0.2, dur: 0.4, width: 5, fill: '#F1EBDD', sfx: false }); };
  const ledge = (x, y, len, t, col) => K.path(`M${x} ${y} L${x + len} ${y - 2}`, { t, dur: 0.35, width: 9, color: col || INK, sfx: false });
  const down = (x, y1, y2, t, o = {}) => K.arrow(x, y1, x, y2, t, { bend: 0, width: 9, head: 30, sfx: false, ...o });
  // the cliff with a lip: start height ya at xa, lip, then the drop to yb
  const cliff = (t, o = {}) => { const ya = 330, yb = 800; const lip = o.lip ?? 210;
    K.path(`M200 ${ya - 40} C 300 ${ya - 30}, 330 ${ya}, 430 ${ya} C 540 ${ya}, 560 ${lip}, 660 ${lip} C 780 ${lip}, 790 ${yb}, 960 ${yb} L1240 ${yb}`, { t, dur: 0.9, width: 7, sfx: false, ...(o.dash ? { dash: '16 14', color: SOFT } : {}) }); };

  // ===== VO01 the sugar cube [2D table → match → card] =====
  wide(K.S[1], c(1, 1) - 0.1, () => { K.path('M420 640 L1500 632 M520 640 L500 920 M1400 636 L1420 920', { t: K.S[1], dur: 0.6, width: 8 }); cube(870, 480, 150, K.S[1] + 0.3);
    B(960, 160, 'today: a sugar cube', K.S[1] + 0.8, 72); T(960, 290, 'a year later: [still] a sugar cube', w(1, 0, 'Come back'), 64); });
  FL(c(1, 1), c(1, 3), 1);
  K.cine(c(1, 1), c(1, 3) - 0.1, () => { K.txt(120, 120, 'you: CO₂ + water', { t: w(1, 1, 'carbon dioxide'), size: 72, font: 'k' }); K.txt(120, 230, 'a fire: CO₂ + water', { t: w(1, 1, 'burned it'), size: 72, font: 'k' });
    K.txt(120, 760, 'fire: hundreds of °C', { t: w(1, 2, 'hundreds'), size: 64 }); K.txt(120, 860, 'you: [37 °C], and wet', { t: w(1, 2, 'thirty-seven'), size: 80, font: 'k' }); });
  K.page(c(1, 3), next(1), () => { K.theoOut(c(1, 3) - 0.3, next(1) + 0.1); K.theo('puzzled', 1285, 440, 620, { t: c(1, 3) + 0.2 });
    K.txt(120, 170, 'fire → heat and light', { t: w(1, 3, 'all you get'), size: 64 }); K.txt(120, 270, 'you → [work]', { t: w(1, 3, 'you get to walk'), size: 64 });
    K.txt(120, 480, '1. How do you burn sugar without a fire?', { t: w(1, 4, 'burn sugar'), size: 62, font: 'k' }); K.txt(120, 610, '2. How do you get [work] out of it?', { t: w(1, 4, 'how does it'), size: 62, font: 'k' }); });

  // ===== VO02 everything runs downhill =====
  card(K.S[2], c(2, 2), 2);
  K.page(K.S[2], c(2, 2) - 0.1, () => { K.txt(X, 200, 'Water runs [down] by itself.', { t: w(2, 0, 'runs down'), size: 72, font: 'k' }); K.txt(X, 330, 'It never climbs back.', { t: w(2, 0, 'never climbs'), size: 62 });
    K.txt(X, 560, 'height = energy available to do work', { t: w(2, 1, 'how much energy'), size: 58 }); K.txt(X, 660, '= [free energy]', { t: w(2, 1, 'free energy'), size: 84, font: 'k' }); });
  wide(c(2, 2), next(2), () => { const t = c(2, 3);
    ledge(260, 260, 420, c(2, 2) + 0.2); ledge(1080, 800, 420, c(2, 2) + 0.5); down(880, 280, 780, w(2, 2, 'how far it drops'));
    K.txt(920, 440, 'the drop = [ΔG]', { t: w(2, 2, 'delta G'), size: 80, font: 'k' }); K.txt(920, 550, 'negative = lower = can go', { t: w(2, 2, 'negative'), size: 56 });
    T(470, 170, 'sugar + oxygen', w(2, 3, 'sugar and oxygen'), 62); T(1290, 700, 'CO₂ + water', w(2, 3, 'Carbon dioxide'), 62);
    K.txt(1390, 330, '−2,800 kJ/mol', { t: w(2, 3, 'two thousand'), size: 66, font: 'k' });
    K.txt(120, 900, 'So why is the cube [still there]?', { t: w(2, 4, 'why is'), size: 80, font: 'k' }); think(2, 5, 1720, 560); });

  // ===== VO03 downhill doesn't mean fast =====
  wide(K.S[3], c(3, 5) - 0.1, () => { cliff(K.S[3] + 0.2); dot(430, 278, 50, w(3, 0, 'a boulder'), '#B9AE9C'); T(660, 120, 'the lip', w(3, 0, 'the lip'), 58, { out: c(3, 1) }); B(660, 110, '[activation energy]', w(3, 1, 'activation energy'), 58);
    K.txt(1010, 200, 'match: shoves it over', { t: w(3, 1, 'A match'), size: 62 }); K.txt(1010, 300, 'enzyme: makes the bump [lower]', { t: w(3, 2, 'the bump lower'), size: 62 });
    K.path('M430 335 C 540 335, 560 290, 660 290 C 760 290, 780 500, 830 640', { t: w(3, 2, 'the bump lower') + 0.3, dur: 0.8, width: 6, dash: '14 12', color: '#4E8A3E' });
    K.txt(1010, 480, 'top: same · bottom: same', { t: w(3, 3, 'The top'), size: 62 }); K.txt(1010, 580, '→ ΔG is [exactly the same]', { t: w(3, 3, 'exactly the same'), size: 72, font: 'k' });
    K.txt(200, 880, 'ΔG: [can] it go?', { t: w(3, 4, 'Delta G tells'), size: 72, font: 'k' }); K.txt(1010, 880, 'enzyme: how [fast]?', { t: w(3, 4, 'The enzyme decides'), size: 72, font: 'k' }); });
  wide(c(3, 5), next(3), () => { K.txt(160, 260, '1. burn sugar without a fire', { t: c(3, 5), size: 72, font: 'k' }); K.tick(1240, 300, c(3, 5) + 0.6, { color: '#4E8A3E', width: 12 }); K.txt(210, 370, 'enzymes lower the bump', { t: w(3, 5, 'enzymes lower'), size: 60 });
    K.txt(160, 600, '2. get [work] out of it', { t: w(3, 5, 'get work'), size: 72, font: 'k' }); K.txt(210, 710, 'so far it would all be wasted as heat', { t: w(3, 5, 'only get heat'), size: 60, color: SOFT }); });

  // ===== VO04 tie the uphill job to a bigger fall =====
  wide(K.S[4], c(4, 2) - 0.1, () => { ledge(300, 720, 420, K.S[4] + 0.2); dot(440, 660, 52, K.S[4] + 0.4, SUG); T(440, 520, 'sugar', K.S[4] + 0.6, 60); dot(560, 684, 30, w(4, 0, 'stick a phosphate'), PH); T(510, 750, 'sugar + phosphate', w(4, 0, 'stick a phosphate'), 60); ledge(1100, 420, 420, w(4, 1, 'sits higher')); T(1310, 330, 'sugar–phosphate', w(4, 1, 'Sugar with'), 60);
    K.arrow(900, 700, 900, 440, w(4, 1, 'sits higher') + 0.3, { bend: 0, width: 9, head: 30, color: RED, sfx: false }); K.txt(930, 540, '+14', { t: w(4, 1, 'fourteen'), size: 90, font: 'k', color: RED });
    B(960, 120, 'an [uphill] job', w(4, 1, 'uphill'), 80); T(960, 880, "left alone, it won't happen", w(4, 1, "won't happen"), 62); });
  FL(c(4, 2), c(4, 4), 2);
  K.cine(c(4, 2), c(4, 4) - 0.1, () => { K.txt(120, 120, 'tie the sack to the wheel', { t: w(4, 2, 'tie the sack'), size: 72, font: 'k' }); K.txt(120, 860, 'fall + lift = still [down]', { t: w(4, 3, 'the total'), size: 84, font: 'k' }); });
  wide(c(4, 4), c(4, 8) - 0.1, () => { ledge(200, 260, 320, c(4, 4) + 0.2); T(360, 170, 'ATP', w(4, 4, 'ATP'), 72, { font: 'k' }); ledge(200, 780, 320, c(4, 4) + 0.6); T(360, 800, 'ADP + phosphate', w(4, 4, 'losing one'), 56);
    down(360, 290, 755, w(4, 4, 'a drop')); K.txt(400, 480, '−30', { t: w(4, 4, 'thirty'), size: 110, font: 'k' });
    K.arrow(800, 755, 800, 512, w(4, 5, 'a lift'), { bend: 0, width: 9, head: 30, color: RED, sfx: false }); K.txt(840, 580, '+14', { t: w(4, 5, 'a lift'), size: 110, font: 'k', color: RED });
    K.txt(1150, 400, 'Does it go?', { t: w(4, 5, 'Does the whole'), size: 88, font: 'k', out: c(4, 7) }); K.txt(1150, 520, "What's left over?", { t: w(4, 5, "what's left"), size: 66, out: c(4, 7) }); think(4, 6, 1400, 640);
    K.txt(1150, 420, '−30 + 14 = [−16]', { t: w(4, 7, 'Minus thirty'), size: 96, font: 'k' }); K.txt(1150, 560, 'still downhill: it goes', { t: w(4, 7, 'still heading'), size: 64 }); });
  wide(c(4, 8), next(4), () => { const cx = 960, cy = 470, t1 = w(4, 8, 'One enzyme') - 0.2; dot(330, 330, 62, w(4, 8, 'If ATP'), '#CFE0C4', { out: t1 }); T(330, 415, 'ATP', w(4, 8, 'If ATP') + 0.2, 60, { out: t1 }); dot(1590, 330, 70, w(4, 8, 'the sugar is'), SUG, { out: t1 }); T(1590, 420, 'sugar', w(4, 8, 'the sugar is') + 0.2, 60, { out: t1 }); B(cx, 180, 'the [rope] matters', c(4, 8) + 0.2, 80, { out: t1 }); K.path(ell(cx, cy, 480, 210), { t: w(4, 8, 'One enzyme'), dur: 0.8, width: 6, fill: '#E9D3D0' }); B(cx, 180, '[hexokinase]', w(4, 8, 'hexokinase'), 72);
    dot(700, 470, 62, w(4, 8, 'hold both'), '#CFE0C4'); T(700, 555, 'ATP', w(4, 8, 'hold both'), 56); dot(1230, 470, 70, w(4, 8, 'hold both') + 0.3, SUG); T(1230, 555, 'sugar', w(4, 8, 'hold both') + 0.3, 56);
    K.arrow(790, 450, 1130, 450, w(4, 8, 'pass the phosphate'), { bend: 0.25, width: 8, sfx: false }); dot(960, 400, 30, w(4, 8, 'pass the phosphate') + 0.2, PH); T(960, 415 - 5, 'P', w(4, 8, 'pass the phosphate') + 0.3, 40, { silent: true });
    T(960, 740, 'apart: just heat', w(4, 8, 'just get heat'), 60, { color: SOFT }); B(960, 850, 'held together: [coupling]', w(4, 8, 'coupling'), 84); });

  // ===== VO05 why not use the sugar directly? =====
  wide(K.S[5], c(5, 3) - 0.1, () => { B(960, 130, 'An objection:', K.S[5] + 0.3, 80, { out: w(5, 0, 'Why bother') - 0.2 }); K.box(300, 330, 440, 220, w(5, 0, 'The sugar itself'), { width: 6, fill: E }); B(520, 390, '2,800', w(5, 0, 'two thousand'), 90); T(520, 590, 'a gold bar', w(5, 2, 'a gold bar'), 60);
    dot(1380, 440, 90, w(5, 0, 'the jobs'), '#EFE3C8'); B(1380, 390, '14', w(5, 2, 'needed fourteen'), 80); T(1380, 590, 'a cup of coffee', w(5, 2, 'a cup of coffee'), 60);
    B(960, 130, 'Why bother with ATP?', w(5, 0, 'Why bother'), 80); think(5, 1, 1040, 340); B(960, 790, 'no [change] given: the rest is heat', w(5, 2, 'never getting'), 76); });
  wide(c(5, 3), c(5, 7) - 0.1, () => { B(960, 120, 'ATP = the [small change]', w(5, 3, 'small change'), 92); [0, 1, 2, 3, 4].forEach(i => { dot(620 + i * 170, 340, 62, w(5, 3, 'Thirty') + i * 0.12, E); T(620 + i * 170, 305, '30', w(5, 3, 'Thirty') + i * 0.12, 56, { font: 'k', silent: true }); });
    K.txt(260, 520, 'on you now: about [100 g]', { t: w(5, 4, 'a hundred grams'), size: 72, font: 'k' }); K.txt(260, 640, 'used in a day: about your [body weight]', { t: w(5, 4, 'body weight'), size: 72, font: 'k' });
    K.txt(260, 830, 'How can both be true?', { t: w(5, 5, 'how can'), size: 72 }); think(5, 5 + 1, 1640, 620); });
  wide(c(5, 7), next(5), () => { T(960, 70, 'the same molecules, [again and again]', c(5, 7) + 0.3, 66); B(560, 420, 'ATP', w(5, 7, 'ATP loses'), 110); B(1360, 420, 'ADP + P', w(5, 7, 'becomes ADP'), 110); K.arrow(690, 400, 1120, 400, w(5, 7, 'becomes ADP'), { bend: 0.45, width: 9, head: 30, sfx: false }); T(910, 215, 'pays for jobs', w(5, 7, 'becomes ADP') + 0.4, 58);
    K.arrow(1120, 560, 690, 560, w(5, 7, 'The energy from food'), { bend: 0.45, width: 9, head: 30, sfx: false }); T(910, 690, 'food puts it back', w(5, 7, 'puts the phosphate'), 58);
    B(960, 860, "ATP isn't your savings. It's your [pocket].", w(5, 8, "don't think"), 72); });

  // ===== VO06 where ATP's fall comes from [Theo → 3D A2] =====
  K.page(K.S[6], c(6, 2) - 0.1, () => { K.theoOut(K.S[6] - 0.3, c(6, 2)); K.theo('shrug', 1100, 470, 590, { t: K.S[6] + 0.4 }); K.txt(120, 160, '"the energy is stored in the bond"', { t: w(6, 0, 'stored in'), size: 72, font: 'k' }); K.cross(1420, 210, w(6, 1, "can't be right"), { width: 12 });
    K.txt(120, 360, 'pulling things apart [costs] energy', { t: w(6, 1, 'always costs'), size: 64 }); K.txt(120, 470, '(two magnets)', { t: w(6, 1, 'two magnets'), size: 58, color: SOFT }); });
  F3seq(1, [[c(6, 2), 20], [c(6, 3), 26]]); F3seq(2, [[c(6, 3), 2], [c(6, 4), 8], [c(6, 5), 14]]);
  K.cine(c(6, 2), c(6, 5) - 0.1, () => { K.txt(120, 110, '3 phosphates, ~4 minus charges', { t: w(6, 2, 'four negative'), size: 64 }); K.txt(120, 210, 'all [pushing apart]', { t: w(6, 2, 'push each other'), size: 76, font: 'k' });
    K.txt(120, 700, 'charges get space', { t: w(6, 3, 'some space'), size: 60 }); K.txt(120, 790, 'phosphate spreads its charge', { t: w(6, 4, 'spread its charge'), size: 60 }); K.txt(120, 880, 'water settles both', { t: w(6, 4, 'surrounded by water'), size: 60 }); });
  wide(c(6, 5), next(6), () => { ledge(300, 330, 420, c(6, 5) + 0.3); T(510, 240, 'ATP: uncomfortable', w(6, 5, 'uncomfortable'), 62); down(900, 350, 730, w(6, 5, "It's the hill")); ledge(1080, 750, 480, w(6, 5, 'two comfortable')); T(1320, 780, 'ADP + phosphate: comfortable', w(6, 5, 'two comfortable'), 58);
    K.txt(950, 500, 'the [difference], not the bond', { t: w(6, 5, 'the difference'), size: 72, font: 'k' }); });

  // ===== VO07 who pays ATP back? [ladder] =====
  wide(K.S[7], c(7, 1) - 0.1, () => { B(960, 120, 'Now we have a [debt]', w(7, 0, 'a debt') - 0.5, 80); B(960, 280, 'Who pushes ATP [back up]?', w(7, 0, 'somebody'), 96); T(960, 470, '30 uphill', w(7, 0, 'thirty uphill'), 72); T(960, 580, '→ tie it to something that falls [more] than 30', w(7, 0, 'falls further'), 64); });
  const rung = (y, name, n, t, hi) => { ledge(260, y, 640, t, hi ? INK : SOFT); K.txt(270, y - 78, name, { t: t + 0.1, size: 54 }); K.txt(890, y - 88, String(n), { t: t + 0.2, size: 64, font: 'k', align: 'right' }); };
  wide(c(7, 1), c(7, 6) - 0.1, () => { rung(620, '[ATP]', 30, c(7, 1), true); rung(460, 'creatine phosphate', 43, w(7, 1, 'creatine phosphate')); 
    K.txt(1060, 300, 'Can it rebuild ATP?', { t: w(7, 2, 'can creatine'), size: 76, font: 'k', out: c(7, 4) }); think(7, 3, 1330, 430);
    K.arrow(930, 470, 930, 605, w(7, 4, 'Forty-three'), { bend: -0.5, width: 8, sfx: false }); K.txt(1060, 440, '43 down pays for 30 up [✓]', { t: w(7, 4, 'Forty-three'), size: 68, font: 'k' }); K.txt(1060, 560, 'the first seconds of a sprint', { t: w(7, 4, 'a sprint'), size: 58 });
    rung(180, 'phosphoenolpyruvate', 62, w(7, 5, 'phosphoenol')); rung(320, '1,3-bisphosphoglycerate', 49, w(7, 5, 'one, three')); K.txt(1060, 180, 'above ATP: can fill it', { t: w(7, 5, 'above ATP'), size: 58 });
    rung(820, 'sugar–phosphate', 14, c(7, 5) + 0.2); });
  wide(c(7, 6), next(7), () => { [[180, 'phosphoenolpyruvate', 62], [320, '1,3-bisphosphoglycerate', 49], [460, 'creatine phosphate', 43], [620, '[ATP]', 30], [820, 'sugar–phosphate', 14]].forEach(([y, a, n]) => rung(y, a, n, c(7, 6), n === 30));
    K.arrow(930, 330, 930, 600, w(7, 6, 'above it'), { bend: -0.3, width: 8, sfx: false }); K.txt(1060, 380, 'fill ATP up', { t: w(7, 6, 'above it'), size: 62 }); K.arrow(930, 640, 930, 800, w(7, 6, 'below it'), { bend: -0.4, width: 8, sfx: false }); K.txt(1060, 680, 'ATP pays', { t: w(7, 6, 'below it'), size: 62 });
    K.txt(1060, 180, 'ATP sits in the [middle]', { t: w(7, 6, 'in the middle'), size: 72, font: 'k' }); K.txt(1060, 850, 'most of the 2,800: [untouched]', { t: w(7, 7, 'Most of'), size: 60, font: 'k' }); });

  // ===== VO08 what burning really is [Flow 05 → words → cliff v staircase] =====
  FL(K.S[8], c(8, 2), 5);
  K.cine(K.S[8], c(8, 2) - 0.1, () => { K.txt(120, 120, 'oxygen pulls [electrons] away', { t: w(8, 0, 'pulling electrons'), size: 80, font: 'k' }); K.txt(120, 780, 'sugar: holds them loosely', { t: w(8, 1, 'loosely'), size: 60 }); K.txt(120, 870, 'oxygen: wants them badly', { t: w(8, 1, 'wants them'), size: 60 }); });
  card(c(8, 2), c(8, 4), 5, { off: 60 });
  K.page(c(8, 2), c(8, 4) - 0.1, () => { K.txt(X, 170, 'losing electrons = [oxidation]', { t: w(8, 2, 'Losing'), size: 68, font: 'k' }); K.txt(X, 290, 'gaining electrons = [reduction]', { t: w(8, 2, 'Gaining'), size: 68, font: 'k' }); K.txt(X, 410, 'always together', { t: w(8, 2, 'always happen'), size: 58 });
    stk(X - 20, 560, 1010, 260, w(8, 3, 'OIL RIG'), 'OIL: oxidation is loss\nRIG: reduction is gain', { size: 74, gap: 100, ding: true }); });
  wide(c(8, 4), next(8), () => { K.path('M160 260 L560 256 L570 800 L800 800', { t: c(8, 4), dur: 0.7, width: 7 }); T(360, 170, 'sugar', c(8, 4) + 0.3, 58); T(700, 820, 'oxygen', c(8, 4) + 0.5, 58); dot(500, 225, 24, w(8, 4, 'electrons'), E); down(640, 270, 760, w(8, 4, 'in one go')); K.txt(170, 520, 'fire: all heat', { t: w(8, 4, 'as heat'), size: 60 });
    K.txt(1000, 180, 'What would you [change]?', { t: w(8, 4, 'what would you'), size: 76, font: 'k', out: c(8, 6) }); think(8, 5, 1330, 340);
    K.path('M1000 260 L1180 260 L1180 370 L1330 370 L1330 480 L1480 480 L1480 590 L1630 590 L1630 700 L1780 700 L1780 800', { t: w(8, 6, 'a staircase'), dur: 1.4, width: 7 }); [[1090, 228], [1255, 338], [1405, 448], [1555, 558], [1705, 668]].forEach(([x, y], i) => dot(x, y, 22, w(8, 6, 'a staircase') + 0.6 + i * 0.3, E));
    K.path(ell(1180, 620, 90, 90) + 'M1090 620 h180 M1180 530 v180 M1116 556 l128 128 M1244 556 l-128 128', { t: w(8, 6, 'a wheel'), dur: 0.8, width: 6 }); K.txt(1000, 860, 'steps, with a [wheel] on them', { t: w(8, 6, 'a wheel'), size: 66, font: 'k' }); });

  // ===== VO09 carrying the electrons [taxi → 3D B1 → 2D] =====
  const taxi = (x, y, s, t, full, tF) => { const P = (a, b) => `${x + a * s} ${y + b * s}`;
    K.path(`M${P(0, 60)} L${P(30, 60)} L${P(60, 20)} L${P(150, 20)} L${P(185, 60)} L${P(230, 64)} L${P(230, 100)} L${P(0, 100)} Z`, { t, dur: 0.7, width: 6, fill: '#FFF3CF' }); K.path(ell(x + 50 * s, y + 104 * s, 20 * s, 20 * s) + ell(x + 180 * s, y + 104 * s, 20 * s, 20 * s), { t: t + 0.3, dur: 0.4, width: 6, fill: '#D8D0C0', sfx: false });
    if (full) { dot(x + 90 * s, y + 42 * s, 13 * s, tF, E); dot(x + 128 * s, y + 42 * s, 13 * s, tF + 0.25, E); } };
  wide(K.S[9], c(9, 2) - 0.1, () => { B(960, 90, 'keep electrons [away] from oxygen… for now', w(9, 0, 'keep the electrons'), 64); taxi(180, 330, 2.6, w(9, 1, 'an empty taxi')); T(480, 690, 'NAD⁺', w(9, 1, 'called NAD'), 84, { font: 'k' });
    K.arrow(840, 490, 1040, 490, w(9, 1, 'takes two'), { bend: 0, width: 8, sfx: false }); T(940, 400, '2 electrons', w(9, 1, 'two electrons'), 54); taxi(1120, 330, 2.6, w(9, 1, 'takes two') + 0.4, true, w(9, 1, 'into the taxi')); T(1420, 690, 'NADH', w(9, 1, 'called NADH'), 84, { font: 'k' }); });
  F3seq(3, [[c(9, 2), 5], [c(9, 4), 18]]);
  K.cine(c(9, 2), c(9, 4) - 0.1, () => { K.txt(120, 120, 'FAD → FADH₂', { t: w(9, 2, 'FAD'), size: 76, font: 'k' }); K.txt(120, 230, 'same job, stays on its enzyme', { t: w(9, 2, 'stays attached'), size: 58 }); K.txt(120, 860, 'loaded by [dehydrogenases]', { t: w(9, 3, 'dehydrogenases'), size: 80, font: 'k' }); });
  K.page(c(9, 4), next(9), () => { K.theoOut(c(9, 4) - 0.3, next(9) + 0.1); K.txt(120, 130, 'sugar oxidised, [no oxygen] touched it', { t: w(9, 4, "We've oxidised"), size: 72, font: 'k' }); K.txt(120, 250, 'oxidation = losing electrons', { t: w(9, 4, 'means losing'), size: 60 });
    K.txt(120, 450, 'niacin (vitamin B3) → NAD', { t: w(9, 5, 'niacin'), size: 72, font: 'k' }); K.txt(120, 570, 'What if you had almost none?', { t: w(9, 5, 'what would you'), size: 62, out: c(9, 7) }); think(9, 6, 1560, 300);
    K.txt(120, 580, 'short of taxis: skin, gut, brain', { t: w(9, 7, 'the skin'), size: 62 }); K.txt(120, 690, 'dermatitis · diarrhoea · dementia', { t: w(9, 7, 'dermatitis'), size: 62 }); K.txt(120, 810, '= [pellagra]', { t: w(9, 7, 'pellagra'), size: 92, font: 'k' }); });

  // ===== VO10 the staircase [3D C → 2D sum → Flow 03] =====
  F3seq(5, [[K.S[10], 0], [c(10, 2), 5], [c(10, 3), 21]]);
  K.cine(K.S[10], c(10, 3) - 0.1, () => { K.txt(120, 110, 'height, measured in volts', { t: w(10, 1, 'in volts'), size: 64 }); K.txt(120, 200, '= [redox potential]', { t: w(10, 1, 'redox potential'), size: 80, font: 'k' }); K.txt(120, 320, 'more negative = higher up', { t: w(10, 1, 'More negative'), size: 58 });
    K.txt(120, 700, 'NADH: −0.3 V', { t: w(10, 2, 'minus nought'), size: 66 }); K.txt(120, 790, 'oxygen: +0.8 V', { t: w(10, 2, 'plus nought'), size: 66 }); K.txt(120, 890, 'drop: a bit over [1 volt]', { t: w(10, 2, 'one volt'), size: 76, font: 'k' }); });
  wide(c(10, 3), c(10, 6) - 0.1, () => { B(960, 170, '1 volt: sounds tiny', c(10, 3) + 0.2, 84, { out: w(10, 3, 'two hundred') - 0.3 }); B(960, 170, '2 electrons, 1 volt = [220] kJ/mol', w(10, 3, 'two hundred'), 84); T(960, 330, 'one ATP costs about 30', w(10, 3, 'one ATP'), 66); B(960, 520, 'How many ATP is that?', w(10, 4, 'how many'), 84); think(10, 5, 960, 660); });
  FL(c(10, 6), next(10), 3);
  K.cine(c(10, 6), next(10), () => { K.txt(120, 120, '220 ÷ 30 ≈ 7', { t: w(10, 6, 'About seven'), size: 92, font: 'k' }); K.txt(120, 260, 'a real cell: about [2.5]', { t: w(10, 6, 'two and a half'), size: 72, font: 'k' }); K.txt(120, 370, 'some is always lost as heat', { t: w(10, 6, 'lost as heat'), size: 56 }); K.txt(120, 860, '[electron transport chain]', { t: w(10, 7, 'electron transport'), size: 80, font: 'k' }); });

  // ===== VO11 back to the table =====
  K.page(K.S[11], c(11, 2) - 0.1, () => { K.theoOut(K.S[11] - 0.3, c(11, 2) + 0.1); K.theo('listen', 1180, 430, 630, { t: K.S[11] + 0.3 }); K.txt(120, 170, '[You] finish it', { t: w(11, 0, 'finish this one'), size: 100, font: 'k' }); K.txt(120, 370, 'same sugar, same fall', { t: w(11, 0, 'exactly the same'), size: 64 });
    K.txt(120, 510, 'Why no flame?', { t: w(11, 0, "why yours"), size: 76, font: 'k' }); K.txt(120, 630, 'Why do you get work?', { t: w(11, 0, 'why you get'), size: 76, font: 'k' }); think(11, 1, 980, 700); });
  wide(c(11, 2), next(11), () => { T(960, 70, 'what your answer needs', c(11, 2) + 0.3, 66); [['1  enzymes', 'lower the bump', 'enzymes lower'], ['2  steps', 'electrons come down a staircase', 'in steps'], ['3  ATP', 'rebuilt, then tied to uphill jobs', 'rebuild ATP']].forEach(([a, b, q], i) => { const t = w(11, 2, q), y = 200 + i * 230; K.txt(260, y, '[' + a.slice(3) + ']', { t, size: 100, font: 'k' }); K.txt(820, y + 25, b, { t: t + 0.4, size: 66 }); }); });

  // ===== VO12 exam words =====
  card3(K.S[12], c(12, 4), 5, 6);
  K.page(K.S[12], c(12, 2) - 0.1, () => K.compare(X, 200, { title: 'Exergonic', t: w(12, 1, 'negative'), items: [['ΔG [negative]', w(12, 1, 'negative')], ['spontaneous', w(12, 1, 'spontaneous')]] }, { title: 'Endergonic', t: w(12, 1, 'One with'), items: [['ΔG [positive]', w(12, 1, 'positive')], ['needs energy put in', w(12, 1, 'needs an input')]] }, { w: 490, size: 52, titleSize: 64, gap: 95 }));
  K.page(c(12, 2), c(12, 3) - 0.1, () => { K.heading('Coupling', c(12, 2)); stk(X - 20, 280, 1010, 280, w(12, 2, 'driven by'), 'endergonic + ATP hydrolysis\n→ overall ΔG is negative', { size: 62, gap: 105, ding: true }); });
  K.page(c(12, 3), c(12, 4) - 0.1, () => { K.heading('High-energy compound', c(12, 3)); K.txt(X, 280, 'releases about as much as ATP, or more', { t: w(12, 3, 'as much as'), size: 56 }); K.txt(X, 480, '[substrate-level phosphorylation]', { t: w(12, 3, 'substrate-level'), size: 58, font: 'k' }); K.txt(X, 590, 'hands its phosphate straight to ADP', { t: w(12, 3, 'hands its'), size: 56 }); });
  wide(c(12, 4), next(12), () => { B(960, 90, 'One last name', c(12, 4) + 0.2, 68, { out: w(12, 4, 'delta G nought') - 0.3 }); B(960, 90, 'ΔG°′ = the drop under [standard] conditions', w(12, 4, 'delta G nought'), 68); T(960, 215, 'real cell: depends on how much is around', w(12, 4, 'In a real cell'), 58);
    B(960, 370, 'ΔG°′ = +5, no ATP, but it runs. How?', w(12, 5, 'plus five'), 72, { out: c(12, 7) }); think(12, 6, 960, 520);
    B(960, 370, 'something keeps taking the [product] away', w(12, 7, 'Something'), 72); [0, 1, 2, 3, 4, 5].forEach(i => { const x = 480 + i * 170, t = w(12, 7, 'a queue') + i * 0.12; dot(x, 590, 30, t, '#EFE3C8'); K.path(`M${x - 34} 720 Q ${x} 610 ${x + 34} 720`, { t, dur: 0.3, width: 5, sfx: false }); });
    K.arrow(1400, 640, 1620, 640, w(12, 7, 'leaving'), { bend: 0, width: 8, sfx: false }); B(960, 830, 'standard ΔG [+5], real ΔG below zero', w(12, 7, 'the real delta'), 72); });

  // ===== VO13 close =====
  wide(K.S[13], c(13, 1) - 0.2, () => { T(960, 60, 'one idea, over and over', K.S[13] + 0.3, 66); stk(300, 190, 1320, 300, w(13, 0, 'Things only'), 'Things only run downhill.\nTo go up, tie yourself to a bigger fall.', { size: 68, gap: 115 }); [['a sack', 'a sack'], ['a phosphate', 'a phosphate'], ['ATP itself', 'ATP itself']].forEach(([s, q], i) => T(480 + i * 480, 650, s, w(13, 0, q), 66)); });
  K.endScreen(c(13, 1), { title: 'Krebs cycle\n& PDH', titleT: w(13, 1, 'pyruvate'), sub: 'follow the sugar, fill the taxis', bye: 'See you there.', byeT: c(13, 2), sources: 'Lehninger · Harper · Lippincott · Guyton & Hall' });
  K.page(c(13, 1) + 1.8, K.END + 1, () => K.txt(960, 875, 'free summary sheet: link in the description', { t: w(13, 1, 'summary sheet'), size: 44, color: SOFT, align: 'center', silent: true }));
});
