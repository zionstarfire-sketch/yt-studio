// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// Mitochondria, the electron transport chain and ATP synthase (VO01-VO27). Data only: builders live in tools/kit.js.
// Main look = Notebook with ONE running analogy, the hand-drawn DAM MAP (dam() below): drawn in VO04 as pure analogy, then each
// label is crossed out and replaced by its real name as it is taught (wall → INNER MEMBRANE VO06 · staircase → ETC + pumps → I·III·IV VO10 ·
// side stream → FADH₂ (II) VO12 · bottom pool → OXYGEN → WATER VO14 · reservoir → INTERMEMBRANE SPACE VO15 · turbine → ATP SYNTHASE,
// power → ATP VO18/19 · both streams VO21 · glow in the viva VO24 · finished on the recap VO26 · crossed-out step on the end screen).
// Breaks: Cinema (K.full + K.cine: white ink on Flow / 3D) and the redox-staircase graph (stairGraph()).
// Flow frame sets (renders/bcm-04-07-09-etc-atp-synthase/flow, 24 fps; placeholders until the owner's clips arrive):
//   01 dam spillway · 02 water down rock steps · 03 folded inner membrane (cristae) · 04 small rotor spinning · 05 candle flame
// 3D frame sets (renders/bcm-04-07-09-etc-atp-synthase/3d, 24 fps) from edit/3d.html (beats in its header):
//   c01 = A mitochondrion (40 s): 0-4 dive · 4-8.5 lid lifts · 8-14 compartments glow · 14.3-18 beads through porins · 18-22 H⁺ bounce off the inner membrane
//         · 22-30 corridor between cristae · 30-40 matrix drift past mtDNA loops         used: VO01 0-4 · VO05 0-14 · VO06 14-22 · VO07 30-40 · cards 9-30
//   c02 = B ETC (45 s): 0-10 NADH → I, 4 H⁺ (total 4), Q slides · 10-18 succinate → II → Q2, no H⁺ · 18-23 III, 4 H⁺ (8) · 21.5-28 cyt c skates to IV
//         · 28-31.4 IV, 2 H⁺ (10) · 31-40 O₂ + 4H⁺ → 2 H₂O · 40-45 wide gradient shot  used: VO11 0-10 · VO12 10-18 · VO13 18-28 + 28-33 · VO14 33.5-40 · VO15 40-45
//   c03 = C ATP synthase (30 s): 0-12 side view, H⁺ ride the 8-subunit c-ring · 12-14.5 camera swings under the head · 14.5-30 end-on binding change
//         (γ crosses 120° at 13.4, 17.05, 19.85, 23.4, 27.05, 29.85; 3 turns = 24 H⁺ = 9 ATP)          used: VO19 0-12 · VO20 12-30 (gold ATP circled in WHITE ink)
// A and B are long, so each is cut into at different offsets, with hand-drawn counters (H⁺ pumped) and labels; no single look over ~30 s.
// F3 returns at3(x) = the video time at which the 3D clip reaches its own second x, so labels follow the 3D beats whatever the voice timing.
// Label arrow targets: `node tools/proj3d.js "videos/bcm-04-07-09-etc-atp-synthase/edit/3d.html?s=B" <times>` (1920×1080).
Kit({
  vid: '/videos/bcm-04-07-09-etc-atp-synthase', n: 27,
  sets: {
    flow: { frames: '/renders/bcm-04-07-09-etc-atp-synthase/flow', clips: 'videos/bcm-04-07-09-etc-atp-synthase/clips' },
    '3d': { frames: '/renders/bcm-04-07-09-etc-atp-synthase/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const next = v => K.next(v);
  const FLOW = { 1: 'dam spillway', 2: 'water down rock steps', 3: 'folded inner membrane', 4: 'small rotor spinning', 5: 'candle flame' };
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'flow:0' + n, { speed: 0.5, label: `Flow 0${n} ${FLOW[n]}`, ...o });
  const cardF = (t0, t1, n, o = {}) => K.clip(t0, t1, 'flow:0' + n, { speed: 0.4, label: `Flow 0${n}\n${FLOW[n]}`, ...o });
  const F3 = (t0, t1, n, from, to, o = {}) => { const speed = Math.min(1, (to - from) / Math.max(0.1, t1 - t0));
    K.full(t0, t1, '3d:0' + n, { speed, off: Math.round(from * 24), label: o.label || `3D ${'ABC'[n - 1]}` }); return x => t0 + (x - from) / speed; };
  const card3 = (t0, t1, n, from, o = {}) => K.clip(t0, t1, '3d:0' + n, { speed: 0.25, off: Math.round(from * 24), label: `3D ${'ABC'[n - 1]}`, ...o });
  const lab = (x, y, s, tx, ty, t, o = {}) => { const sz = o.size || 54; K.txt(x, y, s, { t, size: sz, ...o });
    const wd = K.measure(s, sz), sy = y + sz * 0.6; return K.arrow(tx < x ? x - 20 : x + wd + 20, sy, tx, ty, t + 0.4, { width: 5, sfx: false, out: o.out }); };
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const WATER = '#4F93AA', POOL = '#CFE6EC', STONE = '#D6C7B2';

  // H⁺ counter for the ETC cinema shots (bottom right, matrix side, away from the protons above the membrane): vals [[number, t], ...]
  const counter = (vals, o = {}) => { const x = o.x ?? 1400, y = o.y ?? 930;
    K.txt(x, y, o.title || 'H⁺ pumped', { t: vals[0][1], size: 54, silent: true });
    vals.forEach(([s, t], i) => K.txt(x + (o.dx ?? 260), y - 46, `[${s}]`, { t, size: 104, font: 'k', pop: true, out: vals[i + 1] ? vals[i + 1][1] : undefined, silent: i === 0 })); };

  // ---------- the DAM MAP (signature element) ----------
  // dam({x, y, s, t, cue:{piece:t}, real:[pieces already renamed], swap:{piece:t}, glow:{piece:t}, side, labels, size, analogy, draw})
  // pieces: stairs pumps wall res turb pool power side. Local box ≈ x −70..1000, y 0..745 (times s).
  const LBL = { stairs: { a: 'staircase', r: ['ELECTRON', 'TRANSPORT CHAIN'], x: -90, y: 450 }, pumps: { a: 'pumps', r: ['I · III · IV'], x: 0, y: 312 },
    wall: { a: 'wall', r: ['INNER MEMBRANE'], x: 545, y: 665 }, res: { a: 'reservoir', r: ['INTERMEMBRANE', 'SPACE'], x: 625, y: 262 },
    turb: { a: 'turbine', r: ['ATP SYNTHASE'], x: 640, y: 520 }, pool: { a: 'bottom pool', r: ['OXYGEN → WATER'], x: 80, y: 665 },
    power: { a: 'power', r: ['ATP'], x: 440, y: 330 }, side: { a: 'side stream', r: ['FADH₂ (II)'], x: -175, y: 160 } };
  const GLOW = { stairs: [220, 350, 230, 260], pumps: [240, 340, 180, 230], wall: [580, 400, 70, 280], res: [800, 440, 210, 230], turb: [580, 560, 70, 60],
    pool: [420, 615, 110, 50], side: [40, 270, 120, 70], power: [480, 420, 70, 70] };
  const dam = o => { const s = o.s ?? 1, ox = o.x, oy = o.y, P = (x, y) => `${(ox + x * s).toFixed(1)} ${(oy + y * s).toFixed(1)}`;
    const T = k => (o.cue && o.cue[k] !== undefined) ? o.cue[k] : o.t, fast = o.draw ?? 0.45, fs = o.size || Math.round(40 * s);
    const real = new Set(o.real || []), swap = o.swap || {};
    // wall + reservoir
    K.path(`M${P(612, 236)} C ${P(700, 224)} ${P(780, 248)} ${P(860, 232)} S ${P(960, 226)} ${P(1000, 234)} L${P(1000, 650)} L${P(612, 650)} Z`, { t: T('res'), dur: fast, width: 3, color: WATER, fill: POOL, sfx: false });
    K.path(`M${P(1000, 140)} L${P(1004, 652)} L${P(540, 652)}`, { t: T('res'), dur: fast, width: 4, sfx: false });
    K.path(`M${P(558, 150)} L${P(602, 148)} L${P(612, 650)} L${P(548, 652)} Z`, { t: T('wall'), dur: fast, width: 5, fill: STONE, sfx: false });
    // turbine in the wall + outflow + power bolt
    const tb = T('turb'); K.path(`M${P(604, 560)} a${28 * s} ${28 * s} 0 1 0 ${-56 * s} 0 a${28 * s} ${28 * s} 0 1 0 ${56 * s} 0 M${P(580, 534)} L${P(580, 586)} M${P(554, 560)} L${P(606, 560)} M${P(562, 542)} L${P(598, 578)} M${P(598, 542)} L${P(562, 578)}`, { t: tb, dur: fast, width: 4, fill: '#FFFDF7', sfx: false });
    K.arrow(ox + 540 * s, oy + 562 * s, ox + 470 * s, oy + 552 * s, tb + 0.3, { color: WATER, width: 5, head: 16 * s + 6, bend: 0, sfx: false });
    K.path(`M${P(496, 400)} L${P(470, 448)} L${P(494, 448)} L${P(468, 500)}`, { t: T('power'), dur: 0.3, width: 6, color: o.mono ? INK : '#C9952A', sfx: false });
    // staircase + pumps + pool
    let x = 40, y = 130, d = `M${P(x, y)}`; const pumps = [];
    [[60, 110, 1], [60, 40], [60, 110, 1], [60, 40], [60, 110, 1], [60, 30]].forEach(([dx, dy, big]) => { x += dx; d += ` L${P(x, y)}`; if (big) pumps.push([x, y]); y += dy; d += ` L${P(x, y)}`; });
    K.path(d, { t: T('stairs'), dur: o.draw ? fast : 1.0, width: 6, sfx: false });
    K.path(`M${P(350, 615)} a${70 * s} ${22 * s} 0 1 0 ${140 * s} 0 a${70 * s} ${22 * s} 0 1 0 ${-140 * s} 0`, { t: T('pool'), dur: fast, width: 3, color: WATER, fill: POOL, sfx: false });
    pumps.forEach(([px, py], i) => { const tp = T('pumps') + i * (o.draw ? 0 : 0.3), cx = px + 24, cy = py + 55;
      K.path(`M${P(cx + 18, cy)} a${18 * s} ${18 * s} 0 1 0 ${-36 * s} 0 a${18 * s} ${18 * s} 0 1 0 ${36 * s} 0 M${P(cx, cy + 10)} L${P(cx, cy - 10)} M${P(cx - 7, cy - 3)} L${P(cx, cy - 10)} L${P(cx + 7, cy - 3)}`, { t: tp, dur: 0.3, width: 4, fill: '#FFFDF7', sfx: false });
      const ex = 700 + i * 30, ey = 250 + i * 18, cxq = 460 + i * 20, cyq = -40 - i * 25;
      K.path(`M${P(cx + 16, cy - 12)} Q ${P(cxq, cyq)} ${P(ex, ey)}`, { t: (o.cue && o.cue.arcs !== undefined ? o.cue.arcs : tp) + (o.draw ? 0 : i * 0.25), dur: o.draw ? fast : 0.7, width: 4, color: WATER, dash: o.dashArcs ? '10 10' : undefined, sfx: false });
      K.arrow(ox + (ex - 20) * s, oy + (ey - 14) * s, ox + ex * s, oy + ey * s, (o.cue && o.cue.arcs !== undefined ? o.cue.arcs : tp) + 0.4, { color: WATER, width: 4, head: 12 * s + 4, bend: 0, sfx: false }); });
    if (o.side) { const ts = T('side'); K.arrow(ox - 30 * s, oy + 300 * s, ox + 120 * s, oy + 250 * s, ts, { color: WATER, width: 6, head: 18, bend: 0.1, sfx: false }); }
    Object.entries(o.glow || {}).forEach(([k, t]) => { const [gx, gy, rx, ry] = GLOW[k]; K.circle(ox + gx * s, oy + gy * s, rx * s, ry * s, t, { width: 10 }); });
    if (o.labels === false) return { P, pumps };
    // labels: analogy word, then (on swap) a red strike + the real name underneath; renamed pieces show the struck word faint + the name
    Object.entries(LBL).forEach(([k, L]) => { if (k === 'side' && !o.side) return; const lx = ox + L.x * s, ly = oy + L.y * s, tl = T(k) + 0.3, aw = K.measure(L.a, fs);
      const struck = real.has(k), sw = swap[k];
      K.txt(lx, ly, L.a, { t: tl, size: fs, color: struck ? '#9a938a' : undefined, silent: true, dur: struck ? 0.1 : undefined });
      if (struck || sw !== undefined) { const tt = struck ? tl : sw;
        K.path(`M${lx - 4} ${ly + fs * 0.58} L${lx + aw + 4} ${ly + fs * 0.5}`, { t: tt, dur: struck ? 0.1 : 0.3, width: 4, color: RED, sfx: struck ? false : 'ui/pen-write-short' });
        L.r.forEach((r, i) => K.txt(lx, ly + fs * (1 + i), r, { t: tt + (struck ? 0 : 0.3 + i * 0.3), size: fs, font: 'k', silent: true, dur: struck ? 0.1 : undefined }));
        if (!struck) K.underline(lx, ly + fs * (1.95 + L.r.length - 1), K.measure(L.r[L.r.length - 1], fs, 'k'), sw + 0.6, { width: 12 }); } });
    if (o.analogy !== false) { K.txt(ox + 820 * s, oy + 40 * s, 'analogy', { t: o.t + 0.4, size: fs, color: SOFT, silent: true }); K.box(ox + 806 * s, oy + 38 * s, 150 * s, 58 * s, o.t + 0.5, { width: 3, color: SOFT, sfx: false }); }
    return { P, pumps }; };
  const DX = 880, DY = 225, DS = 0.92;   // the dam map's place on a Notebook page (card on the left)
  const damPage = (t0, t1, title, o) => K.page(t0, t1, () => { K.heading(title, t0 + 0.05, { size: 62, y: 70 }); dam({ x: DX, y: DY, s: DS, t: t0 + 0.1, draw: 0.3, size: 44, ...o }); if (o.extra) o.extra(); });

  // ---------- the redox staircase (E0′ axis, more positive drawn LOWER so electrons fall down the page) ----------
  const stairGraph = (t0, o = {}) => { const ax = X + 90, top = 250, H = 600, yE = e => top + (e + 0.32) / 1.14 * H;
    const ta = o.axisT ?? t0, fast = o.fast;
    K.path(`M${ax} ${top - 20} L${ax - 3} ${top + H + 30}`, { t: ta, dur: fast ? 0.2 : 0.6, width: 5, sfx: false });
    K.txt(ax - 90, top + H + 50, 'E0′ (volts)', { t: ta + 0.2, size: 46, color: SOFT, silent: true });
    K.txt(ax - 20, yE(-0.32) - 20, '−0.32', { t: o.nadhT ?? ta, size: 44, align: 'right', silent: true });
    K.txt(ax - 20, yE(0.82) - 30, '+0.82', { t: o.o2T ?? ta, size: 44, align: 'right', silent: true });
    const lv = [['NADH', -0.32], ['Q', 0.045], ['cyt c', 0.25], ['O₂', 0.82]], sx = ax + 40, stepW = 220;
    let d = ''; lv.forEach(([n, e], i) => { const x0 = sx + i * stepW, yy = yE(e); d += (i ? ` L${x0} ${yy}` : `M${x0} ${yy}`) + ` L${x0 + stepW - 40} ${yy}`; });
    K.path(d, { t: o.stepsT ?? ta + 0.3, dur: fast ? 0.3 : 1.4, width: 7, sfx: false });
    lv.forEach(([n, e], i) => K.txt(sx + i * stepW + 10, yE(e) - 66, n, { t: (o.stepsT ?? ta + 0.3) + (fast ? 0 : 0.3 * i), size: 50, font: 'k', silent: true }));
    ['I', 'III', 'IV'].forEach((n, i) => { const x = sx + (i + 1) * stepW - 40, y0 = yE(lv[i][1]), y1 = yE(lv[i + 1][1]), cy = (y0 + y1) / 2, tp = (o.pumpT ?? ta + 1) + (fast ? 0 : i * 0.3);
      K.path(`M${x + 50} ${cy} a20 20 0 1 0 -40 0 a20 20 0 1 0 40 0 M${x + 30} ${cy + 10} L${x + 30} ${cy - 10} M${x + 23} ${cy - 3} L${x + 30} ${cy - 10} L${x + 37} ${cy - 3}`, { t: tp, dur: 0.3, width: 4, fill: '#FFFDF7', sfx: false });
      K.txt(x - 8, cy - 30, n, { t: tp + 0.1, size: 48, font: 'k', color: RED, silent: true, align: 'right' }); });
    return { ax, yE, sx, stepW }; };

  // ===== VO01 Hook: a dam in every cell [Cinema] =====
  FL(K.S[1], c(1, 1) + 0.6, 1);
  const a01 = F3(c(1, 1) + 0.6, next(1), 1, 0, 4.5);
  K.cine(K.S[1], next(1), () => {
    K.cineTitle(K.S[1] + 0.3, 'A [dam] in every cell', { y: 120 });
    K.circle(1250, 640, 330, 170, w(1, 0, 'hydroelectric dam'), { color: '#FFFFFF', width: 7, hl: false, out: c(1, 1) + 0.5 });
    K.txt(120, 560, '≈ your body weight in [ATP]', { t: w(1, 1, 'body weight'), size: 64 });
    K.txt(120, 650, 'made every day', { t: w(1, 1, 'every day'), size: 54 });
    K.txt(120, 790, 'one small poison → all shut down in minutes', { t: w(1, 2, 'one small poison'), size: 52 });
    K.txt(120, 900, 'today we build the dam', { t: w(1, 2, 'Today we build'), size: 66, font: 'k' });
    K.theo('explain', 1420, 560, 500, { t: w(1, 2, 'Today we build') - 0.2 });
  });

  // ===== VO02 What you'll be able to do [Notebook] =====
  cardF(K.S[2], next(2), 3, { off: 30 });
  K.page(K.S[2], next(2), () => {
    K.heading('By the end, you can…', c(2, 0));
    [['1  draw it · why the inner membrane matters', 1], ['2  NADH → O₂ · count the protons pumped', 2], ['3  ATP synthase · count the ATP per glucose', 3]]
      .forEach(([s, l], i) => K.txt(X, 270 + i * 100, s, { t: c(2, l), size: 52 }));
    K.boxes(X, 620, [{ title: 'The building', sub: 'Part 1', t: w(2, 4, 'Three parts') }, { title: 'The staircase', sub: 'Part 2', t: w(2, 4, 'Three parts') + 0.4 },
      { title: 'The turbine', sub: 'Part 3', t: w(2, 4, 'Three parts') + 0.8 }], { w: 320, h: 170, gap: 30, size: 50, subY: 95, subSize: 42 });
    K.txt(X, 880, '+ a checkpoint after each', { t: w(2, 4, 'checkpoint'), size: 50, color: SOFT });
  });

  // ===== VO03 Quick recall [Notebook] =====
  card3(K.S[3], next(3), 1, 9);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), maxW: 800, items: [
    ['Krebs: one turn hands over…?', c(3, 1), '3 NADH · 1 FADH₂ · 1 GTP · 2 CO₂', c(3, 5)],
    ['Which Krebs enzyme is in the membrane?', c(3, 2), 'succinate dehydrogenase', c(3, 6)],
    ['NADH or O₂: which is more negative?', c(3, 3), 'NADH · e⁻ flow − → + · downhill', c(3, 7)]] });
  K.page(c(3, 7), next(3), () => {   // the short vertical line that becomes the staircase axis in Part 2
    K.path('M1650 560 L1647 940', { t: w(3, 7, 'minus zero'), dur: 0.5, width: 5, sfx: false });
    K.txt(1670, 535, '−0.32 V NADH', { t: w(3, 7, 'minus zero'), size: 42 });
    K.txt(1670, 905, '+0.82 V O₂', { t: w(3, 7, 'plus zero'), size: 42 });
    K.arrow(1700, 640, 1700, 860, w(3, 7, 'Downhill'), { bend: 0, color: RED });
    K.txt(1720, 720, 'e⁻', { t: w(3, 7, 'Downhill') + 0.2, size: 48, color: RED });
  });

  // ===== VO04 The big picture: the dam [Cinema → Notebook] =====
  FL(K.S[4], c(4, 1), 2, { speed: 0.25 });   // stays on the top step's cascade (frames 0-38), not the dark pool mid-clip
  K.cine(K.S[4], c(4, 1) - 0.1, () => { K.cineTitle(K.S[4] + 0.2, 'The whole video in [one picture]', { size: 84 }); K.txt(120, 990, 'an analogy', { t: w(4, 0, 'analogy'), size: 52 }); });
  cardF(c(4, 1), next(4), 2, { off: 80 });
  K.page(c(4, 1), next(4), () => {
    K.heading('The dam', c(4, 1), { size: 62, y: 70 });
    dam({ x: DX, y: DY, s: DS, t: c(4, 1) + 0.2, size: 44, cue: { stairs: w(4, 1, 'staircase'), pool: w(4, 1, 'staircase') + 0.9, pumps: w(4, 1, 'drives a pump'), power: w(4, 3, 'makes the power'),
      arcs: w(4, 2, 'lifts water'), res: w(4, 2, 'reservoir'), wall: w(4, 2, 'dam wall'), turb: w(4, 3, 'through a turbine') } });
    K.txt(X + 30, 990, 'electrons fall · protons pumped up', { t: w(4, 4, 'Electrons fall'), size: 46 });
    K.highlight(X + 30, 1030, K.measure('electrons fall', 46), w(4, 4, 'Electrons fall') + 0.3, 14);
    K.highlight(X + 30 + K.measure('electrons fall · ', 46), 1030, K.measure('protons pumped up', 46), w(4, 4, 'Protons are') + 0.3, 14);
  });

  // ===== VO05 Part 1: the building [Cinema] =====
  const a05 = F3(K.S[5], c(5, 3), 1, 0, 14);
  K.cine(K.S[5], c(5, 3) - 0.1, () => {
    K.cineTitle(K.S[5] + 0.2, 'The [building]', { part: 'Part 1 · the mitochondrion', y: 880 });
    K.txt(120, 160, 'heart muscle cell ≈ ⅓ mitochondria', { t: w(5, 1, 'a third'), size: 56, out: c(5, 2) });
    K.txt(120, 250, 'hardest workers pack the most', { t: w(5, 1, 'work hardest'), size: 48, out: c(5, 2) });
    [['outer membrane', 'outer membrane', 908, 726], ['intermembrane space', 'intermembrane space', 973, 600], ['inner membrane', 'inner membrane', 1039, 673], ['matrix', 'matrix', 1253, 587]]
      .forEach(([s, cue, tx, ty], i) => lab(120, 300 + i * 110, s, tx, ty, Math.max(w(5, 2, cue), a05(8) + 0.2), { out: c(5, 3) - 0.3 }));
  });
  FL(c(5, 3), next(5), 3);
  K.cine(c(5, 3), next(5), () => {
    K.txt(120, 600, 'two membranes · very different', { t: c(5, 3) + 0.2, size: 64, font: 'k' });
    K.txt(120, 720, '→ that difference is [the whole trick]', { t: w(5, 3, 'whole trick'), size: 58 });
  });

  // ===== VO06 Outer open, inner impermeable [Cinema → Notebook → dam] =====
  const a06 = F3(K.S[6], c(6, 2), 1, 14.2, 22);
  K.cine(K.S[6], c(6, 2) - 0.1, () => {
    K.txt(120, 110, 'OUTER: [open]', { t: c(6, 0), size: 72, font: 'k' });
    K.txt(120, 210, 'porins → small molecules + ions pass', { t: w(6, 0, 'porins'), size: 52 });
    K.arrow(700, 260, 990, 600, Math.max(w(6, 0, 'pass freely'), a06(15)), { width: 5, sfx: false });
    K.txt(120, 700, 'INNER: [impermeable]', { t: c(6, 1), size: 72, font: 'k' });
    K.txt(120, 800, 'even to H⁺ · rich in cardiolipin', { t: w(6, 1, 'protons included'), size: 52 });
    K.arrow(640, 720, 1170, 590, Math.max(w(6, 1, 'protons included'), a06(18.5)), { width: 5, sfx: false });
  });
  card3(c(6, 2), c(6, 4), 1, 20);
  K.page(c(6, 2), c(6, 4) - 0.1, () => {
    K.heading('Crossing the inner membrane', c(6, 2));
    K.txt(X, 250, 'needs its own transporter', { t: w(6, 2, 'its own transporter'), size: 54 });
    K.path(`M${X + 40} 470 L${X + 1000} 466 M${X + 40} 560 L${X + 1000} 556`, { t: w(6, 2, 'ATP out'), dur: 0.5, width: 5, sfx: false });
    K.box(X + 420, 430, 170, 170, w(6, 2, 'ATP out') + 0.3, { fill: '#F3C9A8', sfx: false });
    K.arrow(X + 470, 620, X + 470, 360, w(6, 2, 'ATP out') + 0.5, { bend: 0 }); K.txt(X + 380, 300, 'ATP out', { t: w(6, 2, 'ATP out') + 0.6, size: 46 });
    K.arrow(X + 545, 360, X + 545, 640, w(6, 2, 'ADP in'), { bend: 0 }); K.txt(X + 560, 640, 'ADP in', { t: w(6, 2, 'ADP in') + 0.1, size: 46 });
    K.txt(X + 620, 480, 'ATP–ADP translocase', { t: w(6, 2, 'translocase'), size: 42, font: 'k' });
    K.mnemonic(X, 790, ['Outer', '~is', 'Open ·', 'Inner', '~is', 'Impermeable'], [w(6, 3, 'Outer'), w(6, 3, 'Outer') + 0.2, w(6, 3, 'open'), w(6, 3, 'Inner'), w(6, 3, 'Inner') + 0.2, w(6, 3, 'impermeable')], { size: 64, wrap: 1840 });
  });
  cardF(c(6, 4), next(6), 3);
  damPage(c(6, 4), c(6, 5) - 0.1, 'The dam: the wall', { swap: { wall: w(6, 4, 'the wall') }, glow: { wall: w(6, 4, 'the whole chain') } });
  K.page(c(6, 5), next(6), () => {
    K.heading('Cristae', c(6, 5));
    let d = `M${X + 20} 330`; for (let i = 0; i < 6; i++) { const x0 = X + 20 + i * 160; d += ` L${x0 + 40} 330 L${x0 + 40} 640 Q ${x0 + 80} 700 ${x0 + 120} 640 L${x0 + 120} 330 L${x0 + 160} 330`; }
    K.path(d, { t: w(6, 5, 'folded'), dur: 1.2, width: 7, color: '#A8443C', sfx: false });
    for (let i = 0; i < 6; i++) [400, 500, 600].forEach((y, j) => K.path(`M${X + 66 + i * 160} ${y} a9 9 0 1 0 -18 0 a9 9 0 1 0 18 0`, { t: w(6, 5, 'more machines') + i * 0.08 + j * 0.05, dur: 0.15, width: 3, fill: YEL, instantFill: true, sfx: false }));
    K.txt(X, 230, 'folds of the INNER membrane', { t: w(6, 5, 'cristae'), size: 52 });
    K.txt(X, 760, 'more folds → more wall → [more machines]', { t: w(6, 5, 'More folds'), size: 54 });
    K.txt(X, 850, 'heart muscle: dense cristae', { t: w(6, 5, 'Heart muscle'), size: 50, color: SOFT });
  });

  // ===== VO07 The matrix and its own DNA [Cinema → Notebook → tip] =====
  F3(K.S[7], c(7, 2), 1, 30, 40);
  K.cine(K.S[7], c(7, 2) - 0.1, () => {
    K.cineTitle(K.S[7] + 0.2, 'The [matrix]', { y: 110 });
    [['pyruvate dehydrogenase', 'pyruvate'], ['Krebs cycle enzymes', 'Krebs'], ['β-oxidation of fats', 'beta-oxidation'], ['first steps of the urea cycle', 'urea'], ['its own DNA', 'own DNA']]
      .forEach(([s, cue], i) => K.txt(120, 330 + i * 95, '· ' + s, { t: w(7, 1, cue), size: 56 }));
  });
  card3(c(7, 2), c(7, 5), 1, 33);
  K.page(c(7, 2), c(7, 5) - 0.1, () => {
    K.heading('Matrix: memory trick', c(7, 2), { size: 62, y: 70 });
    K.mnemonic(X, 200, ['Please', 'Keep', 'Bringing', 'Up', '~DNA'], ['Please', 'Keep', 'Bringing', 'Up', 'DNA'].map(s => w(7, 2, s)), { size: 70 });
    K.txt(X, 310, 'PDH · Krebs · β-oxidation · urea cycle start · mtDNA', { t: w(7, 2, 'PDH'), size: 44, color: SOFT });
    K.txt(X, 420, 'mtDNA: [circular] · 13 proteins (chain + turbine)', { t: c(7, 3), size: 50 });
    K.txt(X, 490, 'the rest come from the nucleus', { t: w(7, 3, 'The rest'), size: 44, color: SOFT });
    const ped = (x0, momAff, t) => { const sh = a => a ? '#C9B8A4' : '#FFFDF7';
      K.path(`M${x0 + 40} 640 a36 36 0 1 0 -72 0 a36 36 0 1 0 72 0`, { t, dur: 0.3, width: 4, fill: sh(momAff), instantFill: true, sfx: false });
      K.box(x0 + 150, 604, 72, 72, t + 0.1, { fill: sh(!momAff), width: 4, sfx: false });
      K.path(`M${x0 + 40} 640 L${x0 + 150} 640 M${x0 + 95} 640 L${x0 + 95} 720 M${x0 - 5} 720 L${x0 + 205} 720`, { t: t + 0.2, dur: 0.3, width: 4, sfx: false });
      [x0 - 5, x0 + 100, x0 + 205].forEach((cx, i) => { K.path(`M${cx} 720 L${cx} 760`, { t: t + 0.4, dur: 0.1, width: 4, sfx: false });
        if (i === 1) K.box(cx - 30, 760, 60, 60, t + 0.5, { fill: sh(momAff), width: 4, sfx: false });
        else K.path(`M${cx + 30} 790 a30 30 0 1 0 -60 0 a30 30 0 1 0 60 0`, { t: t + 0.5, dur: 0.3, width: 4, fill: sh(momAff), instantFill: true, sfx: false }); }); };
    ped(X + 60, true, w(7, 4, 'from your mother')); ped(X + 620, false, w(7, 4, 'the egg'));
    K.txt(X, 860, 'mother → all children', { t: w(7, 4, 'from your mother') + 0.6, size: 46 });
    K.txt(X + 560, 860, 'father → none', { t: w(7, 4, 'the egg') + 0.6, size: 46 });
    K.txt(X, 950, 'the egg supplies the mitochondria', { t: w(7, 4, 'egg supplies'), size: 44, color: SOFT });
  });
  K.tipPage(c(7, 5), next(7), { title: 'IN YOUR EXAM', h: 500, lines: [
    ['Inner membrane: impermeable to H⁺', w(7, 5, 'impermeable'), { size: 52 }], ['holds the ETC + ATP synthase', w(7, 5, 'electron transport chain'), { size: 52, indent: 30 }],
    ['Matrix: TCA + β-oxidation enzymes', w(7, 5, 'The matrix'), { size: 52 }], ['+ mitochondrial DNA', w(7, 5, 'mitochondrial DNA'), { size: 52, indent: 30 }]] });

  // ===== VO08 Exam trap 1 [Notebook] =====
  card3(K.S[8], next(8), 1, 15);
  K.trap({ t0: K.S[8], t1: next(8), wrong: 'the OUTER membrane holds the H⁺ gradient', wrongT: w(8, 0, 'outer mitochondrial'), right: ['gradient across the INNER membrane', '(impermeable to H⁺)'], rightT: w(8, 1, "It's wrong"),
    why: [['outer membrane: porins = open doors', w(8, 1, 'porins')], ['Outer is Open · Inner is Impermeable', c(8, 2)]] });
  K.page(K.S[8], next(8), () => {
    const y = 900, t = w(8, 1, 'leak straight');
    K.path(`M${X} ${y} L${X + 100} ${y} M${X + 180} ${y} L${X + 300} ${y} M${X + 380} ${y} L${X + 500} ${y} M${X + 580} ${y} L${X + 680} ${y}`, { t, dur: 0.5, width: 8, color: '#A8443C', sfx: false });
    [X + 140, X + 340, X + 540].forEach((x, i) => K.arrow(x, y - 70, x, y + 70, t + 0.4 + i * 0.15, { bend: 0, color: RED, width: 4, sfx: false }));
    K.txt(X + 720, y - 30, 'H⁺ leak through', { t: t + 0.6, size: 44, color: RED });
  });

  // ===== VO09 Checkpoint 1 =====
  card3(K.S[9], next(9), 1, 11);
  K.mcq({ v: 9, t0: K.S[9], t1: next(9), title: 'Checkpoint 1', q: ['Which statement about the inner', 'mitochondrial membrane is correct?'], qT: c(9, 1), optSize: 46, optGap: 82,
    opts: [['A', 'freely permeable to small ions via porins'], ['B', 'impermeable to H⁺, except via ATP synthase etc.'], ['C', 'contains all the Krebs cycle enzymes'], ['D', 'fewer folds in heart muscle']],
    optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(9, 1, s)), answer: 1,
    why: [['A = the outer membrane', w(9, 3, 'A describes')], ['C: Krebs in the matrix · only SDH in the membrane', w(9, 3, 'C is nearly')], ['D: busy cells → MORE cristae', w(9, 3, 'D is the wrong')]] });

  // ===== VO10 Part 2: the staircase [Notebook → Cinema → Notebook → dam] =====
  card3(K.S[10], w(10, 1, 'Hand them') - 0.3, 2, 2);   // card steps aside for the candle shot, back for the graph
  card3(c(10, 2), next(10), 2, 2 + (c(10, 2) - K.S[10]) * 0.25);
  K.partTitle(K.S[10], w(10, 1, 'Hand them') - 0.4, 2, 'The staircase', 'the electron transport chain', c(10, 0) + 0.8);
  FL(w(10, 1, 'Hand them') - 0.3, c(10, 2), 5);
  K.cine(w(10, 1, 'Hand them') - 0.3, c(10, 2) - 0.1, () => {
    K.txt(120, 140, 'NADH: a pair of high-energy e⁻', { t: w(10, 1, 'Hand them') - 0.2, size: 58 });
    K.txt(120, 760, 'all at once → mostly [heat]', { t: w(10, 1, 'lost as heat'), size: 64, font: 'k' });
    K.txt(120, 870, '…like a candle', { t: w(10, 1, 'candle'), size: 58 });
  });
  K.page(c(10, 2), c(10, 3) + 0.2, () => {
    K.heading('Step by step', c(10, 2), { size: 62, y: 70 });
    stairGraph(c(10, 2), { axisT: c(10, 2) + 0.2, nadhT: w(10, 2, 'minus zero'), o2T: w(10, 2, 'plus zero'), stepsT: w(10, 2, 'step by step'), pumpT: w(10, 3, 'three of the big drops') });
    K.txt(X + 600, 300, 'rising redox potential ↓', { t: w(10, 2, 'rising redox'), size: 46, color: SOFT });
  });
  damPage(c(10, 3) + 0.2, next(10), 'The dam: the staircase', { real: ['wall'], swap: { stairs: w(10, 3, 'staircase') + 0.4, pumps: w(10, 3, 'pump protons') }, glow: { pumps: w(10, 3, 'enough energy') } });

  // ===== VO11 Complex I and ubiquinone [Cinema] =====
  const b11 = F3(K.S[11], next(11), 2, 0, 10);
  K.cine(K.S[11], next(11), () => {
    K.txt(120, 50, 'intermembrane space ↑', { t: K.S[11] + 0.2, size: 46 });
    K.txt(120, 990, 'matrix ↓', { t: K.S[11] + 0.4, size: 46 });
    lab(120, 600, 'NADH', 1400, 1010, Math.max(c(11, 0), b11(0.8)), { out: b11(4.5) });
    lab(120, 180, 'Complex I · NADH dehydrogenase', 1075, 360, w(11, 0, 'complex one'), { size: 56 });
    K.txt(160, 270, 'FMN · Fe–S clusters', { t: w(11, 0, 'FMN'), size: 48 });
    K.txt(120, 420, 'big drop → pumps [4 H⁺] out of the matrix', { t: c(11, 1), size: 52 });
    lab(120, 600, 'ubiquinone (Q)', 1348, 440, Math.max(w(11, 2, 'ubiquinone'), b11(6.6)), { size: 56 });
    K.txt(160, 690, 'small · fat-soluble · moves INSIDE the membrane', { t: w(11, 3, 'fat-soluble'), size: 46 });
    K.txt(160, 770, '= 1st mobile carrier', { t: w(11, 3, 'first mobile'), size: 52, font: 'k' });
    counter([['0', K.S[11] + 0.5], ['4', b11(6.7)]]);
  });

  // ===== VO12 Complex II: the side door [Cinema → Notebook → dam] =====
  const b12 = F3(K.S[12], c(12, 2), 2, 9.8, 18);
  K.cine(K.S[12], c(12, 2) - 0.1, () => {
    K.cineTitle(K.S[12] + 0.2, 'A second way in', { y: 60, size: 80 });
    lab(120, 230, 'Complex II = succinate dehydrogenase', 1190, 690, w(12, 0, 'Complex two'), { size: 52 });
    K.txt(160, 320, '(our old friend from Krebs)', { t: w(12, 0, 'old friend'), size: 46 });
    lab(120, 470, 'succinate → fumarate', 1193, 840, Math.max(w(12, 1, 'succinate to fumarate'), b12(12.5)), { size: 52 });
    K.txt(160, 560, 'e⁻ via FAD → straight to Q', { t: w(12, 1, 'through FAD'), size: 48 });
    counter([['4', K.S[12] + 0.5], ['+0', b12(13)]], { title: 'H⁺ pumped' });
  });
  card3(c(12, 2), next(12), 2, 14);
  K.page(c(12, 2), c(12, 3) - 0.1, () => {
    K.heading('Why complex II pumps nothing', c(12, 2), { size: 62, y: 70 });
    const g = stairGraph(c(12, 2), { fast: true }), yq = g.yE(0.03);
    K.arrow(g.sx + 60, yq + 120, g.sx + g.stepW - 10, yq + 6, w(12, 2, 'start much lower'), { color: '#3f8f5a', width: 6, bend: -0.15 });
    K.txt(g.sx - 40, yq + 130, 'succinate / FAD ≈ 0 V', { t: w(12, 2, 'start much lower') + 0.2, size: 44, color: '#3f8f5a' });
    K.txt(X + 560, 170, 'drop to Q: too small', { t: w(12, 2, 'drop is too small'), size: 50 });
    K.txt(X + 560, 240, '→ [no pump]', { t: w(12, 2, 'drop is too small') + 0.4, size: 54, font: 'k' });
  });
  damPage(c(12, 3), next(12), 'The dam: a side stream', { real: ['wall', 'stairs', 'pumps'], side: true, cue: { side: w(12, 3, 'joins the staircase') }, swap: { side: w(12, 3, 'skips') },
    glow: { side: w(12, 4, 'miss complex') }, extra: () => K.txt(X + 30, 1000, 'FADH₂ skips pump I (4 H⁺) → less ATP than NADH', { t: w(12, 4, 'less ATP'), size: 44, font: 'k' }) });

  // ===== VO13 Complex III, cytochrome c, complex IV [Cinema → Notebook → Cinema] =====
  const b13 = F3(K.S[13], c(13, 3), 2, 18, 28);
  K.cine(K.S[13], c(13, 3) - 0.1, () => {
    K.txt(120, 40, 'both roads meet at Q', { t: c(13, 0), size: 56 });
    lab(120, 130, 'Complex III · cytochrome bc₁', 1292, 300, Math.max(w(13, 0, 'complex three'), b13(19)), { size: 54, out: b13(23.5) });
    K.txt(160, 220, '+4 H⁺', { t: c(13, 1), size: 60, font: 'k', out: b13(23.5) });
    const tc = Math.max(w(13, 2, 'cytochrome c'), b13(24.2));
    lab(120, 600, 'cytochrome c', 1243, 330, tc, { size: 58 });
    K.txt(160, 690, 'water-soluble · skates on the IMS face', { t: Math.max(w(13, 2, 'water-soluble'), tc + 0.6), size: 46 });
    K.txt(160, 770, '= 2nd mobile carrier', { t: Math.max(w(13, 2, 'second mobile') + 0.3, tc + 1.2), size: 52, font: 'k' });
    counter([['4', K.S[13] + 0.3], ['8', b13(23)]]);
  });
  card3(c(13, 3), c(13, 4), 2, 24);
  K.page(c(13, 3), c(13, 4) - 0.1, () => {
    K.heading('Two mobile carriers', c(13, 3), { size: 62, y: 70 });
    K.mnemonic(X, 210, ['Q', '~in the', 'lipid ·', 'C', '~in the', 'space'], [w(13, 3, 'Q in'), w(13, 3, 'Q in') + 0.2, w(13, 3, 'lipid'), w(13, 3, 'C in'), w(13, 3, 'C in') + 0.2, w(13, 3, 'space')], { size: 76 });
    const t = w(13, 3, 'Q in');
    K.path(`M${X} 560 L${X + 1000} 556`, { t, dur: 0.4, width: 6, color: '#A8443C', sfx: false });
    K.path(`M${X} 720 L${X + 1000} 716`, { t, dur: 0.4, width: 6, color: '#A8443C', sfx: false });
    K.txt(X + 1010, 610, 'bilayer', { t: t + 0.3, size: 40, color: SOFT, align: 'right' });
    K.path(`M${X + 330} 638 a30 30 0 1 0 -60 0 a30 30 0 1 0 60 0`, { t: t + 0.4, dur: 0.3, width: 4, fill: YEL, instantFill: true, sfx: false });
    K.txt(X + 280, 606, 'Q', { t: t + 0.5, size: 48, font: 'k', silent: true });
    K.arrow(X + 350, 640, X + 520, 640, t + 0.6, { bend: 0, sfx: false });
    K.path(`M${X + 720} 500 a36 36 0 1 0 -72 0 a36 36 0 1 0 72 0`, { t: w(13, 3, 'C in'), dur: 0.3, width: 4, fill: '#E58C82', instantFill: true, sfx: false });
    K.txt(X + 670, 466, 'c', { t: w(13, 3, 'C in') + 0.1, size: 48, font: 'k', silent: true });
    K.txt(X + 560, 380, 'intermembrane space', { t: w(13, 3, 'space'), size: 42, color: SOFT });
    K.txt(X, 800, 'Q: fat-soluble, inside the membrane · cyt c: water-soluble, on its surface', { t: w(13, 3, 'space') + 0.5, size: 40, color: SOFT });
  });
  const b13b = F3(c(13, 4), next(13), 2, 27.8, 33);
  K.cine(c(13, 4), next(13), () => {
    lab(120, 120, 'Complex IV · cytochrome c oxidase', 1389, 280, w(13, 4, 'complex four'), { size: 54 });
    K.txt(160, 210, 'Cu · haem a, a₃', { t: w(13, 4, 'copper'), size: 50 });
    K.txt(160, 300, '+2 H⁺', { t: w(13, 4, 'two protons'), size: 60, font: 'k' });
    K.txt(120, 820, '4 + 4 + 2', { t: Math.max(w(13, 4, 'two protons'), b13b(31.4)), size: 64, font: 'k' });
    counter([['8', c(13, 4) + 0.2], ['10', b13b(31.4)]]);
  });

  // ===== VO14 Oxygen at the bottom [Cinema → Cinema → Notebook → exam] =====
  FL(K.S[14], c(14, 1), 5, { off: 60 });
  K.cine(K.S[14], c(14, 1) - 0.1, () => { K.cineTitle(K.S[14] + 0.2, 'At the bottom: [oxygen]', { y: 120 }); K.txt(120, 880, 'the final electron acceptor', { t: w(14, 0, 'final electron'), size: 62 }); });
  const b14 = F3(c(14, 1), c(14, 2), 2, 33.5, 40);
  K.cine(c(14, 1), c(14, 2) - 0.1, () => {
    lab(120, 300, 'O₂', 1296, 640, Math.max(c(14, 1), b14(34)), { size: 64 });
    K.txt(120, 120, 'O₂ + 4e⁻ + 4H⁺ → [2 H₂O]', { t: Math.max(w(14, 1, 'two water'), b14(35.5)), size: 72, font: 'k' });
    K.txt(120, 440, 'H⁺ from the matrix (used, not pumped)', { t: w(14, 1, 'four protons'), size: 46 });
    lab(120, 820, 'water of metabolism', 1155, 880, Math.max(w(14, 1, 'water of metabolism'), b14(37.5)), { size: 56 });
  });
  card3(c(14, 2), c(14, 4), 2, 39);
  K.worked({ t0: c(14, 2), t1: c(14, 4) - 0.1, title: 'How much energy fell?', given: [['NADH −0.32 V → O₂ +0.82 V · n = 2 · F = 96.5', c(14, 2) + 0.4]],
    steps: [['ΔE0′ = 0.82 − (−0.32) = 1.14 V', w(14, 2, 'drop of about')], ['ΔG0′ = −nFΔE0′ = −2 × 96.5 × 1.14', w(14, 2, 'delta G')]],
    answer: ['ΔG0′ ≈ −220 kJ/mol', w(14, 2, 'two hundred and twenty')] });
  K.page(c(14, 3), c(14, 4) - 0.1, () => {
    K.txt(X, 780, '1 ATP needs ≈ +30.5 kJ/mol', { t: w(14, 3, 'thirty kilojoules'), size: 56 });
    K.txt(X, 870, '→ room for a few ATP per NADH · the rest = [heat]', { t: w(14, 3, 'room for a few'), size: 52 });
  });
  cardF(c(14, 4), next(14), 5, { off: 40 });
  K.page(c(14, 4), next(14), () => {
    stk(X - 20, 120, 1040, 330, c(14, 4), 'O₂ = terminal electron acceptor\nreduced to WATER\nby cytochrome c oxidase (complex IV)', { size: 54, ding: true, gap: 82 });
    K.txt(X, 500, 'in your exam, write ↑', { t: c(14, 4) + 0.5, size: 44, color: SOFT });
    const t = w(14, 4, 'reduced to water');   // the dam's bottom pool gets its real name
    K.path(`M${X + 60} 620 L${X + 220} 620 L${X + 220} 700 L${X + 380} 700 L${X + 380} 800`, { t: c(14, 4) + 0.6, dur: 0.6, width: 6, sfx: false });
    K.path(`M${X + 330} 845 a110 32 0 1 0 220 0 a110 32 0 1 0 -220 0`, { t: c(14, 4) + 1.0, dur: 0.4, width: 3, color: WATER, fill: POOL, sfx: false });
    K.txt(X + 600, 760, 'bottom pool', { t: c(14, 4) + 1.1, size: 48 });
    K.path(`M${X + 596} 790 L${X + 800} 785`, { t, dur: 0.3, width: 4, color: RED });
    K.txt(X + 600, 820, 'OXYGEN → WATER', { t: t + 0.3, size: 52, font: 'k' });
    K.txt(X, 560, 'the dam:', { t: c(14, 4) + 0.6, size: 46, color: SOFT });
  });

  // ===== VO15 Counting the protons [Notebook → Cinema → dam] =====
  card3(K.S[15], c(15, 3), 2, 41);
  K.page(K.S[15], c(15, 3) - 0.1, () => {
    K.heading('Count the protons', c(15, 0));
    K.chain(X + 110, 260, [{ label: 'I · 4', t: w(15, 0, 'Complex one') }, { label: 'II · 0', t: w(15, 0, 'Complex two') }, { label: 'III · 4', t: w(15, 0, 'Complex three') }, { label: 'IV · 2', t: w(15, 0, 'Complex four') }], { step: 260, size: 64 });
    K.mnemonic(X, 410, ['4-0-4-2', '~=', 'For', '~nothing?', 'For', '~two.'], [c(15, 1), w(15, 1, 'For nothing'), w(15, 1, 'For nothing'), w(15, 1, 'nothing?'), w(15, 1, 'For two'), w(15, 1, 'two.')], { size: 70 });
    K.txt(X, 600, 'NADH: 4 + 4 + 2 = [10 H⁺]', { t: w(15, 2, 'ten protons'), size: 64, font: 'k' });
    K.txt(X, 710, 'FADH₂: 4 + 2 = [6 H⁺]', { t: w(15, 2, 'so six'), size: 64, font: 'k' });
    K.txt(X + 640, 724, '(skips complex I)', { t: w(15, 2, 'skip complex one'), size: 44, color: SOFT });
  });
  const b15 = F3(c(15, 3), w(15, 3, 'The reservoir') - 0.1, 2, 40, 45);
  K.cine(c(15, 3), w(15, 3, 'The reservoir') - 0.2, () => {
    K.txt(120, 60, 'out of the matrix ↑ into the intermembrane space', { t: w(15, 3, 'Out of the matrix'), size: 54 });
    K.txt(120, 960, 'matrix: few H⁺', { t: Math.max(w(15, 3, 'Out of the matrix'), b15(42)), size: 54 });
  });
  cardF(w(15, 3, 'The reservoir') - 0.1, next(15), 1, { off: 30 });
  damPage(w(15, 3, 'The reservoir') - 0.1, next(15), 'The dam: the reservoir', { real: ['wall', 'stairs', 'pumps', 'pool'], swap: { res: w(15, 3, 'space between') } });

  // ===== VO16 Exam trap 2 [Notebook] =====
  card3(K.S[16], next(16), 2, 43);
  K.trap({ t0: K.S[16], t1: next(16), wrong: 'the chain pumps H⁺ INTO the matrix', wrongT: w(16, 0, 'Students write'), right: ['H⁺ pumped OUT of matrix → IMS', 'matrix = alkaline, negative'], rightT: c(16, 1),
    why: [['F₁ head is in the matrix: H⁺ flow back in to turn it', c(16, 2)]] });
  K.page(K.S[16], next(16), () => {
    const t = w(16, 1, 'alkaline'), y = 930;
    K.path(`M${X} ${y} L${X + 560} ${y - 3} M${X} ${y + 40} L${X + 560} ${y + 37}`, { t, dur: 0.4, width: 6, color: '#A8443C', sfx: false });
    [X + 120, X + 280, X + 440].forEach((x, i) => K.arrow(x, y + 80, x, y - 50, t + 0.3 + i * 0.12, { bend: 0, color: RED, width: 5, sfx: false }));
    K.txt(X + 620, y - 90, '+ · acid (IMS)', { t: t + 0.6, size: 46 });
    K.txt(X + 620, y + 10, '− · alkaline (matrix)', { t: t + 0.8, size: 46 });
  });

  // ===== VO17 Checkpoint 2 =====
  card3(K.S[17], next(17), 2, 13);
  K.mcq({ v: 17, t0: K.S[17], t1: next(17), title: 'Checkpoint 2', q: ['Electrons from succinate enter where, and', 'how many H⁺ do they pump per pair?'], qT: c(17, 1),
    opts: [['A', 'at complex I · 10'], ['B', 'at Q, via complex II · 6'], ['C', 'at cytochrome c · 2'], ['D', 'at complex IV · 4']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(17, 1, s)), answer: 1,
    extra: y => { const t = w(17, 3, 'skip complex one');
      K.txt(X, y, 'I · 4', { t, size: 54, font: 'k', color: '#9a938a' }); K.path(`M${X - 6} ${y + 34} L${X + 112} ${y + 30}`, { t: t + 0.3, dur: 0.3, width: 6, color: RED });
      K.txt(X + 150, y, '→  III · 4  +  IV · 2  =  [6 H⁺]', { t: w(17, 3, 'Six'), size: 54, font: 'k' }); } });

  // ===== VO18 Part 3: the reservoir pushes back [Cinema → Notebook → gauge → dam] =====
  FL(K.S[18], c(18, 1), 1, { off: 120 });
  K.cine(K.S[18], c(18, 1) - 0.1, () => K.cineTitle(K.S[18] + 0.2, 'The [turbine]', { part: 'Part 3' }));
  card3(c(18, 1), c(18, 3), 2, 44);
  K.page(c(18, 1), c(18, 3) - 0.1, () => {
    K.heading('The missing link', c(18, 1));
    K.txt(X, 260, 'searched for: a high-energy molecule', { t: w(18, 1, 'high-energy molecule'), size: 54 });
    K.cross(X + 860, 290, w(18, 1, 'never found'));
    K.txt(X, 380, 'the link = [the gradient itself]', { t: w(18, 1, 'gradient itself'), size: 66, font: 'k' });
    K.txt(X, 540, 'Peter Mitchell · chemiosmotic theory', { t: w(18, 2, 'chemiosmotic'), size: 54 });
    K.txt(X, 650, 'pumped H⁺ = a store of energy across the inner membrane', { t: w(18, 2, 'store of energy'), size: 44 });
    K.txt(X, 760, '= proton-motive force', { t: w(18, 2, 'proton-motive'), size: 72, font: 'k' });
    K.underline(X, 850, K.measure('= proton-motive force', 72, 'k'), w(18, 2, 'proton-motive') + 0.5);
  });
  card3(c(18, 3), c(18, 4), 2, 42);
  K.page(c(18, 3), c(18, 4) - 0.1, () => {
    K.heading('Proton-motive force', c(18, 3), { size: 62, y: 70 });
    const bx = X + 120, base = 900, t1 = w(18, 3, 'pH gradient'), t2 = w(18, 3, 'a voltage');
    K.path(`M${bx - 20} ${base} L${bx + 200} ${base}`, { t: c(18, 3), dur: 0.3, width: 6, sfx: false });
    K.box(bx, base - 520, 180, 520, t2, { fill: '#F3C9A8', sfx: false });
    K.box(bx, base - 650, 180, 130, t1, { fill: '#BFE0E8', sfx: false });
    K.txt(bx + 230, base - 650, 'ΔpH · matrix alkaline', { t: t1 + 0.2, size: 52 });
    K.txt(bx + 230, base - 330, 'Δψ · matrix negative', { t: t2 + 0.2, size: 52 });
    K.txt(bx + 230, base - 260, '(most of it)', { t: w(18, 3, 'most of it'), size: 44, color: SOFT });
    K.path(`M${bx - 40} ${base - 650} L${bx - 60} ${base - 650} L${bx - 60} ${base} L${bx - 40} ${base}`, { t: w(18, 3, 'roughly two hundred'), dur: 0.4, width: 5, sfx: false });
    K.txt(bx + 230, base - 80, 'together ≈ [200 mV]', { t: w(18, 3, 'roughly two hundred'), size: 62, font: 'k' });
  });
  damPage(c(18, 4), w(19, 0, 'ATP synthase') + 1.6, 'The dam: only one door', { real: ['wall', 'stairs', 'pumps', 'pool', 'res'], swap: { turb: w(19, 0, 'ATP synthase'), power: w(19, 0, 'ATP synthase') + 0.6 },
    glow: { turb: w(18, 4, 'one door') }, extra: () => { const t = w(18, 4, 'Both pushes'), P = (x, y) => [DX + x * DS, DY + y * DS];
      [[985, 450], [985, 632]].forEach(([x, y], i) => { const [x1, y1] = P(x, y), [x2, y2] = P(640, y); K.arrow(x1, y1, x2, y2, t + i * 0.2, { bend: 0, color: RED, width: 6, sfx: i ? false : undefined }); });
      K.txt(DX + 790 * DS, DY + 462 * DS, 'pressure', { t: t + 0.5, size: 42, color: RED }); } });

  // ===== VO19 ATP synthase: F0 and F1 [Cinema] =====
  cardF(K.S[19], w(19, 0, 'ATP synthase') + 1.6, 4);
  const rotorEnd = w(19, 0, 'ATP synthase') + 1.6 + 3.2;
  FL(w(19, 0, 'ATP synthase') + 1.6, rotorEnd, 4);
  K.cine(w(19, 0, 'ATP synthase') + 1.6, rotorEnd - 0.1, () => { K.txt(120, 820, 'a rotary motor', { t: w(19, 0, 'ATP synthase') + 1.8, size: 72, font: 'k' }); K.txt(120, 920, 'two pieces: F₀ + F₁', { t: w(19, 0, 'ATP synthase') + 2.3, size: 56 }); });
  const c19 = F3(rotorEnd, c(19, 3), 3, 0, 12);
  K.cine(rotorEnd, c(19, 3) - 0.1, () => {
    lab(120, 130, 'F₀ · in the membrane', 1155, 295, Math.max(w(19, 1, 'F zero'), rotorEnd + 0.3), { size: 60 });
    K.txt(160, 220, 'H⁺ channel · ring of c subunits', { t: Math.max(w(19, 1, 'proton channel'), rotorEnd + 0.6), size: 48 });
    lab(120, 400, 'H⁺ in (from the IMS)', 1363, 208, Math.max(w(19, 1, 'turns as protons'), c19(1.2)), { size: 48 });
    lab(120, 700, 'F₁ · in the matrix', 1045, 810, w(19, 2, 'F one'), { size: 60 });
    K.txt(160, 790, 'α₃β₃ around a central stalk', { t: w(19, 2, 'Three alpha'), size: 48 });
    K.txt(160, 870, 'β = where [ATP is made]', { t: w(19, 2, 'beta subunits are'), size: 54 });
  });
  card3(c(19, 3), next(19), 3, 6);
  K.page(c(19, 3), next(19), () => {
    K.heading('Memory trick', c(19, 3));
    K.mnemonic(X, 280, ['Zero', '~spins in the wall'], [w(19, 3, 'Zero'), w(19, 3, 'spins')], { size: 78 });
    K.mnemonic(X, 420, ['One', '~makes the ATP'], [w(19, 3, 'One makes'), w(19, 3, 'makes the')], { size: 78 });
    K.txt(X, 640, 'F₀ = letter O · oligomycin (blocks it)', { t: w(19, 4, 'letter O'), size: 54 });
    K.txt(X, 730, 'most people say "zero" anyway', { t: w(19, 4, 'Most people'), size: 46, color: SOFT });
  });

  // ===== VO20 Rotary catalysis: Let Them Out [Cinema → Notebook → tip] =====
  const c20 = F3(K.S[20], c(20, 3), 3, 12, 25.5);
  K.cine(K.S[20], c(20, 3) - 0.1, () => {
    K.txt(120, 60, 'c-ring + γ stalk [spin]', { t: c(20, 0), size: 64, font: 'k' });
    K.txt(120, 150, 'the head (α₃β₃) stays still', { t: w(20, 0, 'The head'), size: 52 });
    K.txt(120, 960, 'bent stalk squeezes each β in turn', { t: c(20, 1), size: 52 });
    // β states held between γ crossings (3D seconds 14.5-17.05): anchors from proj3d at 15.5
    const s1 = Math.max(c20(14.6), w(20, 2, 'Loose')), e1 = c20(17.0);
    if (e1 > s1 + 0.6) { lab(1620, 210, 'L', 1550, 340, s1, { size: 64, out: e1 }); lab(1420, 930, 'T', 1255, 860, s1 + 0.3, { size: 64, out: e1 }); lab(640, 230, 'O', 880, 330, s1 + 0.6, { size: 64, out: e1 }); }
    K.txt(120, 400, 'Loose: grabs ADP + Pi', { t: w(20, 2, 'Loose'), size: 52 });
    K.txt(120, 480, 'Tight: makes ATP', { t: w(20, 2, 'Tight'), size: 52 });
    K.txt(120, 560, 'Open: lets ATP go', { t: w(20, 2, 'Open'), size: 52 });
    // released (gold) ATP: WHITE ink circles, at the 3D moments it floats out
    [[14.2, 798, 213], [20.7, 1741, 266], [24.2, 785, 233]].forEach(([s, x, y]) => { const t = c20(s);
      if (t > K.S[20] + 0.3 && t < c(20, 3) - 0.8) K.circle(x, y, 60, 54, t, { color: '#FFFFFF', width: 6, hl: false, out: t + 1.2, sfx: false }); });
  });
  card3(c(20, 3), c(20, 6), 3, 20);
  K.page(c(20, 3), c(20, 6) - 0.1, () => {
    K.heading('Binding change', c(20, 3), { size: 62, y: 70 });
    K.mnemonic(X, 190, ['Loose', '~·', 'Tight', '~·', 'Open', '~=', 'Let', 'Them', 'Out'], [w(20, 3, 'Loose'), w(20, 3, 'Tight'), w(20, 3, 'Tight'), w(20, 3, 'Open'), w(20, 3, 'Open'), w(20, 3, 'Let'), w(20, 3, 'Let'), w(20, 3, 'Them'), w(20, 3, 'Out')], { size: 56 });
    const cx = X + 300, cy = 590, R = 190, t0 = w(20, 3, 'Loose'), pts = [[cx, cy - R], [cx + R * 0.87, cy + R * 0.5], [cx - R * 0.87, cy + R * 0.5]];
    [['L', 'ADP + Pi in'], ['T', 'ATP forms'], ['O', 'ATP out']].forEach(([n, s], i) => { const [x, y] = pts[i];
      K.path(`M${x + 50} ${y} a50 50 0 1 0 -100 0 a50 50 0 1 0 100 0`, { t: t0 + i * 0.5, dur: 0.3, width: 5, fill: '#FFFDF7', sfx: false });
      K.txt(x, y - 36, n, { t: t0 + i * 0.5 + 0.1, size: 56, font: 'k', align: 'center', silent: true });
      K.txt(i === 2 ? x - 70 : x + 70, i === 0 ? y - 30 : y + 50, s, { t: t0 + i * 0.5 + 0.3, size: 42, align: i === 2 ? 'right' : undefined, color: SOFT });
      const [x2, y2] = pts[(i + 1) % 3];
      K.arrow(x + (x2 - x) * 0.3, y + (y2 - y) * 0.3, x + (x2 - x) * 0.7, y + (y2 - y) * 0.7, t0 + i * 0.5 + 0.4, { bend: -0.15, sfx: false }); });
    K.txt(X + 640, 480, 'making the bond: easy', { t: w(20, 4, 'tight site is easy'), size: 46 });
    K.txt(X + 640, 550, 'energy → [opening] the site', { t: w(20, 4, 'opening the site'), size: 46 });
    K.txt(X + 640, 620, 'to release ATP', { t: w(20, 4, 'release the ATP'), size: 46 });
    K.txt(X + 640, 780, '1 turn = [3 ATP]', { t: c(20, 5), size: 64, font: 'k' });
  });
  K.tipPage(c(20, 6), next(20), { title: 'IN YOUR EXAM', h: 580, lines: [
    ['H⁺ flow through F₀ rotates', c(20, 6), { size: 52 }], ['the c-ring + γ subunit', w(20, 6, 'c-ring'), { size: 52, indent: 30 }],
    ['→ shape changes in β (F₁)', w(20, 6, 'conformational'), { size: 52 }], ['= binding-change mechanism', w(20, 6, 'binding-change'), { size: 52 }],
    ['(rotary catalysis)', w(20, 6, 'rotary catalysis'), { size: 52, indent: 30 }]] });

  // ===== VO21 P/O ratios [Notebook → dam] =====
  card3(K.S[21], c(21, 5), 3, 26);
  K.worked({ t0: K.S[21], t1: c(21, 5) - 0.1, title: 'P/O ratios', given: [['≈ 3 H⁺ turn the rotor + 1 H⁺ imports phosphate', c(21, 1)]],
    steps: [['≈ 4 H⁺ per ATP', w(21, 1, 'four protons per ATP')], ['NADH: 10 ÷ 4 = 2.5', w(21, 2, 'Ten divided')], ['FADH₂: 6 ÷ 4 = 1.5', w(21, 3, 'Six divided')]],
    answer: ['P/O: 2.5 · 1.5', w(21, 4, 'About two point five')] });
  K.page(K.S[21], c(21, 5) - 0.1, () => K.txt(X, 900, 'P/O = ATP made per O atom reduced (per 2 e⁻)', { t: w(21, 4, 'ATP made per oxygen'), size: 48, color: SOFT }));
  cardF(c(21, 5), next(21), 2, { off: 50 });
  damPage(c(21, 5), next(21), 'The dam: two streams', { real: ['wall', 'stairs', 'pumps', 'pool', 'res', 'turb', 'power', 'side'], side: true,
    glow: { side: w(21, 5, 'FADH2 water'), pumps: w(21, 5, 'below the first') } });

  // ===== VO22 Worked example: count the ATP [Notebook] =====
  card3(K.S[22], c(22, 2), 3, 28);
  K.worked({ t0: K.S[22], t1: c(22, 2) - 0.1, title: '1 acetyl-CoA', steps: [['3 NADH × 2.5 = 7.5', w(22, 1, 'Three NADH')], ['1 FADH₂ × 1.5 = 1.5', w(22, 1, 'One FADH2')], ['1 GTP = 1', w(22, 1, 'Plus one GTP')]],
    answer: ['= 10 ATP', w(22, 1, 'Ten.')] });
  card3(c(22, 2), next(22), 3, 10);
  K.page(c(22, 2), next(22), () => {
    K.heading('1 glucose, all the way', c(22, 2), { size: 62, y: 60 });
    K.table(X - 20, 170, [{ cells: ['', 'NADH', 'FADH₂', 'ATP/GTP'], t: c(22, 2) + 0.4 }, { cells: ['Glycolysis', '2', '–', '2'], t: w(22, 3, 'Glycolysis') },
      { cells: ['PDH', '2', '–', '–'], t: w(22, 3, 'Pyruvate') }, { cells: ['Krebs × 2', '6', '2', '2'], t: w(22, 3, 'Two turns') },
      { cells: ['Total', '10', '2', '4'], t: c(22, 4) }], { cols: [300, 220, 220, 260], rowH: 86, size: 50 });
    K.txt(X, 630, '10 × 2.5 = 25', { t: w(22, 4, 'Ten times'), size: 56, font: 'k' });
    K.txt(X + 360, 630, '2 × 1.5 = 3', { t: w(22, 4, 'Two FADH2'), size: 56, font: 'k' });
    K.txt(X + 680, 630, '+ 4 →', { t: w(22, 4, 'Plus four'), size: 56, font: 'k' });
    K.txt(X + 850, 610, '32', { t: w(22, 4, 'Thirty-two'), size: 90, font: 'k' });
    K.circle(X + 895, 665, 80, 60, w(22, 4, 'Thirty-two') + 0.3);
    stk(X - 10, 790, 1000, 190, w(22, 5, 'One catch'), 'cytosolic NADH: the shuttle decides\n→ 30–32 (next video)', { size: 50, gap: 66 });
  });

  // ===== VO23 Exam trap 3 [Notebook] =====
  card3(K.S[23], next(23), 3, 2);
  K.trap({ t0: K.S[23], t1: next(23), wrong: '3 · 2 · 38  (per NADH · FADH₂ · glucose)', wrongT: w(23, 0, 'three ATP per NADH'), right: ['2.5 · 1.5 · 30–32'], rightT: w(23, 1, 'two and a half'),
    why: [['old count ignored the H⁺ for phosphate import', w(23, 1, 'ignored the proton')], ['and assumed whole numbers', w(23, 1, 'whole numbers')], ['question gives ratios? use theirs', c(23, 2)]] });

  // ===== VO24 Viva [Notebook] =====
  K.theoOut(K.S[24] - 0.2, next(24));
  K.page(K.S[24], next(24), () => {
    const t0 = K.S[24], p = K.pause(24), x = 760;
    K.txt(x, 60, 'VIVA', { t: t0 + 0.1, size: 56, font: 'k', color: RED });
    K.txt(x + 170, 74, 'answer out loud first', { t: t0 + 0.5, size: 44, color: SOFT });
    K.box(x, 150, 1060, 130, c(24, 1) - 0.2, { fill: '#FFFDF7' });
    K.txt(x + 40, 172, 'Explain the chemiosmotic theory.', { t: c(24, 1), size: 64, font: 'k' });
    if (p) ['5', '4', '3', '2', '1'].forEach((n, i) => { K.txt(380, 120, n, { t: p.t0 + i, size: 220, font: 'k', pop: true, out: p.t0 + i + 0.8, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    K.txt(x, 330, 'three marking points', { t: c(24, 3), size: 46, color: SOFT });
    [[['e⁻ flow → I, III, IV pump H⁺ out of the matrix', 'across the H⁺-impermeable inner membrane'], 4, 'pump protons'],
      [['→ proton-motive force = ΔpH + Δψ', 'matrix alkaline + negative'], 5, 'proton-motive force'],
      [['H⁺ back through ATP synthase: F₀ turns → F₁ makes ATP', 'oxidation + phosphorylation coupled by the gradient'], 6, 'flow back']]
      .forEach(([ls, l, cue], i) => { const y = 410 + i * 200, t = w(24, l, cue);
        K.txt(x, y - 4, (i + 1) + '.', { t: c(24, l), size: 56, font: 'k', color: SOFT });
        ls.forEach((s, j) => K.txt(x + 60, y + j * 62, s, { t: t + j * 0.5, size: j ? 42 : 48, color: j ? SOFT : undefined }));
        K.tick(x + 1000, y + 40, K.lineEnd(24, l) - 0.4);
        K.txt(x + 1070, y + 70, '1 mark', { t: K.lineEnd(24, l) - 0.3, size: 40, color: RED, align: 'right' }); });
    dam({ x: 110, y: 450, s: 0.6, t: t0 + 0.3, draw: 0.3, labels: false, analogy: false, glow: { pumps: w(24, 4, 'pump protons'), res: w(24, 5, 'proton-motive force'), turb: w(24, 6, 'flow back') } });
    K.txt(120, 950, 'pumps → reservoir → turbine', { t: c(24, 6), size: 44, color: SOFT });
  });

  // ===== VO25 Checkpoint 3 =====
  card3(K.S[25], next(25), 3, 22);
  K.mcq({ v: 25, t0: K.S[25], t1: next(25), title: 'Checkpoint 3', q: ['2 NADH + 1 FADH₂ enter the chain.', 'Modern P/O ratios: how many ATP?'], qT: c(25, 1),
    opts: [['A', '5.5'], ['B', '6.5'], ['C', '8'], ['D', '9']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(25, 1, s)), answer: 1,
    why: [['2 × 2.5 + 1 × 1.5 = 6.5', w(25, 3, 'Two NADH')]],
    extra: y => { const t = w(25, 3, 'C is what'); K.txt(X, y + 70, 'old: 2 × 3 + 2 = 8', { t, size: 46, color: '#9a938a' });
      K.path(`M${X - 6} ${y + 102} L${X + K.measure('old: 2 × 3 + 2 = 8', 46) + 6} ${y + 98}`, { t: t + 0.6, dur: 0.3, width: 5, color: RED }); } });

  // ===== VO26 Recap (one screenshot-able page) + final question =====
  K.theoOut(K.S[26] - 0.2, next(26));
  K.page(K.S[26], c(26, 7) - 0.1, () => {
    K.heading('Recap', c(26, 0), { x: 100, y: 40, size: 66 });
    dam({ x: 140, y: 150, s: 0.72, t: c(26, 0) + 0.2, draw: 0.3, size: 30, analogy: false, side: true, real: ['wall', 'stairs', 'pumps', 'pool', 'res', 'turb', 'power', 'side'] });
    const S6 = [['Outer = Open', 'Inner = Impermeable', w(26, 1, 'Outer is open')], ['Please Keep Bringing', 'Up DNA', w(26, 1, 'Please Keep')],
      ['Q in the lipid', 'C in the space', w(26, 2, 'Q in the lipid')], ['4-0-4-2', 'For nothing? For two.', w(26, 3, 'For nothing')],
      ['Zero spins in the wall', 'One makes the ATP', w(26, 4, 'Zero spins')], ['Loose · Tight · Open', 'Let Them Out', w(26, 4, 'Let Them Out')]];
    S6.forEach(([a, b, t], i) => { const x = 880 + (i % 2) * 520, y = 150 + Math.floor(i / 2) * 165, p = K.sticky(x, y, 470, 130, t, { ding: false });
      K.txt(p.x - 10, p.y - 12, a, { t: t + 0.2, size: 42, font: 'k', color: INK, silent: true }); K.txt(p.x - 10, p.y + 38, b, { t: t + 0.4, size: 42, font: 'k', color: INK, silent: true }); });
    K.txt(100, 760, '10 H⁺ per NADH · 6 per FADH₂ · ≈ 4 H⁺ per ATP', { t: w(26, 3, 'Ten per NADH'), size: 56, font: 'k' });
    K.txt(100, 850, 'P/O 2.5 · 1.5 · 10 per acetyl-CoA · [30–32] per glucose', { t: c(26, 5), size: 56, font: 'k' });
    K.txt(100, 940, 'mtDNA: maternal · O₂ → water at complex IV · the gradient is the link', { t: w(26, 4, 'The gradient is the link'), size: 44, color: SOFT });
    K.txt(1500, 990, 'free mnemonic PDF ↓', { t: w(26, 6, 'free'), size: 48 });
    K.box(1480, 982, 380, 76, w(26, 6, 'free') + 0.3, { width: 4, color: SOFT, sfx: false });
  });
  K.page(c(26, 7), next(26), () => {
    const s = K.sticky(860, 130, 960, 560, c(26, 7), { title: 'Final question' });
    K.txt(s.x, s.y + 10, 'The inner membrane springs a leak:', { t: w(26, 7, 'springs a leak'), size: 50, font: 'k', silent: true });
    K.txt(s.x, s.y + 90, 'H⁺ flow back in without ATP synthase.', { t: w(26, 7, 'without going'), size: 50, font: 'k', silent: true });
    K.txt(s.x, s.y + 200, 'O₂ use? ATP?', { t: w(26, 7, 'oxygen use'), size: 64, font: 'k', silent: true });
    K.txt(s.x, s.y + 300, 'Use the dam.', { t: w(26, 7, 'Use the dam'), size: 56, font: 'k', silent: true });
    K.txt(900, 780, 'answer in the comments ↓', { t: w(26, 7, 'Use the dam') + 0.4, size: 60 });
    // cracked dam wall sketch on the left
    const t = c(26, 7) + 0.3;
    K.path('M300 260 L400 256 L420 900 L280 904 Z', { t, dur: 0.5, width: 6, fill: STONE, sfx: false });
    K.path('M420 330 C 520 320 600 340 700 325 L700 900 L420 900', { t: t + 0.2, dur: 0.5, width: 3, color: WATER, fill: POOL, sfx: false });
    K.path('M350 300 L330 400 L372 470 L340 560 L380 640', { t: w(26, 7, 'springs a leak'), dur: 0.6, width: 6, color: RED });
    [[300, 480], [280, 560], [300, 640]].forEach(([x, y], i) => K.arrow(x + 40, y, x - 80, y + 30, w(26, 7, 'flow back in') + i * 0.2, { color: WATER, width: 6, bend: 0.2, sfx: false }));
    K.txt(160, 940, 'leak?', { t: w(26, 7, 'springs a leak') + 0.4, size: 56, color: RED });
  });

  // ===== VO27 End screen =====
  K.endScreen(K.S[27], { title: 'Shuttles, inhibitors\n& uncouplers', titleT: w(27, 0, 'break the dam'), sub: 'cyanide blocks complex IV', bye: 'See you there.', byeT: c(27, 3),
    sources: 'Lippincott Biochemistry 8e · Harper 32e · Lehninger 8e · Guyton & Hall 14e' });
  K.page(K.S[27], K.END + 1, () => {
    const d = dam({ x: 470, y: 250, s: 0.17, t: K.S[27] + 0.6, draw: 0.2, labels: false, analogy: false, mono: true });
    const [px, py] = d.pumps[2]; K.cross(470 + (px + 24) * 0.17, 250 + (py + 55) * 0.17, w(27, 1, 'Cyanide blocks'), { });
    K.txt(960, 872, 'free mnemonic sheet + practice questions in the description', { t: K.S[27] + 1.2, size: 38, color: SOFT, align: 'center', silent: true });
  });
});
