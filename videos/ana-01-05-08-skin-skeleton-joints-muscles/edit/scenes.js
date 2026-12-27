// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// Anatomy toolkit: skin & fascia, skeleton, joints, skeletal muscle (VO01-VO28). Data only: builders live in tools/kit.js.
// Main look = Notebook + the TERM BANK strip down the right edge (counter 0 → 60, each new term written the moment it is said,
// ticked in every speed round). Breaks: Cinema (K.full + K.cine on Flow and 3D) and Case file (compartment syndrome, the viva).
// Anatomy style: 4 speed rounds (picture → name, 2-s countdown ring), "IF YOU DAMAGE THIS" cards, a mnemonic for every list,
// each term met 3× (first meeting ● · speed round ●● · recap ●●●).
// Flow frame sets (renders/ana-01-05-08-skin-skeleton-joints-muscles/flow, 24 fps; placeholders until the owner's clips arrive):
//   01 long jumper landing · 02 door hinge → ball in socket · 03 forearm skin pinch
// 3D frame sets (renders/ana-01-05-08-skin-skeleton-joints-muscles/3d, 24 fps) from edit/3d.html (beat timelines in its header):
//   c01 = A1 plane 0-7 · hinge 7-14 · pivot 14-21 (VO20 reprise 15.5-19.5)       c02 = A2 condyloid 0-8 (spin attempt 6.2-7.2, anchor noSpin) · saddle 8-15 · ball 15-23
//   c03 = B1 cut 4-8 · parts 8-12 · inside 12-17.5 · child plate 19-22 → line 22-23 c04 = B2 periosteum 2-5 · peel 6-10 · nutrient artery 13.5-18 · ends 18-22
//   c05 = C1 epidermis 3-5.5 · dermis 5.5-8 · fat 8-10.5 · fascia+muscle 10.5-12.5 · collagen 12.5-15 · puncture → slit 15-19
//   c06 = C2 fascia ring 3-4.2 · septa 4.2-6 · compartments 6/7.5/9/10.5 · anterior swells 13-18
// Yellow = the axes in the 3D, so circles on 3D footage are white ink. Label targets: `node tools/proj3d.js "<3d.html>?s=A1" <times>`.
// F3 returns at3(x) = the video time at which the 3D clip reaches its own second x.
Kit({
  vid: '/videos/ana-01-05-08-skin-skeleton-joints-muscles', n: 28,
  sets: {
    flow: { frames: '/renders/ana-01-05-08-skin-skeleton-joints-muscles/flow', clips: 'videos/ana-01-05-08-skin-skeleton-joints-muscles/clips' },
    '3d': { frames: '/renders/ana-01-05-08-skin-skeleton-joints-muscles/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL, BLUE, PEACH } = K;
  const next = v => K.next(v);
  const WH = '#FFFFFF', IVORY = '#F3EBDD', FATC = '#F2D27E', L = 140;   // L = left edge of full-width pages
  const FLOW = { 1: 'long jumper landing', 2: 'door hinge → ball in socket', 3: 'forearm skin pinch' };
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: 0.5, label: `Flow 0${n} ${FLOW[n]}`, ...o });
  const cardF = (t0, t1, n, o = {}) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, label: `Flow 0${n}\n${FLOW[n]}`, ...o });
  const away = (t0, t1) => K.theoOut(t0 - 0.2, t1);
  const SC = { 1: 'A1 plane · hinge · pivot', 2: 'A2 condyloid · saddle · ball', 3: 'B1 long bone', 4: 'B2 periosteum + blood', 5: 'C1 tissue cube', 6: 'C2 mid-leg section' };
  const F3 = (t0, t1, n, from, to) => { const speed = Math.max(0.3, Math.min(1.35, (to - from) / Math.max(0.1, t1 - t0)));
    K.full(t0, t1, '3d:0' + n, { speed, off: Math.round(from * 24), label: `3D ${SC[n]}` }); return x => t0 + (x - from) / speed; };
  const lab = (x, y, s, tx, ty, t, o = {}) => { const a = K.label(x, y, s, tx, ty, t, { size: 54, ...o }); if (o.out !== undefined) a.tout = o.out; return a; };
  const wcirc = (cx, cy, rx, ry, t) => K.circle(cx, cy, rx, ry, t, { color: WH, width: 6, hl: false });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
  const P = (d, t, o = {}) => K.path(d, { t, dur: 0.5, width: 5, sfx: false, ...o });
  // "IF YOU DAMAGE THIS" stamp (red box), then the consequence lines
  const damage = (x, y, t, lines, o = {}) => { const wd = K.measure('IF YOU DAMAGE THIS', 54, 'k') + 50;
    K.box(x, y, wd, 90, t - 0.2, { color: RED, width: 6, sfx: 'ui/pop-in' });
    K.txt(x + 25, y + 12, 'IF YOU DAMAGE THIS', { t, size: 54, font: 'k', color: o.color || RED, pop: true, silent: true });
    lines.forEach(([s, tt, lo = {}], i) => K.txt(x, y + 130 + i * 76, s, { t: tt, size: 56, ...lo })); };
  // three tally dots: how many times this term has been met (first meeting · speed round · recap)
  const tally = (x, y, n, t) => [0, 1, 2].forEach(i => P(ell(x + i * 28, y, 9, 9), t + i * 0.1, { dur: 0.2, width: 3, fill: i < n ? YEL : undefined, instantFill: true }));

  // ---------- doodles (all hand-drawn paths) ----------
  // vertical long bone between y0 and y1 (knobby ends radius r, shaft half-width ws)
  const boneD = (cx, y0, y1, r, ws) => `M${cx - ws} ${y0 + r} C ${cx - ws} ${y0 + r * .5} ${cx - r * 1.6} ${y0 + r * .6} ${cx - r * 1.4} ${y0} C ${cx - r * 1.2} ${y0 - r * .9} ${cx - r * .1} ${y0 - r * .7} ${cx} ${y0 - r * .3} C ${cx + r * .1} ${y0 - r * .7} ${cx + r * 1.2} ${y0 - r * .9} ${cx + r * 1.4} ${y0} C ${cx + r * 1.6} ${y0 + r * .6} ${cx + ws} ${y0 + r * .5} ${cx + ws} ${y0 + r} L ${cx + ws} ${y1 - r} C ${cx + ws} ${y1 - r * .5} ${cx + r * 1.6} ${y1 - r * .6} ${cx + r * 1.4} ${y1} C ${cx + r * 1.2} ${y1 + r * .9} ${cx + r * .1} ${y1 + r * .7} ${cx} ${y1 + r * .3} C ${cx - r * .1} ${y1 + r * .7} ${cx - r * 1.2} ${y1 + r * .9} ${cx - r * 1.4} ${y1} C ${cx - r * 1.6} ${y1 - r * .6} ${cx - ws} ${y1 - r * .5} ${cx - ws} ${y1 - r} Z`;
  const bone = (cx, y0, y1, r, ws, t, o = {}) => { const it = P(boneD(cx, y0, y1, r, ws), t, { dur: 0.7, fill: IVORY, ...o });
    if (o.rot) it.el.setAttribute('transform', `rotate(${o.rot} ${cx} ${(y0 + y1) / 2})`); return it; };
  // skin block: epidermis / dermis / fat (hl = 0,1,2 marks one layer with a thick frame + arrow)
  const skinBlock = (x, y, wd, h, t, hl) => { const e = h * .12, d = h * .38;
    P(`M${x} ${y} L${x + wd} ${y} L${x + wd} ${y + e} L${x} ${y + e} Z`, t, { fill: '#FBEDE2', instantFill: true });
    P(`M${x} ${y + e} L${x + wd} ${y + e} L${x + wd} ${y + e + d} L${x} ${y + e + d} Z`, t + 0.1, { fill: PEACH, instantFill: true });
    P(`M${x} ${y + e + d} L${x + wd} ${y + e + d} L${x + wd} ${y + h} L${x} ${y + h} Z`, t + 0.2, { fill: FATC, instantFill: true });
    for (let k = 0; k < 4; k++) P(`M${x + 14} ${y + e + 18 + k * d / 4.5} L${x + wd - 14} ${y + e + 14 + k * d / 4.5}`, t + 0.3, { width: 2, color: '#B27B5C' });
    for (let k = 0; k < 3; k++) P(ell(x + wd * (.2 + k * .3), y + e + d + (h - e - d) / 2, wd * .11, (h - e - d) * .3), t + 0.3, { width: 2, color: '#B58A2E' });
    if (hl !== undefined) { const ys = [y, y + e, y + e + d], hs = [e, d, h - e - d];
      K.box(x - 8, ys[hl] - 6, wd + 16, hs[hl] + 12, t + 0.5, { width: 7, sfx: false }); } };
  // leg cross-section: fascia circle, tibia, fibula, septa, 4 compartments; fillIdx = compartment to fill
  const legSection = (cx, cy, r, t, fillIdx) => {
    const q = (x, y) => `${cx + x * r} ${cy + y * r}`, A = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)];
    if (fillIdx === 0) P(`M${q(-0.3, -0.25)} L${q(0.42, 0)} L${q(...A(-40))} A ${r} ${r} 0 0 0 ${q(...A(-97))} L${q(-0.12, -0.9)} Z`, t + 0.5, { fill: YEL, instantFill: true, width: 2, color: '#D9A92E' });
    P(ell(cx, cy, r, r), t, { dur: 0.6, width: 6 });
    P(`M${q(-0.7, -0.55)} L${q(-0.12, -0.9)} L${q(-0.3, -0.25)} Z`, t + 0.2, { fill: IVORY, width: 5 });                        // tibia (anteromedial)
    P(ell(cx + 0.5 * r, cy + 0.05 * r, r * .1, r * .1), t + 0.2, { fill: IVORY, width: 5 });                                   // fibula
    P(`M${q(-0.3, -0.25)} L${q(0.42, 0)} M${q(0.55, -0.03)} L${q(...A(-40))} M${q(0.58, 0.12)} L${q(...A(30))} M${q(0.5, 0.16)} Q ${q(0, 0.5)} ${q(...A(160))}`, t + 0.35, { width: 3 }); };
  // carpal tunnel: arch of carpal bones, tendons, flexor retinaculum strap; nerve = median nerve under the strap
  const wrist = (cx, cy, t, nerveT) => {
    for (let k = 0; k < 6; k++) { const a = Math.PI * (0.05 + k * 0.18); P(ell(cx - Math.cos(a) * 190, cy + Math.sin(a) * 120, 42, 34), t + k * 0.08, { fill: IVORY, width: 4 }); }
    for (let k = 0; k < 7; k++) P(ell(cx - 120 + k * 40, cy + 40 + (k % 2) * 25, 16, 16), t + 0.5, { fill: '#F7F1E6', width: 3 });
    P(`M${cx - 235} ${cy - 10} C ${cx - 120} ${cy - 70} ${cx + 120} ${cy - 70} ${cx + 235} ${cy - 10}`, t + 0.8, { width: 16, dur: 0.6 });
    if (nerveT !== undefined) P(ell(cx - 20, cy - 12, 26, 20), nerveT, { fill: YEL, instantFill: true, width: 4 }); };
  const torso = (cx, cy, s, t) => P(`M${cx - 120 * s} ${cy - 220 * s} C ${cx - 150 * s} ${cy - 120 * s} ${cx - 110 * s} ${cy - 20 * s} ${cx - 115 * s} ${cy + 60 * s} C ${cx - 125 * s} ${cy + 140 * s} ${cx - 145 * s} ${cy + 190 * s} ${cx - 135 * s} ${cy + 240 * s} M${cx + 135 * s} ${cy + 240 * s} C ${cx + 145 * s} ${cy + 190 * s} ${cx + 125 * s} ${cy + 140 * s} ${cx + 115 * s} ${cy + 60 * s} C ${cx + 110 * s} ${cy - 20 * s} ${cx + 150 * s} ${cy - 120 * s} ${cx + 120 * s} ${cy - 220 * s} M${cx - 3} ${cy + 40 * s} l 6 0`, t, { dur: 0.8, width: 6 });
  // fist team diagram (forearm horizontal, elbow at x, fist at x + 760*s); hlRole: 'flex' | 'wrist' to glow one group
  const fist = (x, y, s, t, o = {}) => { const fx = x + 760 * s;
    P(`M${x} ${y - 60 * s} C ${x + 300 * s} ${y - 80 * s} ${x + 600 * s} ${y - 55 * s} ${fx - 60 * s} ${y - 45 * s} M${x} ${y + 60 * s} C ${x + 300 * s} ${y + 85 * s} ${x + 600 * s} ${y + 55 * s} ${fx - 60 * s} ${y + 45 * s}`, t, { dur: 0.7, width: 5 });
    P(`M${fx - 60 * s} ${y - 45 * s} C ${fx + 40 * s} ${y - 110 * s} ${fx + 140 * s} ${y - 60 * s} ${fx + 120 * s} ${y + 10 * s} C ${fx + 110 * s} ${y + 80 * s} ${fx} ${y + 90 * s} ${fx - 60 * s} ${y + 45 * s} M${fx + 10 * s} ${y - 70 * s} l 20 ${55 * s} M${fx + 50 * s} ${y - 75 * s} l 15 ${60 * s} M${fx + 90 * s} ${y - 60 * s} l 8 ${55 * s}`, t + 0.3, { width: 5 });
    P(`M${x + 60 * s} ${y + 40 * s} C ${x + 300 * s} ${y + 75 * s} ${x + 520 * s} ${y + 50 * s} ${fx - 40 * s} ${y + 30 * s}`, t + 0.5, { width: o.hl === 'flex' ? 22 : 12, color: YEL, hl: true });
    P(`M${x + 60 * s} ${y - 40 * s} C ${x + 300 * s} ${y - 65 * s} ${x + 520 * s} ${y - 45 * s} ${fx - 40 * s} ${y - 30 * s}`, t + 0.6, { width: 4, dash: '12 10' });
    P(`M${x + 380 * s} ${y - 22 * s} L${fx - 10 * s} ${y - 20 * s}`, t + 0.7, { width: o.hl === 'wrist' ? 12 : 6, color: o.hl === 'wrist' ? RED : INK });
    P(`M${x} ${y - 60 * s} C ${x - 120 * s} ${y - 120 * s} ${x - 200 * s} ${y - 220 * s} ${x - 230 * s} ${y - 300 * s} M${x} ${y + 60 * s} C ${x - 160 * s} ${y + 20 * s} ${x - 280 * s} ${y - 120 * s} ${x - 330 * s} ${y - 240 * s}`, t + 0.4, { width: 5 });
    return { fx, wristX: fx - 60 * s }; };
  const muscleShape = (kind, cx, cy, t) => {
    if (kind === 'fusi') { P(`M${cx} ${cy - 150} L${cx} ${cy - 105} C ${cx + 75} ${cy - 60} ${cx + 75} ${cy + 60} ${cx} ${cy + 105} C ${cx - 75} ${cy + 60} ${cx - 75} ${cy - 60} ${cx} ${cy - 105} M${cx} ${cy + 105} L${cx} ${cy + 150}`, t, { dur: 0.7, width: 5, fill: '#E9A391' }); }
    if (kind === 'penn') { P(`M${cx} ${cy - 150} L${cx} ${cy + 150}`, t, { width: 6 }); for (let k = 0; k < 7; k++) P(`M${cx - 70} ${cy - 120 + k * 38} L${cx} ${cy - 90 + k * 38} L${cx + 70} ${cy - 120 + k * 38}`, t + 0.2 + k * 0.05, { width: 4, color: '#A8443C' }); }
    if (kind === 'circ') { P(ell(cx, cy, 110, 80), t, { width: 22, color: '#E9A391' }); P(ell(cx, cy, 110, 80), t, { width: 4 }); P(ell(cx, cy, 50, 22), t + 0.3, { width: 4 }); }
    if (kind === 'conv') { P(`M${cx - 110} ${cy - 130} L${cx + 110} ${cy - 130} L${cx + 15} ${cy + 120} L${cx} ${cy + 150} L${cx - 15} ${cy + 120} Z`, t, { dur: 0.7, width: 5, fill: '#E9A391' });
      for (let k = 0; k < 5; k++) P(`M${cx - 90 + k * 45} ${cy - 120} L${cx} ${cy + 115}`, t + 0.3, { width: 2, color: '#A8443C' }); }
    if (kind === 'flat') { P(`M${cx - 100} ${cy - 120} L${cx + 100} ${cy - 130} L${cx + 105} ${cy + 120} L${cx - 100} ${cy + 130} Z`, t, { dur: 0.7, width: 5, fill: '#E9A391' });
      for (let k = 0; k < 5; k++) P(`M${cx - 80 + k * 40} ${cy - 110} L${cx - 70 + k * 40} ${cy + 110}`, t + 0.3, { width: 2, color: '#A8443C' }); } };

  // ---------- TERM BANK strip (right edge, x 1660-1895): collected here, drawn last so it sits on top ----------
  const BX = 1660, BW = 235, segs = [];
  const bank = (t0, t1, terms = [], ticks = []) => segs.push({ t0, t1, terms, ticks });
  const fit = (s, max = 40) => Math.max(26, Math.min(max, max * 205 / K.measure(s, max)));
  const drawBank = () => { let count = 0; segs.sort((a, b) => a.t0 - b.t0).forEach(sg => K.page(sg.t0, sg.t1, () => {
    const pnl = P(`M${BX} 24 L${BX + BW} 20 L${BX + BW + 3} 1058 L${BX - 3} 1062 Z`, sg.t0, { dur: 0.01, width: 3, color: '#cdbfa6', fill: '#FFFDF6', instantFill: true });
    pnl.svg.style.filter = 'drop-shadow(0 6px 10px rgba(90,60,20,.16))';
    K.txt(BX + BW / 2, 34, 'TERM BANK', { t: sg.t0, size: 34, font: 'k', align: 'center', color: SOFT, silent: true, dur: 0.01 });
    const vals = [[count, sg.t0, false]]; sg.terms.forEach(([, t]) => { count++; vals.push([count, t, true]); });
    vals.forEach(([n, t, pop], i) => K.txt(BX + BW / 2, 74, String(n), { t, size: 124, font: 'k', align: 'center', pop, silent: true, dur: pop ? 0.4 : 0.01, out: i + 1 < vals.length ? vals[i + 1][1] : undefined }));
    K.txt(BX + BW / 2, 214, 'of 60 new terms', { t: sg.t0, size: 34, align: 'center', color: SOFT, silent: true, dur: 0.01 });
    P(`M${BX + 20} 266 L${BX + BW - 20} 263`, sg.t0, { dur: 0.01, width: 3, color: '#cdbfa6' });
    sg.terms.forEach(([s, t], i) => { K.txt(BX + 18, 285 + i * 62, '+ ' + s, { t, size: fit('+ ' + s), silent: true }); K.sfx.push({ t, s: 'ui/pop-in', v: 0.25 }); });
    sg.ticks.forEach(([s, t], i) => { K.tick(BX + 14, 316 + i * 62, t, { sfx: false, width: 5 }); K.txt(BX + 64, 285 + i * 62, s, { t: t + 0.1, size: Math.min(38, 38 * 160 / K.measure(s, 38)), silent: true }); });
  })); };

  // ---------- speed round: 5 tiles (picture → name), the question big underneath, a 2-s countdown ring ----------
  // items: [{draw(x, y, t) | pol: ['3d:03', sec, '72%'], name, bank, ans: 'word in answer line', mark(px) }]
  const TW = 290, TY = 300;
  const speed = (v, t0, t1, title, items, ansL, o = {}) => K.page(t0, t1, () => {
    K.heading(title, t0 + 0.1, { x: L });
    K.txt(L + K.measure(title, 70, 'k') + 40, 132, 'picture → name · 2 seconds each', { t: t0 + 0.5, size: 44, color: SOFT });
    items.forEach((it, i) => { const x = 130 + i * 302, ql = 1 + 2 * i, pl = ql + 1, tq = c(v, ql), p0 = c(v, pl), p1 = K.lineEnd(v, pl);
      K.txt(x + TW / 2, TY - 70, String(i + 1), { t: tq, size: 56, font: 'k', align: 'center', color: SOFT });
      if (it.pol) { const [ref, sec, pos] = it.pol; K.polaroid(x, TY, 250, 250, ref, tq - 0.1, { rot: 0, speed: 0, off: Math.round(sec * 24) });
        const im = K.pols[K.pols.length - 1].img; im.style.objectPosition = pos + ' 50%';
        const ov = 250 * 16 / 9 - 250, px = (fx, fy) => [x + 20 + fx / 1920 * 250 * 16 / 9 - ov * parseFloat(pos) / 100, TY + 20 + fy / 1080 * 250];
        if (it.mark) it.mark(px, tq + 0.4); }
      else { K.box(x, TY, TW, 356, tq - 0.2, { width: 4, fill: '#FFFEFA', sfx: false }); P(`M${x + 10} ${TY + 276} L${x + TW - 10} ${TY + 274}`, tq, { width: 2, color: '#cdbfa6' }); it.draw(x, TY, tq + 0.1); }
      K.box(x - 10, TY - 10, TW + 20, 376, tq, { width: 8, color: YEL, hl: true, out: i < 4 ? c(v, ql + 2) : c(v, ansL), sfx: false });
      K.txt(L, 760, `${i + 1}.  ${it.q}`, { t: tq, size: 66, font: 'k', out: i < 4 ? c(v, ql + 2) - 0.1 : c(v, ansL) });
      P(ell(1490, 800, 72, 72), p0, { dur: p1 - p0, width: 10, color: YEL, hl: true, out: p1 + 0.2 });
      ['2', '1'].forEach((n, k) => { K.txt(1490, 742, n, { t: p0 + k, size: 100, font: 'k', align: 'center', pop: true, silent: true, out: p0 + k + 0.9 }); K.sfx.push({ t: p0 + k, s: 'ui/soft-tick', v: 0.6 }); });
      const ta = w(v, ansL, it.ans), nm = it.name.split('\n');
      nm.forEach((s, k) => K.txt(x + TW / 2, TY + 282 + k * 36 - (nm.length - 1) * 14, s, { t: ta + k * 0.2, size: nm.length > 1 ? 36 : Math.min(46, 46 * 260 / K.measure(s, 46, 'k')), font: 'k', align: 'center', silent: k > 0 }));
      K.tick(x + TW - 50, TY + 30, ta + 0.2, { color: INK });
      tally(x + TW / 2 - 28, TY + 392, 2, ta + 0.3); });
    K.txt(L, 960, '●●○  = the 2nd time you meet each term · the recap makes it three', { t: w(v, ansL, items[0].ans) + 1, size: 42, color: SOFT });
  });
  const speedBank = (v, t0, t1, items, ansL) => bank(t0, t1, [], items.map(it => [it.bank, w(v, ansL, it.ans) + 0.2]));

  // tile pictures (x, y = tile top-left, picture area 290 × 270)
  const T_ = {
    skin: hl => (x, y, t) => skinBlock(x + 35, y + 40, 220, 200, t, hl),
    wristStrap: (x, y, t) => { const n0 = K.items.length, cx = x + 145, cy = y + 140; wrist(cx, cy, t); P(`M${cx - 235} ${cy - 10} C ${cx - 120} ${cy - 70} ${cx + 120} ${cy - 70} ${cx + 235} ${cy - 10}`, t + 1, { width: 40, color: YEL, hl: true });
      K.items.slice(n0).forEach(it => it.el.setAttribute('transform', `translate(${cx} ${cy}) scale(.52) translate(${-cx} ${-cy})`)); },
    compartment: (x, y, t) => legSection(x + 145, y + 140, 110, t, 0),
    abduct: (x, y, t) => { const cx = x + 145; P(ell(cx, y + 60, 24, 24), t, { width: 5 }); P(`M${cx} ${y + 84} L${cx} ${y + 180} M${cx} ${y + 180} L${cx - 30} ${y + 255} M${cx} ${y + 180} L${cx + 30} ${y + 255} M${cx} ${y + 105} L${cx - 30} ${y + 175}`, t + 0.2, { width: 6 });
      P(`M${cx} ${y + 105} L${cx + 115} ${y + 95}`, t + 0.5, { width: 6 }); K.arrow(cx + 40, y + 175, cx + 110, y + 125, t + 0.8, { bend: 0.25, color: RED, sfx: false }); },
    patella: (x, y, t) => { const cx = x + 145; P(`M${cx - 30} ${y + 25} L${cx - 30} ${y + 255} M${cx + 30} ${y + 25} L${cx + 30} ${y + 255}`, t, { width: 4, color: SOFT }); P(ell(cx, y + 130, 42, 58), t + 0.3, { width: 6, fill: IVORY }); K.txt(cx + 55, y + 200, 'tendon', { t: t + 0.4, size: 32, color: SOFT }); },
    tooth: (x, y, t) => { const cx = x + 145; P(`M${cx - 70} ${y + 140} L${cx - 70} ${y + 250} L${cx + 70} ${y + 250} L${cx + 70} ${y + 140}`, t, { width: 6, fill: IVORY });
      P(`M${cx - 45} ${y + 40} C ${cx - 50} ${y + 100} ${cx - 40} ${y + 130} ${cx - 28} ${y + 220} L${cx - 8} ${y + 140} L${cx + 8} ${y + 140} L${cx + 28} ${y + 220} C ${cx + 40} ${y + 130} ${cx + 50} ${y + 100} ${cx + 45} ${y + 40} C ${cx + 20} ${y + 25} ${cx - 20} ${y + 25} ${cx - 45} ${y + 40} Z`, t + 0.3, { width: 5, fill: '#FFFFFF' }); },
    symphysis: (x, y, t) => { const cx = x + 145; P(`M${cx - 120} ${y + 70} L${cx - 20} ${y + 80} L${cx - 20} ${y + 200} L${cx - 120} ${y + 210} Z M${cx + 120} ${y + 70} L${cx + 20} ${y + 80} L${cx + 20} ${y + 200} L${cx + 120} ${y + 210} Z`, t, { width: 5, fill: IVORY });
      P(`M${cx - 18} ${y + 82} L${cx + 18} ${y + 82} L${cx + 18} ${y + 198} L${cx - 18} ${y + 198} Z`, t + 0.4, { width: 3, fill: BLUE, instantFill: true }); },
    shape: k => (x, y, t) => { const n0 = K.items.length; muscleShape(k, x + 145, y + 140, t);
      K.items.slice(n0).forEach(it => it.el.setAttribute('transform', `translate(${x + 145} ${y + 140}) scale(.72) translate(${-(x + 145)} ${-(y + 140)})`)); },
    fistTile: hl => (x, y, t) => fist(x + 70, y + 160, 0.2, t, { hl }),
    biTri: (x, y, t) => { [[x + 75, 2, 'bi'], [x + 205, 3, 'tri']].forEach(([cx, n, s], j) => { for (let k = 0; k < n; k++) P(`M${cx - 30 + k * 60 / Math.max(1, n - 1) * (n > 1 ? 1 : 0)} ${y + 40} L${cx} ${y + 120}`, t + j * 0.3, { width: 5 });
        P(`M${cx} ${y + 120} C ${cx + 45} ${y + 150} ${cx + 45} ${y + 210} ${cx} ${y + 250} C ${cx - 45} ${y + 210} ${cx - 45} ${y + 150} ${cx} ${y + 120}`, t + j * 0.3 + 0.2, { width: 5, fill: '#E9A391' });
        K.txt(cx, y + 20, `${n} heads`, { t: t + j * 0.3, size: 30, align: 'center', color: SOFT, silent: true }); }); },
  };

  // ===== VO01 hook: one landing, every system [Cinema] =====
  // real Flow 01: touchdown ~f60, folded ~f65-85, crouch f95-119; played forward once (no reverse sand), slowing into the crouch
  FL(K.S[1], 4.0, 1, { speed: 0.74 });
  FL(4.0, 7.0, 1, { speed: 0.333, off: 60 });
  FL(7.0, next(1), 1, { speed: 0.055, off: 84 });
  K.cine(K.S[1], next(1), () => {
    K.txt(120, 70, 'one landing · under a second', { t: w(1, 0, 'In under'), size: 54, out: w(1, 2, 'toolkit') - 0.4 });
    const tF = w(1, 1, 'Every joint') - 1.2;   // the folding joints move on: circles leave before the labels
    wcirc(640, 620, 90, 70, w(1, 0, 'hips')).tout = tF;
    wcirc(980, 530, 80, 60, w(1, 0, 'knees')).tout = tF;
    wcirc(1110, 860, 80, 55, w(1, 0, 'ankles')).tout = tF;
    lab(1420, 300, 'muscle', 800, 635, w(1, 0, 'dozens of muscles'));
    lab(1420, 520, 'joint', 1040, 535, w(1, 1, 'Every joint'));
    lab(120, 560, 'bone', 990, 700, w(1, 2, 'bone'), { out: next(1) });
    K.cineTitle(w(1, 2, 'toolkit') - 0.3, 'The anatomy [toolkit]', { part: 'Anatomy 2', y: 720 });
    { let x = 120; ['skin', 'fascia', 'bone', 'joints', 'muscle'].forEach((s, i) => { const str = s + (i < 4 ? ' ·' : ''); K.txt(x, 880, str, { t: w(1, 2, i ? s : 'Skin'), size: 64 }); x += K.measure(str, 64) + 26; }); }
    K.theo('point', 1440, 600, 460, { t: w(1, 2, 'toolkit') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  cardF(K.S[2], next(2), 1);
  K.page(K.S[2], next(2), () => {
    K.heading('By the end you can…', c(2, 0));
    [['1', 'Layers: skin → bone', 'why some cuts heal better', 1], ['2', 'Sort any bone & joint', 'read the bumps and holes', 2], ['3', 'Describe any muscle', 'shape · job · name', 3]]
      .forEach(([n, s, sub, l], i) => { const y = 250 + i * 150; K.txt(X, y, n, { t: c(2, l), size: 72, font: 'k' });
        K.txt(X + 70, y + 8, s, { t: c(2, l) + 0.1, size: 58 }); K.txt(X + 70, y + 78, sub, { t: c(2, l) + 0.8, size: 44, color: SOFT }); });
    K.boxes(X, 740, [{ title: 'Skin', sub: 'part 1', t: w(2, 4, 'Four parts') }, { title: 'Skeleton', sub: 'part 2', t: w(2, 4, 'Four parts') + 0.3 },
      { title: 'Joints', sub: 'part 3', t: w(2, 4, 'Four parts') + 0.6 }, { title: 'Muscles', sub: 'part 4', t: w(2, 4, 'Four parts') + 0.9 }],
      { w: 185, h: 130, gap: 18, size: 44, titleY: 16, subY: 74, subSize: 36 });
    K.txt(X, 930, 'a checkpoint after each · speed rounds', { t: w(2, 4, 'checkpoint'), size: 46, color: SOFT });
  });
  bank(K.S[2], next(2));

  // ===== VO03 quick recall [Notebook] =====
  away(K.S[3], next(3));
  K.recall({ v: 3, t0: K.S[3], t1: next(3), maxW: 760, sub: 'from Anatomy 1: answer before I do', items: [
    ['Anatomical position: palms face…?', c(3, 1), 'forward (anteriorly)', w(3, 5, 'Forward')],
    ['Which plane splits front from back?', c(3, 2), 'coronal (frontal) plane', w(3, 5, 'coronal')],
    ['Palm turns from back to front = ?', c(3, 3), 'supination', w(3, 5, 'Supination')]] });
  K.page(K.S[3], next(3), () => {
    K.doodle.body(420, 560, 1.4, c(3, 0) + 0.3);
    K.txt(420, 990, 'anatomical position', { t: c(3, 0) + 1, size: 44, color: SOFT, align: 'center' });
    P('M170 330 L640 270 L660 860 L190 930 Z', w(3, 5, 'coronal'), { dur: 0.6, width: 4, color: SOFT, dash: '14 12' });
    K.txt(X, 995, 'every term today starts from this position', { t: c(3, 6), size: 48 });
  });
  bank(K.S[3], next(3));

  // ===== VO04 Part 1: the layers of skin [Notebook → Cinema → Notebook → tip] =====
  cardF(K.S[4], c(4, 2) - 0.3, 3);
  K.partTitle(K.S[4], c(4, 2) - 0.4, 1, 'Skin and fascia', 'injections · incisions · burns: all by depth', w(4, 1, 'Injections'));
  bank(K.S[4], c(4, 2) - 0.4);
  FL(c(4, 2) - 0.3, c(4, 3) - 0.3, 3);
  K.cine(c(4, 2) - 0.3, c(4, 3) - 0.4, () => {
    K.cineTitle(c(4, 2), 'Pinch your [forearm]', { part: 'Part 1 · skin', y: 160 });
    K.txt(120, 330, 'what you lift = skin + the fat under it', { t: w(4, 2, 'What you lift'), size: 58 });
  });
  const a4a = F3(c(4, 3) - 0.3, c(4, 4) - 0.3, 5, 2.4, 5.5);
  const a4b = F3(c(4, 4) - 0.3, c(4, 5) - 0.3, 5, 5.5, 8);
  const a4c = F3(c(4, 5) - 0.3, c(4, 6) - 0.3, 5, 8, 10.5);
  const a4d = F3(c(4, 6) - 0.3, c(4, 7) - 0.3, 5, 10.5, 12.5);
  const a4e = F3(c(4, 7) - 0.3, c(4, 8) - 0.3, 5, 12.5, 19.2);
  K.cine(c(4, 3) - 0.3, c(4, 8) - 0.4, () => {
    const oL = c(4, 7) - 0.3; K.txt(120, 60, 'outside → in', { t: c(4, 3), size: 46, color: YEL, silent: true, out: oL });
    lab(120, 150, 'epidermis', 1250, 552, w(4, 3, 'The epidermis'), { size: 76, font: 'k', out: oL });
    K.txt(120, 250, 'keratin · no blood vessels', { t: w(4, 3, 'no blood vessels'), size: 50, out: oL });
    K.txt(120, 315, 'epi = upon', { t: w(4, 3, 'Epi means'), size: 50, color: YEL, out: oL });
    lab(120, 420, 'dermis', 960, 520, w(4, 4, 'Then the dermis'), { size: 76, font: 'k', out: oL });
    K.txt(120, 520, 'collagen + elastic · vessels', { t: w(4, 4, 'Mostly collagen'), size: 48, out: oL });
    K.txt(120, 580, 'nerves · follicles · sweat glands', { t: w(4, 4, 'hair follicles'), size: 48, out: oL });
    K.txt(900, 60, 'skin ≈ 1–2 mm', { t: w(4, 4, 'one to two'), size: 60, font: 'k', out: oL });
    lab(120, 690, 'subcutaneous tissue', 860, 655, w(4, 5, 'subcutaneous'), { size: 64, font: 'k', out: oL });
    K.txt(120, 780, 'fat · superficial veins · skin nerves', { t: w(4, 5, 'Fat'), size: 46, out: oL });
    K.txt(120, 840, '(old name: superficial fascia)', { t: w(4, 5, 'Older books'), size: 44, color: YEL, out: oL });
    K.txt(120, 950, 'cut only the epidermis → no bleeding (no vessels)', { t: c(4, 6), size: 54, out: c(4, 7) });
  });
  K.cine(c(4, 7) - 0.3, c(4, 8) - 0.4, () => {
    K.txt(120, 160, '1861 · Karl Langer', { t: w(4, 7, 'In 1861'), size: 70, font: 'k' });
    K.txt(120, 270, 'round holes → lined-up slits', { t: w(4, 7, 'lined-up slits'), size: 58 });
    K.txt(120, 360, 'the dermis has a grain', { t: c(4, 7), size: 50, color: YEL });
    lab(120, 520, 'collagen runs one way', 1470, 560, w(4, 7, 'collagen runs'), { size: 54 });
    wcirc(1185, 450, 70, 45, Math.max(a4e(16.5), w(4, 7, 'lined-up slits')));
  });
  bank(c(4, 3) - 0.3, c(4, 8) - 0.4, [['epidermis', w(4, 3, 'The epidermis')], ['dermis', w(4, 4, 'Then the dermis')], ['subcut. tissue', w(4, 5, 'subcutaneous')]]);
  cardF(c(4, 8) - 0.3, c(4, 9) - 0.2, 3, { off: 48 });
  K.page(c(4, 8) - 0.3, c(4, 9) - 0.3, () => {
    K.heading('Tension lines', c(4, 8));
    K.txt(X, 230, "= Langer's / cleavage lines", { t: w(4, 8, "Langer's"), size: 50, color: SOFT });
    K.doodle.body(X + 210, 640, 1.25, c(4, 8) + 0.2);
    const bx = X + 210, by = 640, s = 1.25, tA = w(4, 8, 'run across'), tS = w(4, 8, 'spiral');
    for (let k = 0; k < 6; k++) P(`M${bx - 75 * s} ${by - 150 * s + k * 34 * s} Q ${bx} ${by - 140 * s + k * 34 * s} ${bx + 75 * s} ${by - 150 * s + k * 34 * s}`, tA + k * 0.1, { width: 3, color: RED });
    [[-1, 1], [1, 1]].forEach(([sx]) => { for (let k = 0; k < 5; k++) { const y0 = by - 100 * s + k * 30 * s, x0 = bx + sx * 112 * s; P(`M${x0 - 14} ${y0} L${x0 + 14} ${y0 + 22}`, tS + k * 0.08, { width: 3, color: RED }); }
      for (let k = 0; k < 5; k++) { const y0 = by + 90 * s + k * 32 * s, x0 = bx + sx * 60 * s; P(`M${x0 - 14} ${y0} L${x0 + 14} ${y0 + 22}`, tS + 0.4 + k * 0.08, { width: 3, color: RED }); } });
    K.txt(X + 470, 400, 'trunk + neck:', { t: w(4, 8, 'On the trunk'), size: 52, font: 'k' });
    K.txt(X + 470, 470, 'run ACROSS', { t: tA, size: 56 });
    K.txt(X + 470, 620, 'limbs:', { t: w(4, 8, 'On the limbs'), size: 52, font: 'k' });
    K.txt(X + 470, 690, 'spiral along', { t: tS, size: 56 });
    K.txt(X + 470, 755, 'the length', { t: tS + 0.4, size: 56 });
  });
  bank(c(4, 8) - 0.3, c(4, 9) - 0.3, [['tension lines', w(4, 8, 'tension lines')]]);
  K.tipPage(c(4, 9), next(4), { title: 'IN YOUR EXAM', h: 520, lines: [
    ['incisions PARALLEL to', c(4, 9) + 0.4], ['the tension lines', w(4, 9, 'tension lines')], ['→ gape less', w(4, 9, 'gape less')], ['→ narrower scars', w(4, 9, 'narrower scars'), { color: RED }]] });

  // ===== VO05 deep fascia, compartments, retinacula [Cinema → tip → Notebook → Case file] =====
  const a5a = F3(K.S[5] - 0.1, c(5, 1) - 0.3, 6, 0.5, 4.2);
  const a5b = F3(c(5, 1) - 0.3, c(5, 2) - 0.3, 6, 4.2, 6);
  const a5c = F3(c(5, 2) - 0.3, c(5, 3) - 0.2, 6, 6, 12.5);
  K.cine(K.S[5], c(5, 3) - 0.3, () => {
    const o5a = c(5, 2) - 0.3; lab(120, 820, 'deep fascia', 1160, 950, w(5, 0, 'the deep fascia'), { size: 76, font: 'k', out: o5a });
    K.txt(120, 920, 'tough · shiny · barely stretches', { t: w(5, 0, 'barely stretches'), size: 50, out: o5a });
    lab(120, 120, 'intermuscular septa', 1530, 412, w(5, 1, 'intermuscular septa'), { size: 64, font: 'k', out: o5a });
    K.arrow(700, 175, 1550, 670, w(5, 1, 'intermuscular septa') + 0.6, { sfx: false, out: o5a });
    K.txt(120, 220, 'walls in to the bone → compartments', { t: w(5, 1, 'compartments'), size: 50, out: o5a });
    [['anterior', 1385, 290, 6], ['lateral', 1585, 560, 7.5], ['superficial posterior', 1050, 700, 9], ['deep posterior', 1180, 560, 10.5]].forEach(([s, x, y, sec]) =>
      K.txt(x, y - 24, s, { t: Math.max(a5c(sec), c(5, 2)), size: 44, align: 'center', font: 'k' }));
    K.txt(120, 120, 'analogy: a sleeve with zipped pockets', { t: w(5, 2, 'This is an analogy'), size: 50, color: YEL });
    K.txt(120, 200, 'same job · usually one nerve', { t: w(5, 2, 'similar job'), size: 50 });
    K.txt(120, 820, 'leg: 4 compartments', { t: w(5, 2, 'The leg has four'), size: 64, font: 'k' });
    K.txt(120, 920, 'arm: 2 (flexors front · extensors behind)', { t: w(5, 2, 'The arm has two'), size: 50 });
  });
  bank(K.S[5], c(5, 3) - 0.3, [['deep fascia', w(5, 0, 'the deep fascia')], ['septum', w(5, 1, 'intermuscular septa')], ['compartment', w(5, 1, 'compartments')]]);
  K.tipPage(c(5, 3), c(5, 4) - 0.2, { title: 'IN YOUR EXAM', h: 520, lines: [
    ['deep fascia + septa', c(5, 3) + 0.4], ['divide limbs into compartments', w(5, 3, 'divide limbs'), { size: 52 }], ['shared function', w(5, 3, 'shared function')], ['+ shared nerve supply', w(5, 3, 'nerve supply')]] });
  cardF(c(5, 4) - 0.2, c(5, 5) - 0.2, 3, { off: 96 });
  K.page(c(5, 4) - 0.2, c(5, 5) - 0.3, () => {
    K.heading('Retinacula', c(5, 4));
    K.txt(X, 230, 'bands that hold tendons down', { t: w(5, 4, 'hold tendons'), size: 52 });
    K.txt(X, 300, 'wrist and ankle', { t: w(5, 4, 'wrist and ankle'), size: 46, color: SOFT });
    wrist(X + 400, 640, c(5, 4) + 0.5);
    K.label(X + 520, 420, 'retinaculum', X + 470, 565, w(5, 4, 'Retinacula'), { size: 56, font: 'k' });
    K.txt(X, 900, 'Latin: a rope that holds back', { t: w(5, 4, 'Latin'), size: 54 });
  });
  bank(c(5, 4) - 0.2, c(5, 5) - 0.3, [['retinaculum', w(5, 4, 'Retinacula')]]);
  const a5d = F3(c(5, 5) - 0.3, w(5, 5, 'Compartment syndrome') - 0.2, 6, 12, 18);
  K.cine(c(5, 5) - 0.3, w(5, 5, 'Compartment syndrome') - 0.3, () => {
    K.txt(120, 70, 'IF YOU DAMAGE THIS', { t: c(5, 5), size: 66, font: 'k', color: YEL, pop: true });
    K.txt(120, 180, 'broken tibia bleeds into a closed box', { t: w(5, 5, 'A broken tibia'), size: 54 });
    K.txt(120, 260, "fascia won't stretch → pressure ↑", { t: w(5, 5, "won't stretch"), size: 54 });
    lab(120, 900, 'vessels + nerve squeezed flat', 1245, 390, w(5, 5, 'nerves and muscle'), { size: 54 });
  });
  K.casePage(w(5, 5, 'Compartment syndrome') - 0.2, c(5, 6) - 0.2, () => {
    const t0 = w(5, 5, 'Compartment syndrome');
    K.caseCard(120, 110, 820, 470, { title: 'Compartment syndrome', t: t0, lines: [
      ['closed box + swelling', t0 + 0.4], ['pressure ↑ → veins → nerves → muscle', t0 + 0.9, { size: 48 }], ['clue: severe pain on passive stretch', w(5, 5, 'Classic clue'), { color: RED, size: 50 }], ['fix: fasciotomy (cut the fascia)', w(5, 5, 'fasciotomy'), { size: 50 }]] });
    legSection(1400, 560, 300, t0 + 0.3, 0);
    K.txt(1400, 920, 'anterior compartment swells', { t: t0 + 0.8, size: 48, align: 'center' });
    K.txt(120, 960, 'mechanism only, not medical advice', { t: t0 + 1.5, size: 40, color: SOFT });
  });
  cardF(c(5, 6) - 0.2, next(5), 3, { off: 140 });
  K.page(c(5, 6) - 0.2, next(5), () => {
    K.heading('The carpal tunnel', c(5, 6));
    wrist(X + 400, 600, c(5, 6) + 0.2, w(5, 6, 'median nerve'));
    K.label(X + 520, 360, 'flexor retinaculum = roof', X + 470, 525, w(5, 6, 'flexor retinaculum'), { size: 52 });
    K.label(X + 40, 860, 'median nerve', X + 370, 600, w(5, 6, 'median nerve'), { size: 56, font: 'k' });
    K.txt(X, 960, 'squeeze the tunnel → the nerve suffers', { t: w(5, 6, 'Squeeze'), size: 50 });
  });
  bank(c(5, 6) - 0.2, next(5));

  // ===== VO06 exam trap 1 [Notebook] =====
  cardF(K.S[6], next(6), 3, { off: 30 });
  K.trap({ t0: K.S[6], t1: next(6), w: 800, wrong: ['"Superficial fascia divides', 'the limb into compartments"'], wrongT: w(6, 0, 'The superficial'), rightT: c(6, 1),
    right: ['DEEP fascia + septa', '→ compartments'], why: [['superficial fascia = old name for the fat', w(6, 1, 'old name')]] });
  K.page(K.S[6], next(6), () => { const t = w(6, 1, 'compartment walls');
    P(`M${X} 860 L${X + 380} 860 L${X + 380} 920 L${X} 920 Z`, t, { fill: FATC, instantFill: true, width: 3 });
    P(`M${X} 925 L${X + 380} 925`, t + 0.3, { width: 9 });
    P(`M${X} 930 L${X + 380} 930 L${X + 380} 1000 L${X} 1000 Z`, t + 0.5, { fill: '#E9A391', instantFill: true, width: 3 });
    K.txt(X + 410, 860, 'fat (old "superficial fascia")', { t, size: 40, color: SOFT });
    K.txt(X + 410, 915, 'deep fascia: builds the pockets', { t: t + 0.3, size: 40 });
  });
  bank(K.S[6], next(6));

  // ===== VO07 checkpoint 1 [Notebook] =====
  away(K.S[7], next(7));
  K.mcq({ v: 7, t0: K.S[7], t1: next(7), w: 820, title: 'Checkpoint 1', q: ['Finest scar on the lower abdomen:', 'the cut should run…'], qT: c(7, 1),
    opts: [['A', 'across the tension lines'], ['B', 'parallel to the tension lines'], ['C', 'vertically, whatever the lines'], ['D', "direction doesn't matter"]],
    optT: ['A,', 'B,', 'C,', 'D,'].map(s => w(7, 1, s)), answer: 1,
    why: [['along the lines: collagen not pulled apart', w(7, 3, 'Along the lines')], ['trunk lines run across → low horizontal scars', w(7, 3, 'On the trunk')]] });
  K.page(K.S[7], next(7), () => {
    torso(420, 560, 1.5, c(7, 1));
    for (let k = 0; k < 7; k++) P(`M${420 - 150} ${330 + k * 70} Q 420 ${345 + k * 70} ${420 + 150} ${330 + k * 70}`, c(7, 1) + 0.6 + k * 0.08, { width: 2, color: SOFT, dash: '8 10' });
    const tr = K.pause(7).t1 + 0.4;
    P('M330 860 Q 420 875 510 860', tr, { width: 7 }); for (let k = 0; k < 6; k++) P(`M${345 + k * 30} 852 l 0 22`, tr + 0.4, { width: 3 });
  });
  bank(K.S[7], next(7));

  // ===== VO08 speed round 1 [Notebook] =====
  away(K.S[8], next(8));
  const sr1 = [{ draw: T_.skin(0), q: 'the top layer of skin', name: 'Epidermis', bank: 'epidermis', ans: 'Epidermis' },
    { draw: T_.skin(2), q: 'this yellow, fatty layer', name: 'Subcutaneous\ntissue', bank: 'subcut. tissue', ans: 'Subcutaneous' },
    { draw: T_.wristStrap, q: 'this band across the wrist', name: 'Flexor\nretinaculum', bank: 'flexor retinac.', ans: 'Flexor' },
    { draw: T_.compartment, q: 'this closed pocket of muscles', name: 'Compartment', bank: 'compartment', ans: 'compartment' },
    { draw: T_.abduct, q: 'arm moving out to the side', name: 'Abduction', bank: 'abduction', ans: 'Abduction' }];
  speed(8, K.S[8], next(8), 'Speed round 1', sr1, 11);
  speedBank(8, K.S[8], next(8), sr1, 11);

  // ===== VO09 Part 2: sorting the skeleton [Notebook] =====
  cardF(K.S[9], c(9, 2) - 0.2, 1, { off: 60 });
  K.partTitle(K.S[9], c(9, 2) - 0.3, 2, 'The skeleton', 'an adult has 206 bones: learn to sort them', w(9, 1, 'two hundred'));
  bank(K.S[9], c(9, 2) - 0.3);
  away(c(9, 2) - 0.2, next(9));
  K.page(c(9, 2) - 0.2, c(9, 4) - 0.3, () => {
    const cx = 430, t = c(9, 2), tS = w(9, 2, 'skull'), tV = w(9, 2, 'vertebral column'), tR = w(9, 2, 'ribs'), tA = c(9, 3);
    P(ell(cx, 215, 55, 62), t, { width: 5, fill: IVORY }); P(`M${cx - 30} 270 Q ${cx} 300 ${cx + 30} 270`, t + 0.1, { width: 5 });
    P(`M${cx} 290 L${cx} 650`, t + 0.2, { width: 8 }); for (let k = 0; k < 12; k++) P(`M${cx - 10} ${300 + k * 29} l 20 0`, t + 0.3, { width: 3 });
    P(ell(cx, 430, 115, 110), t + 0.3, { width: 5 }); for (let k = 0; k < 4; k++) P(`M${cx - 105} ${360 + k * 40} Q ${cx} ${385 + k * 40} ${cx + 105} ${360 + k * 40}`, t + 0.4, { width: 3 });
    P(`M${cx - 15} 330 L${cx - 160} 315 M${cx + 15} 330 L${cx + 160} 315`, tA + 0.2, { width: 6 });
    P(`M${cx - 165} 320 L${cx - 195} 540 L${cx - 215} 730 M${cx + 165} 320 L${cx + 195} 540 L${cx + 215} 730`, tA + 0.4, { width: 7 });
    P(`M${cx - 30} 650 C ${cx - 150} 610 ${cx - 175} 700 ${cx - 120} 750 L${cx - 30} 730 M${cx + 30} 650 C ${cx + 150} 610 ${cx + 175} 700 ${cx + 120} 750 L${cx + 30} 730`, tA + 0.3, { width: 6, fill: IVORY });
    P(`M${cx - 30} 650 L${cx + 30} 650 L${cx} 735 Z`, t + 0.4, { width: 5, fill: IVORY });
    P(`M${cx - 80} 755 L${cx - 95} 900 L${cx - 100} 1040 M${cx + 80} 755 L${cx + 95} 900 L${cx + 100} 1040`, tA + 0.5, { width: 8 });
    P(ell(cx, 215, 55, 62), tS, { width: 30, color: YEL, hl: true });
    P(`M${cx} 290 L${cx} 650`, tV, { width: 34, color: YEL, hl: true });
    P(`M${cx - 30} 650 L${cx + 30} 650 L${cx} 735 Z`, tV + 0.3, { width: 18, color: YEL, hl: true });
    P(ell(cx, 430, 115, 110), tR, { width: 26, color: YEL, hl: true });
    K.circle(cx, 318, 200, 40, w(9, 3, 'girdles'), { color: INK, width: 4, hl: false, dash: '10 10' });
    K.circle(cx, 690, 170, 75, w(9, 3, 'girdles') + 0.4, { color: INK, width: 4, hl: false, dash: '10 10' });
    K.txt(X, 120, '[Axial] skeleton', { t: w(9, 2, 'axial skeleton'), size: 72, font: 'k' });
    K.txt(X, 220, 'the central pillar', { t: w(9, 2, 'central pillar'), size: 52, color: SOFT });
    K.txt(X, 300, 'skull · vertebral column · ribs · sternum', { t: tS, size: 50 });
    K.txt(X, 370, '+ hyoid + ear bones', { t: w(9, 2, 'hyoid'), size: 50 });
    K.txt(X + 620, 90, '80', { t: w(9, 2, 'Eighty'), size: 110, font: 'k', pop: true });
    K.txt(X, 520, 'Appendicular skeleton', { t: w(9, 3, 'appendicular skeleton'), size: 72, font: 'k' });
    K.txt(X, 620, 'hangs off it: limbs + girdles', { t: w(9, 3, 'hangs off'), size: 52 });
    K.txt(X + 640, 600, '126', { t: w(9, 3, 'One hundred'), size: 110, font: 'k', pop: true });
    K.txt(X, 820, '206 = 80 + 126', { t: w(9, 3, 'One hundred') + 0.8, size: 90, font: 'k' });
    K.highlight(X, 935, 620, w(9, 3, 'One hundred') + 1.2, 18);
  });
  bank(c(9, 2) - 0.2, c(9, 4) - 0.3, [['axial', w(9, 2, 'axial skeleton')], ['appendicular', w(9, 3, 'appendicular skeleton')]]);
  K.page(c(9, 4) - 0.2, next(9), () => {
    K.heading('Sort by shape', c(9, 4), { x: L });
    K.mnemonic(L, 230, ['Little', 'Sheep', 'Find', 'Interesting', 'Seeds'], ['Little', 'Sheep', 'Find', 'Interesting', 'Seeds'].map(s => w(9, 4, s)), { size: 72, key: 'Long · Short · Flat · Irregular · Sesamoid', keyT: w(9, 4, 'Seeds') + 0.5 });
    const y = 560, xs = i => 230 + i * 245;
    const tL = w(9, 5, 'Long means'), tP = w(9, 5, 'finger bones'), tSh = w(9, 5, 'Short bones'), tF = w(9, 5, 'Flat bones'), tI = w(9, 5, 'Irregular fits'), tSe = c(9, 6);
    bone(xs(0), y, y + 300, 30, 14, tL);
    bone(xs(1), y + 180, y + 280, 16, 9, tP);
    P(`M${xs(2) - 50} ${y + 190} L${xs(2) + 30} ${y + 190} L${xs(2) + 60} ${y + 165} L${xs(2) - 20} ${y + 165} Z M${xs(2) - 50} ${y + 190} L${xs(2) - 50} ${y + 270} L${xs(2) + 30} ${y + 270} L${xs(2) + 30} ${y + 190} M${xs(2) + 30} ${y + 270} L${xs(2) + 60} ${y + 245} L${xs(2) + 60} ${y + 165}`, tSh, { fill: IVORY, width: 5 });
    P(`M${xs(3) - 95} ${y + 270} C ${xs(3) - 90} ${y + 120} ${xs(3) + 90} ${y + 120} ${xs(3) + 95} ${y + 270} L${xs(3) + 75} ${y + 270} C ${xs(3) + 70} ${y + 150} ${xs(3) - 70} ${y + 150} ${xs(3) - 75} ${y + 270} Z`, tF, { fill: IVORY, width: 5 });
    P(`${ell(xs(4), y + 160, 48, 38)} M${xs(4)} ${y + 198} L${xs(4)} ${y + 285} M${xs(4) - 45} ${y + 215} L${xs(4) - 100} ${y + 235} M${xs(4) + 45} ${y + 215} L${xs(4) + 100} ${y + 235} M${xs(4) - 30} ${y + 205} C ${xs(4) - 30} ${y + 250} ${xs(4) + 30} ${y + 250} ${xs(4) + 30} ${y + 205}`, tI, { fill: IVORY, width: 5 });
    P(`M${xs(5) - 28} ${y} L${xs(5) - 28} ${y + 300} M${xs(5) + 28} ${y} L${xs(5) + 28} ${y + 300}`, tSe, { width: 4, color: SOFT });
    P(ell(xs(5), y + 170, 40, 55), tSe + 0.3, { fill: IVORY, width: 6 });
    P(`M${xs(5) + 75} ${y + 70} C ${xs(5) + 95} ${y + 40} ${xs(5) + 120} ${y + 60} ${xs(5) + 105} ${y + 95} C ${xs(5) + 95} ${y + 110} ${xs(5) + 70} ${y + 100} ${xs(5) + 75} ${y + 70} Z`, w(9, 6, 'sesame seed'), { fill: '#EADBB5', width: 3 });
    [['Long', 'femur', tL], ['Long!', 'phalanx', tP], ['Short', 'carpal', tSh], ['Flat', 'skull roof', tF], ['Irregular', 'vertebra', tI], ['Sesamoid', 'patella', tSe]].forEach(([n, e, t], i) => {
      K.txt(xs(i), y + 320, n, { t: t + 0.3, size: 52, font: 'k', align: 'center' }); K.txt(xs(i), y + 390, e, { t: t + 0.6, size: 42, color: SOFT, align: 'center' }); });
    K.txt(xs(1) - 40, y + 60, 'longer than wide', { t: tP + 0.5, size: 36, color: RED });
    K.txt(L, 1000, 'sesamoid = a bone inside a tendon · patella = the biggest', { t: w(9, 6, 'a bone inside'), size: 44 });
  });
  bank(c(9, 4) - 0.2, next(9), ['Long,', 'short,', 'flat,', 'irregular', 'sesamoid.'].map((s, i) => [['long', 'short', 'flat', 'irregular', 'sesamoid'][i], w(9, 4, s)]));

  // ===== VO10 bone markings: bumps and holes [Notebook] =====
  away(K.S[10], next(10));
  K.page(K.S[10], next(10), () => {
    const t0 = K.S[10];
    K.txt(L, 50, '[Rough] for ropes · [Smooth] for joints · [Holes] for cables', { t: w(10, 0, 'Rough for ropes'), size: 58, font: 'k' });
    bone(330, 260, 900, 42, 22, t0 + 0.3);
    P(ell(285, 245, 40, 40), t0 + 0.6, { fill: IVORY, width: 5 });
    P('M370 250 C 400 255 405 295 380 305', t0 + 0.7, { width: 5 }); for (let k = 0; k < 6; k++) P(`M${378 + (k % 2) * 8} ${262 + k * 7} l 3 0`, t0 + 0.8, { width: 4 });
    P('M347 330 C 352 380 350 430 346 480', t0 + 0.8, { width: 8 });
    P(ell(330, 912, 50, 22), t0 + 0.9, { fill: '#DCE8F0', width: 4 });
    P('M380 870 C 420 860 425 895 392 900', t0 + 0.9, { width: 5 });
    P(ell(330, 850, 26, 16), t0 + 1.0, { width: 3, dash: '8 7' });
    P(ell(318, 600, 7, 7), t0 + 1.0, { width: 4, fill: INK, instantFill: true }); P('M250 570 Q 290 585 316 598', t0 + 1.1, { width: 3, color: RED });
    bone(580, 360, 920, 26, 13, t0 + 0.5);
    P('M592 440 C 615 445 618 480 594 488', t0 + 0.9, { width: 6 });
    P('M560 935 L566 975 L575 935', t0 + 1, { width: 5 });
    K.txt(330, 1000, 'humerus', { t: t0 + 1, size: 40, color: SOFT, align: 'center' }); K.txt(640, 1000, 'radius', { t: t0 + 1, size: 40, color: SOFT, align: 'center' });
    const g = [['ROUGH = ropes', 190, c(10, 1)], ['SMOOTH = joints', 520, c(10, 2)], ['HOLES = cables', 760, c(10, 3)]];
    g.forEach(([s, y, t]) => K.txt(X, y, s, { t, size: 54, font: 'k' }));
    [['tubercle · small lump', 265, w(10, 1, 'tubercle'), 395, 280], ['tuberosity · bigger', 330, w(10, 1, 'tuberosity'), 615, 465], ['process · a projection', 395, w(10, 1, 'process'), 580, 960], ['crest · a ridge', 460, w(10, 1, 'crest'), 360, 410],
      ['condyle · "knuckle"', 595, w(10, 2, 'condyle'), 385, 915], ['epicondyle · above it', 660, w(10, 2, 'epicondyle'), 420, 880],
      ['foramen · a hole', 835, w(10, 3, 'foramen'), 328, 600], ['fossa · a "ditch"', 900, w(10, 3, 'fossa'), 360, 850]]
      .forEach(([s, y, t, tx, ty]) => K.label(X + 30, y, s, tx, ty, t, { size: 50 }));
    K.txt(X + 30 + K.measure('tuberosity · bigger', 50) + 30, 334, '(tuber = lump)', { t: w(10, 1, 'Tuber is'), size: 40, color: SOFT });
    const tu = w(10, 4, 'radial tuberosity');
    K.circle(605, 465, 45, 40, tu);
    P('M560 300 C 585 360 600 400 602 452', w(10, 4, 'biceps pulls'), { width: 10, color: '#A8443C' });
    K.txt(X, 990, 'biceps pulls → rough → radial tuberosity', { t: w(10, 4, 'Rough means'), size: 46, out: c(10, 5) });
    P('M440 700 C 420 800 415 880 430 1000', w(10, 5, 'ulnar nerve'), { width: 6, color: '#C9952A', dash: '14 8' });
    P('M455 820 l 20 10 l -20 10 l 20 10 l -20 10', w(10, 5, 'tingle'), { width: 4, color: RED });
    K.txt(X, 990, 'funny bone = ulnar nerve behind the medial epicondyle', { t: w(10, 5, 'funny bone'), size: 44 });
  });
  bank(K.S[10], next(10), [['tubercle', w(10, 1, 'tubercle')], ['tuberosity', w(10, 1, 'tuberosity')], ['process', w(10, 1, 'process')], ['crest', w(10, 1, 'crest')],
    ['condyle', w(10, 2, 'condyle')], ['epicondyle', w(10, 2, 'epicondyle')], ['foramen', w(10, 3, 'foramen')], ['fossa', w(10, 3, 'fossa')]]);

  // ===== VO11 inside a long bone [Cinema 3D B1/B2 → damage card → rhyme] =====
  const a11a = F3(K.S[11] - 0.1, c(11, 2) - 0.3, 3, 4, 12);
  const a11b = F3(c(11, 2) - 0.3, c(11, 3) - 0.3, 3, 12, 17.5);
  const a11c = F3(c(11, 3) - 0.3, c(11, 4) - 0.3, 3, 17.5, 24.5);
  K.cine(K.S[11], c(11, 4) - 0.4, () => {
    K.txt(120, 40, 'Part 2 · inside a long bone', { t: K.S[11] + 0.1, size: 46, color: YEL, silent: true, out: c(11, 2) - 0.3 });
    K.txt(120, 960, "Let's open a [long bone]", { t: K.S[11] + 0.4, size: 72, font: 'k', out: c(11, 2) - 0.3 });
    const o1 = c(11, 2) - 0.3;
    lab(120, 150, 'epiphysis (end)', 1380, 120, w(11, 1, 'epiphyses'), { size: 60, font: 'k', out: o1 });
    lab(120, 300, 'metaphysis (flared)', 1360, 250, w(11, 1, 'metaphysis'), { size: 60, font: 'k', out: o1 });
    lab(120, 500, 'diaphysis (shaft)', 1340, 541, w(11, 1, 'diaphysis'), { size: 60, font: 'k', out: o1 });
    const t2 = Math.max(a11b(14), c(11, 2)), o2 = c(11, 3) - 0.3;
    lab(120, 840, 'compact bone · thick wall', 1133, 945, Math.max(t2, w(11, 2, 'compact bone')), { size: 56, out: o2 });
    lab(120, 150, 'spongy bone · struts', 1335, 305, Math.max(t2, w(11, 2, 'spongy bone')), { size: 56, out: o2 });
    lab(120, 640, 'medullary cavity · yellow marrow', 1280, 850, Math.max(t2, w(11, 2, 'medullary cavity')), { size: 56, out: o2 });
    lab(120, 400, 'red marrow (in spongy bone)', 1170, 500, Math.max(t2, w(11, 2, 'red, blood-forming')), { size: 56, out: o2 });
    const t3 = Math.max(a11c(19.2), w(11, 3, 'In a child'));
    K.txt(120, 120, 'CHILD', { t: t3, size: 70, font: 'k', color: YEL, out: Math.max(a11c(22.3), w(11, 3, 'epiphyseal line')) });
    lab(120, 260, 'epiphyseal plate (hyaline)', 1368, 172, Math.max(t3, w(11, 3, 'epiphyseal plate')), { size: 58 });
    K.txt(120, 360, '= growth in length', { t: w(11, 3, 'growth in length'), size: 54 });
    K.txt(120, 120, 'ADULT', { t: Math.max(a11c(22.3), w(11, 3, 'epiphyseal line')), size: 70, font: 'k', color: YEL });
    K.txt(120, 470, '→ epiphyseal line (late teens–early 20s)', { t: w(11, 3, 'epiphyseal line'), size: 52 });
  });
  bank(K.S[11], c(11, 4) - 0.4, [['diaphysis', w(11, 1, 'diaphysis')], ['epiphysis', w(11, 1, 'epiphyses')], ['metaphysis', w(11, 1, 'metaphysis')],
    ['compact bone', w(11, 2, 'compact bone')], ['spongy bone', w(11, 2, 'spongy bone')], ['medullary cavity', w(11, 2, 'medullary cavity')], ['epiphyseal plate', w(11, 3, 'epiphyseal plate')]]);
  away(c(11, 4) - 0.2, c(11, 5) - 0.2);
  K.page(c(11, 4) - 0.3, c(11, 5) - 0.4, () => {
    const t = c(11, 4);
    damage(L, 120, t, [['break through the growth plate', t + 0.4], ['in a child →', w(11, 4, 'in a child')], ['the bone may grow [short or crooked]', w(11, 4, 'short or crooked')]]);
    bone(1150, 260, 900, 40, 20, t + 0.3); P('M1105 820 L1195 820', t + 0.6, { width: 14, color: BLUE }); P('M1100 800 L1125 830 L1150 805 L1175 835 L1200 810', t + 0.8, { width: 5, color: RED });
    bone(1450, 260, 780, 40, 20, w(11, 4, 'short or crooked'), { rot: 8 });
  });
  bank(c(11, 4) - 0.3, c(11, 5) - 0.4);
  const a11d = F3(c(11, 5) - 0.3, c(11, 6) - 0.3, 4, 1.5, 10.5);
  const a11e = F3(c(11, 6) - 0.3, c(11, 7) - 0.3, 4, 11, 20.5);
  K.cine(c(11, 5) - 0.3, c(11, 7) - 0.4, () => {
    const o5 = c(11, 6) - 0.3;
    lab(120, 120, 'periosteum', 1218, 355, w(11, 5, 'periosteum'), { size: 76, font: 'k', out: o5 });
    K.txt(120, 230, 'peri = around · osteon = bone', { t: w(11, 5, 'Peri, around'), size: 52, color: YEL, out: o5 });
    lab(120, 400, 'outer: fibrous', 1060, 430, Math.max(a11d(7), w(11, 5, 'fibrous outer')), { size: 56, out: o5 });
    lab(120, 560, 'inner: makes bone', 997, 619, Math.max(a11d(7), w(11, 5, 'inner layer')), { size: 56, out: o5 });
    K.txt(120, 720, 'covers all EXCEPT the joint surfaces', { t: w(11, 5, 'except the joint'), size: 52, out: o5 });
    K.txt(120, 800, 'full of nerves → shin kicks hurt', { t: w(11, 5, 'full of nerves'), size: 52, out: o5 });
    lab(120, 300, 'nutrient artery → nutrient foramen', 1210, 655, Math.max(a11e(15.5), w(11, 6, 'nutrient artery')), { size: 54 });
    K.txt(120, 400, 'feeds marrow + inner wall', { t: w(11, 6, 'feed the marrow'), size: 52 });
    lab(120, 860, 'periosteal arteries → outer wall', 782, 925, Math.max(a11e(18.5), w(11, 6, 'Periosteal arteries')), { size: 52 });
    K.txt(120, 120, 'Blood supply', { t: c(11, 6), size: 76, font: 'k' });
  });
  bank(c(11, 5) - 0.3, c(11, 7) - 0.4, [['periosteum', w(11, 5, 'periosteum')], ['nutrient artery', w(11, 6, 'nutrient artery')]]);
  away(c(11, 7) - 0.3, next(11));
  K.page(c(11, 7) - 0.3, next(11), () => {
    const t = c(11, 7);
    K.heading('Which way does the canal point?', t, { x: L, size: 62 });
    bone(300, 260, 500, 26, 13, t + 0.2); P(ell(300, 545, 26, 26), t + 0.3, { width: 4 }); bone(300, 600, 880, 22, 11, t + 0.4);
    K.arrow(350, 300, 350, 470, w(11, 7, 'elbow I go'), { bend: 0, color: RED }); K.arrow(350, 840, 350, 630, w(11, 7, 'elbow I go') + 0.3, { bend: 0, color: RED, sfx: false });
    K.txt(300, 920, 'arm: toward the elbow', { t: w(11, 7, 'elbow I go'), size: 42, align: 'center' });
    bone(700, 260, 500, 30, 15, t + 0.5); P(ell(700, 545, 28, 28), t + 0.6, { width: 4 }); bone(700, 600, 880, 26, 13, t + 0.7);
    K.arrow(755, 470, 755, 300, w(11, 7, 'knee I flee'), { bend: 0, color: RED }); K.arrow(755, 630, 755, 840, w(11, 7, 'knee I flee') + 0.3, { bend: 0, color: RED, sfx: false });
    K.txt(700, 920, 'leg: away from the knee', { t: w(11, 7, 'knee I flee'), size: 42, align: 'center' });
    stk(950, 330, 640, 280, w(11, 7, 'To the elbow'), 'To the elbow I go,\nfrom the knee I flee', { size: 60, gap: 90, ding: true });
  });
  bank(c(11, 7) - 0.3, next(11));

  // ===== VO12 exam trap 2 [Notebook] =====
  away(K.S[12], next(12));
  K.trap({ t0: K.S[12], t1: next(12), w: 800, wrong: ['"Clavicle, scapula and', 'hip bone are axial"'], wrongT: w(12, 0, 'The clavicle'), rightT: c(12, 1),
    right: ['Girdles →', 'APPENDICULAR'], why: [['they hang the limbs on the axis', w(12, 1, 'they hang')], ["sacrum: axial · hip bone beside it: not", w(12, 1, 'The sacrum')]] });
  K.page(K.S[12], next(12), () => { const t = w(12, 0, 'The clavicle'), cx = 420;
    P(`M${cx - 200} 260 C ${cx - 120} 230 ${cx - 60} 280 ${cx - 20} 250 M${cx + 200} 260 C ${cx + 120} 230 ${cx + 60} 280 ${cx + 20} 250`, t, { width: 8 });
    P(`M${cx - 230} 280 L${cx - 120} 300 L${cx - 200} 470 Z M${cx + 230} 280 L${cx + 120} 300 L${cx + 200} 470 Z`, t + 0.4, { width: 5, fill: IVORY });
    K.txt(cx, 500, 'clavicle + scapula', { t: t + 0.6, size: 42, color: SOFT, align: 'center' });
    P(`M${cx - 45} 640 L${cx + 45} 640 L${cx} 800 Z`, w(12, 1, 'The sacrum'), { width: 5, fill: YEL, instantFill: true });
    P(`M${cx - 50} 650 C ${cx - 230} 590 ${cx - 260} 760 ${cx - 150} 840 L${cx - 60} 800 Z M${cx + 50} 650 C ${cx + 230} 590 ${cx + 260} 760 ${cx + 150} 840 L${cx + 60} 800 Z`, t + 0.8, { width: 5, fill: IVORY });
    K.txt(cx, 870, 'sacrum = axial', { t: w(12, 1, 'The sacrum') + 0.3, size: 46, align: 'center' });
    K.txt(cx, 935, 'hip bones = appendicular', { t: w(12, 1, 'The hip bone') , size: 46, align: 'center' });
  });
  bank(K.S[12], next(12));

  // ===== VO13 checkpoint 2 [Notebook] =====
  away(K.S[13], next(13));
  K.mcq({ v: 13, t0: K.S[13], t1: next(13), w: 820, title: 'Checkpoint 2', q: ['Age 12: lower femur broken', 'through the epiphyseal plate.', 'Main long-term worry?'], qT: c(13, 1), qSize: 48,
    opts: [['A', 'loss of the periosteum'], ['B', 'may not grow normally in length'], ['C', 'red marrow stops making blood'], ['D', 'the nutrient artery is cut']],
    optT: ['A,', 'B,', 'C,', 'D,'].map(s => w(13, 1, s)), answer: 1,
    why: [['the plate = growth in length → short or angled leg', w(13, 3, 'The plate')], ['nutrient artery enters the shaft, far from it', w(13, 3, 'The nutrient')]] });
  K.page(K.S[13], next(13), () => { const t = c(13, 1);
    bone(380, 220, 760, 50, 26, t); P('M325 690 L435 690', t + 0.4, { width: 16, color: BLUE }); K.txt(470, 670, 'growth plate', { t: t + 0.6, size: 40, color: SOFT });
    P('M320 670 L345 700 L370 672 L395 704 L420 676 L445 700', t + 0.9, { width: 5, color: RED });
    const tr = K.pause(13).t1 + 0.5;
    P('M250 840 L250 1040 M330 840 L330 1040', tr, { width: 8 }); P('M500 840 L500 1040 M580 840 L585 990', tr + 0.4, { width: 8 });
    K.txt(290, 1030, 'normal', { t: tr, size: 36, color: SOFT, align: 'center' }); K.txt(560, 1030, 'shorter', { t: tr + 0.4, size: 36, color: RED, align: 'center' });
  });
  bank(K.S[13], next(13));

  // ===== VO14 speed round 2 [Notebook] =====
  away(K.S[14], next(14));
  const sr2 = [{ pol: ['3d:03', 20.5, '72%'], mark: (px, t) => { const [x, y] = px(1345, 541); K.circle(x, y, 24, 60, t); }, q: 'the shaft of this bone', name: 'Diaphysis', bank: 'diaphysis', ans: 'Diaphysis' },
    { pol: ['3d:03', 20.5, '72%'], mark: (px, t) => { const [x, y] = px(1368, 171); K.circle(x, y, 50, 22, t); }, q: "the thin cartilage line, child's femur", name: 'Epiphyseal\nplate', bank: 'epiphyseal plate', ans: 'Epiphyseal plate' },
    { pol: ['3d:04', 20, '62%'], mark: (px, t) => { const [x, y] = px(1201, 637); K.circle(x, y, 30, 26, t); }, q: 'this hole, with an artery going in', name: 'Nutrient\nforamen', bank: 'nutrient foramen', ans: 'Nutrient foramen' },
    { draw: T_.patella, q: "the kneecap's type of bone", name: 'Sesamoid', bank: 'sesamoid', ans: 'Sesamoid' },
    { pol: ['3d:05', 13.5, '62%'], mark: (px, t) => { const [x, y] = px(1294, 964); K.circle(x, y, 60, 18, t); }, q: 'this tough sheet over the muscles', name: 'Deep fascia', bank: 'deep fascia', ans: 'Deep fascia' }];
  speed(14, K.S[14], next(14), 'Speed round 2', sr2, 11);
  speedBank(14, K.S[14], next(14), sr2, 11);

  // ===== VO15 Part 3: three kinds of joint [Notebook] =====
  cardF(K.S[15], c(15, 2) - 0.2, 2);
  K.partTitle(K.S[15], c(15, 2) - 0.3, 3, 'Joints', 'type → how far it moves, how it gets injured', w(15, 1, 'how far'));
  bank(K.S[15], c(15, 2) - 0.3);
  away(c(15, 2) - 0.2, next(15));
  K.page(c(15, 2) - 0.2, c(15, 4) - 0.3, () => {
    K.txt(L, 70, 'held together by…', { t: c(15, 2), size: 46, color: SOFT });
    [['Fibrous', 'Fibrous,'], ['Cartilaginous', 'cartilaginous,'], ['Synovial', 'synovial']].forEach(([s, cue], i) => K.txt(L + i * 480, 130, s, { t: w(15, 2, cue), size: 70, font: 'k', color: i ? SOFT : INK }));
    K.underline(L, 225, 300, w(15, 3, 'Fibrous joints'));
    K.txt(L + 960, 225, '(fluid-filled cavity · next)', { t: w(15, 2, 'fluid-filled'), size: 40, color: SOFT });
    const t1 = w(15, 3, 'Sutures'), t2 = w(15, 3, 'syndesmosis'), t3 = w(15, 3, 'gomphosis');
    P('M180 620 C 200 380 560 380 580 620', t1, { width: 6, fill: IVORY }); P('M380 410 l 15 25 l -25 20 l 25 25 l -25 25 l 25 25 l -20 25 l 15 25 l -10 30', t1 + 0.5, { width: 5 });
    bone(740, 330, 640, 20, 10, t2); bone(900, 330, 640, 20, 10, t2 + 0.2); for (let k = 0; k < 9; k++) P(`M752 ${360 + k * 30} L888 ${385 + k * 30}`, t2 + 0.5, { width: 2, color: SOFT });
    T_.tooth(1180, 330, t3); P('M1450 400 l 60 0 M1480 400 l 0 120 M1465 430 l 30 0 M1465 460 l 30 0 M1465 490 l 30 0', w(15, 3, 'Gomphos'), { width: 4 });
    [['suture · skull', 380, t1], ['syndesmosis · radius–ulna', 820, t2], ['gomphosis · tooth', 1325, t3]].forEach(([s, x, t]) => K.txt(x, 680, s, { t: t + 0.4, size: 46, align: 'center' }));
    K.txt(1325, 740, 'gomphos = bolt', { t: w(15, 3, 'Gomphos'), size: 40, color: SOFT, align: 'center' });
    K.txt(L, 800, 'barely move', { t: w(15, 3, 'barely move'), size: 44, color: SOFT });
    K.mnemonic(L, 880, ['Stitch', 'Strap', 'Socket'], ['Stitch', 'Strap', 'Socket'].map(s => w(15, 3, s)), { size: 80 });
  });
  bank(c(15, 2) - 0.2, c(15, 4) - 0.3, [['synovial joint', w(15, 2, 'synovial')], ['suture', w(15, 3, 'Sutures')], ['syndesmosis', w(15, 3, 'syndesmosis')], ['gomphosis', w(15, 3, 'gomphosis')]]);
  K.page(c(15, 4) - 0.2, next(15), () => {
    const t = c(15, 4), tP = w(15, 4, 'Primary'), tS = w(15, 4, 'Secondary');
    K.heading('Cartilaginous: two kinds', t, { x: L });
    P('M230 300 C 230 220 470 220 470 300 L470 420 L230 420 Z', tP, { fill: IVORY, width: 5 }); P('M230 432 L470 432', tP + 0.3, { width: 18, color: BLUE }); P('M260 444 L440 444 L440 640 L260 640 Z', tP + 0.4, { fill: IVORY, width: 5 });
    K.txt(350, 670, 'PRIMARY', { t: tP, size: 54, font: 'k', align: 'center' }); K.txt(350, 735, 'hyaline · growth plate', { t: w(15, 4, 'hyaline'), size: 44, align: 'center' }); K.txt(350, 790, 'mostly temporary', { t: w(15, 4, 'mostly temporary'), size: 40, color: SOFT, align: 'center' });
    T_.symphysis(640, 300, w(15, 4, 'pubic symphysis')); K.txt(785, 560, 'pubic symphysis', { t: w(15, 4, 'pubic symphysis') + 0.3, size: 40, color: SOFT, align: 'center' });
    P('M1020 330 L1180 330 L1180 400 L1020 400 Z M1020 470 L1180 470 L1180 540 L1020 540 Z', w(15, 4, 'intervertebral'), { fill: IVORY, width: 5 }); P('M1025 410 L1175 410 L1175 460 L1025 460 Z', w(15, 4, 'intervertebral') + 0.3, { fill: BLUE, instantFill: true, width: 3 });
    K.txt(1100, 560, 'disc', { t: w(15, 4, 'intervertebral') + 0.3, size: 40, color: SOFT, align: 'center' });
    K.txt(940, 670, 'SECONDARY', { t: tS, size: 54, font: 'k', align: 'center' }); K.txt(940, 735, 'fibrocartilage · midline', { t: w(15, 4, 'fibrocartilage'), size: 44, align: 'center' }); K.txt(940, 790, '= symphyses', { t: w(15, 4, 'symphyses'), size: 44, align: 'center' });
    stk(L + 60, 860, 1100, 150, c(15, 5), 'Primary = Plate  ·  Secondary = Symphysis', { size: 58, ding: true });
  });
  bank(c(15, 4) - 0.2, next(15), [['1° cartilaginous', w(15, 4, 'Primary')], ['symphysis', w(15, 4, 'symphyses')]]);

  // ===== VO16 synovial joints: the six types [Notebook → Cinema Flow 02 → mnemonic → Cinema 3D A → tip] =====
  away(K.S[16], c(16, 1) - 0.2);
  K.page(K.S[16], c(16, 1) - 0.3, () => {
    const t = c(16, 0), cx = 470;
    K.heading('A synovial joint', t, { x: L });
    P(`M${cx - 110} 200 L${cx - 110} 440 C ${cx - 110} 520 ${cx + 110} 520 ${cx + 110} 440 L${cx + 110} 200`, t + 0.2, { fill: IVORY, width: 6 });
    P(`M${cx - 112} 450 C ${cx - 100} 535 ${cx + 100} 535 ${cx + 112} 450`, w(16, 0, 'articular cartilage'), { width: 16, color: '#9CC3D8' });
    P(`M${cx - 130} 900 L${cx - 130} 620 C ${cx - 120} 560 ${cx + 120} 560 ${cx + 130} 620 L${cx + 130} 900`, t + 0.4, { fill: IVORY, width: 6 });
    P(`M${cx - 125} 610 C ${cx - 110} 560 ${cx + 110} 560 ${cx + 125} 610`, w(16, 0, 'articular cartilage') + 0.2, { width: 16, color: '#9CC3D8' });
    for (let k = 0; k < 6; k++) P(ell(cx - 75 + k * 30, 553 + (k % 2) * 8, 5, 5), w(16, 0, 'synovial fluid') + k * 0.05, { width: 3, color: '#5B8FB5' });
    P(`M${cx - 135} 400 C ${cx - 230} 470 ${cx - 230} 620 ${cx - 150} 700 M${cx + 135} 400 C ${cx + 230} 470 ${cx + 230} 620 ${cx + 150} 700`, w(16, 0, 'capsule'), { width: 8 });
    P(`M${cx - 125} 420 C ${cx - 205} 480 ${cx - 205} 610 ${cx - 140} 680 M${cx + 125} 420 C ${cx + 205} 480 ${cx + 205} 610 ${cx + 140} 680`, w(16, 0, 'synovial membrane'), { width: 5, color: RED, dash: '10 8' });
    [['articular cartilage', 260, w(16, 0, 'articular cartilage'), cx + 90, 505], ['cavity + synovial fluid', 400, w(16, 0, 'synovial fluid'), cx + 40, 555],
      ['fibrous capsule', 540, w(16, 0, 'capsule'), cx + 225, 560], ['synovial membrane (lining)', 680, w(16, 0, 'synovial membrane'), cx + 175, 640]]
      .forEach(([s, y, tt, tx, ty]) => K.label(900, y, s, tx, ty, tt, { size: 56 }));
    K.txt(900, 860, 'synovial joints really move', { t: c(16, 0) + 0.3, size: 50, color: SOFT });
  });
  bank(K.S[16], c(16, 1) - 0.3, [['articular cartilage', w(16, 0, 'articular cartilage')], ['synovial membrane', w(16, 0, 'synovial membrane')]]);
  FL(c(16, 1) - 0.2, c(16, 2) - 0.2, 2, { speed: 0.6 });   // hinge swings on 'door hinge', the ball is in shot by 'ball in a cup'
  K.cine(c(16, 1) - 0.2, c(16, 2) - 0.3, () => {
    K.cineTitle(c(16, 1), 'Six types of [synovial joint]', { part: 'Part 3 · synovial joints', y: 160, size: 80 });
    K.txt(120, 320, 'analogy', { t: w(16, 1, 'This is an analogy'), size: 52, color: YEL });
    K.txt(120, 400, 'door hinge: one way', { t: w(16, 1, 'door hinge'), size: 58 });
    K.txt(120, 480, 'ball in a cup: any way', { t: w(16, 1, 'ball in a cup'), size: 58 });
    K.txt(120, 900, 'surface shape → number of axes', { t: w(16, 1, 'The shape'), size: 64, font: 'k' });
  });
  bank(c(16, 1) - 0.2, c(16, 2) - 0.3);
  cardF(c(16, 2) - 0.2, c(16, 3) - 0.3, 2, { off: 100 });
  K.page(c(16, 2) - 0.2, c(16, 3) - 0.4, () => {
    K.heading('In order of axes', c(16, 2));
    const words = ['Please', 'Help', 'People', 'Carry', 'Shopping', 'Bags'];
    K.mnemonic(X, 260, words, words.map(s => w(16, 2, s)), { size: 76, wrap: 1600 });
    ['0', '1', '1', '2', '2', '3'].forEach((n, i) => K.txt(X + 30 + i * 130, 560, n, { t: w(16, 2, ['Zero', 'one,', 'one, two', 'two,', 'two, three', 'three'][i]), size: 100, font: 'k', align: 'center' }));
    ['plane', 'hinge', 'pivot', 'condyl.', 'saddle', 'ball'].forEach((s, i) => K.txt(X + 30 + i * 130, 690, s, { t: w(16, 2, 'Zero') + 0.2 * i, size: 40, color: SOFT, align: 'center' }));
    K.txt(X, 820, 'axes', { t: w(16, 2, 'Zero'), size: 54, color: SOFT });
  });
  bank(c(16, 2) - 0.2, c(16, 3) - 0.4);
  const J = [[3, 1, 0.6, 7, 'Plane', '0 axes · glides', 'acromioclavicular joint', 'articular cartilage', 1420, 705, 3],
    [4, 1, 7.5, 14, 'Hinge', '1 axis · bend / straighten', 'elbow · finger joints', 'the axis', 1010, 698, 10],
    [5, 1, 14.5, 21, 'Pivot', '1 axis · rotation', 'atlas turning around the dens', 'dens', 1229, 236, 16.5],
    [6, 2, 0.5, 8, 'Condyloid', '2 axes · oval in an oval', 'wrist · knuckles', 'oval surfaces', 1320, 695, 3.5],
    [7, 2, 8.3, 15, 'Saddle', '2 axes · two saddles crossed', 'base of the thumb', 'saddle surfaces', 1280, 665, 11],
    [8, 2, 15.5, 23, 'Ball and socket', '3 axes', 'shoulder · hip', 'ball in a deep cup', 1250, 600, 19]];
  const jT = [];
  J.forEach(([l, n, from, to], i) => { const t0 = c(16, l) - 0.3, t1 = c(16, l + 1) - 0.3; jT.push([t0, t1, F3(t0, t1, n, from, to)]); });
  K.cine(c(16, 3) - 0.3, c(16, 9) - 0.4, () => {
    K.txt(120, 50, 'Synovial joints · 6 types', { t: c(16, 3), size: 46, color: YEL, silent: true });
    ['P', 'H', 'P', 'C', 'S', 'B'].forEach((s, i) => K.txt(150 + i * 100, 820, s, { t: c(16, 3) + i * 0.1, size: 60, font: 'k', align: 'center', silent: true }));
    ['0', '1', '1', '2', '2', '3'].forEach((s, i) => K.txt(150 + i * 100, 910, s, { t: c(16, 3) + i * 0.1, size: 60, font: 'k', align: 'center', silent: true }));
    K.txt(720, 925, 'axes', { t: c(16, 3) + 0.6, size: 46, silent: true });
    J.forEach(([l, n, from, to, name, axes, ex, lb, tx, ty, sec], i) => { const [t0, t1, at] = jT[i], out = i < 5 ? t1 : c(16, 9) - 0.4;
      K.txt(120, 130, name, { t: c(16, l), size: 100, font: 'k', out });
      K.txt(120, 270, axes, { t: w(16, l, ['No real', 'One axis', 'One axis', 'Two axes', 'Two axes', 'Three axes'][i]), size: 62, out, color: YEL });
      K.txt(120, 360, ex, { t: w(16, l, ['acromioclavicular', 'elbow', 'atlas', 'wrist', 'base', 'shoulder'][i]), size: 54, out });
      lab(120, 520, lb, tx, ty, Math.max(at(sec), c(16, l) + 0.8), { out });
      K.circle(150 + i * 100, 880, 46, 82, c(16, l), { color: WH, width: 6, hl: false, out });
      K.txt(150 + i * 100, 650, ['0', '1', '1', '2', '2', '3'][i], { t: c(16, l) + 0.2, size: 130, font: 'k', align: 'center', pop: true, out }); });
    const tx = Math.max(jT[3][2](6.3), w(16, 6, 'Two axes'));
    K.cross(1229, 90, tx, { out: jT[3][1] }); K.txt(1290, 60, 'no spin', { t: tx + 0.1, size: 54, color: RED, out: jT[3][1] });
  });
  bank(c(16, 3) - 0.3, c(16, 9) - 0.4, [['plane', c(16, 3)], ['hinge', c(16, 4)], ['pivot', c(16, 5)], ['condyloid', c(16, 6)], ['saddle', c(16, 7)], ['ball & socket', c(16, 8)]]);
  K.tipPage(c(16, 9), next(16), { title: 'IN YOUR EXAM', h: 560, lines: [
    ['write 3 things:', c(16, 9) + 0.3], ['type · axes · one example', w(16, 9, 'the type')], ['e.g. saddle · 2 axes ·', w(16, 9, 'one example'), { color: SOFT }], ['base of the thumb', w(16, 9, 'one example') + 0.4, { color: SOFT }]] });

  // ===== VO17 stability vs mobility, Hilton's law [Notebook → tip → Notebook] =====
  away(K.S[17], c(17, 4) - 0.2);
  K.page(K.S[17], c(17, 4) - 0.3, () => {
    const t = c(17, 0);
    P('M180 230 L720 330', t + 0.3, { width: 8 }); P('M450 285 L400 360 L500 360 Z', t, { width: 6, fill: IVORY });
    K.txt(160, 130, 'mobility ↑', { t: w(17, 0, 'moves'), size: 60, font: 'k' });
    K.txt(560, 360, 'stability ↓', { t: w(17, 0, 'less stable'), size: 60, font: 'k', color: RED });
    K.txt(900, 130, 'what holds a joint:', { t: c(17, 1), size: 50, color: SOFT });
    [['bone shape', 'bone shape'], ['ligaments', 'ligaments'], ['muscles', 'muscles']].forEach(([s, cue], i) => K.txt([880, 1150, 1400][i], 210, s, { t: w(17, 1, cue), size: 48, font: 'k' }));
    K.compare(L, 440, { title: 'Shoulder', t: w(17, 2, 'Shoulder'), items: [['shallow socket', w(17, 2, 'shallow')], ['moves the most', w(17, 2, 'moves the most')], ['most dislocated · usually forwards', w(17, 2, 'dislocates')]] },
      { title: 'Hip', t: w(17, 2, 'hip'), items: [['deep socket', w(17, 3, 'deep socket')], ['very strong ligaments', w(17, 3, 'strong ligaments')], ['high-energy: car crash', w(17, 3, 'car crash')]] }, { w: 700, size: 50 });
    const tg = w(17, 2, 'golf ball');
    P('M340 940 L340 1040 M300 940 L380 940', tg, { width: 7 }); P(ell(340, 900, 38, 38), tg + 0.3, { width: 5, fill: '#FFFFFF' });
    K.txt(420, 880, 'golf ball on a tee', { t: tg, size: 44 }); K.txt(420, 940, '(analogy)', { t: tg + 0.3, size: 40, color: SOFT });
    const th = w(17, 3, 'deep socket');
    P('M1000 880 C 1000 1060 1200 1060 1200 880', th, { width: 9 }); P(ell(1100, 935, 62, 62), th + 0.3, { width: 5, fill: IVORY });
    K.txt(1260, 920, 'deep cup', { t: th, size: 44 });
  });
  bank(K.S[17], c(17, 4) - 0.3);
  K.tipPage(c(17, 4), c(17, 5) - 0.2, { title: 'IN YOUR EXAM', h: 420, lines: [['stability and mobility', c(17, 4) + 0.3], ['are [inversely] related', w(17, 4, 'inversely')]] });
  away(c(17, 5) - 0.2, next(17));
  K.page(c(17, 5) - 0.2, next(17), () => {
    const t = c(17, 5);
    K.heading("Hilton's law", t, { x: L });
    bone(400, 250, 520, 34, 17, t + 0.3); bone(400, 600, 920, 34, 17, t + 0.4); P(ell(400, 560, 95, 70), t + 0.5, { width: 4, dash: '10 8' });
    P('M510 330 C 560 450 560 650 500 800', t + 0.6, { width: 22, color: '#E9A391' }); P('M660 640 C 672 700 672 760 655 820', t + 0.7, { width: 6, color: SOFT });
    const tn = w(17, 5, 'The nerve');
    P('M760 230 C 700 300 650 360 620 420', tn, { width: 7, color: '#C9952A', dur: 0.6 });
    P('M620 420 C 560 470 510 520 480 550', w(17, 5, 'to a joint'), { width: 5, color: '#C9952A' });
    P('M620 420 C 590 430 560 440 540 450', w(17, 5, 'the muscles'), { width: 5, color: '#C9952A' });
    P('M620 420 C 660 520 670 620 665 700', w(17, 5, 'the skin'), { width: 5, color: '#C9952A' });
    [['one nerve → the joint', 280, w(17, 5, 'to a joint')], ['+ the muscles that move it', 360, w(17, 5, 'the muscles')], ['+ the skin over their attachments', 440, w(17, 5, 'the skin')]].forEach(([s, y, tt]) => K.txt(850, y, s, { t: tt, size: 54 }));
    K.chain(850, 600, [{ label: 'joint damaged', t: w(17, 6, 'A damaged joint') }, { label: 'pain along that nerve', t: w(17, 6, 'pain along') },
      { label: 'same nerve tightens the muscles', t: w(17, 6, 'tightens') }], { dir: 'v', step: 110, size: 50 });
    K.txt(850, 940, '= a built-in [splint]', { t: w(17, 6, 'built-in splint'), size: 62, font: 'k' });
  });
  bank(c(17, 5) - 0.2, next(17), [["Hilton's law", w(17, 5, "Hilton's law")]]);

  // ===== VO18 viva: the knee that isn't the problem [Case file] =====
  K.casePage(K.S[18] - 0.1, next(18), () => {
    const t0 = K.S[18], p = K.pause(18);
    K.txt(120, 60, 'VIVA', { t: t0, size: 64, font: 'k', color: RED });
    K.txt(320, 76, 'answer out loud before I do', { t: t0 + 0.5, size: 46, color: SOFT });
    K.caseCard(120, 170, 760, 400, { title: 'Child, 7 years', t: c(18, 1), lines: [['limping', w(18, 1, 'limps')], ['knee pain', w(18, 1, 'knee pain')], ['knee: normal', w(18, 1, 'knee is normal'), { color: RED }]] });
    K.box(980, 170, 820, 210, w(18, 1, 'Using') - 0.2, { fill: '#FFFDF7' });
    K.txt(1010, 195, "Hilton's law: what else", { t: w(18, 1, 'Using'), size: 58, font: 'k' });
    K.txt(1010, 280, 'do you examine, and why?', { t: w(18, 1, 'what else'), size: 58, font: 'k', silent: true });
    if (p) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(1700, 400, n, { t: p.t0 + i, size: 160, font: 'k', pop: true, out: p.t0 + i + 0.85, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    const lx = 250, tl = c(18, 5);
    P('M180 640 C 200 760 230 860 250 1040 M330 640 C 330 760 320 860 330 1040', c(18, 3), { width: 6 });
    P(ell(255, 690, 34, 30), c(18, 3) + 0.3, { width: 5, fill: IVORY }); P(ell(285, 880, 34, 28), c(18, 3) + 0.4, { width: 5, fill: IVORY });
    P(`M${lx - 60} 590 C ${lx - 10} 620 ${lx} 650 ${lx} 668 M${lx - 60} 590 C ${lx - 40} 700 ${lx + 10} 800 ${lx + 25} 860`, tl, { width: 6, color: '#C9952A' });
    K.txt(380, 650, 'obturator + femoral nn.', { t: tl, size: 38, color: SOFT });
    K.arrow(330, 700, 340, 860, w(18, 6, 'felt in the knee'), { color: RED, bend: -0.3 });
    K.txt(380, 760, 'felt here', { t: w(18, 6, 'felt in the knee') + 0.3, size: 42, color: RED });
    K.txt(700, 610, 'marking points', { t: c(18, 3), size: 46, color: SOFT });
    [['nerve to a joint also supplies its movers + skin', c(18, 4)], ['obturator + femoral nerves: hip AND knee', c(18, 5)], ['knee pain in a child → examine the HIP', c(18, 6)]]
      .forEach(([s, t], i) => { K.tick(720, 740 + i * 110, t); K.txt(790, 700 + i * 110, s, { t: t + 0.1, size: 52 }); });
  });

  // ===== VO19 exam trap 3 [Notebook] =====
  away(K.S[19], next(19));
  K.trap({ t0: K.S[19], t1: next(19), w: 800, wrong: ['"Pubic symphysis = fibrous"', '"Disc joint = synovial"'], wrongT: w(19, 0, 'The pubic'), rightT: c(19, 1),
    right: ['both = SYMPHYSES', 'secondary cartilaginous'], why: [['fibrocartilage · midline · strong', w(19, 1, 'Fibrocartilage')], ['sym = together · physis = growth', w(19, 1, 'Sym,')]] });
  K.page(K.S[19], next(19), () => { T_.symphysis(270, 250, w(19, 0, 'The pubic')); K.txt(415, 560, 'pubic symphysis', { t: w(19, 0, 'The pubic') + 0.4, size: 42, color: SOFT, align: 'center' });
    const t = w(19, 0, 'vertebral bodies');
    P('M330 650 L500 650 L500 740 L330 740 Z M330 820 L500 820 L500 910 L330 910 Z', t, { fill: IVORY, width: 5 }); P('M335 750 L495 750 L495 810 L335 810 Z', t + 0.3, { fill: BLUE, instantFill: true, width: 3 });
    K.txt(415, 930, 'intervertebral disc', { t: t + 0.4, size: 42, color: SOFT, align: 'center' }); });
  bank(K.S[19], next(19));

  // ===== VO20 checkpoint 3 [Notebook + 3D A1 pivot reprise] =====
  away(K.S[20], next(20));
  K.mcq({ v: 20, t0: K.S[20], t1: next(20), w: 820, title: 'Checkpoint 3', q: ['Shaking your head "no":', 'which joint does most of it?'], qT: c(20, 1),
    opts: [['A', 'atlanto-occipital joint'], ['B', 'median atlanto-axial joint'], ['C', 'intervertebral discs'], ['D', 'temporomandibular joint']],
    optT: ['A,', 'B,', 'C,', 'D,'].map(s => w(20, 1, s)), answer: 1,
    why: [['atlas turns around the dens: a pivot, 1 axis', w(20, 3, 'The atlas')], ['yes at the atlas · no at the axis', w(20, 3, 'Yes at the atlas')]] });
  K.page(K.S[20], next(20), () => {
    K.polaroid(150, 140, 480, 420, '3d:01', c(20, 1) - 0.3, { rot: -2, speed: 0.4, off: Math.round(15.5 * 24), caption: 'pivot: atlas around the dens' });
    K.pols[K.pols.length - 1].img.style.objectPosition = '64% 50%';
    const t = w(20, 3, 'Nodding'), t2 = w(20, 3, 'Yes at the atlas');
    P(ell(260, 790, 40, 46), t, { width: 5, fill: IVORY }); K.arrow(320, 740, 320, 850, t + 0.2, { bend: 0, sfx: false }); K.txt(200, 870, 'yes → atlas', { t: t + 0.3, size: 44 });
    P(ell(520, 790, 40, 46), t2, { width: 5, fill: IVORY }); K.arrow(460, 860, 590, 860, t2 + 0.2, { bend: 0, sfx: false }); K.txt(460, 880, 'no → axis', { t: t2 + 0.3, size: 44 });
  });
  bank(K.S[20], next(20));

  // ===== VO21 speed round 3 [Notebook] =====
  away(K.S[21], next(21));
  const sr3 = [{ draw: T_.tooth, q: 'a tooth in its socket', name: 'Gomphosis', bank: 'gomphosis', ans: 'Gomphosis' },
    { pol: ['3d:02', 13, '66%'], mark: (px, t) => { const [x, y] = px(1264, 657); K.circle(x, y, 50, 30, t); }, q: 'the base of the thumb', name: 'Saddle', bank: 'saddle', ans: 'Saddle' },
    { draw: T_.symphysis, q: 'the joint between the pubic bones', name: 'Pubic\nsymphysis', bank: 'symphysis', ans: 'Pubic symphysis' },
    { pol: ['3d:04', 8, '58%'], mark: (px, t) => { const [x, y] = px(1060, 431); K.circle(x, y, 36, 30, t); }, q: 'this membrane around the bone', name: 'Periosteum', bank: 'periosteum', ans: 'Periosteum' },
    { pol: ['3d:05', 9, '56%'], mark: (px, t) => { const [x, y] = px(955, 518); K.circle(x, y, 60, 20, t); }, q: 'collagen, vessels, hair follicles', name: 'Dermis', bank: 'dermis', ans: 'Dermis' }];
  speed(21, K.S[21], next(21), 'Speed round 3', sr3, 11);
  speedBank(21, K.S[21], next(21), sr3, 11);

  // ===== VO22 Part 4: attachments and shapes [Notebook] =====
  cardF(K.S[22], c(22, 2) - 0.2, 1, { off: 120 });
  K.partTitle(K.S[22], c(22, 2) - 0.3, 4, 'Skeletal muscle', 'where it attaches → what it does', w(22, 1, 'Know where'));
  bank(K.S[22], c(22, 2) - 0.3);
  away(c(22, 2) - 0.2, next(22));
  K.page(c(22, 2) - 0.2, c(22, 5) - 0.3, () => {
    const t = c(22, 2);
    K.heading('Belly, tendon, attachments', t, { x: L });
    bone(450, 360, 860, 30, 15, t + 0.2, { rot: 90 });
    bone(880, 300, 640, 24, 12, t + 0.4, { rot: 50 });
    P('M260 560 C 330 420 560 420 640 560 C 560 600 330 600 260 560 Z', w(22, 2, 'fleshy belly'), { fill: '#E9A391', width: 5 });
    P('M260 560 L215 600', w(22, 2, 'by a tendon'), { width: 8 }); P('M640 560 L765 540', w(22, 2, 'by a tendon') + 0.2, { width: 8 });
    K.label(330, 290, 'belly', 440, 470, w(22, 2, 'fleshy belly'), { size: 56, font: 'k' });
    K.label(820, 400, 'tendon', 720, 545, w(22, 2, 'by a tendon'), { size: 56, font: 'k' });
    P('M1230 780 L1500 760 L1520 900 L1240 920 Z', w(22, 2, 'aponeurosis'), { fill: '#F7F1E6', width: 4 }); for (let k = 0; k < 5; k++) P(`M${1180 - k * 10} ${790 + k * 30} L${1240} ${790 + k * 30}`, w(22, 2, 'aponeurosis') + 0.3, { width: 6, color: '#A8443C' });
    K.txt(1230, 940, 'aponeurosis = flat tendon', { t: w(22, 2, 'aponeurosis'), size: 46 });
    K.txt(140, 680, 'origin', { t: w(22, 3, 'origin'), size: 56, font: 'k' }); K.txt(140, 745, 'proximal · usually still', { t: w(22, 3, 'usually proximal'), size: 42, color: SOFT });
    K.txt(640, 680, 'insertion', { t: w(22, 3, 'insertion'), size: 56, font: 'k' }); K.txt(640, 745, 'distal · moves', { t: w(22, 3, 'insertion') + 0.4, size: 42, color: SOFT });
    K.txt(140, 830, '(many books: proximal / distal attachments)', { t: w(22, 3, 'Many books'), size: 40, color: SOFT });
    K.circle(770, 540, 34, 30, w(22, 4, 'radial tuberosity'));
    K.arrow(1060, 360, 940, 230, w(22, 4, 'bends the elbow'), { color: RED, bend: 0.3 });
    K.txt(140, 930, 'biceps → radial tuberosity (front of elbow) → bends the elbow', { t: w(22, 4, 'Biceps crosses'), size: 46 });
  });
  bank(c(22, 2) - 0.2, c(22, 5) - 0.3, [['tendon', w(22, 2, 'by a tendon')], ['aponeurosis', w(22, 2, 'aponeurosis')], ['origin', w(22, 3, 'origin')], ['insertion', w(22, 3, 'insertion')]]);
  K.page(c(22, 5) - 0.2, next(22), () => {
    const t = c(22, 5), words = ['Five', 'Penguins', 'Carry', 'Cold', 'Fish'];
    K.heading('Shapes, fast', t, { x: L });
    K.mnemonic(L + 420, 100, words, words.map(s => w(22, 5, s)), { size: 64 });
    const kinds = [['fusi', 'Fusiform', 'spindle · biceps', 'Fusiform is'], ['penn', 'Pennate', 'feather · deltoid', 'Pennate, from'], ['circ', 'Circular', 'orbicularis oris', 'Circular closes'], ['conv', 'Convergent', 'pectoralis major', 'Convergent fans'], ['flat', 'Flat', 'external oblique', 'Flat is']];
    kinds.forEach(([k, n, e, cue], i) => { const cx = 240 + i * 300, tt = w(22, 6, cue);
      muscleShape(k, cx, 470, tt); K.txt(cx, 660, n, { t: w(22, 5, i ? n.toLowerCase() : n), size: 54, font: 'k', align: 'center' }); K.txt(cx, 730, e, { t: tt + 0.3, size: 40, color: SOFT, align: 'center' }); });
    K.txt(540, 240, 'penna = feather', { t: w(22, 6, 'penna'), size: 40, color: RED });
    K.txt(L, 860, 'pennate: more fibres → force ↑ range ↓', { t: c(22, 7), size: 56, font: 'k' });
    K.txt(L, 950, 'parallel (fusiform): range ↑', { t: w(22, 7, 'less range'), size: 50, color: SOFT });
  });
  bank(c(22, 5) - 0.2, next(22), [['fusiform', w(22, 5, 'Fusiform')], ['pennate', w(22, 5, 'pennate')], ['circular', w(22, 5, 'circular')], ['convergent', w(22, 5, 'convergent')], ['flat muscle', w(22, 5, 'flat')]]);

  // ===== VO23 muscles work as a team [Notebook] =====
  away(K.S[23], next(23));
  K.page(K.S[23], next(23), () => {
    const t = c(23, 0);
    K.heading('Make a fist: four roles', t, { x: L });
    fist(560, 520, 1, t + 0.3);
    K.txt(L, 600, '4 fixators', { t: c(23, 4), size: 50, font: 'k' }); K.txt(L, 660, 'shoulder + elbow', { t: w(23, 4, 'Shoulder'), size: 42, color: SOFT }); K.txt(L, 705, 'hold the base', { t: w(23, 4, 'hold the arm'), size: 42, color: SOFT });
    K.txt(620, 640, '1 agonist · finger flexors (contract)', { t: c(23, 1), size: 50, font: 'k' });
    K.txt(620, 250, '2 antagonist · finger extensors (relax)', { t: c(23, 2), size: 50, font: 'k' });
    K.txt(1000, 330, '3 synergists · wrist extensors', { t: c(23, 3), size: 46, font: 'k' });
    K.txt(1000, 385, 'keep the wrist straight', { t: w(23, 3, 'hold it straight'), size: 42, color: SOFT });
    K.txt(620, 710, 'prime mover', { t: w(23, 1, 'prime mover'), size: 42, color: SOFT });
    K.mnemonic(L, 800, ['Mover', 'Opposer', 'Helper', 'Holder'], ['Mover', 'Opposer', 'Helper', 'Holder'].map(s => w(23, 5, s)), { size: 70, key: 'agonist · antagonist · synergist · fixator', keyT: w(23, 5, 'Agonist') });
    K.txt(1080, 990, 'roles change: biceps bends = agonist', { t: c(23, 6), size: 40, color: SOFT });
  });
  bank(K.S[23], next(23), [['agonist', w(23, 1, 'agonist')], ['antagonist', w(23, 2, 'antagonist')], ['synergist', w(23, 3, 'Synergists')], ['fixator', w(23, 4, 'Fixators')]]);

  // ===== VO24 how muscles get their names [Notebook] =====
  away(K.S[24], next(24));
  K.page(K.S[24], c(24, 3) - 0.3, () => {
    const t = c(24, 0), words = ['Some', 'Students', 'Learn', 'New', 'Anatomy', 'After', 'Dinner'];
    K.heading('Names are descriptions', t, { x: L });
    K.mnemonic(L, 220, words, words.map(s => w(24, 1, s)), { size: 62, wrap: 1600 });
    const rows = [['shape', 'deltoid (Δ, delta)', 'Shape', 'Deltoid'], ['size', 'maximus · longus · brevis', 'size', 'Maximus'], ['location', 'tibialis anterior', 'location', 'Tibialis'], ['number of heads', 'biceps · triceps', 'number of heads', 'Biceps'],
      ['attachments', 'sternocleidomastoid', 'attachments', 'Sternocleidomastoid'], ['action', 'flexor · supinator', 'action', 'Flexor'], ['direction of fibres', 'rectus · oblique', 'direction', 'Rectus']];
    rows.forEach(([a, b, c1, c2], i) => { const y = 350 + i * 88; K.txt(L + 40, y, a, { t: w(24, 1, c1), size: 50, font: 'k' }); K.txt(L + 560, y, b, { t: w(24, 2, c2), size: 50 }); });
  });
  K.page(c(24, 3) - 0.2, next(24), () => {
    const t = c(24, 3);
    K.heading('Decode it', t, { x: L });
    K.boxes(L, 240, [{ title: 'Extensor', sub: 'it extends', t: w(24, 3, 'Extensor,') }, { title: 'carpi', sub: 'the wrist', t: w(24, 3, 'Carpi') },
      { title: 'radialis', sub: 'radial side', t: w(24, 3, 'Radialis') }, { title: 'longus', sub: 'the long one', t: w(24, 3, 'Longus') }], { w: 330, h: 190, gap: 40, size: 58 });
    K.txt(L, 500, '4 facts from 1 name', { t: w(24, 3, 'Four facts'), size: 62, font: 'k' });
    const tS = c(24, 4), cx = 330;
    P(ell(cx, 650, 34, 34), tS, { width: 5 }); P(`M${cx} 684 L${cx} 830 M${cx} 720 L${cx - 70} 790 M${cx} 720 L${cx + 70} 790`, tS + 0.2, { width: 6 });
    P(`M${cx} 830 C ${cx - 100} 840 ${cx - 140} 880 ${cx + 40} 920 M${cx} 830 C ${cx + 100} 840 ${cx + 140} 880 ${cx - 40} 920`, tS + 0.4, { width: 6 });
    P(`M${cx - 120} 860 C ${cx - 40} 820 ${cx + 60} 840 ${cx + 120} 880`, w(24, 4, 'Sartorius'), { width: 14, color: YEL, hl: true });
    P('M620 640 L560 860 M620 640 l -6 20 M560 860 C 540 900 620 920 640 880 C 660 840 720 860 700 900', w(24, 4, 'tailors sewing'), { width: 4 });
    K.txt(800, 660, 'Sartorius', { t: w(24, 4, 'Sartorius'), size: 66, font: 'k' });
    K.txt(800, 760, 'sartor = a tailor', { t: w(24, 4, 'sartor'), size: 54 });
    K.txt(800, 840, 'helps you sit cross-legged', { t: w(24, 4, 'cross-legged'), size: 50, color: SOFT });
  });
  bank(K.S[24], next(24));

  // ===== VO25 exam trap 4 [Notebook] =====
  away(K.S[25], next(25));
  K.trap({ t0: K.S[25], t1: next(25), w: 800, wrong: ['"The origin never moves"'], wrongT: w(25, 0, 'The origin'), rightT: c(25, 1),
    right: ['either end can move', '= reverse action'], why: [['usual case, not a law', w(25, 1, 'usual case')], ['pull-up: hands fixed, trunk rises', w(25, 1, 'In a pull-up')], ['proximal: usually more fixed', c(25, 2)]] });
  K.page(K.S[25], next(25), () => { const t = w(25, 1, 'In a pull-up'), cx = 420;
    P('M200 220 L650 220', t, { width: 10 });
    P(`M330 225 L360 400 M520 225 L480 400`, t + 0.2, { width: 7 }); P(ell(cx, 360, 36, 38), t + 0.3, { width: 5 });
    P(`M${cx} 400 L${cx} 680 M${cx} 680 L${cx - 40} 900 M${cx} 680 L${cx + 40} 900`, t + 0.4, { width: 7 });
    P(`M370 420 L${cx} 640 L470 420 Z`, w(25, 1, 'latissimus dorsi'), { fill: YEL, instantFill: true, width: 3, color: '#D9A92E' });
    K.txt(250, 150, 'hands fixed', { t: w(25, 1, 'hands are fixed'), size: 44 });
    K.arrow(580, 800, 580, 500, w(25, 1, 'pulls your trunk'), { bend: 0, color: RED, width: 7 });
    K.txt(500, 830, 'trunk moves', { t: w(25, 1, 'pulls your trunk') + 0.3, size: 44, color: RED });
    K.txt(200, 960, 'latissimus dorsi', { t: w(25, 1, 'latissimus dorsi'), size: 44, color: SOFT }); });
  bank(K.S[25], next(25));

  // ===== VO26 checkpoint 4 [Notebook] =====
  away(K.S[26], next(26));
  K.mcq({ v: 26, t0: K.S[26], t1: next(26), w: 820, title: 'Checkpoint 4', q: ['Clenched fist: the wrist extensors', 'stop the wrist bending. Their role?'], qT: c(26, 1),
    opts: [['A', 'agonist'], ['B', 'antagonist'], ['C', 'synergist'], ['D', 'fixator']], optT: ['A,', 'B,', 'C,', 'D,'].map(s => w(26, 1, s)), answer: 2,
    why: [['flexors cross the wrist → extensors cancel that flexion', w(26, 3, 'The finger flexors')], ['fixator = steadies the base, further up', w(26, 3, 'A fixator')]] });
  K.page(K.S[26], next(26), () => { const f = fist(260, 560, 0.5, c(26, 1), { hl: 'wrist' });
    K.circle(f.wristX, 560, 60, 70, w(26, 1, 'wrist extensors'), { width: 8 }); K.txt(160, 700, 'wrist kept straight', { t: w(26, 1, 'wrist from bending'), size: 44 }); });
  bank(K.S[26], next(26));

  // ===== VO27 last speed round, recap page, the term bank [Notebook] =====
  away(K.S[27], next(27));
  const sr4 = [{ draw: T_.shape('fusi'), q: 'a spindle-shaped muscle', name: 'Fusiform', bank: 'fusiform', ans: 'Fusiform' },
    { draw: T_.shape('penn'), q: 'a feather-shaped muscle', name: 'Pennate', bank: 'pennate', ans: 'Pennate' },
    { draw: T_.fistTile('flex'), q: 'the muscle that makes the movement', name: 'Agonist', bank: 'agonist', ans: 'Agonist' },
    { draw: T_.fistTile('wrist'), q: 'cancels an unwanted movement', name: 'Synergist', bank: 'synergist', ans: 'Synergist' },
    { draw: T_.biTri, q: 'biceps, triceps: which naming clue?', name: 'Number of\nheads', bank: 'no. of heads', ans: 'Number of heads' }];
  speed(27, K.S[27], c(27, 12) - 0.3, 'Last speed round', sr4, 11);
  speedBank(27, K.S[27], c(27, 12) - 0.3, sr4, 11);
  K.page(c(27, 12) - 0.2, c(27, 14) - 0.3, () => {
    const t = c(27, 12), r12 = s => w(27, 12, s), r13 = s => w(27, 13, s);
    K.heading('Recap', t, { x: L, y: 40 });
    K.txt(L + 300, 62, 'screenshot this page', { t: r13('Screenshot'), size: 46, color: RED });
    const cols = [['Skin & fascia', [['epidermis · dermis', r12('Epidermis')], ['· subcutaneous tissue', r12('subcutaneous')], ['deep fascia → compartments', r12('Deep fascia')], ['leg 4 · arm 2', r12('compartments') + 0.4], ['cut along tension lines', r12('Cut along')]]],
      ['Skeleton', [['206 = 80 + 126', r12('Eighty')], ['axial · appendicular', r12('appendicular')], ['Little Sheep Find', r12('Eighty') + 0.5], ['Interesting Seeds', r12('Eighty') + 0.8], ['Rough ropes · Smooth', r12('Rough for')], ['joints · Holes cables', r12('holes for')]]],
      ['Joints', [['Stitch Strap Socket', r13('Please')], ['Please Help People', r13('Please')], ['Carry Shopping Bags', r13('Bags')], ['0 1 1 2 2 3 axes', r13('zero')], ['mobility ↑ stability ↓', r13('More mobility')], ['Hilton: nerve to joint', r13('More mobility') + 0.6]]],
      ['Muscles', [['Five Penguins', r13('Mover')], ['Carry Cold Fish', r13('Mover') + 0.3], ['Mover Opposer', r13('Mover')], ['Helper Holder', r13('Holder')], ['Some Students Learn', r13('Holder') + 0.5], ['either end can move', r13('Holder') + 0.8]]]];
    cols.forEach(([h, items], i) => { const x = 130 + i * 445;
      K.txt(x, 180, h, { t: items[0][1] - 0.3, size: 60, font: 'k' }); K.underline(x, 255, Math.min(400, K.measure(h, 60, 'k')), items[0][1]);
      items.forEach(([s, tt], j) => K.txt(x, 300 + j * 80, s, { t: tt, size: Math.min(48, 48 * 400 / K.measure(s, 48)) }));
      if (i) P(`M${x - 30} 190 L${x - 28} 790`, items[0][1] - 0.3, { width: 3, color: '#cdbfa6' }); });
    stk(130, 830, 1650, 150, r13('Please'), '60 new terms · each met 3×: first meeting · speed round · recap', { size: 54 });
  });
  K.page(c(27, 14) - 0.2, next(27), () => {
    const t = c(27, 14), all = segs.flatMap(s => s.terms.map(x => x[0]));
    K.txt(L, 40, '60 new terms', { t, size: 90, font: 'k', pop: true });
    K.txt(L + 600, 70, '+ 50 from Anatomy 1 = 110 in your bank', { t: w(27, 14, 'Add the fifty'), size: 56 });
    all.forEach((s, i) => { const col = i % 6, row = Math.floor(i / 6), x = 130 + col * 295, y = 200 + row * 64, tt = t + 0.3 + i * 0.05;
      K.txt(x, y, s, { t: tt, size: Math.min(40, 40 * 250 / K.measure(s, 40)), silent: true }); });
    K.highlight(130, 870, 1650, t + 3.5, 8);
    K.txt(960, 930, 'free mnemonic sheet → link in the description', { t: c(27, 15), size: 58, font: 'k', align: 'center' });
  });

  // ===== VO28 final question and next video [Notebook → end screen] =====
  cardF(K.S[28], c(28, 1) - 0.3, 2, { off: 98, speed: 0.15 });   // stays on the ball in its socket (shoulder question)
  K.page(K.S[28], c(28, 1) - 0.4, () => {
    const s = K.sticky(X, 160, 800, 560, c(28, 0), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Shoulder dislocated 3×,', { t: w(28, 0, 'shoulder'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 100, 'hip never. Why?', { t: w(28, 0, 'their hip'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'bone shape · ligaments', { t: w(28, 0, 'bone shape'), size: 50, silent: true });
    K.txt(s.x, s.y + 270, '· muscles', { t: w(28, 0, 'muscles'), size: 50, silent: true });
    K.txt(X, 800, 'answer in the comments ↓', { t: w(28, 0, 'explain why'), size: 60 });
  });
  bank(K.S[28], c(28, 1) - 0.4);
  K.endScreen(c(28, 1) - 0.3, { title: 'CVS, lymphatic\n& nervous systems', titleT: w(28, 1, 'cardiovascular'), sub: 'Anatomy 3 · the overview', bye: 'See you there.', byeT: c(28, 2),
    sources: "Moore 8e · Snell 10e · Gray's for Students 4e · Gray's Anatomy 42e · Langer 1861" });
  K.page(c(28, 1), K.END + 1, () => K.txt(960, 872, 'free mnemonic sheet + practice questions in the description', { t: c(28, 1) + 1.2, size: 38, color: SOFT, align: 'center', silent: true }));

  drawBank();
});
