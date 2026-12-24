// Junctions and signalling: junctions, four ways cells talk, receptor families + second messengers (VO01-VO27). Data only: builders live in tools/kit.js.
// Main look = Notebook (2D drawings that build with the words). Breaks: Cinema (K.full + K.cine, white ink on Flow / 3D) and Case file (pemphigus, cholera).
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
  vid: '/videos/phys-01-12-13-14-junctions-signalling', n: 27,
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
  const ring3 = (f, sc, nm, t, o = {}) => { const [cx, cy] = at(sc, nm, f.inv(t + 0.3)); return K.circle(cx, cy, o.rx || 70, o.ry || 52, t, { color: WH, hl: false, width: 6, out: o.out }); };
  const clamp = (t, f, lead = 1.4) => Math.min(t, f.end - lead);   // keep a cue inside its 3D segment
  const dot = (cx, cy, r) => `M${cx + r} ${cy} a${r} ${r} 0 1 0 ${-2 * r} 0 a${r} ${r} 0 1 0 ${2 * r} 0 `;

  // skin cross-section: basement membrane + 4 rows of cells; kind 'intra' = split above the basal row (pemphigus), 'sub' = whole epidermis lifted (pemphigoid)
  const skin = (x, y, wd, kind, t, tSplit) => { const r = 20, cols = Math.floor(wd / (2 * r + 6)), base = y + 270;
    K.path(`M${x} ${base} C ${x + wd * .3} ${base + 8}, ${x + wd * .6} ${base - 8}, ${x + wd} ${base}`, { t, dur: 0.5, width: 7, sfx: false });
    const lift = row => (kind === 'sub' ? 62 : row >= 1 ? 62 : 0);
    for (let row = 0; row < 4; row++) { let d = ''; const cy = base - 26 - row * 44 - lift(row);
      for (let i = 0; i < cols; i++) { if (kind === 'intra' && row === 1 && (i === 3 || i === 4)) continue; d += dot(x + r + 4 + i * (2 * r + 6) + (row % 2) * 10, cy, r); }
      K.path(d, { t: (row === 0 || kind === 'none') ? t + 0.2 : tSplit, dur: 0.6, width: 3, fill: PEACH, sfx: false }); }
    const fy = kind === 'sub' ? base - 30 : base - 26 - 44 - 30;
    K.path(`M${x + wd * .22} ${fy} C ${x + wd * .3} ${fy - 34}, ${x + wd * .7} ${fy - 34}, ${x + wd * .78} ${fy} C ${x + wd * .7} ${fy + 26}, ${x + wd * .3} ${fy + 26}, ${x + wd * .22} ${fy} Z`,
      { t: tSplit + 0.5, dur: 0.6, width: 3, color: '#3E8FB0', fill: K.BLUE, sfx: false });
    if (kind === 'intra') K.path(dot(x + 3.5 * (2 * r + 6) + r, fy - 4, r - 3) + dot(x + 4.6 * (2 * r + 6) + r, fy + 6, r - 4), { t: tSplit + 0.8, dur: 0.4, width: 3, fill: PEACH, sfx: false }); };
  const PEACH = K.PEACH;

  // ===== VO01 hook: one jammed switch [Cinema] =====
  FL(K.S[1], next(1), 1);
  K.cine(K.S[1], next(1), () => {
    K.cineTitle(K.S[1] + 0.3, 'One jammed [switch]', { part: 'Case', y: 160 });
    K.txt(120, 330, 'water from a contaminated stream', { t: w(1, 0, 'contaminated'), size: 56 });
    K.txt(120, 420, '→ litres of watery stool', { t: w(1, 0, 'losing litres'), size: 56 });
    K.txt(120, 510, '→ can die of dehydration in hours', { t: w(1, 0, 'die of'), size: 56 });
    K.txt(120, 650, 'gut lining: [almost normal]', { t: w(1, 1, 'almost normal'), size: 64, font: 'k' });
    K.txt(120, 800, 'one switch, jammed ON', { t: w(1, 2, 'jams it'), size: 64, font: 'k' });
    K.txt(120, 900, 'which switch? by the end you\'ll know', { t: w(1, 2, 'By the end'), size: 50 });
    K.theo('surprised', 1440, 560, 480, { t: w(1, 1, 'strange') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card3(K.S[2], next(2), 1, 2);
  K.page(K.S[2], next(2), () => {
    K.heading('By the end you can…', c(2, 0));
    [['1', 'Name the 3 junctions', '+ the disease that attacks each one', 1], ['2', 'Explain the 4 ways cells talk', '+ why the receiving cell decides', 2],
      ['3', 'Trace hormone → second messenger', 'Gs · Gi · Gq, without mixing them up', 3]]
      .forEach(([n, s, sub, l], i) => { const y = 250 + i * 150; K.txt(X, y, n, { t: c(2, l), size: 72, font: 'k' });
        K.txt(X + 70, y + 8, s, { t: c(2, l) + 0.1, size: 58 }); K.txt(X + 70, y + 78, sub, { t: c(2, l) + 0.8, size: 44, color: SOFT }); });
    K.boxes(X, 760, [{ title: 'Junctions', t: w(2, 4, 'Part one') }, { title: 'Signalling', t: w(2, 4, 'Part two') }, { title: 'Receptors', t: w(2, 4, 'Part three') }],
      { w: 250, h: 100, gap: 16, size: 42, titleY: 22 });
    K.theo('point', 1610, 690, 350, { t: c(2, 4) });
  });

  // ===== VO03 quick recall [Notebook] =====
  card3(K.S[3], next(3), 1, 26);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), sub: 'from earlier videos: answer before I do', items: [
    ['Osmolarity vs osmolality: the difference?', c(3, 1), 'per L of solution vs per kg of water', c(3, 5)],
    ['Red cell in a hypotonic solution?', c(3, 2), 'water in → swells → bursts = haemolysis', c(3, 6)],
    ['ACh opens its receptor: what kind of channel?', c(3, 3), 'ligand-gated (Volts, Keys and Pokes)', c(3, 7)]] });
  K.page(K.S[3], next(3), () => {
    [['video 5', 1], ['video 5', 2], ['video 3', 3]].forEach(([s, l], i) => K.txt(1720, 336 + i * 230, s, { t: Math.max(c(3, l) + 0.5, K.pause(3).t1 + 0.2), size: 40, color: SOFT }));
    K.txt(X, 990, 'receptors = today\'s main event', { t: w(3, 7, 'Keep that'), size: 48 });
  });

  // ===== VO04 Part 1: why cells need junctions [Cinema: Flow 02 → 3D A overview] =====
  FL(K.S[4], c(4, 3) - 0.1, 2);
  K.cine(K.S[4], c(4, 3) - 0.2, () => {
    K.cineTitle(K.S[4] + 0.2, '[Junctions]', { part: 'Part 1', y: 160 });
    K.txt(120, 340, 'gut lining = ONE layer of cells', { t: w(4, 1, 'single layer'), size: 60 });
    K.txt(120, 450, '↑ food + bacteria', { t: w(4, 1, 'food and'), size: 56 });
    K.txt(120, 530, '↓ blood', { t: w(4, 1, 'your blood'), size: 56 });
    K.txt(120, 680, 'no joins → leaks through the gaps', { t: w(4, 2, 'leak'), size: 54 });
    K.txt(120, 770, '→ tears every time you swallow', { t: w(4, 2, 'swallowed'), size: 54 });
  });
  const a4 = F3(c(4, 3), next(4), 1, 0.3, 7.9);
  K.cine(c(4, 3), next(4), () => {
    K.txt(120, 60, 'three ways to join', { t: c(4, 3) + 0.1, size: 62, font: 'k' });
    lab3(a4, 'A', 'tight', 160, 200, 'SEAL', clamp(Math.max(w(4, 3, 'seal'), a4(2.0)), a4, 2.4), { size: 76, dx: -20 });
    lab3(a4, 'A', 'desmo', 160, 450, 'STICK', clamp(Math.max(w(4, 3, 'stick'), a4(3.5)), a4, 2.0), { size: 76, dx: -40 });
    lab3(a4, 'A', 'gap', 160, 680, 'SHARE', clamp(Math.max(w(4, 3, 'share'), a4(5.0)), a4, 1.6), { size: 76, dx: -40 });
  });

  // ===== VO05 tight junctions: the seal [Cinema 3D A close-up → 2D gate + fence on the overview → exam tip] =====
  const a5 = F3(K.S[5], c(5, 3) - 0.1, 1, 8.2, 13.9);
  K.cine(K.S[5], c(5, 3) - 0.2, () => {
    K.cineTitle(K.S[5] + 0.2, 'Tight junction: the [seal]', { part: 'Part 1 · seal', y: 140, size: 84 });
    K.txt(120, 290, 'like a zip-lock bag (analogy)', { t: w(5, 1, 'zip-lock'), size: 54 });
    K.txt(120, 380, 'rows of proteins zip the gap shut', { t: w(5, 1, 'zip the gap'), size: 54 });
    K.txt(120, 470, 'a belt near the top of each cell', { t: w(5, 1, 'belt'), size: 54 });
    lab3(a5, 'A', 'claudins', 120, 640, 'claudins · occludin', w(5, 2, 'claudins'), { size: 64, font: 'k', dx: -30 });
    K.txt(120, 860, 'two jobs →', { t: w(5, 2, 'two jobs'), size: 64, font: 'k' });
  });
  const a5b = F3(c(5, 3), c(5, 5) - 0.1, 1, 6.0, 7.9);
  K.cine(c(5, 3), c(5, 5) - 0.2, () => {
    const tg = c(5, 3), tf = c(5, 4), [jx, jy] = at('A', 'tight', a5b.inv(tg + 1)), [ax, ay] = at('A', 'apical', a5b.inv(tf + 2)), [bx, by] = at('A', 'basolateral', a5b.inv(tf + 4));
    K.txt(120, 60, 'Job 1: [GATE]', { t: tg, size: 72, font: 'k' });
    K.txt(120, 160, 'controls what slips', { t: w(5, 3, 'controls'), size: 50 });
    K.txt(120, 220, 'between the cells', { t: w(5, 3, 'between the cells'), size: 50 });
    K.arrow(jx, 30, jx, jy - 30, tg + 0.4, { bend: 0, width: 7, color: WH });
    K.path(`M${jx - 40} ${jy - 14} L${jx + 40} ${jy - 16}`, { t: tg + 0.9, dur: 0.3, width: 12, color: YEL, sfx: false });
    // FENCE: pumps on the apical surface (yellow dots), carriers on the basolateral sides (white squares), a fence line at the tight-junction belt
    K.txt(120, 330, 'Job 2: [FENCE]', { t: tf, size: 72, font: 'k' });
    K.txt(120, 430, 'top proteins can\'t', { t: w(5, 4, 'stops proteins'), size: 50 });
    K.txt(120, 490, 'drift to the bottom', { t: w(5, 4, 'drifting'), size: 50 });
    K.txt(120, 575, '→ stays [polarised]', { t: w(5, 4, 'polarised'), size: 56, font: 'k' });
    K.path(`M${ax - 230} ${jy + 4} L${jx - 20} ${jy} M${jx + 20} ${jy} L${jx + 420} ${jy - 6}`, { t: tf + 0.3, dur: 0.6, width: 7, dash: '20 14', color: WH, sfx: false });
    let d = ''; for (let i = 0; i < 7; i++) d += dot(ax - 210 + i * 95, ay + 78, 13);
    K.path(d, { t: w(5, 4, 'top part'), dur: 0.5, width: 3, color: '#8a6a10', fill: YEL, instantFill: true, sfx: false });
    let q = ''; for (let i = 0; i < 5; i++) { const yy = jy + 120 + i * 110; q += `M${bx + 28} ${yy - 12} l24 0 l0 24 l-24 0 Z `; }
    K.path(q, { t: w(5, 4, 'bottom part'), dur: 0.5, width: 5, color: WH, sfx: false });
    const tx = w(5, 4, 'drifting');
    K.arrow(ax - 115, ay + 100, ax - 115, jy - 8, tx, { bend: 0, width: 6, color: WH });
    K.cross(ax - 115, jy + 4, tx + 0.5);
    K.path(dot(140, 718, 13), { t: w(5, 4, 'top part'), dur: 0.3, width: 3, color: '#8a6a10', fill: YEL, instantFill: true, sfx: false });
    K.txt(175, 690, 'apical (top)', { t: w(5, 4, 'top part'), size: 50 });
    K.path('M128 788 l24 0 l0 24 l-24 0 Z', { t: w(5, 4, 'bottom part'), dur: 0.3, width: 5, color: WH, sfx: false });
    K.txt(175, 770, 'basolateral', { t: w(5, 4, 'bottom part'), size: 50 });
    K.txt(175, 830, '(sides + base)', { t: w(5, 4, 'bottom part') + 0.3, size: 44 });
    K.txt(120, 930, 'different pumps + channels', { t: w(5, 4, 'different set'), size: 50 });
    K.txt(120, 990, 'on each side', { t: w(5, 4, 'each side'), size: 50 });
  });
  K.tipPage(c(5, 5), next(5), { title: 'IN YOUR EXAM', h: 560, lines: [
    ['tight junctions seal the space', c(5, 5) + 0.4], ['between epithelial cells', w(5, 5, 'between epithelial')],
    ['→ a GATE for the paracellular route', w(5, 5, 'gate'), { size: 52 }], ['→ a FENCE that keeps cell polarity', w(5, 5, 'fence'), { size: 52 }]] });

  // ===== VO06 two routes, leaky vs tight [Notebook] =====
  card3(K.S[6], next(6), 1, 6.5);
  K.page(K.S[6], c(6, 3) - 0.1, () => {
    K.heading('Two routes across', c(6, 0));
    const x0 = X + 20, y0 = 330, cw = 210, ch = 380, gp = 36, t0 = c(6, 0) + 0.5, x1 = x0 + cw + gp, mx = x0 + cw + gp / 2;
    K.txt(x0, 245, 'lumen', { t: t0, size: 44, color: SOFT });
    K.txt(x0, y0 + ch + 30, 'blood side', { t: t0, size: 44, color: SOFT });
    K.box(x0, y0, cw, ch, t0, { fill: '#F4EEF8', sfx: false }); K.box(x1, y0, cw, ch, t0 + 0.2, { fill: '#F4EEF8', sfx: false });
    const tt = w(6, 1, 'through the cell');
    K.arrow(x0 + cw / 2, y0 - 70, x0 + cw / 2, y0 + ch + 20, tt, { bend: 0, width: 8 });
    K.path(dot(x0 + cw / 2, y0, 16) + dot(x0 + cw / 2, y0 + ch, 16), { t: w(6, 1, 'transporters'), dur: 0.4, width: 4, fill: YEL, sfx: false });
    K.path(`M${x0 + cw} ${y0 + 18} L${x1} ${y0 + 18}`, { t: w(6, 2, 'tight junction'), dur: 0.3, width: 12, color: RED, sfx: false });
    K.arrow(mx, y0 - 70, mx, y0 + ch + 20, w(6, 2, 'between the cells'), { bend: 0, width: 6, color: '#3E8FB0' });
    const tx = X + 560;
    K.txt(tx, 270, '[transcellular]', { t: w(6, 1, 'Transcellular'), size: 62, font: 'k' });
    K.txt(tx, 360, 'through the cell', { t: tt, size: 48 });
    K.txt(tx, 420, 'transporters', { t: w(6, 1, 'transporters'), size: 48 });
    K.txt(tx, 480, 'the cell controls it', { t: w(6, 1, 'controls'), size: 48 });
    K.txt(tx, 600, '[paracellular]', { t: w(6, 2, 'Paracellular'), size: 62, font: 'k' });
    K.txt(tx, 690, 'between the cells', { t: w(6, 2, 'between the cells'), size: 48 });
    K.txt(tx, 750, 'no transporters', { t: w(6, 2, 'No transporters'), size: 48 });
    K.txt(tx, 810, 'gradients only', { t: w(6, 2, 'only by gradients'), size: 48, color: '#3E8FB0' });
  });
  K.page(c(6, 3), next(6), () => {
    K.heading('Leaky or tight?', c(6, 3));
    K.txt(X + 520, 128, 'the tight junction decides', { t: c(6, 3) + 0.6, size: 44, color: SOFT });
    K.compare(X, 260, { title: 'LEAKY', t: w(6, 4, 'leaky'), items: [['proximal tubule', w(6, 4, 'proximal tubule')], ['salt + water cross easily', w(6, 4, 'cross it easily')], ['takes back ≈ [2/3] of salt + water', w(6, 4, 'two thirds')]] },
      { title: 'TIGHT', t: w(6, 5, 'tight'), items: [['collecting duct · bladder', w(6, 5, 'collecting duct')], ['holds big gradients', w(6, 5, 'big difference')], ['concentrated urine stays', w(6, 5, 'concentrated urine')]] },
      { w: 470, size: 46, gap: 68 });
    whatIf(700, 300, c(6, 6), [['a tight epithelium suddenly loosens?', c(6, 6) + 0.3], ['→ things leak back between the cells', w(6, 6, 'leak back')], ['→ the gradients it held [collapse]', w(6, 6, 'collapse'), { font: 'k', size: 52 }]]);
  });

  // ===== VO07 desmosomes: the stick [Cinema 3D A → Case file] =====
  const a7 = F3(K.S[7], c(7, 3) - 0.1, 1, 14.2, 19.9);
  K.cine(K.S[7], c(7, 3) - 0.2, () => {
    K.txt(120, 50, 'Part 1 · stick', { t: K.S[7] + 0.1, size: 46, color: YEL, silent: true });
    K.txt(120, 100, 'Desmosome: the [stick]', { t: K.S[7] + 0.4, size: 84, font: 'k' });
    K.txt(120, 230, 'a spot weld (analogy)', { t: w(7, 1, 'spot weld'), size: 54 });
    lab3(a7, 'A', 'plaque', 560, 330, 'plaque on each cell', w(7, 1, 'round plaque'), { size: 52, dx: -10, dy: -10 });
    lab3(a7, 'A', 'cadherins', 1380, 300, 'cadherins', w(7, 1, 'cadherins'), { size: 58, font: 'k', dx: 10 });
    lab3(a7, 'A', 'filaments', 560, 800, 'intermediate filaments (keratin)', w(7, 1, 'intermediate filaments'), { size: 52, dx: 20 });
    K.txt(120, 930, 'pulling force → spread across the sheet', { t: w(7, 2, 'pulling force'), size: 52 });
    K.txt(120, 1000, 'skin · heart muscle', { t: w(7, 2, 'like skin'), size: 50, font: 'k' });
  });
  K.casePage(c(7, 3), next(7), () => {
    K.caseCard(120, 110, 800, 470, { title: 'Case', t: c(7, 3), lines: [
      ['middle-aged', w(7, 3, 'middle-aged')], ['painful sores in the mouth', w(7, 3, 'sores')], ['soft blisters on the skin', w(7, 3, 'soft blisters')],
      ['burst at the slightest rub', w(7, 3, 'burst'), { color: RED }]] });
    K.txt(1060, 110, 'Pemphigus vulgaris', { t: w(7, 4, 'pemphigus vulgaris'), size: 72, font: 'k' });
    K.box(1050, 230, 760, 110, w(7, 4, 'desmoglein'), { width: 7, color: RED });
    K.txt(1080, 252, 'antibodies vs desmoglein', { t: w(7, 4, 'desmoglein') + 0.2, size: 58, font: 'k', color: RED });
    skin(1080, 360, 700, 'intra', w(7, 4, 'desmosome\'s'), w(7, 4, 'pull apart'));
    K.txt(1100, 650, 'split inside the epidermis', { t: w(7, 4, 'fluid fills'), size: 48 });
    stkL(120, 760, 1700, 220, w(7, 5, 'In your exam'), [['desmosomes: cadherins ↔ intermediate filaments', w(7, 5, 'desmosomes anchor')],
      ['anti-desmoglein → pemphigus vulgaris', w(7, 5, 'antibodies against')]], { size: 58, gap: 84 });
  });

  // ===== VO08 gap junctions: the share [Cinema Flow 03 → 3D A → Notebook] =====
  FL(K.S[8], c(8, 1) - 0.1, 3);
  K.cine(K.S[8], c(8, 1) - 0.2, () => K.cineTitle(K.S[8] + 0.2, 'Gap junction: the [share]', { part: 'Part 1 · share', size: 84 }));
  const a8 = F3(c(8, 1), c(8, 3) - 0.1, 1, 20.3, 29.8);
  K.cine(c(8, 1), c(8, 3) - 0.2, () => {
    const tc = clamp(Math.max(w(8, 1, 'ring with'), a8(22)), a8, 6), tch = Math.max(w(8, 1, 'One ring from'), a8(23.6));
    lab3(a8, 'A', 'connexon', 120, 200, '6 connexins = 1 ring (connexon)', tc, { size: 54, out: Math.max(a8(24.8), tc + 2.5) });
    lab3(a8, 'A', 'channel', 120, 420, '2 rings = 1 channel', clamp(tch, a8, 4), { size: 58, font: 'k', dx: -40 });
    K.txt(120, 540, 'a tunnel: cytoplasm → cytoplasm', { t: w(8, 1, 'tiny tunnel'), size: 50 });
    K.txt(120, 780, 'ions ✓', { t: w(8, 2, 'Ions pass'), size: 60, font: 'k' });
    K.txt(120, 870, 'small molecules (cAMP, IP3) ✓', { t: w(8, 2, 'small molecules'), size: 54 });
    K.txt(120, 960, '(second messengers, part 3)', { t: w(8, 2, 'second messengers'), size: 44 });
  });
  card3(c(8, 3), next(8), 1, 27);
  K.page(c(8, 3), next(8), () => {
    K.heading('In the heart', c(8, 3));
    const y0 = 300, h = 120, cw = 300, t0 = c(8, 3) + 0.3, td = w(8, 3, 'intercalated discs');
    for (let i = 0; i < 3; i++) K.box(X + i * (cw + 14), y0, cw, h, t0 + i * 0.2, { fill: '#F6DDD3', sfx: false });
    for (let i = 1; i < 3; i++) { const dx = X + i * (cw + 14) - 7; K.path(`M${dx} ${y0 - 6} l 12 20 l -12 20 l 12 20 l -12 20 l 12 20 l -12 20 l 6 12`, { t: td + (i - 1) * 0.2, dur: 0.4, width: 7, color: RED, sfx: false }); }
    K.arrow(X + 30, y0 - 40, X + 900, y0 - 44, w(8, 3, 'spreads straight'), { bend: 0.02, width: 6 });
    K.txt(X + 260, y0 + h + 30, 'intercalated discs = gap junctions', { t: td + 0.3, size: 48, color: RED });
    K.txt(X, 560, 'charge flows cell → cell', { t: w(8, 3, 'carry charge'), size: 52 });
    K.txt(X, 640, 'contract almost as one', { t: w(8, 3, 'as one unit'), size: 52 });
    K.txt(X, 720, '= electrical [syncytium]', { t: w(8, 3, 'syncytium'), size: 66, font: 'k' });
    const tw = c(8, 4);
    whatIf(830, 200, tw, [['a scar has no gap junctions → signal crawls around', w(8, 4, 'crawls around'), { size: 44 }], ['→ abnormal rhythm (arrhythmia)', w(8, 4, 'abnormal rhythm'), { color: RED, size: 50, font: 'k' }]], { gap: 56 });
    K.path(`M1690 640 c 40 -40 110 -20 100 30 c -8 46 -90 60 -110 20 c -12 -22 -6 -34 10 -50 Z`, { t: tw + 0.3, dur: 0.5, width: 4, color: SOFT, fill: '#C9C2B8', sfx: false });
    K.arrow(1580, 600, 1830, 610, w(8, 4, 'crawls around'), { bend: 0.45, width: 6, color: RED });
  });

  // ===== VO09 junction mnemonic [Notebook] =====
  card3(K.S[9], next(9), 1, 4);
  K.page(K.S[9], next(9), () => {
    K.heading('The whole part on one line', c(9, 0));
    [['Claudins', 'Close', 'TIGHT junction = seal', 'Tight junctions'], ['Cadherins', 'Cling', 'DESMOSOME = stick', 'desmosomes stick'], ['Connexins', 'Connect', 'GAP junction = share', 'gap junctions share']]
      .forEach(([a, b, sub, cue], i) => { const y = 250 + i * 240;
        K.mnemonic(X, y, [a, b], [w(9, 1, a), w(9, 1, b.toLowerCase())], { size: 88 });
        K.txt(X + 20, y + 120, sub, { t: w(9, 2, cue), size: 50, color: SOFT }); });
  });

  // ===== VO10 exam trap 1: pemphigus or pemphigoid [Notebook] =====
  card3(K.S[10], next(10), 1, 17);
  K.trap({ t0: K.S[10], t1: c(10, 3) - 0.1, title: 'Exam trap 1', wrong: ['antibodies vs skin–basement anchors:', '"pemphigus vulgaris"'], wrongT: w(10, 1, 'The tempting'), rightT: c(10, 2),
    right: ['bullous pemphigoid', '= hemidesmosomes'], why: [['hemidesmosome = half a desmosome, stuck to the base', w(10, 2, 'half a desmosome')],
      ['whole epidermis lifts off → tense blisters (thick roof)', w(10, 2, 'lifts off')]] });
  K.page(c(10, 3), next(10), () => {
    K.heading('Cell to cell vs cell to base', c(10, 3), { size: 64 });
    const tL = c(10, 3) + 0.3, tR = w(10, 3, 'Pemphigoid');
    K.txt(X, 230, 'PEMPHIGUS', { t: tL, size: 60, font: 'k' });
    skin(X, 300, 460, 'intra', tL + 0.2, tL + 0.6);
    K.txt(X, 640, 'cell ↔ cell (desmosomes)', { t: w(10, 3, 'cell to cell'), size: 46 });
    K.txt(X, 700, 'split inside · soft, bursts', { t: w(10, 3, 'soft blisters'), size: 46 });
    K.txt(X + 540, 230, 'PEMPHIGOID', { t: tR, size: 60, font: 'k' });
    skin(X + 540, 300, 460, 'sub', tR + 0.2, tR + 0.6);
    K.txt(X + 540, 640, 'cell → base (hemidesmosomes)', { t: w(10, 3, 'cell to base'), size: 46 });
    K.txt(X + 540, 700, 'split under · tense', { t: w(10, 3, 'tense blisters'), size: 46 });
    K.path(`M${X + 510} 230 L${X + 512} 760`, { t: tL, dur: 0.4, width: 4, dash: '10 14', sfx: false });
  });

  // ===== VO11 checkpoint 1 =====
  card3(K.S[11], next(11), 1, 27.5);
  K.mcq({ v: 11, t0: K.S[11], t1: next(11), title: 'Checkpoint 1', q: ['A drug blocks connexins. Which function', 'is most directly affected?'], qT: c(11, 1),
    opts: [['A', 'the seal between gut cells'], ['B', 'current spreading between heart cells'], ['C', 'skin cells sticking to each other'], ['D', 'the epidermis sticking to its base']],
    optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(11, 1, s)), answer: 1,
    why: [['connexins → gap junctions → current flows cell to cell', w(11, 3, 'Connexins build')], ['A claudins · C cadherins (desmosomes) · D hemidesmosomes', w(11, 3, 'A is claudins')]] });

  // ===== VO12 Part 2: four ways cells talk [Notebook → Cinema Flow 05 → Notebook] =====
  K.partTitle(K.S[12], c(12, 1) - 0.1, 2, 'Signalling', 'how cells talk', c(12, 0) + 0.8);
  cardF(c(12, 1), c(12, 5), 5, { off: 20 });
  K.page(c(12, 1), c(12, 5) - 0.1, () => {
    K.heading('How far does it travel?', c(12, 1));
    K.txt(X + 20, 220, 'sender → chemical → receiver', { t: w(12, 1, 'sender'), size: 48, color: SOFT });
    const rows = [['AUTOCRINE', 'a note to yourself (own receptors)', w(12, 2, 'Autocrine'), w(12, 2, 'note to yourself')],
      ['PARACRINE', 'the room · histamine → vessel next door', w(12, 3, 'Paracrine'), w(12, 3, 'Histamine')],
      ['NEURAL', 'a private phone line · one cell · ms', w(12, 4, 'Neural'), w(12, 4, 'milliseconds')]];
    rows.forEach(([nm, sub, t, ts], i) => { const y = 330 + i * 200, cx = X + 90, cy = y + 60;
      K.txt(X + 300, y, nm, { t, size: 60, font: 'k' }); K.txt(X + 300, y + 80, sub, { t: ts, size: 44 });
      K.path(dot(cx, cy, 38), { t: t - 0.1, dur: 0.4, width: 5, fill: '#F4EEF8', sfx: false });
      if (i === 0) K.path(`M${cx + 30} ${cy - 24} C ${cx + 110} ${cy - 90}, ${cx + 120} ${cy + 60}, ${cx + 42} ${cy + 16} M${cx + 50} ${cy + 38} L${cx + 40} ${cy + 16} L${cx + 64} ${cy + 10}`, { t: t + 0.4, dur: 0.5, width: 5, sfx: false });
      if (i === 1) { K.path(dot(cx + 130, cy - 40, 26) + dot(cx + 140, cy + 44, 26), { t: t + 0.3, dur: 0.4, width: 4, fill: '#FFFDF7', sfx: false });
        K.arrow(cx + 40, cy - 12, cx + 98, cy - 34, t + 0.6, { bend: 0, width: 4, head: 14, sfx: false }); K.arrow(cx + 40, cy + 14, cx + 108, cy + 38, t + 0.7, { bend: 0, width: 4, head: 14, sfx: false }); }
      if (i === 2) { K.path(`M${cx + 38} ${cy} L${cx + 120} ${cy}`, { t: t + 0.3, dur: 0.4, width: 6, sfx: false }); K.path(dot(cx + 142, cy, 22), { t: t + 0.6, dur: 0.3, width: 4, fill: '#FFFDF7', sfx: false }); } });
  });
  FL(c(12, 5), c(12, 6) - 0.1, 5);
  K.cine(c(12, 5), c(12, 6) - 0.2, () => {
    K.cineTitle(c(12, 5) + 0.1, 'ENDOCRINE = a radio [broadcast]', { part: '(analogy)', y: 160, size: 80 });
    K.txt(120, 330, 'gland → blood → every tissue', { t: w(12, 5, 'into the blood'), size: 60 });
    K.txt(120, 430, 'classic example: [insulin]', { t: w(12, 5, 'Insulin'), size: 60 });
  });
  cardF(c(12, 6), next(12), 5, { off: 60 });
  K.page(c(12, 6), next(12), () => {
    K.heading('Shortest → longest', c(12, 6));
    [['[N]ote to self', 'AUTOCRINE', 'Note to self', 'autocrine'], ['[R]oom', 'PARACRINE', 'the room', 'paracrine'], ['[P]hone line', 'NEURAL', 'phone line', 'neural'], ['[R]adio', 'ENDOCRINE', 'the radio', 'endocrine']]
      .forEach(([a, b, ca, cb], i) => { const y = 260 + i * 150;
        K.txt(X, y, a, { t: w(12, 6, ca), size: 70, font: 'k' }); K.txt(X + 540, y + 14, '→ ' + b, { t: w(12, 6, cb), size: 60 }); });
    K.arrow(X + 1000, 270, X + 1000, 820, w(12, 6, 'Note to self'), { bend: 0, width: 5, color: SOFT });
  });

  // ===== VO13 only tuned-in cells respond [Notebook] =====
  card3(K.S[13], next(13), 2, 6);
  K.page(K.S[13], c(13, 2) - 0.1, () => {
    K.heading('Only tuned-in cells respond', c(13, 0));
    const tc = c(13, 0) + 0.6, tr = w(13, 1, 'receptor for'), on = [1, 4, 6];
    for (let i = 0; i < 8; i++) { const cx = X + 110 + (i % 4) * 250, cy = 340 + Math.floor(i / 4) * 210;
      K.path(dot(cx, cy, 72), { t: tc + i * 0.08, dur: 0.4, width: 5, fill: '#F4EEF8', sfx: false });
      if (on.includes(i)) { K.path(`M${cx} ${cy - 72} L${cx} ${cy - 96} M${cx} ${cy - 96} L${cx - 16} ${cy - 116} M${cx} ${cy - 96} L${cx + 16} ${cy - 116}`, { t: tr + 0.2, dur: 0.3, width: 6, color: RED, sfx: false });
        K.circle(cx, cy, 92, 88, w(13, 1, 'tuned in') + on.indexOf(i) * 0.2, { sfx: on.indexOf(i) ? false : undefined }); } }
    let d = ''; [[40, 230], [300, 250], [520, 225], [760, 245], [960, 235], [180, 455], [640, 450], [880, 460]].forEach(([dx, dy]) => d += dot(X + dx, dy, 9));
    K.path(d, { t: w(13, 0, 'receives'), dur: 0.4, width: 3, color: RED, fill: '#E86F5A', instantFill: true, sfx: false });
    K.txt(X, 700, 'no receptor → no effect', { t: w(13, 1, 'No receptor'), size: 66, font: 'k' });
    K.txt(X, 810, 'receptor = the radio that\'s tuned in', { t: w(13, 1, 'tuned in'), size: 52 });
  });
  K.page(c(13, 2), next(13), () => {
    K.heading('Where is the receptor?', c(13, 2));
    K.compare(X, 240, { title: 'Water-soluble', t: w(13, 2, 'Water-soluble'), items: [['peptides · adrenaline', w(13, 2, 'peptide')], ["can't cross the bilayer", w(13, 2, "can't cross")], ['→ receptor on the SURFACE', w(13, 2, 'cell surface')]] },
      { title: 'Fat-soluble', t: w(13, 3, 'Steroids'), items: [['steroids slip through', w(13, 3, 'slip')], ['thyroid hormone is carried in', w(13, 3, 'carried in')], ['→ receptor INSIDE', w(13, 3, 'inside the cell')]] },
      { w: 470, size: 44, gap: 64, titleSize: 60 });
    stkL(X - 20, 650, 1040, 330, w(13, 4, 'In your exam'), [['ligand → its specific receptor', w(13, 4, 'a ligand')], ['water-soluble → membrane receptor', w(13, 4, 'water-soluble ligands')],
      ['lipid-soluble → receptor inside', w(13, 4, 'lipid-soluble')]], { size: 52, gap: 78 });
  });

  // ===== VO14 amplification [Cinema Flow 04 → Notebook] =====
  FL(K.S[14], c(14, 2) - 0.1, 4);
  K.cine(K.S[14], c(14, 2) - 0.2, () => {
    K.cineTitle(K.S[14] + 0.2, '[Amplification]', { y: 160 });
    K.txt(120, 330, 'hormones circulate at tiny levels', { t: c(14, 1), size: 54 });
    K.txt(120, 430, '≈ 1 pg/mL', { t: w(14, 1, 'one picogram'), size: 90, font: 'k' });
    K.txt(120, 560, '= 10⁻¹² g in each mL', { t: w(14, 1, 'millionth'), size: 58 });
  });
  card3(c(14, 2), next(14), 2, 15);
  K.page(c(14, 2), next(14), () => {
    K.heading('One signal → millions', c(14, 2));
    const cx = X + 745;
    [['1 hormone + receptor', 1, w(14, 2, 'One active receptor')], ['G proteins', 4, w(14, 2, 'many relay')], ['cAMP', 8, w(14, 2, 'many messenger')],
      ['enzymes', 13, w(14, 2, 'many more enzymes')], ['millions of glucose', 20, w(14, 3, 'millions')]]
      .forEach(([s, n, t], i) => { const y = 240 + i * 105; K.txt(X, y, s, { t, size: 50, font: i === 4 ? 'k' : 'c', color: i === 4 ? RED : undefined });
        let d = ''; for (let k = 0; k < n; k++) d += dot(cx + (k - (n - 1) / 2) * 26, y + 32, 10);
        K.path(d, { t: t + 0.2, dur: 0.5, width: 3, fill: i === 4 ? YEL : '#CFC8F2', instantFill: true, sfx: false });
        if (i) K.arrow(cx, y - 40, cx, y + 8, t, { bend: 0, width: 4, head: 14, sfx: false }); });
    K.txt(cx, 720, 'liver: glucose released from glycogen', { t: w(14, 3, 'In the liver') + 0.5, size: 42, color: SOFT, align: 'center' });
    whatIf(800, 220, c(14, 4), [['one step in the middle breaks?', c(14, 4) + 0.3], ['→ no response, even with plenty of hormone', w(14, 4, 'whole response'), { font: 'k', size: 46 }]], { gap: 62 });
    K.txt(X + 640, 820, '(remember for cholera)', { t: w(14, 4, 'cholera'), size: 42, color: SOFT });
  });

  // ===== VO15 exam trap 2: the receptor decides [Notebook] =====
  card3(K.S[15], next(15), 2, 7);
  K.trap({ t0: K.S[15], t1: next(15), title: 'Exam trap 2', wrong: ['"Adrenaline constricts blood vessels"'], wrongT: w(15, 1, 'The tempting'), rightT: c(15, 2),
    right: ['half right: the RECEPTOR decides'], why: [['same hormone · same moment · opposite effects', w(15, 3, 'Same hormone')]] });
  K.page(K.S[15], next(15), () => {
    const t1 = w(15, 2, 'alpha one'), t2 = w(15, 2, 'beta two'), dx = X + 70, dy = 860;
    K.path(`M${dx} ${dy - 60} C ${dx + 30} ${dy - 10}, ${dx + 36} ${dy + 30}, ${dx} ${dy + 34} C ${dx - 36} ${dy + 30}, ${dx - 30} ${dy - 10}, ${dx} ${dy - 60} Z`, { t: t1 - 0.5, dur: 0.4, width: 4, fill: '#E86F5A', sfx: false });
    K.txt(dx - 60, dy + 50, 'adrenaline', { t: t1 - 0.4, size: 40, color: SOFT });
    K.arrow(dx + 50, dy - 30, X + 270, 765, t1, { bend: 0.1, width: 5 });
    K.path(`M${X + 300} 735 L${X + 560} 755 M${X + 300} 805 L${X + 560} 785`, { t: t1 + 0.3, dur: 0.5, width: 6, color: RED, sfx: false });
    K.txt(X + 600, 735, 'α1 (skin, gut): constrict', { t: t1 + 0.3, size: 50 });
    K.arrow(dx + 50, dy + 10, X + 270, 935, t2, { bend: -0.1, width: 5 });
    K.path(`M${X + 300} 915 L${X + 560} 895 M${X + 300} 955 L${X + 560} 975`, { t: t2 + 0.3, dur: 0.5, width: 6, color: '#3E8FB0', sfx: false });
    K.txt(X + 600, 905, 'β2 (skeletal muscle): dilate', { t: t2 + 0.3, size: 50 });
  });

  // ===== VO16 checkpoint 2 =====
  card3(K.S[16], next(16), 2, 9);
  K.mcq({ v: 16, t0: K.S[16], t1: next(16), title: 'Checkpoint 2', q: ['Vessel-lining cells release nitric oxide.', 'It diffuses a few µm into the muscle', 'next to it, which relaxes. Which type?'], qT: c(16, 1), qSize: 48,
    opts: [['A', 'autocrine'], ['B', 'paracrine'], ['C', 'endocrine'], ['D', 'neural']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(16, 1, s)), answer: 1, optGap: 80,
    why: [['acts on nearby cells · never travels in the blood', w(16, 3, 'nearby cells')], ['= "the room"', w(16, 3, 'never travels')]],
    extra: () => { const t = c(16, 1) + 1, x0 = 1290, y0 = 470;
      let d = ''; for (let i = 0; i < 5; i++) d += `M${x0 + i * 96} ${y0} l 88 0 l 0 30 l -88 0 Z `;
      K.path(d, { t, dur: 0.5, width: 4, fill: '#F6DDD3', sfx: false });
      let m = ''; for (let i = 0; i < 4; i++) m += `M${x0 + 20 + i * 116} 650 C ${x0 + 60 + i * 116} 620, ${x0 + 100 + i * 116} 620, ${x0 + 130 + i * 116} 650 C ${x0 + 100 + i * 116} 680, ${x0 + 60 + i * 116} 680, ${x0 + 20 + i * 116} 650 Z `;
      K.path(m, { t: t + 0.3, dur: 0.5, width: 4, fill: '#E8C9C0', sfx: false });
      [0, 1, 2].forEach(i => K.arrow(x0 + 80 + i * 150, y0 + 40, x0 + 80 + i * 150, 610, t + 0.6 + i * 0.1, { bend: 0, width: 4, head: 14, color: '#3E8FB0', sfx: false }));
      K.txt(x0, y0 - 60, 'endothelium', { t, size: 40, color: SOFT }); K.txt(x0 + 120, 540, 'NO', { t: t + 0.6, size: 40, color: '#3E8FB0', font: 'k' });
      K.txt(x0, 700, 'smooth muscle', { t: t + 0.3, size: 40, color: SOFT }); } });

  // ===== VO17 Part 3: four receptor families [Notebook] =====
  K.partTitle(K.S[17], c(17, 2) - 0.1, 3, 'Receptors', 'four families, by speed', w(17, 1, 'four families'));
  card3(c(17, 2), next(17), 2, 3);
  K.page(c(17, 2), next(17), () => {
    K.heading('Four families, by speed', c(17, 2));
    const icon = {
      pore: (cx, cy) => `M${cx - 34} ${cy - 40} l 20 0 l 0 80 l -20 0 Z M${cx + 14} ${cy - 40} l 20 0 l 0 80 l -20 0 Z`,
      snake: (cx, cy) => { let d = `M${cx - 62} ${cy + 36}`; for (let k = 0; k < 7; k++) d += ` L${cx - 54 + k * 18} ${k % 2 ? cy + 36 : cy - 36}`; return d + ` L${cx + 70} ${cy + 36}`; },
      pair: (cx, cy) => `M${cx - 18} ${cy + 42} L${cx - 18} ${cy - 6} L${cx - 40} ${cy - 40} M${cx - 18} ${cy - 6} L${cx - 2} ${cy - 40} M${cx + 18} ${cy + 42} L${cx + 18} ${cy - 6} L${cx + 2} ${cy - 40} M${cx + 18} ${cy - 6} L${cx + 40} ${cy - 40}`,
      dna: (cx, cy) => { let a = '', b = '', r = ''; for (let k = 0; k <= 24; k++) { const x = cx - 60 + k * 5, s = Math.sin(k / 24 * Math.PI * 2) * 30; a += (k ? ' L' : 'M') + `${x} ${cy + s}`; b += (k ? ' L' : 'M') + `${x} ${cy - s}`; if (k % 4 === 2) r += ` M${x} ${cy + s} L${x} ${cy - s}`; } return a + ' ' + b + r; } };
    [['ION CHANNEL', 'ms', c(17, 2), 'pore', 'ACh receptor', w(17, 2, 'acetylcholine')], ['G PROTEIN', 'seconds', c(17, 3), 'snake', '(GPCR)', c(17, 3) + 0.6],
      ['KINASE', 'min – hours', c(17, 4), 'pair', 'insulin receptor', w(17, 4, 'insulin')], ['NUCLEAR', 'hours – days', c(17, 5), 'dna', 'changes genes', w(17, 5, 'genes')]]
      .forEach(([nm, sp, t, ic, sub, ts], i) => { const y = 240 + i * 150;
        K.path(icon[ic](X + 60, y + 40), { t, dur: 0.5, width: 5, sfx: false });
        K.txt(X + 160, y, nm, { t, size: 58, font: 'k' }); K.txt(X + 160, y + 72, sub, { t: ts, size: 40, color: SOFT });
        K.txt(X + 640, y + 6, sp, { t: t + 0.4, size: 58 }); });
    K.arrow(X + 990, 250, X + 990, 800, c(17, 3), { bend: 0, width: 5, color: SOFT });
    K.txt(X + 960, 815, 'slower', { t: c(17, 3) + 0.3, size: 40, color: SOFT, align: 'center' });
    K.mnemonic(X, 880, ['I', 'Get', 'Kinda', 'Nervous'], [w(17, 6, 'I Get'), w(17, 6, 'Get'), w(17, 6, 'Kinda'), w(17, 6, 'Nervous')], { size: 84 });
  });

  // ===== VO18 how a G-protein switch works [Cinema 3D B in three segments → viva] =====
  const L18 = K.T[18].length - 1, p18 = K.pause(18);
  const a18a = F3(K.S[18], c(18, 3) - 0.1, 2, 0.2, 4.0);
  K.cine(K.S[18], c(18, 3) - 0.2, () => {
    K.txt(120, 50, 'Part 3 · GPCRs', { t: K.S[18] + 0.1, size: 46, color: YEL, silent: true });
    K.txt(120, 100, 'The G-protein [switch]', { t: K.S[18] + 0.4, size: 84, font: 'k' });
    K.txt(120, 220, 'biggest family · many drugs act here', { t: w(18, 0, 'Many drugs'), size: 50 });
    lab3(a18a, 'B', 'receptor', 120, 330, 'one protein, 7 × through the membrane', w(18, 1, 'seven times'), { size: 50, dx: -40, dy: 40 });
    const tg = w(18, 1, 'three parts');
    lab3(a18a, 'B', 'beta', 120, 540, 'G protein (inside):', tg, { size: 56, font: 'k', dx: -40, dy: -20 });
    [['α alpha', 'alpha'], ['β beta', 'beta'], ['γ gamma', 'gamma']].forEach(([s, cue], i) => K.txt(140 + i * 200, 630, s, { t: w(18, 1, cue), size: 54 }));
    lab3(a18a, 'B', 'gdp', 120, 880, 'GDP = OFF', w(18, 2, 'GDP'), { size: 72, font: 'k', dx: 0, dy: 20 });
  });
  const a18b = F3(c(18, 3), c(18, 4) - 0.1, 2, 4.0, 12.6);
  K.cine(c(18, 3), c(18, 4) - 0.2, () => {
    const th = clamp(Math.max(w(18, 3, 'hormone binds'), a18b(5.5)), a18b, 6), tsw = clamp(Math.max(w(18, 3, 'swap'), a18b(8.2)), a18b, 4), ton = clamp(Math.max(w(18, 3, "it's on"), a18b(9.6)), a18b, 3);
    lab3(a18b, 'B', 'hormone', 120, 200, 'hormone binds', th, { size: 60, font: 'k', dx: -30 });
    K.txt(120, 420, 'α swaps GDP → GTP', { t: tsw, size: 58 });
    ring3(a18b, 'B', 'gtp', ton, { out: Math.max(a18b(10.3), ton + 1.5), rx: 80, ry: 56 });
    ptr(120, 680, 'GTP = ON', ...at('B', 'gtp', a18b.inv(ton + 0.4)), ton, { size: 76, font: 'k', out: Math.max(a18b(10.3), ton + 1.5) });
    const tsl = clamp(Math.max(w(18, 3, 'slides along'), a18b(11.2)), a18b, 1.6);
    K.txt(120, 860, 'α lets go, slides to an enzyme', { t: tsl, size: 54 });
    lab3(a18b, 'B', 'cyclase', 1240, 980, 'adenylyl cyclase', clamp(tsl + 0.6, a18b, 1.0), { size: 52, dy: 30 });
  });
  const a18c = F3(c(18, 4), c(18, L18) - 0.1, 2, 12.6, 21);
  K.cine(c(18, 4), c(18, L18) - 0.2, () => {
    K.txt(120, 60, 'the clever part', { t: c(18, 4), size: 56 });
    lab3(a18c, 'B', 'timer', 120, 200, 'α has its own timer (GTPase)', w(18, 4, 'own timer'), { size: 56, dx: -60, dy: 10 });
    lab3(a18c, 'B', 'camp', 1180, 960, 'cAMP keeps pouring', Math.min(w(18, 4, 'own timer'), a18c(14)) + 0.3, { size: 50, dx: -40, dy: -20 });
    const tc = clamp(Math.max(w(18, 4, 'cuts GTP'), a18c(18.6)), a18c, 1.2);
    K.txt(120, 420, 'GTP → GDP', { t: tc, size: 76, font: 'k' });
    K.txt(120, 530, '= switches itself [OFF]', { t: clamp(Math.max(w(18, 4, 'switches itself'), tc + 0.5), a18c, 0.8), size: 64, font: 'k' });
  });
  // viva moment: question card + marking points tick on as the exam sentence is said.
  // The 5-second countdown appears only if the script gets a "*(pause 5 seconds)*" line before the exam line in VO18.
  const vT = p18 ? p18.t0 - 1.2 : c(18, L18);
  K.theoOut(vT - 0.2, next(18));
  K.page(vT - 0.2, next(18), () => {
    K.theo('think', 90, 1060 - 520 * 1.45 - 20, 520 * 1.45, { t: vT - 0.1 });
    K.txt(860, 80, 'VIVA', { t: vT, size: 56, font: 'k', color: RED });
    K.box(860, 160, 960, 190, vT + 0.1, { fill: '#FFFDF7' });
    K.txt(900, 185, 'How does a G protein switch', { t: vT + 0.2, size: 58, font: 'k' });
    K.txt(900, 260, 'on, then off again?', { t: vT + 0.6, size: 58, font: 'k', silent: true });
    if (p18) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(1790, 420, n, { t: p18.t0 + i, size: 160, font: 'k', pop: true, out: p18.t0 + i + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: p18.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    K.txt(860, 400, 'marking points', { t: vT + 0.8, size: 46, color: SOFT });
    [['ligand binds the receptor', 'ligand binding'], ['α swaps GDP for GTP → ON', 'exchange GDP'], ['α\'s intrinsic GTPase → OFF', 'intrinsic GTPase']]
      .forEach(([s, cue], i) => { const t = w(18, L18, cue); K.tick(880, 520 + i * 120, t); K.txt(950, 480 + i * 120, s, { t: t + 0.1, size: 56 }); });
    K.txt(860, 880, '→ the GTPase terminates the signal', { t: w(18, L18, 'terminates'), size: 58, font: 'k' });
  });

  // ===== VO19 Gs, Gi and Gq [Notebook → Cinema 3D C → Notebook] =====
  card3(K.S[19], c(19, 3), 2, 15);
  K.page(K.S[19], c(19, 3) - 0.1, () => {
    K.heading('Three α types', c(19, 0));
    K.txt(X + 480, 132, 'each → a different second messenger', { t: w(19, 0, 'second messenger'), size: 42, color: SOFT });
    const row = (y, items) => { let x = X; items.forEach(([s, t, o = {}], i) => { const sz = i ? 50 : 66, f = 'k';
      if (i) { K.arrow(x + 8, y + sz * 0.62, x + 58, y + sz * 0.62, t - 0.2, { bend: 0, width: 5, head: 16, sfx: false }); x += 74; }
      K.txt(x, i ? y + 10 : y, s, { t, size: sz, font: f, color: o.color }); x += K.measure(s, sz, f) + 8; }); };
    row(290, [['Gs', c(19, 1)], ['adenylyl cyclase ↑', w(19, 1, 'adenylyl cyclase')], ['cAMP ↑', w(19, 1, 'cyclic AMP')], ['PKA', w(19, 1, 'protein kinase A')]]);
    K.txt(X + 90, 390, 's = stimulates', { t: w(19, 1, 'stimulates'), size: 42, color: SOFT });
    row(520, [['Gi', c(19, 2)], ['adenylyl cyclase ✗', w(19, 2, 'inhibits')], ['cAMP ↓', w(19, 2, 'falls'), { color: RED }]]);
    K.txt(X + 90, 620, 'i = inhibits', { t: w(19, 2, 'inhibits'), size: 42, color: SOFT });
    K.txt(X, 780, 'Gq → ?', { t: w(19, 2, 'falls') + 0.8, size: 66, font: 'k', color: SOFT });
  });
  const a19 = F3(c(19, 3), c(19, 4) - 0.1, 3, 0.3, 21, { max: 1.25 });
  K.cine(c(19, 3), c(19, 4) - 0.2, () => {
    K.txt(120, 40, 'Gq pathway', { t: c(19, 3) + 0.1, size: 46, color: YEL, silent: true });
    const tP = clamp(Math.max(w(19, 3, 'phospholipase C'), a19(4.6)), a19, 12), tPip = clamp(Math.max(w(19, 3, 'PIP2'), a19(5.6)), a19, 11);
    lab3(a19, 'C', 'gq', 120, 560, 'Gq α (GTP)', c(19, 3) + 0.2, { size: 56, font: 'k', out: tP + 2 });
    lab3(a19, 'C', 'plc', 120, 300, 'phospholipase C (PLC)', tP, { size: 56, out: a19(9.4), dx: -40 });
    lab3(a19, 'C', 'pip2', 1460, 260, 'PIP2', tPip, { size: 60, font: 'k', out: a19(9.4) });
    const tSplit = clamp(Math.max(w(19, 3, 'two messengers'), a19(8.6)), a19, 9);
    lab3(a19, 'C', 'ip3', 120, 760, 'IP3', tSplit, { size: 64, font: 'k', out: Math.max(a19(9.5), tSplit + 1.5), dx: -30 });
    ring3(a19, 'C', 'dag', tSplit + 0.3, { rx: 60, ry: 70, out: Math.max(a19(9.5), tSplit + 1.8) });
    K.txt(1420, 330, 'DAG', { t: tSplit + 0.4, size: 64, font: 'k', out: Math.max(a19(9.5), tSplit + 1.8) });
    const tEr = clamp(Math.max(w(19, 3, 'IP3 opens'), a19(12.6)), a19, 6), tCa = clamp(Math.max(w(19, 3, 'calcium floods'), a19(13.6)), a19, 5);
    lab3(a19, 'C', 'er', 900, 960, 'ER = calcium store', tEr, { size: 54, out: a19(17), dx: -60 });
    lab3(a19, 'C', 'calcium', 120, 240, 'Ca²⁺ floods the cytoplasm', tCa, { size: 58, out: a19(17.5) });
    const tK = clamp(Math.max(w(19, 3, 'protein kinase C'), a19(20.2)), a19, 1.2);
    ring3(a19, 'C', 'dag', tK - 0.4, { rx: 60, ry: 70 });
    lab3(a19, 'C', 'pkc', 120, 820, 'PKC on (DAG + Ca²⁺)', tK, { size: 60, font: 'k' });
  });
  card3(c(19, 4), next(19), 3, 20);
  K.page(c(19, 4), next(19), () => {
    K.heading('Memory line', c(19, 4));
    [['[Gs] says YES', '→ cAMP ↑', w(19, 4, 'Gs says')], ['[Gi] says NO', '→ cAMP ↓', w(19, 4, 'Gi says')], ['[Gq] calls CALCIUM', '→ IP3 + DAG', w(19, 4, 'Gq calls')]]
      .forEach(([a, b, t], i) => { const y = 240 + i * 100; K.txt(X, y, a, { t, size: 64, font: 'k' }); K.txt(X + 640, y + 10, b, { t: t + 0.4, size: 54 }); });
    whatIf(600, 400, c(19, 5), [['PDE (breaks cAMP down) is blocked?', c(19, 5) + 0.3], ['→ cAMP stays ↑ · Gs effect lasts longer', w(19, 5, 'stays high')],
      ['→ heart: stronger squeeze', w(19, 5, 'stronger squeeze')], ['= milrinone', w(19, 5, 'milrinone'), { font: 'k', size: 64 }]], { gap: 70 });
    K.highlight(X + 15, 600 + 90 + 3 * 70 + 66, K.measure('= milrinone', 64, 'k') + 10, w(19, 5, 'milrinone') + 0.4, 18);
  });

  // ===== VO20 which receptor uses which G protein [Notebook] =====
  card3(K.S[20], next(20), 2, 13);
  K.page(K.S[20], next(20), () => {
    K.heading('Receptor → G protein', c(20, 0));
    K.txt(X + 720, 128, 'pharmacology!', { t: w(20, 0, 'pharmacology'), size: 44, color: SOFT });
    K.txt(X, 210, '(adrenergic + muscarinic receptors only)', { t: w(20, 1, 'one rule'), size: 42, color: SOFT });
    const t2 = w(20, 2, 'Alpha two'), t3 = w(20, 3, 'All beta'), t4 = w(20, 4, 'Alpha one'), ty = 280, rh = 74;
    K.table(X, ty, [{ cells: ['receptor', 'G'], t: c(20, 1) }, { cells: ['α1', 'q'], t: t4 }, { cells: ['α2', 'i'], t: t2 }, { cells: ['β1 · β2', 's'], t: t3 },
      { cells: ['M1', 'q'], t: t4 + 0.4 }, { cells: ['M2', 'i'], t: t2 + 0.4 }, { cells: ['M3', 'q'], t: t4 + 0.8 }], { cols: [230, 190], rowH: rh, size: 50 });
    const rx = X + 470;
    [['The [twos] say NO', '→ Gi', w(20, 2, 'twos'), 300], ['[Betas] BOOST', '→ Gs', w(20, 3, 'Betas'), 470], ['The rest go through [Q]', '→ Gq', w(20, 4, 'rest'), 640]]
      .forEach(([a, b, t, y]) => { K.txt(rx, y, a, { t, size: 52, font: 'k' }); K.txt(rx + 20, y + 74, b, { t: t + 0.5, size: 50 }); });
    const t5 = w(20, 5, 'vagus');
    K.highlight(X, ty + 5 * rh + 44, 420, w(20, 5, 'M two'), 40);
    K.highlight(X, ty + 3 * rh + 44, 420, w(20, 5, 'beta one'), 40);
    K.txt(X, 850, 'vagus → M2 → Gi → heart slows ↓', { t: t5, size: 50 });
    K.txt(X, 930, 'adrenaline → β1 → Gs → heart speeds up ↑', { t: w(20, 5, 'beta one'), size: 50 });
    K.txt(X, 1005, 'same organ, opposite messengers', { t: w(20, 5, 'Same organ'), size: 42, color: SOFT });
    K.path('M1740 1000 C 1690 960, 1650 930, 1660 895 C 1670 862, 1715 860, 1740 892 C 1765 860, 1810 862, 1820 895 C 1830 930, 1790 960, 1740 1000 Z', { t: t5, dur: 0.6, width: 5, color: RED, fill: '#F2B6A0', sfx: false });
  });

  // ===== VO21 kinase-linked receptors: insulin [Notebook] =====
  cardF(K.S[21], next(21), 4);
  K.page(K.S[21], next(21), () => {
    K.heading('Kinase-linked receptors', c(21, 0));
    const t0 = c(21, 1), lx = X + 220, rx = X + 300, ti = w(21, 1, 'insulin binds'), tp = w(21, 1, 'phosphate groups'), tr = w(21, 2, 'Relay proteins');
    K.path(`M${X} 430 L${X + 540} 427 M${X} 485 L${X + 540} 482`, { t: t0, dur: 0.5, width: 5, sfx: false });
    K.txt(X, 360, 'outside', { t: t0 + 0.2, size: 40, color: SOFT }); K.txt(X, 500, 'inside', { t: t0 + 0.2, size: 40, color: SOFT });
    const tu = w(21, 1, 'pair of units');
    K.path(`M${lx} 650 L${lx} 340 L${lx - 46} 270 M${rx} 650 L${rx} 340 L${rx + 46} 270`, { t: tu, dur: 0.6, width: 14, color: '#7a6fd0', sfx: false });
    K.path(dot((lx + rx) / 2, 300, 26), { t: ti, dur: 0.3, width: 4, color: RED, fill: '#E86F5A', instantFill: true, sfx: false });
    K.txt((lx + rx) / 2, 210, 'insulin', { t: ti, size: 44, align: 'center', color: RED });
    [[lx - 44, 545], [rx + 44, 575], [lx - 44, 620], [rx + 44, 645]].forEach(([px, py], i) => {
      K.path(dot(px, py, 22), { t: tp + i * 0.3, dur: 0.3, width: 4, fill: YEL, instantFill: true, sfx: false });
      K.txt(px, py - 26, 'P', { t: tp + i * 0.3, size: 38, font: 'k', align: 'center', silent: true }); });
    K.path(dot(lx - 120, 600, 34) + dot(rx + 120, 620, 34), { t: tr, dur: 0.4, width: 4, fill: '#BFE3CC', sfx: false });
    const tg = w(21, 2, 'GLUT4'), tw = w(21, 2, 'drives growth');
    K.arrow(lx - 120, 645, X + 40, 780, tg, { bend: 0.1, width: 5 });
    K.txt(X - 10, 800, 'GLUT4 → membrane', { t: tg, size: 50, font: 'k' });
    K.txt(X - 10, 870, 'glucose in (video 3)', { t: w(21, 2, 'You met'), size: 42, color: SOFT });
    K.arrow(rx + 120, 665, X + 600, 780, tw, { bend: -0.1, width: 5 });
    K.txt(X + 560, 800, 'growth', { t: tw, size: 50, font: 'k' });
    const cx = X + 640;
    K.txt(cx, 250, 'receptor = enzyme', { t: w(21, 1, 'receptor is the enzyme'), size: 52, font: 'k' });
    K.txt(cx, 340, 'a pair of units', { t: tu, size: 46 });
    K.txt(cx, 420, 'P on [tyrosine]', { t: w(21, 1, 'tyrosine'), size: 50 });
    K.txt(cx, 500, '= receptor tyrosine kinase', { t: w(21, 1, "That's why"), size: 42, color: SOFT });
    K.txt(cx, 600, 'P = docking points', { t: w(21, 2, 'docking points'), size: 48 });
    K.txt(X, 980, 'most growth factor receptors work the same way', { t: c(21, 3), size: 46, color: SOFT });
  });

  // ===== VO22 nuclear receptors: the slow ones [Notebook] =====
  card3(K.S[22], next(22), 1, 3);
  K.page(K.S[22], next(22), () => {
    K.heading('Nuclear receptors: the slow ones', c(22, 0), { size: 64 });
    const t0 = c(22, 0) + 0.5, cx = X + 290, cy = 520, tx = w(22, 1, 'cross the membrane'), tb = w(22, 1, 'bind receptors'), tD = w(22, 2, 'bind to DNA'), tn = w(22, 2, 'new proteins');
    K.doodle.cell(cx, cy, 270, 210, t0, { fill: '#F4EEF8' });
    K.doodle.cell(cx + 60, cy + 40, 115, 85, t0 + 0.4, { width: 5, fill: '#E9E1F4' });
    K.txt(cx + 60, cy + 130, 'nucleus', { t: t0 + 0.6, size: 38, color: SOFT, align: 'center' });
    K.path(dot(X + 30, 270, 16), { t: tx - 0.3, dur: 0.3, width: 4, fill: YEL, instantFill: true, sfx: false });
    K.arrow(X + 45, 285, cx - 120, cy - 80, tx, { bend: 0.1, width: 5 });
    K.txt(X + 60, 230, 'steroid', { t: tx - 0.3, size: 42 });
    K.path(`M${cx - 120} ${cy - 54} a 22 22 0 1 0 44 0`, { t: tb, dur: 0.3, width: 6, color: RED, sfx: false });
    K.arrow(cx - 80, cy - 40, cx + 10, cy + 20, tD, { bend: 0.15, width: 5 });
    K.path((() => { let a = '', b = ''; for (let k = 0; k <= 20; k++) { const x = cx + 20 + k * 4, s = Math.sin(k / 20 * Math.PI * 2) * 16; a += (k ? ' L' : 'M') + `${x} ${cy + 40 + s}`; b += (k ? ' L' : 'M') + `${x} ${cy + 40 - s}`; } return a + ' ' + b; })(), { t: tD + 0.3, dur: 0.5, width: 4, sfx: false });
    K.arrow(cx - 40, cy + 60, cx - 150, cy + 110, tn, { bend: -0.1, width: 5 });
    K.path(`M${cx - 200} ${cy + 120} c 10 -30 50 -30 60 -4 c 14 30 -30 44 -50 30 c -10 -6 -14 -14 -10 -26 Z`, { t: tn + 0.3, dur: 0.4, width: 4, fill: YEL, sfx: false });
    K.txt(cx - 250, cy + 170, 'new protein', { t: tn + 0.4, size: 40, color: SOFT });
    const lx = X + 630;
    [['cortisol', 'cortisol'], ['aldosterone', 'aldosterone'], ['thyroid hormone', 'thyroid'], ['vitamin D', 'Vitamin D']].forEach(([s, cue], i) => K.txt(lx, 250 + i * 70, s, { t: w(22, 1, cue), size: 54 }));
    const th = w(22, 2, 'takes hours');
    K.path(dot(lx + 60, 660, 55) + `M${lx + 60} 660 L${lx + 60} 622 M${lx + 60} 660 L${lx + 90} 676`, { t: th - 0.3, dur: 0.5, width: 5, sfx: false });
    K.txt(lx + 140, 620, 'hours', { t: th, size: 70, font: 'k', color: RED });
    whatIf(770, 270, c(22, 3), [['a steroid shot for a severe allergic reaction?', c(22, 3) + 0.3, { size: 46 }], ['→ works in hours, not minutes', w(22, 3, 'takes hours'), { font: 'k', size: 48 }],
      ['→ never the first drug in that emergency', w(22, 3, 'never the first'), { size: 44, color: SOFT }]], { gap: 58 });
  });

  // ===== VO23 case: back to the jammed switch [Case file → Cinema 3D D → Case file] =====
  K.casePage(K.S[23], c(23, 1) - 0.1, () => {
    K.caseCard(120, 110, 820, 430, { title: 'Case · from the start', t: K.S[23] + 0.2, lines: [
      ['drank stream water', K.S[23] + 0.6], ['litres of watery stool', K.S[23] + 1.0], ['gut lining: almost normal', K.S[23] + 1.4, { color: RED }]] });
    K.txt(1080, 140, 'Vibrio cholerae', { t: w(23, 0, 'Vibrio cholerae'), size: 80, font: 'k' });
    K.polaroid(1120, 330, 560, 315, 'flow:01', c(23, 0) + 0.6, { caption: 'contaminated water', rot: 3 });
  });
  const a23 = F3(c(23, 1), c(23, 3) - 0.1, 4, 0.3, 15.8);
  K.cine(c(23, 1), c(23, 3) - 0.2, () => {
    K.txt(120, 40, 'Case · cholera toxin', { t: c(23, 1) + 0.1, size: 46, color: YEL, silent: true });
    const tt = clamp(Math.max(w(23, 1, 'Its toxin'), a23(3.4)), a23, 10);
    lab3(a23, 'D', 'toxin', 120, 120, 'toxin locks onto α of Gs', tt, { size: 58, dx: 10 });
    const tg = clamp(Math.max(w(23, 1, 'Remember the timer'), a23(4)), a23, 8);
    ring3(a23, 'D', 'gtp', tg, { rx: 64, ry: 46, out: Math.max(a23(6.2), tg + 1.5) });
    K.txt(120, 280, 'the GTPase timer that cuts GTP…', { t: tg, size: 52 });
    lab3(a23, 'D', 'timer', 120, 370, '…is [broken]', clamp(Math.max(w(23, 1, 'toxin breaks'), a23(6.5)), a23, 6), { size: 64, font: 'k', dx: -30 });
    K.txt(120, 640, 'Gs stuck ON', { t: w(23, 2, 'stuck on'), size: 76, font: 'k' });
    K.txt(120, 760, 'adenylyl cyclase never stops', { t: w(23, 2, 'never stops'), size: 54 });
    K.txt(120, 850, 'cAMP climbs and [stays high]', { t: w(23, 2, 'climbs'), size: 58 });
  });
  K.casePage(c(23, 3), next(23), () => {
    const t0 = c(23, 3);
    K.chain(120, 90, [{ label: 'cholera toxin', t: t0 + 0.2 }, { label: 'Gs stuck ON', t: t0 + 0.5 }, { label: 'cAMP ↑', t: t0 + 0.8 }, { label: 'PKA', t: w(23, 3, 'Protein kinase A') }], { dir: 'v', step: 115, size: 54 });
    K.arrow(270, 470, 690, 130, w(23, 3, 'opens a chloride'), { bend: -0.15, width: 5, sfx: false });
    K.chain(720, 90, [{ label: 'CFTR opens', t: w(23, 3, 'CFTR'), sub: '(the CF channel)', subT: w(23, 3, 'cystic fibrosis') }, { label: 'Cl⁻ pours into the gut', t: w(23, 3, 'Chloride pours') },
      { label: 'Na⁺ + water follow', t: w(23, 3, 'sodium follows') }, { label: 'rice-water diarrhoea', t: w(23, 4, 'rice-water'), color: RED }], { dir: 'v', step: 115, size: 54 });
    const ts = w(23, 4, 'up to a litre');
    K.box(1290, 600, 570, 120, ts - 0.2, { width: 7, color: RED });
    K.txt(1320, 625, 'up to ~1 L / hour', { t: ts, size: 58, font: 'k', color: RED, pop: true });
    K.txt(720, 610, 'cells not damaged,', { t: w(23, 4, "aren't damaged"), size: 50 });
    K.txt(720, 670, 'just stuck ON', { t: w(23, 4, 'just stuck'), size: 50 });
    stkL(120, 790, 1180, 200, c(23, 5), [['ORS: SGLT1 still works (video 4)', w(23, 5, 'sodium–glucose')], ['Na⁺ + glucose pull water back in', w(23, 5, 'pulls salt')]], { size: 54, gap: 76 });
    K.txt(1360, 860, 'mechanism, not', { t: c(23, 5) + 1, size: 40, color: SOFT });
    K.txt(1360, 910, 'treatment advice', { t: c(23, 5) + 1, size: 40, color: SOFT });
  });

  // ===== VO24 exam trap 3: pertussis toxin [Notebook] =====
  card3(K.S[24], next(24), 4, 12);
  K.trap({ t0: K.S[24], t1: next(24), title: 'Exam trap 3', wrong: ['"Pertussis toxin switches on Gs"'], wrongT: w(24, 1, 'So students'), rightT: c(24, 2),
    right: ['pertussis = Gi locked OFF', '(the brake is cut)'], why: [['cAMP rises either way', w(24, 2, 'either way')]] });
  K.page(K.S[24], next(24), () => {
    const pedal = (x, y, t, col) => K.path(`M${x} ${y} L${x + 60} ${y - 6} L${x + 74} ${y + 96} L${x + 8} ${y + 100} Z M${x + 30} ${y + 100} L${x + 34} ${y + 140}`, { t, dur: 0.5, width: 5, color: col, fill: '#E9E1D2', sfx: false });
    const t1 = w(24, 3, 'Cholera'), t2 = w(24, 3, 'Pertussis');
    pedal(X + 10, 770, t1, INK); K.txt(X + 120, 780, 'cholera = accelerator jammed (Gs ON)', { t: t1 + 0.2, size: 50 });
    pedal(X + 10, 900, t2, INK); K.txt(X + 120, 910, 'pertussis = brake cut (Gi OFF)', { t: t2 + 0.2, size: 50 });
    K.cross(X + 44, 1020, t2 + 0.5);
  });

  // ===== VO25 checkpoint 3 =====
  card3(K.S[25], next(25), 3, 15);
  K.mcq({ v: 25, t0: K.S[25], t1: next(25), title: 'Checkpoint 3', q: ['A toxin locks Gq α in its active state.', 'What rises first inside the cell?'], qT: c(25, 1),
    opts: [['A', 'cyclic AMP'], ['B', 'IP3 and calcium'], ['C', 'insulin receptor phosphorylation'], ['D', 'steroid-responsive gene transcription']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(25, 1, s)), answer: 1,
    why: [['Gq → PLC → PIP2 → IP3 + DAG → Ca²⁺ from the ER', w(25, 3, 'Gq switches')], ['Gq calls calcium', w(25, 3, 'Gq calls')]] });

  // ===== VO26 recap + final question [one screenshot page] =====
  K.theoOut(K.S[26] - 0.2, c(26, 6));
  K.page(K.S[26] - 0.2, c(26, 6) - 0.1, () => {
    K.heading('Recap', K.S[26], { x: 120, y: 50 });
    [['junctions: tight seal · desmosome sticks · gap shares', c(26, 1)], ['anti-desmoglein → pemphigus (soft)', w(26, 1, 'Desmoglein')], ['anti-hemidesmosome → pemphigoid (tense)', w(26, 1, 'Hemidesmosome')],
      ['gap junctions: the heart beats as one', w(26, 1, 'Gap junctions')], ['leaky PCT: bulk flow · tight CD: gradients', c(26, 2)], ['the receptor decides what it means', w(26, 3, 'The receptor decides')],
      ['cholera: Gs locked ON · pertussis: Gi OFF', c(26, 5), { font: 'k', size: 50 }]]
      .forEach(([s, t, o = {}], i) => K.txt(120, 200 + i * 112, s, { t, size: 48, ...o }));
    [['Claudins Close · Cadherins\nCling · Connexins Connect', c(26, 1) + 0.4], ['Note · Room ·\nPhone line · Radio', c(26, 3) + 0.4], ['I Get Kinda Nervous\nion · G · kinase · nuclear', c(26, 4) + 0.4],
      ['Gs YES · Gi NO · Gq CALCIUM\ntwos NO · betas BOOST · rest Q', w(26, 4, 'Gs says')]]
      .forEach(([s, t], i) => stk(1130, 120 + i * 230, 700, 180, t, s, { size: 42, gap: 60 }));
  });
  card3(c(26, 6), next(26), 2, 5);
  K.page(c(26, 6), next(26), () => {
    const s = K.sticky(X + 20, 180, 1000, 520, c(26, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Adrenaline works in seconds.', { t: w(26, 6, 'Adrenaline'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'Cortisol takes hours.', { t: w(26, 6, 'Cortisol'), size: 56, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'Why? (where is each receptor?)', { t: w(26, 6, 'Explain why'), size: 56, font: 'k', silent: true });
    K.txt(X + 20, 800, 'answer in the comments ↓', { t: w(26, 6, 'for the comments'), size: 60 });
  });

  // ===== VO27 next video + end screen =====
  card3(K.S[27], c(27, 1) - 0.3, 1, 26);
  K.page(K.S[27], c(27, 1) - 0.4, () => {
    K.txt(X, 220, 'gap junctions pass charge cell → cell', { t: c(27, 0) + 0.3, size: 54 });
    K.txt(X, 380, 'but where does the charge', { t: w(27, 0, 'But where'), size: 74, font: 'k' });
    K.txt(X, 480, 'come from [in the first place]?', { t: w(27, 0, 'first place'), size: 74, font: 'k' });
  });
  K.endScreen(c(27, 1) - 0.3, { title: 'Membrane\npotentials', titleT: w(27, 1, 'membrane potentials'), sub: 'Nernst · resting potential · Gibbs–Donnan', bye: 'See you there.', byeT: c(27, 2),
    sources: 'Guyton & Hall 14e · Ganong 26e · Boron & Boulpaep 3e · Rang & Dale 9e · Robbins · WHO' });
  K.page(c(27, 1), K.END + 1, () => K.txt(960, 872, 'free mnemonic sheet in the description', { t: c(27, 1) + 1.2, size: 38, color: SOFT, align: 'center', silent: true }));
});
