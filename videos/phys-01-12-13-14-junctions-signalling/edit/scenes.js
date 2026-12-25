// Junctions and signalling as one lecture (VO01-VO14): how a healthy-looking gut can drain you of litres of water.
// Data only: builders live in tools/kit.js. One picture runs through part two: the stairwell light with a button outside and a timer in the wall.
// Every "pause" line gets think(v, line): the question stays up with a countdown before the answer.
// Flow frame sets (renders/phys-01-12-13-14-junctions-signalling/flow, 24 fps; placeholders until the owner's clips arrive):
//   01 hands filling a cup from a cloudy stream · 02 cobblestone sheet of cells · 03 tunnels joining two cells · 04 one receptor, signal multiplying · 05 radio mast at dusk
// 3D frame sets (renders/p01121314/3d, 24 fps) come from edit/3d.html (beats in its header):
//   c01 = A three junctions (30 s): 0-8 overview (2.0 SEAL · 3.5 STICK · 5.0 SHARE glow) · 8-14 tight junction zips · 14-20 desmosome · 20-30 gap junction (ring 20.5-23, dock 23.2-25, ions 25-30)
//   c02 = B G-protein switch (25 s): 0-4 rest (GDP) · 4-6.5 hormone docks · 7-9.5 GDP out, GTP in · 10-12.5 alpha slides to cyclase · 12.5-18.5 cAMP + timer ring fills · 18.5-19.5 GTP cut, off
//   c03 = C Gq pathway (23 s): 2.5-5 alpha to PLC · 5.5/7/8.5 PIP2 cut (IP3 off, DAG gold) · 9.5-13 IP3 to ER · 12.5-17 Ca²⁺ bursts · 17-21 PKC binds DAG + Ca²⁺ (lit 20.3)
//   c04 = D cholera variant (16 s): 0.5-3.5 toxin locks onto alpha · 3-8 timer ring jams, turns plum · 6-9 hormone leaves, alpha stays lit · 8-16 cAMP floods
// The 3D draws the GTPase timer ring itself (no 2D timer icon on top of it). GTP and DAG glow gold in the 3D: they get white-ink circles.
// Label targets: AN below holds anchor positions (1920×1080) from `node tools/proj3d.js "<3d.html>?s=A" <times>`; F3 returns f(x) = the video time
// at which the 3D clip reaches its own second x (f.inv(t) = the clip second at video time t), so labels follow the 3D beats whatever the voice timing.
Kit({
  vid: '/videos/phys-01-12-13-14-junctions-signalling', n: 14,
  sets: {
    flow: { frames: '/renders/phys-01-12-13-14-junctions-signalling/flow', clips: 'videos/phys-01-12-13-14-junctions-signalling/clips' },
    '3d': { frames: '/renders/p01121314/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const WH = '#FFFFFF';
  const next = v => K.next(v);
  const FLOW = { 1: 'cloudy stream', 2: 'cobblestone cells', 3: 'tunnels between cells', 4: 'receptor signal', 5: 'radio mast' };
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: 0.5, label: `Flow 0${n} ${FLOW[n]}`, ...o });
  const cardF = (t0, t1, n, o = {}) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, label: `Flow 0${n}\n${FLOW[n]}`, ...o });
  const F3 = (t0, t1, n, from, to, o = {}) => { const speed = Math.min(o.max || 1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed, off: Math.round(from * 24), label: o.label || `3D ${'ABCD'[n - 1]}` });
    const f = x => t0 + (x - from) / speed; f.inv = t => from + (t - t0) * speed; f.end = t1; return f; };
  const card3 = (t0, t1, n, from, o = {}) => K.clip(t0, t1, '3d:0' + n, { speed: 0.25, off: Math.round(from * 24), label: `3D ${'ABCD'[n - 1]}`, ...o });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  // sticky whose lines are cued one by one: lines = [[text, t], ...]
  const stkL = (x, y, wd, h, t, lines, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? true, title: o.title });
    lines.forEach(([s, tt], i) => K.txt(p.x, p.y + i * (o.gap || 76), s, { t: tt, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const whatIf = (y, h, t, lines, o = {}) => { K.box(X - 10, y, o.w || 1010, h, t - 0.2, { fill: '#FFFDF7', sfx: false });
    K.txt(X + 20, y + 20, 'What if…', { t, size: 46, color: RED, font: 'k' });
    lines.forEach(([s, tt, lo = {}], i) => K.txt(X + 20, y + 90 + i * (o.gap || 66), s, { t: tt, size: 48, ...lo })); };

  // ---- 3D anchors: [clip second, x, y] keyframes (1920×1080), linear in between ----
  const AN = {
    A: { tight: [[0.5, 1140, 273], [4, 1129, 252], [7.9, 1116, 226]], desmo: [[0.5, 1140, 520], [7.9, 1118, 506]], gap: [[0.5, 1138, 712], [7.9, 1118, 722]],
      apical: [[0.5, 953, 151], [4, 929, 120], [7.9, 902, 86]], basolateral: [[0.5, 760, 756], [4, 726, 754], [7.9, 690, 749]],
      claudins: [[9, 1356, 467], [12.5, 1364, 459], [14, 1364, 459]],
      plaque: [[14.5, 1029, 430], [16, 1014, 423], [17.5, 997, 415], [19.5, 972, 403]], cadherins: [[14.5, 1218, 512], [17.5, 1206, 506], [19.5, 1197, 502]],
      filaments: [[14.5, 403, 668], [16, 349, 672], [17.5, 288, 677], [19.5, 194, 685]],
      connexon: [[20.5, 1129, 411], [22, 1127, 406], [23.5, 1118, 396], [25, 965, 407], [29.5, 947, 411]], channel: [[20.5, 1152, 540], [23.5, 1151, 540], [25, 1091, 538], [29.5, 1079, 540]] },
    B: { receptor: [[0, 1040, 210], [4, 1065, 213], [6.5, 1073, 120], [8, 1052, 105], [9.5, 994, 87], [12.5, 793, 51], [22, 965, 161]],
      hormone: [[6.5, 1152, 263], [8, 1131, 250], [9.5, 1076, 234], [10.5, 1049, 228], [12.5, 877, 189], [18.5, 888, 165]],
      alpha: [[0, 1135, 827], [4, 1163, 844], [6.5, 1180, 824], [9.5, 1104, 801], [10.5, 1138, 794], [12.5, 1457, 708], [16, 1446, 676], [18.5, 1439, 658], [19.5, 1470, 679]],
      beta: [[0, 944, 795], [4, 967, 810], [8, 939, 781]], gamma: [[0, 955, 663], [4, 978, 676], [8, 952, 629]], gdp: [[0, 1099, 782], [4, 1126, 799], [6.5, 1139, 772]],
      gtp: [[9.5, 1061, 748], [10.5, 1096, 740], [12.5, 1428, 656], [14, 1426, 648], [16, 1417, 624], [18.5, 1411, 606]],
      cyclase: [[4, 1836, 870], [10.5, 1827, 820], [12.5, 1614, 746], [16, 1599, 715], [18.5, 1590, 697]], camp: [[12.5, 1589, 709], [14, 1778, 918], [16, 1856, 1037]],
      timer: [[10.5, 1115, 558], [12.5, 1433, 488], [14, 1430, 482], [16, 1422, 464], [18.5, 1416, 449], [19.5, 1447, 470]] },
    C: { gq: [[1, 886, 773], [3, 758, 773], [5, 848, 762], [6, 832, 757], [7, 793, 748], [8.5, 732, 733]],
      plc: [[1, 1254, 738], [3, 1151, 731], [5, 1071, 727], [6, 1055, 723], [7, 1019, 714], [8.5, 961, 699], [9.5, 944, 695], [19, 822, 568], [20.5, 796, 719]],
      pip2: [[5, 1556, 587], [6, 1542, 583], [7, 1508, 573], [8.5, 1454, 557]], ip3: [[7, 1222, 653], [8.5, 1161, 803], [9.5, 1147, 831], [11, 1107, 793], [12.5, 1051, 617]],
      dag: [[5, 1421, 530], [6, 1405, 525], [7, 1370, 515], [8.5, 1314, 499], [9.5, 1299, 495], [11, 1242, 318], [19, 1181, 367], [20.5, 1200, 493]],
      er: [[11, 1594, 1057], [12.5, 1520, 833], [14, 1505, 819], [15.5, 1483, 844], [17, 1471, 858]],
      calcium: [[12.5, 1144, 478], [14, 1371, 375], [15.5, 1433, 321], [17, 1474, 331], [19, 1616, 499], [20.5, 1654, 620]], pkc: [[17, 1678, 449], [19, 1368, 546], [20.5, 1228, 636]] },
    D: { gtp: [[0.5, 1359, 691], [3.5, 1340, 689], [5, 1344, 677], [6.5, 1359, 640], [8, 1367, 620], [11, 1372, 594], [15.5, 1378, 556]],
      timer: [[0.5, 1366, 522], [3.5, 1348, 511], [5, 1352, 502], [6.5, 1366, 478], [8, 1373, 465], [11, 1377, 457], [15.5, 1383, 445]],
      toxin: [[2, 1629, 843], [3.5, 1438, 609], [5, 1440, 599], [8, 1452, 551], [11, 1447, 533], [15.5, 1439, 507]],
      camp: [[0.5, 1812, 1090], [8, 1890, 1122], [13, 1800, 998], [15.5, 1737, 912]] },
  };
  const at = (sc, nm, s) => { const k = AN[sc][nm]; if (s <= k[0][0]) return k[0].slice(1);
    for (let i = 1; i < k.length; i++) if (s <= k[i][0]) { const [t0, x0, y0] = k[i - 1], [t1, x1, y1] = k[i], f = (s - t0) / (t1 - t0); return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]; }
    return k[k.length - 1].slice(1); };
  // ptr: Caveat note with an arrow from its nearest edge to (tx, ty); o.out fades note + arrow (moving targets)
  const ptr = (x, y, s, tx, ty, t, o = {}) => { const size = o.size || 54, font = o.font || 'c';
    K.txt(x, y, s, { t, size, font, out: o.out, color: o.color });
    const wd = K.measure(s, size, font); let sx, sy;
    if (tx < x - 10) { sx = x - 20; sy = y + size * 0.6; } else if (tx > x + wd + 10) { sx = x + wd + 20; sy = y + size * 0.6; }
    else { sx = Math.min(Math.max(tx, x + 20), x + wd - 20); sy = ty > y ? y + size * 1.2 : y - 8; }
    return K.arrow(sx, sy, tx, ty, t + 0.4, { width: 5, sfx: false, out: o.out, color: o.color }); };
  const lab3 = (f, sc, nm, x, y, s, t, o = {}) => { const [tx, ty] = at(sc, nm, f.inv(t + 0.6)); return ptr(x, y, s, tx + (o.dx || 0), ty + (o.dy || 0), t, o); };
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 `;
  const dot = (cx, cy, r, t, fill, o = {}) => K.path(ell(cx, cy, r, r), { t, dur: 0.25, width: 3, fill, sfx: false, ...o });
  const wide = (t0, t1, fn) => { K.theoOut(t0 - 0.3, t1 + 0.1); return K.page(t0, t1, fn); };
  const N = (x, y, s, t, size = 60, o = {}) => K.txt(x, y, s, { t, size, ...o });                            // Caveat, left
  const NK = (x, y, s, t, size = 80, o = {}) => K.txt(x, y, s, { t, size, font: 'k', ...o });                 // Kalam, left
  const T = (x, y, s, t, size = 60, o = {}) => N(x, y, s, t, size, { align: 'center', ...o });
  const B = (x, y, s, t, size = 80, o = {}) => NK(x, y, s, t, size, { align: 'center', ...o });
  const think = (v, i, x = 1790, y = 300) => { const p = K.T[v][i], t0 = K.S[v] + p.start, n = Math.round(p.end - p.start);
    for (let k = 0; k < n; k++) { K.txt(x, y, String(n - k), { t: t0 + k, size: 200, font: 'k', pop: true, out: t0 + k + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: t0 + k, s: 'ui/soft-tick', v: 0.5 }); } };
  const GUT = '#F6D9C8', SKIN = '#F1D2B0', WAT = '#4F8FC0', GO = '#FFD45C';
  // a row of n cells: x, y = top left; gap between cells; zips on top, rivets between
  const row = (x, y, n, cw, ch, t, fill, o = {}) => { for (let i = 0; i < n; i++) { const X0 = x + i * (cw + (o.gap ?? 6));
    K.path(`M${X0} ${y} L${X0 + cw} ${y} L${X0 + cw} ${y + ch} L${X0} ${y + ch} Z`, { t: t + i * 0.06, dur: 0.4, width: 5, fill, sfx: false }); dot(X0 + cw / 2, y + ch * 0.62, Math.min(cw, ch) * 0.17, t + 0.3 + i * 0.06, '#C98F86'); } };
  const drop = (x, y, t, s = 1) => K.path(`M${x} ${y} C ${x - 26 * s} ${y + 40 * s}, ${x - 24 * s} ${y + 62 * s}, ${x} ${y + 64 * s} C ${x + 24 * s} ${y + 62 * s}, ${x + 26 * s} ${y + 40 * s}, ${x} ${y} Z`, { t, dur: 0.35, width: 4, color: WAT, fill: '#CFE5F5', sfx: false });
  // stairwell light: button (left), bulb (top), timer (right). on = light comes on; off = goes off; tT = timer arc
  const stairs = (x, y, t, o = {}) => { K.path(`M${x} ${y + 520} h110 v-80 h110 v-80 h110 v-80 h110 v-80 h110`, { t, dur: 0.9, width: 7, sfx: false });
    K.box(x - 10, y + 250, 70, 100, t + 0.4, { sfx: false, fill: '#FFFFFF' }); dot(x + 25, y + 300, 17, t + 0.5, '#D9CBB4');
    if (o.on) K.path(ell(x + 300, y + 60, 150, 105), { t: o.on, dur: 0.3, width: 1, color: GO, fill: 'rgba(255,212,92,.45)', out: o.off, sfx: false });
    K.path(`M${x + 300} ${y - 40} V ${y + 20} ` + ell(x + 300, y + 58, 40, 40), { t: t + 0.3, dur: 0.5, width: 6, sfx: false });
    if (o.timer) { K.path(ell(x + 640, y + 70, 62, 62), { t: o.timer, dur: 0.5, width: 6, fill: '#FFFFFF', sfx: false }); K.path(`M${x + 640} ${y + 70} L${x + 640} ${y + 26} M${x + 640} ${y + 70} L${x + 672} ${y + 88}`, { t: o.timer + 0.3, dur: 0.3, width: 6, sfx: false }); } };

  // ===== VO01 the gut that looks fine [Flow 01 → 2D row] =====
  FL(K.S[1], c(1, 1), 1);
  K.cine(K.S[1], c(1, 1) - 0.1, () => { NK(120, 760, 'next day: litres of watery stool', w(1, 0, 'litres of it'), 72); N(120, 870, 'he can die within [hours]', w(1, 0, 'he can die'), 66); });
  wide(c(1, 1), next(1), () => { N(200, 130, 'you\'d expect: ulcers, bleeding, holes', w(1, 1, "You'd expect ulcers"), 64); K.path(ell(960, 520, 620, 215), { t: w(1, 2, 'under a microscope'), dur: 0.8, width: 8, sfx: false, fill: '#FFFDF7' });
    row(505, 420, 7, 124, 200, w(1, 2, 'The cells are all'), GUT); B(960, 212, 'almost normal', w(1, 2, 'almost normal'), 60); B(960, 820, 'How does a healthy lining lose [litres]?', w(1, 3, 'How does'), 88); });

  // ===== VO02 first guess: leaking [Flow 02 → 2D → 3D A tight → 2D] =====
  cardF(K.S[2], c(2, 2), 2);
  K.page(K.S[2], c(2, 2) - 0.1, () => { NK(X, 160, 'Guess 1: it leaks', c(2, 0), 84); N(X, 280, '[between] the cells', w(2, 0, 'between the cells'), 64); N(X, 480, 'one single layer', w(2, 1, 'one single'), 62); N(X, 580, 'food, bacteria | your blood', w(2, 1, "there's food"), 62); });
  { const f = F3(c(2, 2), c(2, 3), 1, 8, 14); K.cine(c(2, 2), c(2, 3) - 0.1, () => { NK(120, 120, 'the zip = [tight junction]', w(2, 2, 'tight junction'), 76); lab3(f, 'A', 'claudins', 700, 860, 'claudins', w(2, 2, 'the claudins')); }); }
  wide(c(2, 3), c(2, 4) - 0.1, () => { row(330, 330, 3, 380, 400, c(2, 3), GUT, { gap: 60 }); K.arrow(740, 200, 740, 860, w(2, 3, 'between the cells'), { bend: 0, width: 9, head: 30, color: WAT, sfx: false }); B(740, 110, 'between', w(2, 3, 'between the cells'), 64);
    K.arrow(1395, 200, 1395, 860, w(2, 3, 'through a cell'), { bend: 0, width: 9, head: 30, color: WAT, sfx: false }); B(1395, 110, 'through: [the cell is in charge]', w(2, 3, 'in charge'), 60); });
  wide(c(2, 4), c(2, 6) - 0.1, () => { NK(200, 180, 'kidney tubule: loose', w(2, 4, "they're loose"), 80); N(200, 300, 'takes back lots of salt and water', w(2, 4, 'take back'), 62); NK(200, 520, 'bladder: very [tight]', w(2, 4, 'very tight'), 80); N(200, 640, 'why?', w(2, 4, 'Why would'), 70, { out: c(2, 6) }); think(2, 5, 1400, 480); });
  wide(c(2, 6), next(2), () => { NK(200, 180, 'bladder: very [tight]', c(2, 6), 80); N(200, 310, 'so urine can\'t seep back into the blood', w(2, 6, 'would seep'), 64); NK(200, 570, 'Guess 1: it leaks between the cells', c(2, 7), 72); K.cross(1540, 620, w(2, 7, "isn't the main"), { width: 12 }); N(200, 700, 'the zips are mostly holding', w(2, 7, 'The zips'), 66); });

  // ===== VO03 second guess: torn [2D → 3D A desmosome → 2D blisters] =====
  { const f = F3(c(3, 2), c(3, 3), 1, 14, 20);
    wide(K.S[3], c(3, 2) - 0.1, () => { NK(200, 180, 'Guess 2: the wall is torn', c(3, 0), 92); N(200, 380, 'skin gets pulled all day', w(3, 1, 'gets pulled'), 66); N(200, 490, 'a zip isn\'t enough → [rivets]', w(3, 1, 'riveted'), 66); row(420, 690, 6, 170, 170, c(3, 1), SKIN); });
    K.cine(c(3, 2), c(3, 3) - 0.1, () => { NK(120, 110, 'the rivet = [desmosome]', w(3, 2, 'desmosome'), 76); lab3(f, 'A', 'cadherins', 1330, 860, 'cadherins', w(3, 2, 'cadherins')); N(120, 880, 'tied to strong fibres inside', w(3, 2, 'strong fibres'), 58); }); }
  wide(c(3, 3), c(3, 5) - 0.1, () => { row(420, 330, 6, 170, 170, c(3, 3), SKIN); row(420, 506, 6, 170, 170, c(3, 3) + 0.2, SKIN); B(960, 130, 'the immune system attacks the rivets', w(3, 3, 'attacks'), 72); B(960, 800, 'What would you see?', w(3, 3, 'What would'), 84); think(3, 4, 1700, 380); });
  wide(c(3, 5), c(3, 7) - 0.1, () => { const sheet = (x0, y, n, t) => row(x0, y, n, 118, 92, t, SKIN);
    sheet(140, 330, 6, c(3, 5)); K.path('M170 520 Q 510 410 850 520 Q 510 580 170 520 Z', { t: w(3, 5, 'fluid fills'), dur: 0.6, width: 5, color: WAT, fill: '#CFE5F5', sfx: false }); sheet(140, 580, 6, c(3, 5) + 0.2);
    NK(140, 730, '[pemphigus] vulgaris', w(3, 5, 'pemphigus'), 64); N(140, 830, 'cell lets go of cell: soft, bursts', w(3, 5, 'soft'), 56);
    sheet(1040, 290, 6, w(3, 6, 'There the attack')); sheet(1040, 388, 6, w(3, 6, 'There the attack') + 0.1); K.path('M1070 570 Q 1410 480 1750 570 Q 1410 630 1070 570 Z', { t: w(3, 6, 'lifts off'), dur: 0.6, width: 5, color: WAT, fill: '#CFE5F5', sfx: false }); K.path('M1040 640 H 1790', { t: w(3, 6, 'its base'), dur: 0.5, width: 10, sfx: false });
    NK(1040, 730, 'pemphig[oid]', w(3, 6, 'pemphigoid'), 64); N(1040, 830, 'sheet lifts off its base: tense', w(3, 6, 'tense'), 56); });
  wide(c(3, 7), next(3), () => { NK(200, 160, 'Guess 2: the wall is torn', c(3, 7), 76); K.cross(1240, 205, w(3, 7, 'looks nothing'), { width: 12 }); row(330, 400, 8, 150, 210, w(3, 7, 'the cells are healthy'), GUT);
    [420, 732, 1044, 1356].forEach((x, i) => { K.arrow(x, 390, x, 290, w(3, 8, 'pushing the water') + i * 0.15, { bend: 0, width: 9, head: 28, color: WAT, sfx: false }); }); B(960, 770, 'the healthy cells push it out [themselves]', w(3, 8, 'pushing the water'), 80); });

  // ===== VO04 who told them to? [Theo → 3D A gap → 2D four ways → Flow 05] =====
  K.page(K.S[4], c(4, 1) - 0.1, () => { K.theoOut(K.S[4] - 0.3, c(4, 1)); K.theo('think', 1330, 440, 620, { t: K.S[4] + 0.2 }); NK(120, 330, 'Who [told] them to?', w(4, 0, 'something must'), 110); });
  { const f = F3(c(4, 1), c(4, 2), 1, 20.5, 30); K.cine(c(4, 1), c(4, 2) - 0.1, () => { NK(120, 110, 'tunnels = [gap junctions]', w(4, 1, 'gap junctions'), 76); lab3(f, 'A', 'connexon', 380, 860, 'connexins', w(4, 1, 'connexins')); N(1200, 900, 'heart cells fire together', w(4, 1, 'heart muscle'), 56); }); }
  wide(c(4, 2), c(4, 6) - 0.1, () => { B(960, 90, 'How [far] does the message travel?', w(4, 2, 'how far'), 76);
    [['a note to myself', 'autocrine', 3, 'a note', 'autocrine'], ['this room', 'paracrine', 4, 'the people', 'paracrine'], ['one phone line', 'a nerve', 5, 'phone one', 'a nerve']].forEach(([a, b, l, q1, q2], i) => { const y = 280 + i * 210; NK(240, y, a, w(4, l, q1), 72); K.arrow(880, y + 55, 1080, y + 55, w(4, l, q2) - 0.2, { bend: 0, sfx: false }); NK(1130, y, '[' + b + ']', w(4, l, q2), 78); });
    N(1130, 592, 'histamine from a mosquito bite', w(4, 4, 'a mosquito'), 50, { color: SOFT }); });
  FL(c(4, 6), next(4), 5);
  K.cine(c(4, 6), next(4), () => { NK(120, 760, 'the radio = a [hormone]', w(4, 6, 'a hormone'), 88); N(120, 880, 'in the blood: every cell gets it', w(4, 6, 'every cell'), 62); });

  // ===== VO05 who listens? =====
  wide(K.S[5], c(5, 3) - 0.1, () => { const xs = [360, 660, 960, 1260, 1560]; xs.forEach((x, i) => { K.path(ell(x, 480, 105, 95), { t: K.S[5] + 0.3 + i * 0.08, dur: 0.4, width: 5, fill: '#F3E7D3', sfx: false }); dot(x, 500, 26, K.S[5] + 0.6, '#C98F86'); [[-60, 0], [10, -30], [70, 10]].forEach(([a, b2], k) => dot(x + a, 270 + b2, 10, w(5, 0, 'every cell') + k * 0.1, '#E88A6A')); });
    B(960, 100, "Why doesn't [every] cell react?", w(5, 0, 'why doesn'), 84, { out: c(5, 2) }); think(5, 1, 1790, 420); B(960, 100, 'no receptor = no message', w(5, 2, "doesn't have"), 84);
    K.path('M935 395 v-34 h-22 v-26 M985 395 v-34 h22 v-26 M935 361 h50', { t: w(5, 2, 'the right receiver'), dur: 0.5, width: 9, sfx: false }); K.path(ell(960, 480, 120, 110), { t: w(5, 2, 'the right receiver') + 0.3, dur: 0.5, width: 12, color: GO, hl: true }); T(960, 640, '[receptor]', w(5, 2, 'a receptor'), 72, { font: 'k' }); });
  const tube = (cx, cy, r0, r1, t0, t1) => { K.path(ell(cx, cy, r0, r0), { t: t0, dur: 0.5, width: 6, color: SOFT, dash: '12 10' }); K.path(ell(cx, cy, r1, r1), { t: t1, dur: 0.5, width: 12, color: '#B5483E', fill: '#F7DAD3', sfx: false }); };
  wide(c(5, 3), c(5, 7) - 0.1, () => { B(960, 60, 'the same adrenaline', w(5, 3, 'Take adrenaline'), 80); tube(520, 400, 130, 70, w(5, 3, 'the vessels in your skin') - 0.4, w(5, 3, 'narrower')); tube(1400, 400, 130, 185, w(5, 3, 'the vessels in the muscles') - 0.4, w(5, 3, 'wider'));
    T(520, 610, 'skin: narrower', w(5, 3, 'narrower'), 62); T(1400, 610, 'leg muscle: wider', w(5, 3, 'wider'), 62); B(960, 790, 'How can it do two [opposite] things?', w(5, 4, 'how can'), 76, { out: c(5, 6) }); think(5, 5, 960, 300);
    B(520, 720, '[alpha 1]', w(5, 6, 'alpha one'), 80); B(1400, 720, '[beta 2]', w(5, 6, 'beta two'), 80); T(960, 890, 'different receptor, different wiring', w(5, 6, 'wired to do'), 62); });
  wide(c(5, 7), next(5), () => { K.path('M960 120 V 900', { t: c(5, 7), dur: 0.6, width: 16, sfx: false }); T(560, 130, 'outside', c(5, 7) + 0.4, 56, { color: SOFT }); T(1360, 130, 'inside', c(5, 7) + 0.4, 56, { color: SOFT }); K.box(850, 380, 90, 130, w(5, 7, 'a button'), { fill: '#FFFFFF', sfx: false }); dot(895, 445, 28, w(5, 7, 'a button') + 0.2, GO);
    B(480, 400, 'the button', w(5, 7, 'a button'), 80); K.path('M980 445 C 1120 445, 1080 300, 1220 300 S 1330 520, 1460 520', { t: w(5, 7, 'The wiring'), dur: 0.9, width: 7, sfx: false }); B(1400, 580, 'the [wiring] decides', w(5, 7, 'The wiring'), 72); });

  // ===== VO06 what the button is wired to [stairs → 3D B] =====
  wide(K.S[6], c(6, 2) - 0.1, () => { stairs(420, 260, w(6, 1, 'the light on'), { on: w(6, 1, 'the light comes on'), off: w(6, 1, 'goes off'), timer: w(6, 1, "there's a timer") }); N(150, 640, 'button', w(6, 1, 'You press'), 60); N(1150, 300, 'timer', w(6, 1, "there's a timer"), 60); NK(1150, 600, 'goes off [by itself]', w(6, 1, 'by itself'), 76); });
  { const pts = [[c(6, 2), 0], [c(6, 3), 4], [c(6, 4), 12.5], [next(6), 22]]; const f1 = F3(pts[0][0], pts[1][0], 2, 0, 4), f2 = F3(pts[1][0], pts[2][0], 2, 4, 12.6), f3 = F3(pts[2][0], pts[3][0], 2, 12.6, 21);
    K.cine(c(6, 2), c(6, 3) - 0.1, () => { lab3(f1, 'B', 'receptor', 420, 160, 'the button (receptor)', w(6, 2, 'The button'), { size: 58 }); lab3(f1, 'B', 'alpha', 1330, 920, 'the switch: [G protein]', w(6, 2, 'G protein'), { size: 60 }); });
    K.cine(c(6, 3), c(6, 4) - 0.1, () => { NK(120, 160, 'off = GDP', w(6, 3, 'called GDP'), 76); NK(120, 280, 'on = [GTP]', w(6, 3, 'called GTP'), 76); N(120, 400, 'slides over, turns on an enzyme', w(6, 3, 'turns on'), 56); });
    K.cine(c(6, 4), next(6), () => { NK(120, 160, 'the [timer]', w(6, 4, "here's the timer"), 84); N(120, 290, 'it cuts its own GTP → GDP', w(6, 4, 'cuts its own'), 60); NK(120, 860, 'the signal ends [by itself]', w(6, 5, 'ends by itself'), 80); }); }

  // ===== VO07 one press, millions of messages [Flow 04 → 2D gut cell] =====
  FL(K.S[7], c(7, 4), 4);
  K.cine(K.S[7], c(7, 4) - 0.1, () => { NK(120, 110, '[cyclic AMP], lots of it', w(7, 0, 'cyclic AMP'), 80); N(120, 240, 'hormone in the blood: a whisper', w(7, 1, 'hardly any'), 58); NK(120, 690, '1 → many → many more', w(7, 2, 'One button'), 72); N(120, 800, '1 adrenaline → millions of glucose', w(7, 2, 'one molecule'), 60); NK(120, 890, '= a [second messenger]', w(7, 3, 'second messenger'), 68); });
  const gutCell = (t) => { K.path('M560 330 q 40 -46 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 L1360 830 L560 830 Z', { t, dur: 0.8, width: 7, fill: GUT, sfx: false }); dot(760, 690, 60, t + 0.4, '#C98F86'); };
  wide(c(7, 4), next(7), () => { gutCell(c(7, 4)); T(960, 40, 'inside of the gut (food)', w(7, 4, 'faces the food'), 54, { color: SOFT }); B(1090, 730, 'cyclic AMP ↑', w(7, 4, 'When cyclic'), 64); K.box(925, 292, 90, 74, w(7, 4, 'opens a channel'), { fill: '#A9D3B0', sfx: false });
    K.arrow(970, 560, 970, 210, w(7, 4, 'chloride goes'), { bend: 0, width: 9, head: 28, sfx: false }); NK(1000, 440, 'chloride', w(7, 4, 'chloride goes'), 62); K.arrow(700, 560, 700, 210, w(7, 4, 'Sodium follows'), { bend: 0, width: 9, head: 28, sfx: false }); NK(480, 210, 'sodium', w(7, 4, 'Sodium follows'), 62);
    N(1420, 420, 'what follows the salt?', w(7, 4, 'So what follows'), 56, { out: c(7, 6) }); think(7, 5, 1640, 520); K.arrow(1250, 560, 1250, 210, w(7, 6, 'Water'), { bend: 0, width: 16, head: 40, color: WAT, sfx: false }); NK(1290, 210, '[water]', w(7, 6, 'Water'), 80);
    N(1420, 480, 'press → a little', w(7, 6, 'a little salt'), 58); N(1420, 570, 'timer runs down', w(7, 6, 'the timer runs'), 58); NK(1420, 660, 'it [stops]', w(7, 6, 'it stops'), 72); });

  // ===== VO08 breaking the timer [3D D → stairs] =====
  { const f = F3(K.S[8], c(8, 2), 4, 0, 5), f2 = F3(c(8, 2), c(8, 4), 4, 5, 15.5);
    K.cine(K.S[8], c(8, 3) - 0.1, () => { NK(120, 110, '[cholera toxin]', w(8, 0, 'cholera toxin'), 88); N(120, 250, 'not the button · not the enzyme', w(8, 0, "doesn't press"), 58); NK(120, 340, 'it breaks the [timer]', w(8, 0, 'breaks the timer'), 76); N(120, 860, 'What happens next?', w(8, 1, 'What happens'), 72, { out: c(8, 3) }); think(8, 2, 960, 380); });
    K.cine(c(8, 3), c(8, 4) - 0.1, () => { NK(120, 110, 'it stays [on]', w(8, 3, 'It stays on'), 88); ['cyclic AMP keeps rising|The enzyme', 'the channel stays open|The channel', 'chloride out → sodium → water|Chloride keeps'].forEach((s, i) => { const [a, q] = s.split('|'); N(120, 260 + i * 90, a, w(8, 3, q), 60); }); NK(120, 860, 'up to a [litre an hour]', w(8, 3, 'a litre an hour'), 80); }); }
  wide(c(8, 4), next(8), () => { stairs(200, 230, c(8, 4), { on: c(8, 4) + 0.3, timer: c(8, 4) + 0.3 }); K.cross(840, 300, c(8, 4) + 0.9, { width: 14 }); N(1080, 200, 'zips holding ✓', w(8, 4, 'The zips'), 64); N(1080, 300, 'rivets holding ✓', w(8, 4, 'the rivets'), 64); N(1080, 400, 'nothing torn ✓', w(8, 4, 'nothing is torn'), 64);
    NK(1080, 570, 'healthy cells,', w(8, 4, 'These cells'), 72); NK(1080, 680, 'an order that', w(8, 4, 'an order'), 72); NK(1080, 790, '[never ends]', w(8, 4, 'never ends'), 72); });

  // ===== VO09 how do you save him? =====
  wide(K.S[9], c(9, 4) - 0.1, () => { NK(180, 130, 'keep him alive until new cells grow', w(9, 0, 'grow new cells'), 72); N(180, 260, 'plain water: not absorbed well enough', w(9, 1, 'plain water'), 62); K.path('M180 560 H 1740 M180 700 H 1740', { t: c(9, 2), dur: 0.6, width: 7, color: SOFT, sfx: false });
    K.path(ell(960, 630, 150, 125), { t: w(9, 2, 'a carrier'), dur: 0.6, width: 7, fill: '#CFE0C4', sfx: false }); dot(915, 610, 32, w(9, 2, 'sodium and sugar'), '#F2A03D'); dot(1005, 610, 38, w(9, 2, 'sodium and sugar') + 0.3, '#FFFFFF'); N(1160, 440, 'sodium + sugar, [together]', w(9, 2, 'at the same time'), 60); K.arrow(960, 770, 960, 890, w(9, 2, 'takes them both'), { bend: 0, width: 9, head: 28, sfx: false });
    N(180, 440, 'the toxin leaves it alone', w(9, 2, "doesn't switch"), 58); NK(180, 830, "What's in his drink?", w(9, 3, 'what would you'), 76); think(9, 3 + 1, 1640, 760); });
  wide(c(9, 5), next(9), () => { K.path('M330 300 L390 800 L750 800 L810 300', { t: c(9, 5), dur: 0.6, width: 8, sfx: false }); K.path('M347 420 L390 796 L750 796 L793 420 Z', { t: c(9, 5) + 0.3, dur: 0.5, width: 2, color: '#9CC6E6', fill: '#DDEEF9', sfx: false }); B(570, 510, 'sugar', w(9, 5, 'Sugar'), 72); B(570, 620, '+ salt', w(9, 5, 'salt'), 72);
    NK(960, 200, '[oral rehydration solution]', w(9, 5, 'oral rehydration'), 64); N(960, 330, 'sugar + sodium in → water follows', w(9, 5, 'water follows'), 62); N(960, 430, 'too sick to drink: vein first', w(9, 5, 'too sick'), 58, { color: SOFT }); NK(960, 640, 'it works [because] the', w(9, 6, 'it only works'), 72); NK(960, 750, 'cells are healthy', w(9, 6, "aren't damaged"), 72); });

  // ===== VO10 the other switches [2D pedals → 3D C] =====
  wide(K.S[10], c(10, 5) - 0.1, () => { B(960, 60, 'cyclic AMP', c(10, 0) + 0.5, 72); K.path(ell(960, 105, 240, 70), { t: c(10, 0) + 0.5, dur: 0.5, width: 5, sfx: false }); NK(260, 260, '[Gs] stimulates', w(10, 0, 'called Gs'), 76); N(260, 370, 'the accelerator', w(10, 1, 'the accelerator'), 62); NK(1160, 260, '[Gi] inhibits', w(10, 1, 'called Gi'), 76); N(1160, 370, 'the brake', w(10, 1, 'the brake'), 62);
    N(260, 480, 'adrenaline: heart faster', w(10, 2, 'Adrenaline'), 58); N(1160, 480, 'vagus nerve: heart slower', w(10, 2, 'The vagus'), 58); NK(260, 660, 'whooping cough: Gi stuck [off]', w(10, 3, 'whooping cough'), 72); N(260, 780, 'cyclic AMP: up or down?', w(10, 3, 'What happens to'), 66, { out: c(10, 5) }); think(10, 4, 1640, 640); });
  wide(c(10, 5), c(10, 6) - 0.1, () => { B(960, 160, 'cyclic AMP goes [up] as well', c(10, 5), 88); NK(260, 450, 'cholera: jams the accelerator', w(10, 5, 'Cholera'), 76); NK(260, 620, 'whooping cough: cuts the [brake]', w(10, 5, 'whooping cough'), 76); });
  { const t0 = c(10, 6), t1 = next(10), a = w(10, 6, 'IP3 goes'), b = w(10, 6, 'When adrenaline'), f = F3(t0, a, 3, 2.5, 9.5), f2 = F3(a, b, 3, 9.5, 14), f3 = F3(b, t1, 3, 14, 17.5);
    K.cine(t0, t1, () => { NK(120, 110, '[Gq]', w(10, 6, 'called Gq'), 100); N(120, 260, 'cuts a membrane fat in two:', w(10, 6, 'cuts a fat'), 58); NK(120, 340, 'IP3 + DAG', w(10, 6, 'called IP3'), 72); N(120, 460, 'IP3 → [calcium] floods in', w(10, 6, 'calcium stores'), 62); N(120, 880, 'skin vessels: calcium → squeeze', w(10, 6, 'the vessels in your skin'), 62); }); }

  // ===== VO11 fast and slow =====
  wide(K.S[11], c(11, 5) - 0.1, () => { K.arrow(200, 520, 1760, 520, K.S[11] + 0.5, { bend: 0, width: 8, head: 34, sfx: false });
    [[330, 'milliseconds', 'a channel', 'nerve → muscle', 1, 'in milliseconds', 'itself a channel'], [730, 'seconds', 'G protein', 'adrenaline', 2, 'in seconds', 'the G proteins'], [1140, 'minutes–hours', 'an enzyme', 'insulin', 3, 'minutes to hours', 'an enzyme'], [1560, 'hours–days', 'changes [genes]', 'steroids', 4, 'which genes', 'inside the cell']].forEach(([x, a, b2, e, l, q1, q2]) => { dot(x, 520, 16, w(11, l, q1), GO); B(x, 400, a, w(11, l, q1), 58); T(x, 570, b2, w(11, l, q2), 62); T(x, 660, e, w(11, l, q2) + 0.4, 52, { color: SOFT }); });
    B(960, 150, 'four kinds of receiver', w(11, 0, 'other kinds'), 76); });
  wide(c(11, 5), next(11), () => { NK(200, 200, 'steroid → gene → new protein', w(11, 5, 'switch on a gene'), 80); N(200, 340, 'how long does that take?', w(11, 5, 'how long'), 68, { out: c(11, 7) }); think(11, 6, 1600, 330); NK(200, 340, '= [hours]', c(11, 7), 100); N(200, 580, 'sudden severe allergic reaction:', w(11, 7, 'a sudden'), 64); NK(200, 680, 'adrenaline first, not a steroid', w(11, 7, 'adrenaline can'), 76); });

  // ===== VO12 now you explain it =====
  K.page(K.S[12], c(12, 2) - 0.1, () => { K.theoOut(K.S[12] - 0.3, c(12, 2) + 0.1); K.theo('listen', 1180, 430, 630, { t: K.S[12] + 0.3 }); NK(120, 170, '[You] explain it', w(12, 0, 'you explain'), 100); N(120, 370, 'the lining looks healthy.', w(12, 0, 'looks healthy'), 68); N(120, 470, 'why is he losing litres?', w(12, 0, 'why is he'), 68); N(120, 640, 'start from the poison', w(12, 0, 'Start from'), 60, { color: SOFT }); think(12, 1, 980, 640); });
  wide(c(12, 2), next(12), () => { K.chain(260, 100, [{ label: 'toxin breaks the [timer] on Gs', t: w(12, 2, 'The toxin') }, { label: 'the switch stays on', t: w(12, 2, 'the switch stays') }, { label: 'cyclic AMP keeps rising', t: w(12, 2, 'cyclic AMP') }, { label: 'chloride channel stays open', t: w(12, 2, 'a channel') }, { label: 'chloride → sodium → [water]', t: w(12, 2, 'Chloride leaves') }], { dir: 'v', step: 160, size: 60 });
    N(1250, 420, 'zips fine ✓', w(12, 3, 'The zips'), 64); N(1250, 520, 'rivets fine ✓', w(12, 3, 'the rivets'), 64); });

  // ===== VO13 exam words =====
  cardF(K.S[13], c(13, 4), 2);
  K.page(K.S[13], c(13, 2) - 0.1, () => { K.heading('Tight junctions', w(13, 1, 'Tight')); N(X, 270, '[gate]: the paracellular route (between)', w(13, 1, 'a gate'), 56); N(X, 370, '[fence]: keeps top and bottom different', w(13, 1, 'a fence'), 56); N(X, 520, 'transcellular = through the cell', w(13, 1, 'transcellular'), 56); });
  K.page(c(13, 2), c(13, 3) - 0.1, () => { K.heading('Desmosomes', c(13, 2)); N(X, 270, 'cadherins + intermediate filaments', w(13, 2, 'cadherins'), 58); N(X, 440, 'anti-[desmoglein] → pemphigus vulgaris', w(13, 2, 'Antibodies against desmoglein'), 56); N(X, 550, 'anti-[hemidesmosome] → pemphigoid', w(13, 2, 'Antibodies against hemi'), 56); });
  K.page(c(13, 3), c(13, 4) - 0.1, () => { K.heading('Gap junctions', c(13, 3)); N(X, 270, '[connexins]: join two cytoplasms', w(13, 3, 'connexins'), 60); });
  card3(c(13, 4), next(13), 2, 9.5);
  K.page(c(13, 4), c(13, 6) - 0.1, () => { K.heading('G proteins', c(13, 4)); N(X, 230, 'on: alpha swaps GDP for GTP', w(13, 4, 'its alpha'), 56); N(X, 320, 'off: its own GTPase', w(13, 4, 'its own GTPase'), 56); N(X, 430, 'Gs: cAMP ↑ · Gi: cAMP ↓', w(13, 4, 'Gs raises'), 56); N(X, 520, 'Gq: phospholipase C → IP3 → Ca²⁺', w(13, 4, 'Gq works'), 56);
    stk(X - 20, 660, 1010, 230, w(13, 5, 'Cholera toxin'), 'cholera toxin blocks Gsα\'s GTPase\n→ cAMP stays high → CFTR open', { size: 52, gap: 80, ding: true }); });
  K.page(c(13, 6), next(13), () => { NK(X, 130, 'block the enzyme that', w(13, 6, 'A drug blocks'), 68); NK(X, 230, 'breaks down cyclic AMP', w(13, 6, 'breaks down'), 68); N(X, 390, 'heart: like adrenaline, or the vagus?', w(13, 6, 'does it act'), 60); think(13, 7, 1300, 520); NK(X, 540, 'like [adrenaline]', c(13, 8), 92); N(X, 690, 'cAMP stays high → stronger squeeze', w(13, 8, 'it stays high'), 60); N(X, 790, '(milrinone)', w(13, 8, 'milrinone'), 58, { color: SOFT }); });

  // ===== VO14 close =====
  wide(K.S[14], c(14, 1) - 0.1, () => { stk(300, 230, 1320, 300, c(14, 0) + 0.3, 'Cells do what their switches tell them,\nand every switch turns itself off.', { size: 66, gap: 115 }); B(960, 680, 'cholera only had to break one [timer]', w(14, 0, 'Cholera'), 76); });
  { const tE = w(14, 1, "That's what we'll do");
    cardF(c(14, 1), tE - 0.2, 3); K.page(c(14, 1), tE - 0.3, () => { N(X, 300, 'charge runs through the tunnels', w(14, 1, 'charge runs'), 62); NK(X, 450, 'where does it [come from]?', w(14, 1, 'where the charge'), 76); });
    K.endScreen(tE, { title: 'Membrane\npotential', titleT: w(14, 1, 'the membrane potential'), sub: 'where the charge comes from', bye: 'See you there.', byeT: c(14, 2), sources: 'Guyton & Hall · Ganong · Boron · Rang & Dale · Harris 2012' });
    K.page(tE + 1.8, K.END + 1, () => K.txt(960, 875, 'free summary sheet: link in the description', { t: w(14, 1, 'summary sheet'), size: 44, color: SOFT, align: 'center', silent: true })); }
});
