// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// Neurotransmitters and the neuromuscular junction: classes, EPP, safety factor, MG vs LEMS, botulinum, organophosphates, blockers (VO01-VO28). Data only: builders live in tools/kit.js.
// Main look = Notebook. Signature: ONE hand-drawn NMJ cross-section (nmj) that builds up in VO10 and returns in Part 3 as the PRE · CLEFT · POST map with pins (VO18-VO24, VO26, VO27).
// Breaks: Cinema (K.full + K.cine, white ink on Flow/3D) and Case file (VO18, VO23, VO26).
// Flow frame sets (renders/phys-02-12-14-neurotransmitters-nmj/flow, 24 fps; placeholders until the owner's clips arrive):
//   01 hand squeezing a ball, weakening · 02 nerve ending over a muscle fibre · 03 blow dart on a leaf · 04 swollen unlabelled can · 05 Y-shaped proteins on docks
// 3D frame sets (renders/phys-02-12-14-neurotransmitters-nmj/3d, 24 fps) from edit/3d.html (beats in its header):
//   c01 = A NMJ cross-section (22 s, loops): 0-3 AP down the axon · 3-5 Ca²⁺ in · 5.2-7.6 fusion · 7.6-10.7 ACh crosses, receptors open · 10.6-12.2 EPP · 12.3-14.6 muscle AP · 14.3-18.8 AChE + choline back · 19-22 refill
//   c02 = B nicotinic receptor (30 s, hard cuts at 10/15/20): 0-10 two-ACh rule · 10-15 curare (13-14.4 crowded out by ACh) · 15-20 succinylcholine + Na⁺ channels inactivate · 20-30 myasthenia antibodies
//   c03 = C presynaptic sabotage (24 s, hard cut at 8): 0-8 botulinum cuts the SNARE rope · 8-16 LEMS antibodies on Ca²⁺ channels, 1 vesicle fuses · 16.5/19/21.5 repeated APs → 2 → 4 → 6 vesicles
// The 3D has no text: the "not to scale" tag, "20–30 nm", the subunit ring α1-ε-α2-δ-β and every label are drawn here.
// Label arrow targets: `node tools/proj3d.js "videos/phys-02-12-14-neurotransmitters-nmj/edit/3d.html?s=B" <times>` (1920×1080).
// F3 returns at3(x) = the video time at which the 3D clip reaches its own second x, so labels follow the 3D beats whatever the voice timing.
Kit({
  vid: '/videos/phys-02-12-14-neurotransmitters-nmj', n: 28,
  sets: {
    flow: { frames: '/renders/phys-02-12-14-neurotransmitters-nmj/flow', clips: 'videos/phys-02-12-14-neurotransmitters-nmj/clips' },
    '3d': { frames: '/renders/phys-02-12-14-neurotransmitters-nmj/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL, BLUE } = K;
  const next = v => K.next(v);
  const FLN = ['', 'weakening grip', 'motor end plate', 'blow dart', 'swollen can', 'Y-proteins on docks'];
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: o.speed ?? 0.5, off: o.off || 0, label: `Flow 0${n} ${FLN[n]}` });
  const F3 = (t0, t1, n, from, to) => { const sp = Math.min(1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed: sp, off: Math.round(from * 24), label: '3D ' + 'ABC'[n - 1] }); return f => t0 + (f - from) / sp; };
  const card = (t0, t1, n, off = 0) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, off, label: `Flow 0${n}\n${FLN[n]}` });
  const card3 = (t0, t1, n, from) => K.clip(t0, t1, '3d:0' + n, { speed: 0.35, off: Math.round(from * 24), label: '3D ' + 'ABC'[n - 1] });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 52, ...o });
  // sticky with dark ink; text shrinks to fit the note
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => { const sz = Math.min(o.size || 54, (o.size || 54) * (wd - 70) / K.measure(ln, o.size || 54, 'k'));
      K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: sz, font: 'k', color: INK, silent: true }); }); };
  const nts = t => K.txt(1880, 30, 'not to scale', { t, size: 38, color: INK, align: 'right', silent: true });   // 3D frames are light at top right: dark ink
  const ring = (cx, cy, r, t) => { // top view of the nicotinic receptor: α1-ε-α2-δ-β clockwise, ACh sites at the α1/ε and α2/δ interfaces
    const L = ['α1', 'ε', 'α2', 'δ', 'β'];
    L.forEach((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), rr = r * 0.52;
      K.path(`M${x - rr} ${y} a${rr} ${rr} 0 1 0 ${2 * rr} 0 a${rr} ${rr} 0 1 0 ${-2 * rr} 0`, { t: t + i * 0.15, dur: 0.4, width: 5, sfx: false, fill: s[0] === 'α' ? YEL : 'none', instantFill: s[0] === 'α' });
      K.txt(x, y - 34, s, { t: t + i * 0.15 + 0.1, size: 52, font: 'k', align: 'center', color: s[0] === 'α' ? INK : undefined, silent: true }); });
    return i => { const a = -Math.PI / 2 + (i * 2 + 1) * Math.PI / 5; return [cx + r * 1.08 * Math.cos(a), cy + r * 1.08 * Math.sin(a)]; }; };
  const dot = (x, y, r, t, o = {}) => K.path(`M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, { t, dur: 0.2, width: 3, fill: o.fill || RED, instantFill: true, color: o.color || RED, sfx: false });

  // ---------- doodles ----------
  const scissors = (cx, cy, t, o = {}) => K.path(`M${cx - 30} ${cy - 25} a14 14 0 1 0 -28 0 a14 14 0 1 0 28 0 M${cx - 30} ${cy + 25} a14 14 0 1 0 -28 0 a14 14 0 1 0 28 0 M${cx - 34} ${cy - 16} L${cx + 52} ${cy + 16} M${cx - 34} ${cy + 16} L${cx + 52} ${cy - 16}`, { t, dur: 0.6, width: 5, sfx: false, ...o });
  const hand = (cx, cy, t) => { K.path(`M${cx - 55} ${cy - 5} Q ${cx} ${cy + 70} ${cx + 55} ${cy - 5} M${cx - 55} ${cy - 5} l -8 -26 M${cx + 55} ${cy - 5} l 8 -26`, { t, dur: 0.6, width: 5, sfx: false });
    K.arrow(cx, cy - 80, cx, cy + 10, t + 0.4, { bend: 0, sfx: false }); dot(cx, cy - 92, 10, t + 0.3, { fill: INK, color: INK }); };
  const drift = (cx, cy, t) => { K.path(`M${cx - 60} ${cy + 10} C ${cx - 40} ${cy - 30}, ${cx - 20} ${cy + 40}, ${cx} ${cy} S ${cx + 30} ${cy - 30}, ${cx + 55} ${cy - 10} M${cx + 33} ${cy - 22} L${cx + 57} ${cy - 10} L${cx + 40} ${cy + 10}`, { t, dur: 0.7, width: 5, sfx: false });
    [[cx + 70, cy - 40], [cx + 85, cy + 5], [cx + 60, cy + 30]].forEach(([x, y], i) => dot(x, y, 6, t + 0.5 + i * 0.1, { fill: INK, color: INK })); };
  const van = (x, y, s, t) => { // parcel van facing right, origin top-left of the body
    K.path(`M${x} ${y} L${x + 280 * s} ${y} L${x + 280 * s} ${y + 160 * s} L${x} ${y + 160 * s} Z M${x + 280 * s} ${y + 50 * s} L${x + 360 * s} ${y + 50 * s} L${x + 395 * s} ${y + 100 * s} L${x + 395 * s} ${y + 160 * s} L${x + 280 * s} ${y + 160 * s}`, { t, dur: 0.7, width: 5, fill: '#FFFDF7', sfx: false });
    [[x + 70 * s, y + 165 * s], [x + 330 * s, y + 165 * s]].forEach(([cx, cy], i) => K.path(`M${cx - 28 * s} ${cy} a${28 * s} ${28 * s} 0 1 0 ${56 * s} 0 a${28 * s} ${28 * s} 0 1 0 ${-56 * s} 0`, { t: t + 0.4 + i * 0.1, dur: 0.3, width: 5, fill: INK, instantFill: true, sfx: false }));
    K.path(`M${x + 90 * s} ${y + 40 * s} L${x + 190 * s} ${y + 40 * s} L${x + 190 * s} ${y + 120 * s} L${x + 90 * s} ${y + 120 * s} Z M${x + 140 * s} ${y + 40 * s} L${x + 140 * s} ${y + 120 * s} M${x + 90 * s} ${y + 80 * s} L${x + 190 * s} ${y + 80 * s}`, { t: t + 0.6, dur: 0.4, width: 4, fill: '#E9CFA6', sfx: false }); };
  const bakery = (x, y, t) => { // shop front with an awning and a loaf in the window
    K.path(`M${x} ${y + 40} L${x + 300} ${y + 40} L${x + 300} ${y + 230} L${x} ${y + 230} Z`, { t, dur: 0.6, width: 5, fill: '#FFFDF7', sfx: false });
    K.path(`M${x - 20} ${y + 40} L${x + 10} ${y} L${x + 290} ${y} L${x + 320} ${y + 40} ` + [0, 1, 2, 3, 4, 5].map(i => `Q ${x + 320 - i * 56 - 28} ${y + 75} ${x + 320 - (i + 1) * 56} ${y + 40}`).join(' '), { t: t + 0.3, dur: 0.6, width: 5, fill: YEL, sfx: false });
    K.path(`M${x + 70} ${y + 170} C ${x + 70} ${y + 100}, ${x + 230} ${y + 100}, ${x + 230} ${y + 170} Z M${x + 110} ${y + 150} l 20 -30 M${x + 145} ${y + 150} l 20 -30 M${x + 180} ${y + 150} l 20 -30`, { t: t + 0.7, dur: 0.5, width: 5, fill: '#E9B97A', sfx: false }); };
  // bars(x0, base, vals, unit, cues, o): illustrative bar row with a dashed threshold at 1 unit; ticks above / crosses below threshold
  const bars = (x0, base, vals, unit, cues, o = {}) => { const bw = o.bw || 80, gap = o.gap || 150, fs = o.fs || 46;
    vals.forEach((v, i) => { const x = x0 + i * gap, t = cues[i], h = v * unit, ok = v >= 1;
      K.path(`M${x} ${base} L${x} ${base - h} L${x + bw} ${base - h} L${x + bw} ${base}`, { t, dur: 0.4, width: 5, fill: ok ? '#BFE3E8' : '#F2B6A0', sfx: false });
      if (o.nums !== false) K.txt(x + bw / 2, base - h - fs * 1.25, String(v), { t: t + 0.2, size: fs, font: 'k', align: 'center', silent: true });
      if (o.marks) { if (ok) K.tick(x + bw / 2 - 20, base + 52, (o.markT || cues)[i] + 0.3, { sfx: false }); else K.cross(x + bw / 2, base + 38, (o.markT || cues)[i] + 0.3, { sfx: false }); } });
    K.path(`M${x0 - 30} ${base - unit} L${x0 + (vals.length - 1) * gap + bw + 30} ${base - unit}`, { t: o.thT ?? cues[0], dur: 0.5, width: 4, dash: '12 10', color: RED });
    K.path(`M${x0 - 30} ${base} L${x0 + (vals.length - 1) * gap + bw + 30} ${base}`, { t: o.thT ?? cues[0], dur: 0.4, width: 4, sfx: false }); };

  // ---------- the signature NMJ cross-section (unit box 0-900 × 0-660; terminal up, cleft, muscle down) ----------
  // nmj(ox, oy, s, q): q = cue times {axon, term, ves, ca, mem, rec, lam, ache}; undefined = not drawn
  const VES = [[330, 262], [380, 232], [430, 214], [480, 226], [530, 236], [410, 262], [470, 260], [560, 262], [600, 240], [300, 282], [450, 282], [600, 282]];
  const RECX = [230, 258, 286, 365, 390, 415, 485, 510, 535, 605, 630, 655];
  const nmj = (ox, oy, s, q) => { const p = (x, y) => `${(ox + x * s).toFixed(1)} ${(oy + y * s).toFixed(1)}`;
    const circ = (x, y, r) => `M${p(x - r, y)} a${r * s} ${r * s} 0 1 0 ${2 * r * s} 0 a${r * s} ${r * s} 0 1 0 ${-2 * r * s} 0`;
    if (q.mem !== undefined) {
      let d = `M${p(40, 360)}`; [330, 450, 570].forEach(fx => { d += ` L${p(fx - 15, 360)} L${p(fx - 15, 505)} Q ${p(fx, 530)} ${p(fx + 15, 505)} L${p(fx + 15, 360)}`; }); d += ` L${p(780, 360)}`;
      K.path(d + ` L${p(780, 660)} L${p(40, 660)} Z`, { t: q.mem, dur: 0.9, width: 5, fill: '#F6DCD0', sfx: false });
      K.path([80, 160, 240, 640, 720].map(x => `M${p(x, 560)} L${p(x, 640)}`).join(' ') + ' ' + [330, 450, 570].map(x => `M${p(x - 60, 570)} L${p(x - 60, 640)} M${p(x + 60, 570)} L${p(x + 60, 640)}`).join(' '), { t: q.mem + 0.6, dur: 0.5, width: 3, color: '#D9A796', sfx: false }); }
    if (q.axon !== undefined) {
      K.path(`M${p(40, 30)} L${p(120, 72)} M${p(135, 80)} L${p(215, 122)}`, { t: q.axon, dur: 0.5, width: 26 * s, color: '#E3D7C2', sfx: false });
      K.path(`M${p(30, 25)} L${p(345, 200)}`, { t: q.axon + 0.2, dur: 0.6, width: 6, sfx: false }); }
    if (q.term !== undefined) K.path(`M${p(200, 300)} C ${p(200, 140)}, ${p(700, 140)}, ${p(700, 300)} Z`, { t: q.term, dur: 0.7, width: 5, fill: '#F7E7D7', sfx: false });
    if (q.ves !== undefined) K.path(VES.map(([x, y]) => circ(x, y, 15)).join(' '), { t: q.ves, dur: 0.8, width: 3, fill: '#E1D6F2', sfx: false });
    if (q.ca !== undefined) K.path([270, 330, 420, 480, 570, 630].map(x => `M${p(x, 291)} L${p(x, 309)}`).join(' '), { t: q.ca, dur: 0.4, width: 9 * s + 2, color: '#6f86b8', sfx: false });
    if (q.lam !== undefined) K.path(`M${p(170, 332)} L${p(730, 332)}`, { t: q.lam, dur: 0.5, width: 3, dash: '10 9', color: SOFT });
    if (q.ache !== undefined) K.path([250, 380, 520, 660].map(x => `M${p(x - 9, 324)} L${p(x + 9, 340)} M${p(x - 9, 340)} L${p(x + 9, 324)}`).join(' '), { t: q.ache, dur: 0.4, width: 4, color: '#2f8f86', sfx: false });
    if (q.rec !== undefined) K.path(RECX.map(x => circ(x, 352, 6.5)).join(' '), { t: q.rec, dur: 0.5, width: 3, fill: '#8a6fc0', color: '#5d4790', instantFill: true, sfx: false });
    return p; };
  // map(ox, oy, s, t, pins, o): the cross-section as the Part 3 map. pins = [[key, t], ...]; o.zones = [preT, cleftT, postT]; o.slots = t (empty slots); o.fs = label size
  const PIN = { LEMS: [630, 300, 150, 'LEMS'], bot: [600, 270, 210, 'botulinum'], OP: [660, 332, 300, 'organophosphates'], MG: [655, 352, 400, 'MG'], curare: [630, 352, 460, 'curare'], sux: [605, 352, 520, 'sux'] };
  const map = (ox, oy, s, t, pins = [], o = {}) => { const fs = o.fs || 40, q = { axon: t, term: t, ves: t, ca: t, mem: t, rec: t, lam: t, ache: t }, p = nmj(ox, oy, s, q), X_ = u => ox + u * s, Y_ = u => oy + u * s;
    if (o.zones) { const [a, b, cc] = o.zones;
      if (a !== undefined) { K.path(`M${X_(200)} ${Y_(300)} C ${X_(200)} ${Y_(140)}, ${X_(700)} ${Y_(140)}, ${X_(700)} ${Y_(300)} Z`, { t: a, dur: 0.5, width: 8, color: '#7FB7C6', fill: '#CFE8EE', hl: true, sfx: 'ui/marker-underline' });
        K.txt(X_(60), Y_(205), 'PRE', { t: a + 0.2, size: fs + 6, font: 'k', color: '#2E6E80' }); }
      if (b !== undefined) { K.path(`M${X_(40)} ${Y_(330)} L${X_(780)} ${Y_(330)}`, { t: b, dur: 0.5, width: 52 * s, color: YEL, hl: true, sfx: 'ui/marker-underline' });
        K.txt(X_(30), Y_(330) - fs * 0.62, 'CLEFT', { t: b + 0.2, size: fs + 6, font: 'k', align: 'right' }); }
      if (cc !== undefined) { K.path(`M${X_(40)} ${Y_(372)} L${X_(780)} ${Y_(372)}`, { t: cc, dur: 0.5, width: 14, color: '#E58C82', hl: true, sfx: 'ui/marker-underline' });
        K.txt(X_(60), Y_(590), 'POST', { t: cc + 0.2, size: fs + 6, font: 'k', color: '#A8443C' }); } }
    if (o.slots !== undefined) Object.values(PIN).forEach(([, , ly], i) => K.path(`M${X_(800)} ${Y_(ly) + fs * 0.9} L${X_(800) + 150} ${Y_(ly) + fs * 0.9}`, { t: o.slots + i * 0.12, dur: 0.3, width: 3, dash: '8 8', color: SOFT }));
    pins.forEach(([k, pt]) => { const [tx, ty, ly, name] = PIN[k];
      K.path(`M${X_(800) - 12} ${Y_(ly) + fs * 0.55} L${X_(tx)} ${Y_(ty)}`, { t: pt, dur: 0.4, width: 3, color: RED, sfx: 'ui/pen-write-short' });
      dot(X_(tx), Y_(ty), 8, pt + 0.35);
      K.txt(X_(800), Y_(ly), name, { t: pt + 0.1, size: fs, font: 'k', color: o.hot === k ? RED : undefined }); });
    return { X: X_, Y: Y_ }; };
  const MAP = [150, 230, 0.75];   // Part 3 pages: map on the left (x ≈ 70-1040), notes on the right (x ≥ 1100)
  const R0 = 1100;

  // ===== VO01 hook: the grip that fades [Cinema] =====
  FL(K.S[1], next(1), 1);
  K.cine(K.S[1], next(1), () => {
    K.txt(120, 130, 'fine in the morning', { t: w(1, 0, 'fine in the morning'), size: 60 });
    K.txt(120, 220, 'evening: droopy eyelids · double vision', { t: w(1, 0, 'By evening'), size: 54 });
    K.cineTitle(w(1, 1, 'again and again') - 0.3, 'Weaker with every [squeeze]', { y: 330, size: 88 });
    K.circle(885, 605, 225, 170, w(1, 1, 'weaker'), { out: w(1, 2, 'The fault') - 0.2 });   // the ball in the grip
    K.txt(120, 610, 'nerves ✓ · muscle fibres ✓', { t: w(1, 2, 'nerves conduct'), size: 56 });
    K.txt(120, 710, 'the fault: the [neuromuscular junction]', { t: w(1, 2, 'The fault'), size: 58 });
    K.txt(120, 810, 'a gap ≈ 3,000× thinner than a hair', { t: w(1, 2, 'three thousand'), size: 52 });
    K.theo('surprised', 1460, 560, 520, { t: w(1, 2, 'a gap') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 2);
  K.page(K.S[2], next(2), () => {
    K.heading('By the end of this video', c(2, 0));
    K.txt(X, 280, '1  Neurotransmitters', { t: w(2, 1, 'Sort'), size: 64, font: 'k' });
    K.txt(X + 70, 365, 'class · how made · how cleared', { t: w(2, 1, 'made and cleared'), size: 48, color: SOFT });
    K.txt(X, 470, '2  The neuromuscular junction', { t: w(2, 2, 'Walk'), size: 64, font: 'k' });
    K.txt(X + 70, 555, 'step by step · the safety factor', { t: w(2, 2, 'safety factor'), size: 48, color: SOFT });
    K.txt(X, 660, '3  Breaking it: diseases + drugs', { t: w(2, 3, 'pin every'), size: 64, font: 'k' });
    K.txt(X, 830, 'three parts · a [checkpoint] after each', { t: w(2, 4, 'checkpoint'), size: 56 });
  });

  // ===== VO03 quick recall [Notebook] =====
  K.theoOut(K.S[3] - 0.2, next(3));
  K.recall({ v: 3, t0: K.S[3], t1: next(3), x: 640, maxW: 1000, items: [
    ['Which ion enters the terminal to trigger release?', c(3, 1), 'Ca²⁺, through voltage-gated Ca²⁺ channels', c(3, 5)],
    ['Ionotropic vs metabotropic receptor?', c(3, 2), 'ion channel itself (ms) · G protein (slower, longer)', c(3, 6)],
    ['Absolute refractory period: Na⁺ channels are…?', c(3, 3), 'INACTIVATED (ball and chain)', c(3, 7)]] });
  K.page(K.S[3], next(3), () => stk(1590, 90, 280, 100, w(3, 7, 'Keep that one'), 'INACTIVATED', { size: 40 }));

  // ===== VO04 Part 1: one gap, many messengers [Notebook] =====
  card(K.S[4], next(4), 2, 40);
  K.partTitle(K.S[4], c(4, 1) - 0.1, 1, 'Neurotransmitters', 'one gap, many messengers', c(4, 0) + 1);
  K.page(c(4, 1), next(4), () => {
    K.txt(X, 70, 'why so many? different jobs → different speeds + effects', { t: w(4, 1, 'different jobs'), size: 44, color: SOFT });
    K.mnemonic(X, 150, ['All', 'Anxious', 'Applicants', 'Need', 'Practice'], ['All', 'Anxious', 'Applicants', 'Need', 'Practice'].map(s => w(4, 2, s)), { size: 60 });
    const rx = X + 500, nodes = [['ACh', X + 70, 'Acetylcholine'], ['Amines', X + 280, 'Amines'], ['Amino acids', X + 540, 'Amino acids'], ['NO', X + 770, 'Nitric oxide'], ['Peptides', X + 930, 'peptides']];
    K.txt(rx, 270, 'transmitters', { t: c(4, 3) - 0.2, size: 50, color: SOFT, align: 'center' });
    nodes.forEach(([s, nx, cue]) => { const t = w(4, 3, cue);
      K.path(`M${rx} 335 L${nx} 400`, { t: t - 0.15, dur: 0.3, width: 4, sfx: false });
      K.txt(nx, 410, s, { t, size: 52, font: 'k', align: 'center' }); });
    K.arrow(X + 230, 480, X + 140, 540, w(4, 4, 'The amines'), { bend: 0, sfx: false });
    [['[D]opamine', 'dopamine'], ['[N]oradrenaline (NE)', 'noradrenaline'], ['[E]pinephrine (adrenaline)', 'adrenaline'], ['[S]erotonin', 'serotonin'], ['[H]istamine', 'histamine']]
      .forEach(([s, cue], i) => K.txt(X, 550 + i * 66, s, { t: w(4, 4, cue), size: 48 }));
    K.txt(X, 900, "Don't Nap, Eat Something Healthy", { t: w(4, 4, "Don't Nap"), size: 50, font: 'k' });
    K.arrow(X + 560, 480, X + 600, 540, w(4, 5, 'amino acids'), { bend: 0, sfx: false });
    [['glutamate', 'glutamate'], ['GABA', 'GABA'], ['glycine', 'glycine']].forEach(([s, cue], i) => K.txt(X + 620, 550 + i * 66, s, { t: w(4, 5, cue), size: 48 }));
  });

  // ===== VO05 small molecules vs neuropeptides [Notebook] =====
  card3(K.S[5], next(5), 3, 1);
  K.page(K.S[5], c(5, 2) - 0.1, () => {
    K.heading('Small molecule vs peptide', c(5, 0));
    K.txt(X, 235, 'analogy', { t: w(5, 1, 'analogy'), size: 46, color: SOFT });
    K.box(X - 14, 238, 150, 58, w(5, 1, 'analogy') + 0.2, { width: 3, color: SOFT, sfx: false });
    bakery(X + 40, 330, w(5, 1, 'bread'));
    K.txt(X + 20, 600, 'bakery inside the terminal', { t: w(5, 1, 'inside the nerve'), size: 44 });
    K.txt(X + 20, 660, 'made on site · sold fast', { t: w(5, 1, 'Made on site'), size: 44 });
    K.txt(X + 20, 720, 'leftovers reused', { t: w(5, 1, 'leftovers'), size: 44, color: SOFT });
    van(X + 570, 360, 1, w(5, 1, 'parcel'));
    K.txt(X + 560, 600, 'a parcel from far away', { t: w(5, 1, 'factory far away'), size: 44 });
    K.txt(X + 560, 660, 'cell body → down the axon', { t: w(5, 1, 'shipped'), size: 44 });
    K.txt(X + 560, 720, 'small amounts', { t: w(5, 1, 'small amounts'), size: 44, color: SOFT });
  });
  K.page(c(5, 2), next(5), () => {
    K.txt(X, 60, 'the real version', { t: c(5, 2), size: 46, color: SOFT });
    K.compare(X, 130, { title: 'Small molecule', t: w(5, 2, 'Small molecules'), items: [['made in the terminal', w(5, 2, 'made in the terminal')], ['small clear vesicles', w(5, 2, 'small clear')], ['fast: milliseconds', w(5, 2, 'milliseconds')], ['many recycled', w(5, 2, 'recycled')]] },
      { title: 'Neuropeptide', t: w(5, 3, 'Peptides like'), items: [['made in the cell body', w(5, 3, 'cell body')], ['large dense-core vesicles', w(5, 3, 'dense-core')], ['slow + prolonged', w(5, 3, 'slowly')], ['cleared by peptidases', w(5, 3, 'peptidases')]] }, { w: 480, size: 46, gap: 70, titleSize: 60 });
    K.txt(X + 540, 560, 'e.g. substance P, endorphins', { t: w(5, 3, 'substance P'), size: 40, color: SOFT });
    K.mnemonic(X, 680, ['Posted', 'Prolonged', 'Peptidases'], [w(5, 4, 'Posted'), w(5, 4, 'Prolonged'), w(5, 4, 'Peptidases')], { size: 70 });
    K.txt(X, 860, 'NO: a gas · not stored · made on demand · diffuses', { t: w(5, 5, 'Nitric oxide'), size: 48 });
    K.highlight(X - 4, 905, 90, w(5, 5, 'odd one out'), 18);
  });

  // ===== VO06 made and cleared [Notebook] =====
  card3(K.S[6], next(6), 1, 15);
  K.page(K.S[6], c(6, 4) - 0.1, () => {
    K.heading('How they are made', c(6, 0));
    K.txt(X, 225, 'ACh = choline + acetyl-CoA  (ChAT)', { t: w(6, 0, 'choline and'), size: 50 });
    K.chain(X, 320, [{ label: 'tyrosine', t: w(6, 1, 'Tyrosine to') }, { label: 'L-DOPA', t: w(6, 1, 'DOPA. DOPA'), sub: 'tyrosine hydroxylase' },
      { label: 'dopamine', t: w(6, 1, 'to dopamine'), sub: 'DOPA decarboxylase' }, { label: 'NE', t: w(6, 1, 'to noradrenaline'), sub: 'dopamine β-hydroxylase' },
      { label: 'epinephrine', t: w(6, 1, 'to adrenaline'), sub: 'PNMT · adrenal medulla' }], { dir: 'v', step: 100, size: 48 });
    K.circle(X + 340, 445, 250, 44, w(6, 2, 'rate-limiting'));
    K.txt(X + 640, 420, '= rate-limiting', { t: w(6, 2, 'rate-limiting') + 0.3, size: 46, color: RED });
    K.mnemonic(X, 790, ['Tiny', 'Dogs', "Don't", 'Nibble', 'Erasers'], ['Tiny', 'Dogs', "Don't", 'Nibble', 'Erasers'].map(s => w(6, 2, s)), { size: 58 });
    K.txt(X, 910, 'serotonin ← tryptophan · GABA ← glutamate (GAD)', { t: w(6, 3, 'Serotonin'), size: 46 });
  });
  K.page(c(6, 4), next(6), () => {
    K.heading('Then it has to go', c(6, 4));
    const bx = K.boxes(X, 250, [{ title: 'CHOP', sub: 'an enzyme\nACh + AChE', t: w(6, 5, 'Chop:'), subT: w(6, 5, 'Acetylcholine and') },
      { title: 'CATCH', sub: 'reuptake\namines · glutamate', t: w(6, 5, 'Catch:'), subT: w(6, 5, 'reuptake') },
      { title: 'DRIFT', sub: 'diffuses away\npeptides · NO', t: w(6, 5, 'Drift:'), subT: w(6, 5, 'Peptides and') }], { w: 320, h: 330, gap: 30, size: 56, subY: 200, subSize: 42 });
    scissors(bx[0].x + 160, 390, w(6, 5, 'Chop:') + 0.3); hand(bx[1].x + 160, 400, w(6, 5, 'Catch:') + 0.3); drift(bx[2].x + 150, 390, w(6, 5, 'Drift:') + 0.3);
    K.mnemonic(X, 690, ['Chop,', 'Catch', '~or', 'Drift'], [w(6, 4, 'Chop'), w(6, 4, 'Catch'), w(6, 4, 'Catch') + 0.2, w(6, 4, 'Drift')], { size: 80 });
    K.txt(X, 830, 'no clearance → the signal never ends', { t: w(6, 4, 'never ends'), size: 46, color: SOFT });
  });

  // ===== VO07 excitatory or inhibitory? ask the receptor [Notebook] =====
  card3(K.S[7], next(7), 1, 9);
  K.page(K.S[7], c(7, 3) - 0.1, () => {
    K.compare(X, 110, { title: 'EXCITE', t: c(7, 0) + 0.3, items: [['glutamate (brain)', w(7, 1, 'glutamate')]] },
      { title: 'INHIBIT', t: c(7, 0) + 0.8, items: [['GABA (brain)', w(7, 1, 'GABA is')], ['glycine (spinal cord)', w(7, 1, 'glycine does')]] }, { w: 480, size: 50, gap: 75, titleSize: 66 });
    K.txt(X, 500, 'GABA-A + glycine receptors = Cl⁻ channels', { t: w(7, 2, 'chloride channels'), size: 50 });
    const my = 660, t = w(7, 2, 'Chloride in');
    K.path(`M${X + 60} ${my} L${X + 380} ${my} M${X + 60} ${my + 60} L${X + 380} ${my + 60} M${X + 540} ${my} L${X + 860} ${my} M${X + 540} ${my + 60} L${X + 860} ${my + 60}`, { t: w(7, 2, 'chloride channels') + 0.3, dur: 0.5, width: 5, sfx: false });
    K.path(`M${X + 380} ${my - 14} L${X + 420} ${my - 14} L${X + 420} ${my + 74} L${X + 380} ${my + 74} Z M${X + 500} ${my - 14} L${X + 540} ${my - 14} L${X + 540} ${my + 74} L${X + 500} ${my + 74} Z`, { t: w(7, 2, 'chloride channels') + 0.5, dur: 0.4, width: 4, fill: BLUE, sfx: false });
    K.arrow(X + 460, my - 70, X + 460, my + 130, t, { bend: 0 });
    K.txt(X + 590, my - 85, 'Cl⁻ in', { t, size: 50, font: 'k' });
    K.txt(X + 900, my - 30, 'out', { t: t - 0.3, size: 40, color: SOFT, silent: true }); K.txt(X + 900, my + 50, 'in', { t: t - 0.3, size: 40, color: SOFT, silent: true });
    K.txt(X, 860, '→ pushed away from threshold', { t: w(7, 2, 'pushed away'), size: 52 });
  });
  K.page(c(7, 3), c(7, 5) - 0.1, () => {
    K.heading('The receptor decides', c(7, 3));
    K.txt(X + 500, 300, 'ACh', { t: w(7, 4, 'Acetylcholine on'), size: 96, font: 'k', align: 'center' });
    K.arrow(X + 420, 420, X + 200, 520, w(7, 4, 'nicotinic'), { bend: 0.1 }); K.arrow(X + 580, 420, X + 800, 520, w(7, 4, 'M2'), { bend: -0.1 });
    [['nicotinic (muscle)', 'nicotinic', 'k'], ['cation channel opens', 'cation channel'], ['→ contracts', 'Excitation']].forEach(([s, cue, f], i) => K.txt(X, 550 + i * 80, s, { t: w(7, 4, cue), size: i ? 48 : 52, font: f || 'c' }));
    [['M2 muscarinic (heart)', 'M2 muscarinic', 'k'], ['K⁺ channels open', 'potassium channels'], ['→ heart slows', 'heart slows']].forEach(([s, cue, f], i) => K.txt(X + 560, 550 + i * 80, s, { t: w(7, 4, cue), size: i ? 48 : 52, font: f || 'c' }));
    K.highlight(X + 30, 660, 280, w(7, 4, 'Excitation'), 14); K.highlight(X + 590, 820, 280, w(7, 4, 'heart slows'), 14);
    K.txt(X, 880, 'same molecule · different receptor', { t: w(7, 4, 'The same acetylcholine'), size: 52, font: 'k' });
  });
  K.page(c(7, 5), next(7), () => {
    K.heading('What if…?', c(7, 5));
    K.box(X - 10, 230, 1040, 260, w(7, 5, 'Strychnine'), { fill: '#FFFDF7' });
    K.txt(X + 30, 255, 'strychnine blocks glycine receptors', { t: w(7, 5, 'Strychnine'), size: 52, font: 'k' });
    K.txt(X + 30, 340, '→ the brakes on motor neurons come off', { t: w(7, 5, 'brakes'), size: 50 });
    K.txt(X + 30, 410, '→ spasm + convulsions', { t: w(7, 5, 'spasm'), size: 50 });
    K.box(X - 10, 560, 1040, 260, w(7, 6, 'block the reuptake'), { fill: '#FFFDF7' });
    K.txt(X + 30, 585, 'block the serotonin transporter (SERT)', { t: w(7, 6, 'block the reuptake'), size: 52, font: 'k' });
    K.txt(X + 30, 670, '→ 5-HT lingers in the cleft', { t: w(7, 6, 'stays in the cleft'), size: 50 });
    K.txt(X + 30, 740, '→ stronger, longer effect = [SSRIs]', { t: w(7, 6, 'SSRIs'), size: 50 });
  });

  // ===== VO08 exam trap 1 [Notebook] =====
  card3(K.S[8], next(8), 2, 7.4);
  K.trap({ t0: K.S[8], t1: next(8), wrong: 'ACh is an excitatory transmitter.', wrongT: w(8, 0, 'calls'), right: ['effect = the [RECEPTOR]', 'nicotinic: excites muscle', 'M2: slows the heart'], rightT: w(8, 1, 'But'),
    why: [['exam: the receptor it binds decides the effect', w(8, 2, 'In your exam')]] });

  // ===== VO09 checkpoint 1 =====
  card(K.S[9], next(9), 2, 80);
  K.mcq({ v: 9, t0: K.S[9], t1: next(9), title: 'Checkpoint 1', q: ['Which is made in the cell body and', 'carried down the axon to the terminal?'], qT: c(9, 1),
    opts: [['A', 'glycine'], ['B', 'acetylcholine'], ['C', 'substance P'], ['D', 'nitric oxide']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(9, 1, s)), answer: 2,
    why: [['peptide → made on ribosomes → cell body', w(9, 3, 'Substance P is')], ['Posted · Prolonged · Peptidases', w(9, 3, 'Posted')]] });
  K.page(K.S[9], next(9), () => van(1500, 880, 0.6, w(9, 3, 'Substance P is') + 0.4));

  // ===== VO10 Part 2: the junction that never fails [Cinema → Notebook] =====
  FL(K.S[10], c(10, 3), 2);
  K.cine(K.S[10], c(10, 3) - 0.1, () => {
    K.cineTitle(K.S[10] + 0.2, 'The neuromuscular [junction]', { part: 'Part 2', y: 860 });
    K.txt(120, 160, 'brain: 1 neuron adds up 1000s of inputs', { t: w(10, 1, 'In the brain'), size: 56 });
    K.txt(120, 250, 'muscle: must fire · every time', { t: w(10, 1, 'has to fire'), size: 56 });
    K.txt(120, 400, 'built for [reliability]', { t: w(10, 2, 'reliability'), size: 64, font: 'k' });
    K.txt(120, 510, '1 nerve AP → 1 muscle AP', { t: w(10, 2, 'One spike'), size: 64, font: 'k' });
  });
  K.theoOut(c(10, 3) - 0.3, next(10));
  K.page(c(10, 3), next(10), () => {
    const s = 1.1, ox = 110, oy = 150, U = (x, y) => [ox + x * s, oy + y * s];
    nmj(ox, oy, s, { axon: w(10, 3, 'motor axon'), term: w(10, 3, 'terminal branches'), ves: w(10, 3, 'terminal branches') + 0.5, ca: w(10, 3, 'terminal branches') + 0.9, mem: w(10, 3, 'muscle fibre'),
      lam: w(10, 5, 'basal lamina'), ache: w(10, 5, 'Acetylcholinesterase sits'), rec: w(10, 5, 'crests') });
    K.txt(120, 40, 'not to scale', { t: c(10, 3), size: 38, color: SOFT, silent: true });
    const L = (y, s_, ux, uy, t, o = {}) => { const [tx, ty] = U(ux, uy); K.txt(1050, y, s_, { t, size: 50, ...o }); K.arrow(1036, y + 30, tx + 10, ty, t + 0.3, { width: 4, sfx: false, bend: 0.08 }); };
    L(110, 'motor axon: loses its myelin', 250, 140, w(10, 3, 'loses its myelin'));
    L(230, 'terminal (vesicles of ACh)', 620, 220, w(10, 3, 'terminal branches'));
    L(380, 'motor end plate', 690, 370, w(10, 3, 'motor end'), { font: 'k', size: 56 });
    K.txt(1050, 480, 'synaptic cleft ≈ [20–30 nm]', { t: w(10, 4, 'twenty'), size: 52 });
    const [cx1, cy1] = U(745, 300), [cx2, cy2] = U(745, 360);
    K.path(`M${cx1} ${cy1} L${cx2} ${cy2} M${cx1 - 12} ${cy1} L${cx1 + 12} ${cy1} M${cx2 - 12} ${cy2} L${cx2 + 12} ${cy2}`, { t: w(10, 4, 'synaptic cleft'), dur: 0.4, width: 4, color: RED, sfx: false });
    K.arrow(1036, 515, cx1 + 20, (cy1 + cy2) / 2, w(10, 4, 'twenty') + 0.3, { width: 4, sfx: false, bend: 0.05 });
    L(600, 'junctional folds: more room', 450, 470, w(10, 5, 'junctional folds'));
    L(700, 'nicotinic receptors on the crests', 510, 352, w(10, 5, 'crests'));
    L(800, 'AChE in the basal lamina', 520, 332, w(10, 5, 'basal lamina'));
    K.txt(1050, 930, '1 nerve AP → 1 muscle AP', { t: c(10, 3) + 0.5, size: 46, color: SOFT });
  });

  // ===== VO11 packing acetylcholine [Notebook] =====
  card3(K.S[11], next(11), 1, 4.5);
  K.page(K.S[11], next(11), () => {
    K.heading('Packets of ACh', c(11, 0));
    K.txt(X, 230, '≈ [300,000] vesicles per terminal', { t: w(11, 0, 'three hundred'), size: 56 });
    K.path(`M${X + 30} 410 a60 60 0 1 0 120 0 a60 60 0 1 0 -120 0`, { t: c(11, 1), dur: 0.5, width: 5, fill: '#E1D6F2', sfx: false });
    K.path([[X + 70, 390], [X + 100, 380], [X + 125, 400], [X + 80, 425], [X + 110, 430], [X + 95, 405]].map(([x, y]) => `M${x - 5} ${y} a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0`).join(' '), { t: c(11, 1) + 0.4, dur: 0.3, width: 3, color: '#C8524A', fill: '#E8735F', instantFill: true, sfx: false });
    K.txt(X + 190, 345, '1 quantum ≈ [10,000] ACh', { t: w(11, 1, 'ten thousand'), size: 58, font: 'k' });
    K.txt(X + 190, 430, 'a fixed packet', { t: w(11, 1, 'fixed packet'), size: 48, color: SOFT });
    const by = 660;
    K.txt(X, 520, 'at rest: single vesicles leak →', { t: w(11, 2, 'Even at rest'), size: 48 });
    K.path(`M${X} ${by} L${X + 520} ${by}`, { t: w(11, 2, 'Even at rest') + 0.3, dur: 0.6, width: 4, color: SOFT, sfx: false });
    [X + 120, X + 330].forEach((bx, i) => K.path(`M${bx} ${by} q 12 -36 24 0`, { t: w(11, 2, 'blip') + i * 0.6, dur: 0.25, width: 5, sfx: false }));
    K.txt(X + 560, by - 50, 'MEPP ≈ [0.5 mV]', { t: w(11, 2, 'half a millivolt'), size: 56, font: 'k' });
    K.txt(X + 560, by + 20, '(miniature end-plate potential)', { t: w(11, 2, 'miniature'), size: 40, color: SOFT });
    K.txt(X, 770, 'one impulse → ≈ [125 vesicles] at once', { t: w(11, 3, 'hundred and twenty-five'), size: 56 });
    K.txt(X, 870, '125 × 10,000 ≈ 1.25 million ACh · < 1 ms', { t: w(11, 3, 'over a million'), size: 52, font: 'k' });
    K.underline(X, 940, 900, w(11, 3, 'under a millisecond'));
  });

  // ===== VO12 the chain, step by step [Cinema, 3D A] =====
  const seg12 = [[19.6, 22], [0, 3], [3, 5.1], [5.1, 7.8], [7.8, 10.7], [10.6, 12.3], [12.2, 14.6], [14.3, 18.9]];
  const fA = seg12.map(([a, b], l) => F3(l ? c(12, l) : K.S[12], l < 7 ? c(12, l + 1) : next(12), 1, a, b));
  K.cine(K.S[12], next(12), () => {
    nts(K.S[12] + 0.3);
    K.txt(120, 60, 'Seven steps', { t: K.S[12] + 0.2, size: 56, color: YEL });
    [['[A]P arrives at the terminal'], ['[C]a²⁺ channels open, Ca²⁺ in'], ['[V]esicles fuse (SNAREs) → ACh out'], ['[N]icotinic receptors bind + open'],
      ['[E]PP: Na⁺ floods in'], ['[A]P in the muscle membrane'], ['[C]holinesterase chops ACh']].forEach(([s], i) => K.txt(120, 150 + i * 96, s, { t: c(12, i + 1), size: 54 }));
    K.txt(120, 860, 'All Cats Value Naps, Even After Coffee', { t: w(12, 0, 'All Cats'), size: 64, font: 'k' });
    K.txt(1500, 860, 'cleft 20–30 nm', { t: fA[2](4), size: 50, color: INK, out: fA[3](7.4) });
    K.arrow(1640, 850, 1772, 712, fA[2](4) + 0.3, { width: 4, color: INK, sfx: false, out: fA[3](7.4) });
    K.txt(1160, 960, 'choline → back into the terminal', { t: w(12, 7, 'taken back up'), size: 46, color: INK });
  });

  // ===== VO13 the nicotinic receptor and the EPP [Cinema 3D B → Notebook] =====
  const fB0 = F3(K.S[13], c(13, 1), 2, 0.2, 4.6), fB1 = F3(c(13, 1), c(13, 2), 2, 4.6, 7.2), fB2 = F3(c(13, 2), c(13, 3), 2, 7.2, 10);
  K.cine(K.S[13], c(13, 1) - 0.1, () => {
    nts(K.S[13] + 0.3);
    K.txt(120, 100, 'nicotinic receptor', { t: K.S[13] + 0.2, size: 64, font: 'k' });
    K.txt(120, 190, '5 subunits around a pore', { t: w(13, 0, 'five protein'), size: 52 });
    const site = ring(330, 470, 120, w(13, 0, 'five protein') + 0.4);
    K.txt(120, 690, '2 α = 2 ACh binding sites', { t: w(13, 0, 'Two of them'), size: 52 });
    [0, 2].forEach((k, i) => { const [x, y] = site(k); dot(x, y, 12, w(13, 0, 'binding site') + i * 0.3, { fill: '#E8735F', color: '#A8443C' }); });
    K.txt(120, 780, 'adult ring: α1 · ε · α2 · δ · β', { t: w(13, 0, 'binding site') + 0.6, size: 44 });
  });
  K.cine(c(13, 1), c(13, 2) - 0.1, () => {
    nts(c(13, 1));
    K.txt(120, 110, 'needs [TWO] ACh to open', { t: w(13, 1, 'two acetylcholine'), size: 66, font: 'k' });
    lab(120, 300, '1st ACh: pore stays shut', 1460, 420, fB1(4.6), { size: 52 });
    lab(120, 470, '2nd ACh → it opens', 1080, 400, Math.max(fB1(6.4), w(13, 1, "One isn't") - 0.2), { size: 52 });
  });
  K.cine(c(13, 2), c(13, 3) - 0.1, () => {
    nts(c(13, 2));
    K.txt(120, 110, 'a cation channel', { t: c(13, 2), size: 64, font: 'k' });
    lab(120, 260, 'Na⁺ in (lots)', 960, 130, w(13, 2, 'Sodium in'), { size: 56 });
    lab(120, 860, 'K⁺ out (a few)', 1480, 1010, w(13, 2, 'potassium out'), { size: 56 });
    K.txt(120, 420, 'net effect: [Na⁺ in]', { t: w(13, 2, 'net effect'), size: 60, font: 'k' });
  });
  card3(c(13, 3), c(13, 5), 2, 7.6);
  K.page(c(13, 3), c(13, 5) - 0.1, () => {
    K.heading('The end-plate potential', c(13, 3), { size: 64 });
    const x0 = X + 70, x1 = X + 600, Y = v => 880 - (v + 100) * 3.6;
    K.path(`M${x0 - 20} ${Y(70)} L${x0 - 20} ${Y(-100)} L${x1} ${Y(-100)}`, { t: c(13, 3), dur: 0.5, width: 5 });
    K.txt(x0 - 10, Y(70) - 40, 'mV', { t: c(13, 3) + 0.2, size: 40, color: SOFT, silent: true });
    [[60, '+60', w(13, 3, 'plus sixty')], [-90, '−90', w(13, 3, 'minus ninety')]].forEach(([v, s, t]) => { K.path(`M${x0 - 20} ${Y(v)} L${x1} ${Y(v)}`, { t, dur: 0.4, width: 3, dash: '12 12', color: SOFT });
      K.txt(x0 - 34, Y(v) - 22, s, { t, size: 40, color: SOFT, align: 'right', silent: true }); });
    K.path(`M${x0 - 20} ${Y(-55)} L${x1} ${Y(-55)}`, { t: w(13, 4, 'The result'), dur: 0.4, width: 3, dash: '8 10', color: RED });
    K.txt(x0 - 34, Y(-55) - 22, 'threshold', { t: w(13, 4, 'The result') + 0.2, size: 36, color: RED, align: 'right' });
    const tE = w(13, 4, 'end-plate potential');
    K.path(`M${x0} ${Y(-90)} L${x0 + 80} ${Y(-90)} C ${x0 + 110} ${Y(-90)}, ${x0 + 120} ${Y(-30)}, ${x0 + 150} ${Y(-28)} C ${x0 + 210} ${Y(-28)}, ${x0 + 300} ${Y(-80)}, ${x0 + 500} ${Y(-89)}`, { t: tE, dur: 1.0, width: 7, sfx: false });
    K.txt(x0 + 20, Y(-28) - 75, 'EPP +50 to +75 mV', { t: w(13, 4, 'fifty'), size: 44, color: RED });
    K.circle(x0 + 120, Y(-55), 30, 28, w(13, 4, "it's huge"));
    K.path(`M${x0 + 400} ${Y(-90)} L${x0 + 430} ${Y(-90)} L${x0 + 455} ${Y(30)} L${x0 + 485} ${Y(-95)} L${x0 + 520} ${Y(-90)}`, { t: w(13, 4, 'huge') + 0.5, dur: 0.5, width: 6, color: SOFT, sfx: false });
    K.txt(x0 + 390, Y(30) - 56, 'muscle AP', { t: w(13, 4, 'huge') + 0.8, size: 42, color: SOFT });
    const nx = X + 680;
    K.txt(nx, 260, 'rest ≈ −90 mV', { t: w(13, 3, 'minus ninety'), size: 46 });
    K.txt(nx, 330, 'Na⁺ pulled to +60', { t: w(13, 3, 'plus sixty'), size: 46 });
    K.txt(nx, 400, 'K⁺ near E_K:', { t: w(13, 3, 'Potassium'), size: 46 }); K.txt(nx + 30, 460, 'little leaves', { t: w(13, 3, 'little leaves'), size: 46 });
    K.txt(nx, 600, 'graded', { t: w(13, 4, 'graded'), size: 54, font: 'k' }); K.txt(nx, 670, 'local', { t: w(13, 4, 'local one'), size: 54, font: 'k' });
    K.txt(nx, 740, 'NOT an AP', { t: w(13, 4, 'not an action'), size: 54, font: 'k', color: RED });
    K.txt(nx, 840, 'but [huge]', { t: w(13, 4, "it's huge"), size: 54, font: 'k' });
  });
  K.tipPage(c(13, 5), next(13), { title: 'EXAM TIP', h: 460, lines: [['ACh binds nicotinic receptors', w(13, 5, 'acetylcholine binds')], ['(ligand-gated cation channel)', w(13, 5, 'ligand-gated'), { indent: 40, size: 50 }],
    ['→ graded end-plate potential', w(13, 5, 'graded')], ['→ muscle action potential', w(13, 5, 'triggers')]] });

  // ===== VO14 the safety factor [Notebook] =====
  card(K.S[14], next(14), 1, 30);
  K.page(K.S[14], next(14), () => {
    K.heading('The safety factor', c(14, 0));
    const base = 860, u = 180, bx = X + 60;
    K.path(`M${bx} ${base} L${bx} ${base - 3 * u} L${bx + 150} ${base - 3 * u} L${bx + 150} ${base}`, { t: w(14, 0, 'far bigger'), dur: 0.6, width: 5, fill: '#BFE3E8', sfx: false });
    K.txt(bx + 75, base + 14, 'EPP', { t: w(14, 0, 'far bigger') + 0.3, size: 50, font: 'k', align: 'center' });
    K.path(`M${bx - 40} ${base} L${bx + 560} ${base}`, { t: w(14, 0, 'far bigger'), dur: 0.4, width: 4, sfx: false });
    K.path(`M${bx - 40} ${base - u} L${bx + 560} ${base - u}`, { t: w(14, 1, "what's needed"), dur: 0.5, width: 4, dash: '12 10', color: RED });
    K.txt(bx + 200, base - u + 10, 'needed to fire', { t: w(14, 1, "what's needed") + 0.2, size: 44, color: RED });
    K.path(`M${bx + 175} ${base - 3 * u} q 18 0 18 18 L${bx + 193} ${base - u - 18} q 0 18 -18 18`, { t: w(14, 1, 'safety factor'), dur: 0.5, width: 5, sfx: false });
    K.txt(bx + 215, base - 2 * u - 90, 'safety factor', { t: w(14, 1, 'safety factor'), size: 50, font: 'k' });
    K.txt(bx + 215, base - 2 * u - 20, '≈ [3×]', { t: w(14, 1, 'three times'), size: 64, font: 'k' });
    const rx = X + 640;
    K.txt(rx, 230, 'repeated firing:', { t: w(14, 2, 'repeated firing'), size: 46 });
    K.txt(rx, 285, 'a bit less ACh each time', { t: w(14, 2, 'a bit less'), size: 46 });
    K.txt(rx, 340, '→ big margin, no problem', { t: w(14, 2, "doesn't matter"), size: 46, color: SOFT });
    K.box(rx - 20, 440, 420, 210, w(14, 3, 'What if'), { fill: '#FFFDF7' });
    K.txt(rx, 455, '↓ Ca²⁺ or ↑ Mg²⁺', { t: w(14, 3, 'lower the calcium'), size: 46, font: 'k' });
    K.txt(rx, 520, '→ fewer vesicles fuse', { t: w(14, 3, 'fewer vesicles'), size: 44 });
    K.txt(rx, 580, '→ EPP ↓, margin eaten', { t: w(14, 3, 'margin is eaten'), size: 44, color: RED });
    K.box(rx - 20, 700, 420, 210, w(14, 4, 'What if'), { fill: '#FFFDF7' });
    K.txt(rx, 715, 'block AChE', { t: w(14, 4, 'block acetylcholinesterase'), size: 46, font: 'k' });
    K.txt(rx, 780, '→ ACh lingers', { t: w(14, 4, 'stays in the cleft'), size: 44 });
    K.txt(rx, 840, '→ EPP bigger + longer', { t: w(14, 4, 'bigger and lasts'), size: 44 });
  });

  // ===== VO15 worked example: when the margin runs out [Notebook] =====
  const tGrip = w(15, 5, 'The grip');
  K.theoOut(K.S[15] - 0.3, tGrip);
  K.page(K.S[15], tGrip - 0.1, () => {
    K.txt(120, 40, 'Worked example', { t: K.S[15] + 0.1, size: 70, font: 'k' });
    K.underline(120, 128, 520, K.S[15] + 0.6);
    K.txt(700, 70, 'illustrative values · round numbers', { t: w(15, 0, 'round numbers'), size: 42, color: SOFT });
    const H = [3, 2.7, 2.45, 2.3, 2.25], F = [1, 0.9, 0.82, 0.77, 0.75], x0 = 540, u = 75;
    K.txt(120, 260, 'HEALTHY', { t: w(15, 1, 'healthy end plate'), size: 56, font: 'k' });
    K.txt(120, 335, 'safety factor 3', { t: w(15, 1, 'Safety factor three'), size: 44, color: SOFT });
    const hT = [w(15, 1, 'three units')].concat([0.25, 0.5, 0.75, 1].map(f => c(15, 2, f * 0.6)));
    bars(x0, 500, H, u, hT, { marks: true, markT: hT.map(() => w(15, 2, 'Still above one')), thT: w(15, 1, 'one unit') });
    K.txt(330, 400, '1 = needed', { t: w(15, 1, 'one unit') + 0.3, size: 40, color: RED });
    K.txt(120, 690, 'FEWER RECEPTORS', { t: w(15, 3, 'lose two-thirds'), size: 56, font: 'k' });
    K.txt(120, 765, '⅔ lost → each vesicle ÷ 3', { t: w(15, 3, 'a third of'), size: 44, color: SOFT });
    const fT = [w(15, 3, 'about one unit'), w(15, 4, 'three quarters'), c(15, 5, 0.1), c(15, 5, 0.2), c(15, 5, 0.3)];
    bars(x0, 930, F, u, fT, { marks: true, thT: w(15, 3, 'lose two-thirds'), fs: 42 });
    ['1', '2', '3', '4', '5'].forEach((s, i) => K.txt(x0 + 40 + i * 150, 1000, s, { t: w(15, 3, 'lose two-thirds') + 0.3, size: 36, color: SOFT, align: 'center', silent: true }));
    K.txt(x0 - 230, 1000, 'impulse', { t: w(15, 3, 'lose two-thirds') + 0.3, size: 36, color: SOFT, silent: true });
    const rx = 1400;
    K.txt(rx, 230, 'release ↓ about ¼', { t: w(15, 2, 'a quarter'), size: 46 });
    K.txt(rx, 290, '3 → 2.25: all fire ✓', { t: w(15, 2, 'two and a quarter'), size: 46 });
    K.txt(rx, 620, '1 → just enough', { t: w(15, 3, 'Just enough'), size: 46 });
    K.txt(rx, 680, '0.75 → [drops out]', { t: w(15, 4, 'drops out'), size: 46 });
    stk(rx - 20, 380, 440, 170, w(15, 1, 'Safety factor three'), 'safety factor =\nEPP ÷ needed', { size: 48, gap: 62 });
  });
  FL(tGrip, next(15), 1, { off: 120 });
  K.cine(tGrip, next(15), () => {
    K.cineTitle(tGrip + 0.1, 'more fibres drop out → [weaker grip]', { y: 760, size: 76 });
    K.txt(120, 900, "that's the woman from the start", { t: w(15, 5, "That's the woman"), size: 54 });
  });

  // ===== VO16 exam trap 2 [Notebook] =====
  card3(K.S[16], next(16), 1, 15);
  K.trap({ t0: K.S[16], t1: next(16), wrong: 'ACh is taken back up into the terminal.', wrongT: w(16, 0, 'taken back up'), right: ['ACh is HYDROLYSED by AChE', '→ [choline] is taken back up'], rightT: w(16, 1, 'chopped'),
    why: [['Chop for ACh · Catch for the amines', w(16, 2, 'Chop')]] });
  K.page(K.S[16], next(16), () => { scissors(1550, 900, w(16, 2, 'Chop')); hand(1740, 900, w(16, 2, 'Catch')); });

  // ===== VO17 checkpoint 2 =====
  card3(K.S[17], next(17), 1, 3.5);
  K.mcq({ v: 17, t0: K.S[17], t1: next(17), title: 'Checkpoint 2', q: ['No Ca²⁺ in the bath. The nerve', 'is stimulated. What happens?'], qT: c(17, 1),
    opts: [['A', 'nicotinic receptors are blocked'], ['B', 'less ACh released → smaller EPP'], ['C', 'AChE stops working'], ['D', 'the muscle AP gets bigger']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(17, 1, s)), answer: 1,
    why: [['Ca²⁺ entry triggers vesicle fusion', w(17, 3, 'Calcium entry')], ['receptors + enzyme fine: step 2 fails', w(17, 3, 'step two')]] });
  K.page(K.S[17], next(17), () => { const t = w(17, 3, 'step two');
    'ACVNEAC'.split('').forEach((L, i) => K.txt(X + 40 + i * 90, 975, L, { t: t + i * 0.08, size: 56, font: 'k', color: i === 1 ? '#B9AB93' : undefined, silent: true }));
    K.cross(X + 40 + 90 + 16, 1008, t + 0.8); });

  // ===== VO18 Part 3: break it, one step at a time [Notebook → Case file] =====
  card(K.S[18], c(18, 1), 4);
  K.partTitle(K.S[18], c(18, 1) - 0.1, 3, 'Breaking it', 'diseases and drugs', c(18, 0) + 1);
  K.casePage(c(18, 1), next(18), () => {
    K.txt(120, 60, 'The junction as a map', { t: c(18, 1), size: 66, font: 'k' });
    map(...MAP, c(18, 1) + 0.3, [], { zones: [w(18, 2, 'Before the cleft'), w(18, 2, 'In the cleft'), w(18, 2, 'After the cleft')], slots: w(18, 1, 'map') });
    K.txt(130, 790, 'Ca²⁺ channels · vesicle release', { t: w(18, 2, 'calcium channels'), size: 44, color: '#2E6E80' });
    K.txt(130, 850, 'the enzyme (AChE)', { t: w(18, 2, 'the enzyme'), size: 44 });
    K.txt(130, 910, 'the receptor', { t: w(18, 2, 'the receptor'), size: 44, color: '#A8443C' });
    K.caseCard(1180, 230, 640, 420, { title: 'Case 1', t: c(18, 3), lines: [['F, 25', w(18, 3, 'patient')], ['ptosis + diplopia by evening', w(18, 3, 'patient') + 0.5, { size: 50 }],
      ['grip fades with use', w(18, 3, 'beginning'), { color: RED }]] });
  });

  // ===== VO19 myasthenia gravis [Cinema → Notebook] =====
  const tMost = w(19, 0, 'In most patients');
  FL(K.S[19], tMost, 5);
  K.cine(K.S[19], tMost - 0.1, () => {
    K.cineTitle(K.S[19] + 0.2, 'Myasthenia [gravis]', { part: 'POST · the receptor', y: 840 });
    K.txt(120, 160, 'autoimmune', { t: w(19, 0, 'autoimmune'), size: 62 });
    K.txt(120, 260, 'antibodies → nicotinic receptors', { t: w(19, 0, 'Antibodies attack'), size: 58 });
  });
  const fMG = F3(tMost, c(19, 2), 2, 20, 30);
  K.cine(tMost, c(19, 2) - 0.1, () => {
    nts(tMost);
    K.txt(120, 110, '≈ 85%: anti-AChR antibodies', { t: w(19, 0, 'eighty-five'), size: 58 });
    lab(120, 280, 'antibody binds', 900, 300, Math.max(fMG(21.2), w(19, 1, 'They block') - 0.3), { size: 54 });
    K.txt(120, 420, '1  block it', { t: w(19, 1, 'They block'), size: 54 });
    K.txt(120, 500, '2  receptors pulled in', { t: w(19, 1, 'pull receptors'), size: 54 });
    K.txt(120, 580, '3  complement damages the folds', { t: w(19, 1, 'complement'), size: 54 });
    K.txt(120, 720, '→ fewer working receptors', { t: w(19, 1, 'Fewer working'), size: 62, font: 'k' });
  });
  K.theoOut(c(19, 2) - 0.3, next(19));
  K.page(c(19, 2), next(19), () => {
    map(...MAP, c(19, 2), [['MG', c(19, 2) + 0.5]], { hot: 'MG' });
    K.chain(R0, 120, [{ label: 'anti-AChR antibodies', t: c(19, 2) + 0.2 }, { label: 'fewer receptors', t: w(19, 2, 'Fewer receptors') }, { label: 'EPP ↓', t: w(19, 2, 'smaller end-plate') },
      { label: 'safety factor lost', t: w(19, 2, 'safety factor is gone') }, { label: 'fails with repeated use', t: w(19, 2, 'repeated use'), color: RED }], { dir: 'v', step: 100, size: 50 });
    K.txt(R0, 650, '[fatigable]: worse with use,', { t: w(19, 3, 'fatigable'), size: 48 });
    K.txt(R0 + 40, 710, 'worse by evening', { t: w(19, 3, 'worse in the evening'), size: 48 });
    K.txt(R0, 790, 'eyes first: ptosis · diplopia', { t: w(19, 3, 'eye muscles'), size: 48 });
    K.txt(R0, 890, 'thymus: hyperplasia (many)', { t: w(19, 4, 'thymic hyperplasia'), size: 46 });
    K.txt(R0, 950, 'thymoma ≈ 10–15%', { t: w(19, 4, 'one in ten'), size: 46 });
    K.txt(130, 860, 'POST: the receptor', { t: c(19, 2) + 0.6, size: 48, font: 'k', color: '#A8443C' });
  });

  // ===== VO20 Lambert-Eaton: the mirror image [Cinema 3D C → Notebook] =====
  const fC0 = F3(K.S[20], c(20, 1), 3, 8, 11), fC1 = F3(c(20, 1), c(20, 2), 3, 11, 16), fC2 = F3(c(20, 2), c(20, 3), 3, 16, 24);
  K.cine(K.S[20], c(20, 1) - 0.1, () => {
    nts(K.S[20]);
    K.cineTitle(K.S[20] + 0.2, 'Lambert-[Eaton]', { part: 'PRE · the Ca²⁺ channel', y: 130 });
    K.txt(120, 260, 'the mirror image', { t: w(20, 0, 'mirror image'), size: 54 });
    lab(120, 990, 'antibodies on presynaptic Ca²⁺ channels', 470, 860, Math.max(fC0(9.6), w(20, 0, 'presynaptic')), { size: 50 });
  });
  K.cine(c(20, 1), c(20, 2) - 0.1, () => {
    nts(c(20, 1));
    K.txt(120, 100, 'less Ca²⁺ in → fewer vesicles', { t: w(20, 1, 'Less calcium'), size: 56 });
    K.txt(120, 180, 'EPP small from the [first] impulse', { t: w(20, 1, 'small from'), size: 56 });
    lab(1100, 200, 'only 1 fuses', 960, 330, Math.max(fC1(11.3), w(20, 1, 'fewer vesicles')), { size: 54, color: INK });
  });
  K.cine(c(20, 2), c(20, 3) - 0.1, () => {
    nts(c(20, 2));
    K.txt(120, 100, 'keep firing → Ca²⁺ builds up inside', { t: w(20, 2, 'keep firing'), size: 54 });
    [['2', 16.6], ['→ 4', 19.1], ['→ 6 vesicles', 21.6]].forEach(([s, f], i) => K.txt(120 + [0, 70, 210][i], 190, s, { t: Math.max(fC2(f), w(20, 2, 'Release improves') - 0.6 + i * 0.4), size: 60, font: 'k', color: YEL, silent: true }));
    K.txt(120, 290, 'strength improves (briefly)', { t: w(20, 2, 'a bit better'), size: 54 });
    K.txt(120, 990, 'reflexes ↓ · return after effort', { t: w(20, 2, 'Tendon reflexes'), size: 52 });
  });
  K.theoOut(c(20, 3) - 0.3, next(20));
  K.page(c(20, 3), c(20, 6) - 0.1, () => {
    map(...MAP, c(20, 3), [['MG', c(20, 3)], ['LEMS', c(20, 3) + 0.5]], { hot: 'LEMS' });
    K.txt(R0, 130, 'proximal: hips + thighs first', { t: w(20, 3, 'proximal'), size: 50 });
    K.txt(R0, 220, 'autonomic: [dry mouth]', { t: w(20, 3, 'dry mouth'), size: 50 });
    K.txt(R0, 330, '≈ ½: small-cell lung cancer', { t: w(20, 4, 'About half'), size: 50 });
    K.txt(R0, 470, 'Lambert-Eaton:', { t: c(20, 5), size: 52, color: SOFT });
    K.mnemonic(R0, 550, ['Lung,', 'Legs,', 'Lifts', '~with', '~use'], [w(20, 5, 'Lung'), w(20, 5, 'Legs'), w(20, 5, 'Lifts'), w(20, 5, 'with use'), w(20, 5, 'with use') + 0.2], { size: 70, wrap: 1840 });
    K.txt(130, 860, 'PRE: the Ca²⁺ channel', { t: c(20, 3) + 0.6, size: 48, font: 'k', color: '#2E6E80' });
  });
  K.page(c(20, 6), next(20), () => {
    const t0 = c(20, 6);
    K.txt(140, 50, 'MG vs LEMS', { t: t0, size: 64, font: 'k' });
    K.table(130, 140, [{ cells: ['', 'MG', 'LEMS'], t: t0 + 0.2 },
      { cells: ['target', 'post: nicotinic AChR', 'pre: VG Ca²⁺ channel'], t: t0 + 0.6 },
      { cells: ['with use', 'worse', 'better (briefly)'], t: t0 + 1.0 },
      { cells: ['first', 'eyes', 'proximal legs'], t: t0 + 1.4 },
      { cells: ['reflexes', 'normal', '↓, return after effort'], t: t0 + 1.8 },
      { cells: ['autonomic', 'no', 'dry mouth'], t: t0 + 2.2 },
      { cells: ['link', 'thymus · thymoma', 'small-cell lung cancer'], t: t0 + 2.6 },
      { cells: ['repetitive stim.', 'decrement', 'increment (high rate)'], t: t0 + 3.0 }], { cols: [330, 440, 520], rowH: 82, size: 44 });
    const mini = (x, vals, t, s) => { vals.forEach((v, i) => K.path(`M${x + i * 44} 1000 L${x + i * 44} ${1000 - v} L${x + i * 44 + 26} ${1000 - v} L${x + i * 44 + 26} 1000`, { t: t + i * 0.1, dur: 0.2, width: 4, fill: '#BFE3E8', sfx: false }));
      K.txt(x + 250, 935, s, { t: t + 0.4, size: 42 }); };
    mini(470, [70, 58, 48, 42, 40], t0 + 3.2, 'decrement'); mini(1000, [24, 34, 46, 58, 70], t0 + 3.4, 'increment');
    stk(1480, 200, 380, 400, w(20, 6, 'Edrophonium'), 'exam facts: MG\nedrophonium:\nbrief improvement\nice pack:\nptosis better', { size: 44, gap: 66 });
  });

  // ===== VO21 viva [Notebook] =====
  K.theoOut(K.S[21] - 0.2, next(21));
  K.page(K.S[21] - 0.2, next(21), () => {
    const t0 = K.S[21], p = K.pause(21);
    K.theo('think', 90, 1060 - 520 * 1.45 - 20, 520 * 1.45, { t: t0 - 0.1 });
    K.txt(860, 80, 'VIVA', { t: t0, size: 60, font: 'k', color: RED });
    K.txt(1030, 98, 'answer out loud', { t: t0 + 0.4, size: 44, color: SOFT });
    K.box(860, 170, 980, 190, c(21, 1) - 0.2, { fill: '#FFFDF7' });
    K.txt(900, 195, 'Why does MG weakness get worse', { t: c(21, 1), size: 58, font: 'k' });
    K.txt(900, 270, 'with repeated use?', { t: c(21, 1) + 0.6, size: 58, font: 'k', silent: true });
    if (p) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(1700, 440, n, { t: p.t0 + i, size: 180, font: 'k', pop: true, out: p.t0 + i + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    K.txt(860, 400, 'three marking points', { t: c(21, 3), size: 46, color: SOFT });
    [['fewer functional AChRs → smaller EPP', 'safety factor lost', 4], ['repeated firing → less ACh per impulse', '(happens normally)', 5], ['EPP below threshold in more fibres', 'fewer fibres contract = fatigable', 6]]
      .forEach(([s, sub, l], i) => { const t = c(21, l), y = 480 + i * 150; K.tick(870, y + 40, t); K.txt(940, y, s, { t: t + 0.1, size: 52 }); K.txt(940, y + 64, sub, { t: c(21, l, 0.5), size: 42, color: SOFT }); });
    const vals = [1, 0.9, 0.82, 0.77, 0.75];
    vals.forEach((v, i) => K.path(`M${1500 + i * 60} 1040 L${1500 + i * 60} ${1040 - v * 110} L${1536 + i * 60} ${1040 - v * 110} L${1536 + i * 60} 1040`, { t: c(21, 6) + 0.2 * i, dur: 0.25, width: 4, fill: v >= 1 ? '#BFE3E8' : '#F2B6A0', sfx: false }));
    K.path('M1480 930 L1800 930', { t: c(21, 6), dur: 0.4, width: 3, dash: '10 8', color: RED });
  });

  // ===== VO22 botulinum toxin [Cinema → Notebook] =====
  FL(K.S[22], c(22, 1), 4);
  K.cine(K.S[22], c(22, 1) - 0.1, () => {
    K.cineTitle(K.S[22] + 0.2, 'Botulinum [toxin]', { part: 'PRE · release', y: 840 });
    K.txt(120, 160, 'Clostridium botulinum', { t: w(22, 0, 'Clostridium'), size: 58 });
    K.txt(120, 260, 'the most potent toxin known', { t: w(22, 0, 'most potent'), size: 58 });
  });
  const fBot = F3(c(22, 1), c(22, 2), 3, 0.3, 8);
  K.cine(c(22, 1), c(22, 2) - 0.1, () => {
    nts(c(22, 1));
    lab(120, 110, 'toxin enters the terminal', 820, 400, Math.max(fBot(1.4), w(22, 1, 'enters')), { size: 54 });
    lab(120, 260, 'cuts the SNARE rope', 1110, 590, Math.max(fBot(3.0), w(22, 1, 'cuts the SNARE')), { size: 54 });
    K.txt(120, 400, "→ vesicles can't fuse", { t: Math.max(fBot(3.8), w(22, 1, "can't fuse")), size: 56 });
    K.txt(120, 480, '→ no ACh released', { t: w(22, 1, 'No acetylcholine'), size: 56, font: 'k' });
  });
  K.theoOut(c(22, 2) - 0.3, next(22));
  K.page(c(22, 2), next(22), () => {
    map(...MAP, c(22, 2), [['MG', c(22, 2)], ['LEMS', c(22, 2)], ['bot', c(22, 2) + 0.5]], { hot: 'bot' });
    K.txt(R0, 110, '[flaccid] paralysis, descending', { t: w(22, 2, 'floppy'), size: 54 });
    K.txt(R0, 190, 'cranial nerves first: blurred vision,', { t: w(22, 2, 'cranial nerves'), size: 44 });
    K.txt(R0, 245, 'droopy eyelids, trouble swallowing', { t: w(22, 2, 'drooping eyelids'), size: 44 });
    K.compare(R0, 360, { title: 'Botulinum', t: c(22, 3) - 0.2, items: [['NMJ: ACh release', c(22, 3)], ['flaccid', c(22, 3) + 0.3]] },
      { title: 'Tetanus', t: w(22, 3, 'tetanus toxin'), items: [['spinal cord brakes', w(22, 3, 'spinal cord')], ['(glycine, GABA)', w(22, 3, 'glycine and GABA')], ['rigid (spastic)', w(22, 3, 'rigid')]] }, { w: 330, size: 44, gap: 62, titleSize: 54 });
    K.txt(R0, 790, 'Botulinum [b]locks the go', { t: w(22, 4, 'Botulinum blocks'), size: 54, font: 'k' });
    K.txt(R0, 870, 'Tetanus [t]akes out the brakes', { t: w(22, 4, 'Tetanus takes'), size: 54, font: 'k' });
    K.txt(130, 860, 'PRE: vesicle release', { t: c(22, 2) + 0.6, size: 48, font: 'k', color: '#2E6E80' });
  });

  // ===== VO23 organophosphates and anticholinesterases [Case file] =====
  K.casePage(K.S[23], c(23, 3) - 0.1, () => {
    K.caseCard(110, 100, 760, 400, { title: 'Case 2', t: c(23, 0), lines: [['farm worker', c(23, 0) + 0.4], ['insecticide exposure', w(23, 0, 'insecticides')], ['ACh piles up everywhere', w(23, 1, 'piles up'), { color: RED }]] });
    K.txt(120, 580, 'organophosphates', { t: w(23, 0, 'Organophosphates'), size: 60, font: 'k' });
    K.txt(120, 670, '→ AChE blocked, [irreversibly]', { t: w(23, 0, 'Irreversibly'), size: 52 });
    K.txt(120, 770, 'muscarinic → cholinergic crisis', { t: w(23, 1, 'cholinergic crisis'), size: 52 });
    K.txt(980, 90, 'DUMBELS', { t: w(23, 1, 'DUMBELS'), size: 80, font: 'k' });
    [['D', 'Diarrhoea', 'Diarrhoea'], ['U', 'Urination', 'Urination'], ['M', 'Miosis', 'Miosis'], ['B', 'Bronchospasm · -rrhoea · bradycardia', 'Bronchospasm'], ['E', 'Emesis', 'Emesis'], ['L', 'Lacrimation', 'Lacrimation'], ['S', 'Salivation + sweating', 'Salivation']]
      .forEach(([L, s, cue], i) => { const t = w(23, 2, cue), y = 220 + i * 92; K.txt(980, y, `[${L}]`, { t, size: 64, font: 'k' }); K.txt(1060, y + 10, s, { t: t + 0.15, size: 46, silent: true }); });
    K.txt(980, 890, 'or: SLUDGE', { t: w(23, 2, 'SLUDGE'), size: 48, color: SOFT });
  });
  K.theoOut(c(23, 3) - 0.3, next(23));
  K.page(c(23, 3), next(23), () => {
    map(...MAP, c(23, 3), [['MG', c(23, 3)], ['LEMS', c(23, 3)], ['bot', c(23, 3)], ['OP', c(23, 3) + 0.5]], { hot: 'OP' });
    K.txt(R0, 110, 'at the junction (nicotinic):', { t: c(23, 3), size: 48, color: SOFT });
    K.txt(R0, 180, 'twitching → weakness → paralysis', { t: w(23, 3, 'First muscle twitching'), size: 50 });
    stk(R0 - 20, 330, 740, 230, w(23, 4, 'antidote pair'), 'atropine: muscarinic blocker\npralidoxime: reactivates AChE', { size: 48, gap: 70 });
    K.txt(R0, 590, '(pralidoxime: only if early)', { t: w(23, 4, 'given early'), size: 42, color: SOFT });
    K.txt(R0, 720, 'reversible: neostigmine,', { t: w(23, 5, 'neostigmine'), size: 50 });
    K.txt(R0 + 40, 785, 'pyridostigmine → ACh ↑ gently', { t: w(23, 5, 'pyridostigmine'), size: 50 });
    K.txt(R0, 880, '→ the classic drugs for [MG]', { t: w(23, 5, 'classic drug'), size: 52, font: 'k' });
    K.txt(130, 860, 'CLEFT: the enzyme', { t: c(23, 3) + 0.6, size: 48, font: 'k' });
  });

  // ===== VO24 curare vs succinylcholine [Cinema → Notebook] =====
  FL(K.S[24], c(24, 1), 3);
  K.cine(K.S[24], c(24, 1) - 0.1, () => K.cineTitle(K.S[24] + 0.2, 'Two ways to block the [receptor]', { part: 'POST · drugs', y: 840, size: 80 }));
  const fCu = F3(c(24, 1), c(24, 2), 2, 10, 13), fNe = F3(c(24, 2), c(24, 3), 2, 13, 15), fSx = F3(c(24, 3), c(24, 4), 2, 15.1, 17);
  const tNoAP = w(24, 4, 'No new action'), fNa = F3(c(24, 4), tNoAP, 2, 17, 20);
  K.cine(c(24, 1), c(24, 2) - 0.1, () => {
    nts(c(24, 1));
    K.txt(120, 100, 'curare: [non-depolarising]', { t: w(24, 1, 'non-depolarising'), size: 58 });
    lab(120, 220, 'sits in the ACh site', 1430, 350, Math.max(fCu(10.8), w(24, 1, 'It sits')), { size: 54 });
    K.txt(120, 330, 'does nothing · pore shut', { t: w(24, 1, 'does nothing'), size: 54 });
    K.txt(120, 420, '[competes] with ACh', { t: w(24, 1, 'competes'), size: 58, font: 'k' });
    K.txt(120, 990, '→ smaller EPP, flaccid paralysis', { t: w(24, 1, 'Smaller end-plate'), size: 52 });
  });
  K.cine(c(24, 2), c(24, 3) - 0.1, () => {
    nts(c(24, 2));
    K.txt(120, 100, 'more ACh beats it', { t: w(24, 2, 'beat it'), size: 58 });
    K.txt(120, 190, 'neostigmine → block reverses', { t: w(24, 2, 'neostigmine'), size: 58 });
  });
  K.cine(c(24, 3), c(24, 4) - 0.1, () => {
    nts(c(24, 3));
    K.txt(120, 100, 'succinylcholine: [depolarising]', { t: w(24, 3, 'depolarising blocker'), size: 56 });
    lab(120, 200, '2 ACh joined', 1110, 370, Math.max(fSx(16.2), w(24, 3, 'two acetylcholine')), { size: 54 });
    lab(120, 600, "AChE can't break it", 420, 200, w(24, 3, "can't break"), { size: 54 });
    K.txt(120, 990, 'cleared slowly by plasma cholinesterase', { t: w(24, 3, 'enzyme in plasma'), size: 50 });
  });
  K.cine(c(24, 4), tNoAP - 0.1, () => {
    nts(c(24, 4));
    K.txt(120, 100, 'end plate stays depolarised', { t: c(24, 4), size: 56 });
    K.txt(120, 180, 'brief twitching first', { t: w(24, 4, 'twitching'), size: 54 });
    K.txt(120, 900, 'Na⁺ channels around it:', { t: w(24, 4, 'sodium channels'), size: 52 });
    stk(560, 860, 330, 110, w(24, 4, 'inactivated'), 'INACTIVATED', { size: 46 });
    K.arrow(900, 900, 1090, 760, Math.max(fNa(18), w(24, 4, 'inactivated')) + 0.3, { width: 5, color: '#FFFFFF', sfx: false });
    K.arrow(900, 920, 1370, 770, Math.max(fNa(18), w(24, 4, 'inactivated')) + 0.5, { width: 5, color: '#FFFFFF', sfx: false });
  });
  K.theoOut(tNoAP - 0.3, next(24));
  K.page(tNoAP, next(24), () => {
    map(...MAP, tNoAP, [['MG', tNoAP], ['LEMS', tNoAP], ['bot', tNoAP], ['OP', tNoAP], ['curare', tNoAP + 0.4], ['sux', tNoAP + 0.8]]);
    K.compare(R0, 100, { title: 'Non-depol.', t: tNoAP + 0.3, items: [['curare, rocuronium', tNoAP + 0.5], ['competitive', tNoAP + 0.9], ['no twitching', tNoAP + 1.3], ['neostigmine reverses', tNoAP + 1.7]] },
      { title: 'Depolarising', t: tNoAP + 0.6, items: [['succinylcholine', tNoAP + 0.8], ['agonist, stays', tNoAP + 1.1], ['twitching first', tNoAP + 1.5], ['not reversed', tNoAP + 1.9]] }, { w: 330, size: 44, gap: 66, titleSize: 54 });
    K.txt(R0, 700, 'no new APs → flaccid', { t: tNoAP + 0.2, size: 50 });
    K.mnemonic(R0, 800, ['Curare', 'Competes.', 'Sux', 'Stays.'], [w(24, 5, 'Curare'), w(24, 5, 'Competes'), w(24, 5, 'Sux'), w(24, 5, 'Stays')], { size: 60, wrap: 1840 });
    K.txt(130, 860, 'POST: the receptor', { t: tNoAP + 0.6, size: 48, font: 'k', color: '#A8443C' });
  });

  // ===== VO25 exam trap 3 [Notebook] =====
  card3(K.S[25], next(25), 2, 13);
  K.trap({ t0: K.S[25], t1: next(25), wrong: 'Neostigmine reverses any block.', wrongT: w(25, 0, 'Neostigmine reverses'), right: ['reverses NON-depolarising only', '(more ACh outcompetes curare)'], rightT: w(25, 0, 'It reverses curare'),
    why: [['sux already depolarises: more ACh → deeper block', w(25, 1, 'More acetylcholine')], ['exam: not phase I depolarising block', w(25, 2, 'In your exam')]] });

  // ===== VO26 checkpoint 3: case [Case file + checkpoint] =====
  K.casePage(K.S[26], next(26), () => {
    K.caseCard(50, 120, 660, 520, { title: 'Case 3', t: c(26, 1), rot: -2, lines: [['M, 60 · smoker', w(26, 1, 'sixty-year-old')], ['weak hips + thighs', w(26, 1, 'weak hips'), { size: 50 }], ['dry mouth · ↓ knee jerks', w(26, 1, 'dry mouth'), { size: 50 }],
      ['stronger with effort', w(26, 1, 'slightly stronger'), { color: RED, size: 50 }]] });
    const m = map(80, 690, 0.5, w(26, 3, 'presynaptic'), [['LEMS', w(26, 3, 'presynaptic') + 0.4]], { fs: 40, hot: 'LEMS' });
    K.circle(m.X(630), m.Y(300), 60, 46, w(26, 3, 'presynaptic') + 1);
  });
  K.mcq({ v: 26, t0: K.S[26], t1: next(26), x: 780, title: 'Checkpoint 3', q: ['The antibodies most likely target…?'], qT: w(26, 1, 'antibodies'),
    opts: [['A', 'the nicotinic ACh receptor'], ['B', 'acetylcholinesterase'], ['C', 'presynaptic VG Ca²⁺ channels'], ['D', 'the SNARE proteins']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(26, 1, s)), answer: 2,
    why: [['better with use → Ca²⁺ builds up → PRE', w(26, 3, 'Improving with use')], ['smoker → think small-cell lung cancer', w(26, 3, 'small-cell')]] });

  // ===== VO27 recap + final question [Notebook] =====
  K.theoOut(K.S[27] - 0.3, next(27));
  K.page(K.S[27], c(27, 6) - 0.1, () => {
    K.txt(120, 40, 'Recap', { t: c(27, 0), size: 70, font: 'k' });
    map(120, 190, 0.72, c(27, 0) + 0.3, [['MG', w(27, 3, 'Myasthenia')], ['LEMS', w(27, 3, 'Lambert-Eaton')], ['bot', w(27, 4, 'Botulinum')], ['OP', w(27, 4, 'Organophosphates')], ['curare', w(27, 4, 'Curare')], ['sux', w(27, 4, 'Sux')]], { fs: 38 });
    const S = [['All Anxious Applicants\nNeed Practice', c(27, 1)], ['Chop · Catch · Drift\nreceptor decides', w(27, 1, 'Chop')], ['All Cats Value Naps,\nEven After Coffee', c(27, 2)],
      ['Lung, Legs,\nLifts with use', w(27, 3, 'Lung')], ['DUMBELS\n(organophosphates)', w(27, 4, 'DUMBELS')], ['Curare Competes\nSux Stays', w(27, 4, 'Curare')]];
    S.forEach(([s, t], i) => stk(1060 + (i % 2) * 420, 70 + Math.floor(i / 2) * 200, 390, 160, t, s, { size: 44, gap: 58 }));
    K.txt(1060, 700, '20–30 nm cleft · ≈ 10,000 ACh / vesicle', { t: w(27, 2, 'Two acetylcholine'), size: 44, font: 'k' });
    K.txt(1060, 765, '≈ 125 vesicles · MEPP ≈ 0.5 mV', { t: w(27, 2, 'Two acetylcholine') + 0.4, size: 44, font: 'k' });
    K.txt(1060, 830, '2 ACh per receptor · safety factor ≈ 3×', { t: w(27, 2, 'safety factor'), size: 44, font: 'k' });
    K.txt(1060, 950, 'free mnemonic sheet ↓ description', { t: w(27, 5, 'free'), size: 46, color: SOFT });
    K.txt(120, 900, 'MG: post · worse with use · thymus', { t: w(27, 3, 'Myasthenia'), size: 44 });
    K.txt(120, 960, 'LEMS: pre · lung · better with use', { t: w(27, 3, 'Lambert-Eaton'), size: 44 });
  });
  K.page(c(27, 6), next(27), () => {
    const s = K.sticky(560, 170, 1000, 560, c(27, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Neostigmine reverses curare,', { t: w(27, 6, 'Neostigmine'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'but can deepen a sux block.', { t: w(27, 6, 'deepen'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'Why? Use the receptor', { t: w(27, 6, 'Using the receptor'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 280, 'and the Na⁺ channel.', { t: w(27, 6, 'sodium channel'), size: 54, font: 'k', silent: true });
    K.txt(580, 820, 'answer in the comments ↓', { t: w(27, 6, 'explain why'), size: 60 });
  });

  // ===== VO28 end screen =====
  K.endScreen(K.S[28], { title: 'How muscle\ncontracts', titleT: w(28, 0, 'Next time'), sub: 'sarcomere + cross-bridge cycle', bye: 'See you there.', byeT: w(28, 1, 'See you'),
    sources: 'Guyton & Hall 14e · Ganong 26e · Boron 3e · Katzung 15e · Kumar & Clark' });
  K.page(K.S[28], K.END + 1, () => K.txt(560, 715, 'free mnemonic sheet + practice questions ↓', { t: K.S[28] + 1.8, size: 40, color: SOFT, align: 'center', silent: true }));
});
