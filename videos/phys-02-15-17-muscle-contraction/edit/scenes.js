// OUT OF DATE (27 Dec 2026): cued to the old script. Rebuild from the new script.md before rendering.
// How muscle contracts: the sarcomere, EC coupling, the cross-bridge cycle (VO01-VO27). Data only: builders live in tools/kit.js.
// Main look = Notebook; signature element = ONE hand-drawn sarcomere band diagram (band() below): built in VO05, worked in VO08,
// strips in VO09, Ca²⁺-switch tag in VO13, back on the recap (VO26). Breaks: Cinema (K.full + K.cine) and Case file (VO17).
// Flow frame sets (renders/phys-02-15-17-muscle-contraction/flow, 16:9, 24 fps; not made yet → placeholders):
//   01 arm curling a dumbbell · 02 striped fibres in a bundle · 03 thick/thin filaments sliding · 04 sparks along a fibre · 05 rowers at dawn
// 3D frame sets (renders/p021517/3d, 24 fps, from edit/3d.html via render3d.sh):
//   c01 = A sarcomere (20 s): 0-3 rest 2.5 µm · 3-7 shortens to 2.0 · 7-9 hold · 9-12 pull back to 3 sarcomeres · 12-14 relax · 14-18 shorten together
//   c02 = B triad + Ca²⁺ switch (32 s): 0-8 orbit · 7.8-9.6 pulse, DHPR twist, RyR1 open · 9.8-14 Ca²⁺ out · 15.5-16.6 Ca²⁺ on TnC
//         · 17-19.5 tropomyosin rolls, sites light · 20.5-22 head binds · 24-32 SERCA pumps back, tropomyosin rolls back
//   c03 = C cross-bridge (30 s): 0-2 rigor · 2-3.9 ATP + release · 5-7.8 split + cock · 9.2-10.4 catch · 12-15.6 Pi off, pull, ADP off
//         · 16-20 fast loop · 20.5-26 ATP supply fades, last stroke · 26-30 frozen in rigor
//   c04 = D malignant hyperthermia variant (6 s): one mutant RyR1 stuck open, Ca²⁺ pours out
// Ca²⁺ is YELLOW in the 3D, so Ca²⁺ is circled in WHITE ink there. Label targets: `node tools/proj3d.js "<3d.html>?s=B" <times>`.
Kit({
  vid: '/videos/phys-02-15-17-muscle-contraction', n: 27,
  sets: {
    new: { frames: '/renders/phys-02-15-17-muscle-contraction/flow', clips: 'videos/phys-02-15-17-muscle-contraction/clips' },
    '3d': { frames: '/renders/p021517/3d', clips: null },
  },
}).run(K => {
  const { c, w, X, SOFT, RED, INK, YEL } = K;
  const WH = '#FFFFFF';
  const next = v => K.next(v);
  const F3 = (t0, t1, n, from, to, o = {}) => K.full(t0, t1, '3d:0' + n, { speed: Math.min(1, (to - from) / Math.max(0.1, t1 - t0)), off: Math.round(from * 24), label: o.label || `3D ${'ABCD'[n - 1]} ${from}-${to} s` });
  const FL = (t0, t1, n, o = {}) => K.full(t0, t1, 'new:0' + n, { speed: o.speed ?? 0.5, off: o.off || 0, label: o.label || `Flow shot 0${n}` });
  const card = (t0, t1, ref, o = {}) => K.clip(t0, t1, ref, o);
  const card3 = (t0, t1, n, from) => K.clip(t0, t1, '3d:0' + n, { speed: 0.4, off: Math.round(from * 24), label: `3D ${'ABCD'[n - 1]}` });
  const lab = (x, y, s, tx, ty, t, o = {}) => K.label(x, y, s, tx, ty, t, { size: 54, ...o });
  const stk = (x, y, wd, h, t, s, o = {}) => { const p = K.sticky(x, y, wd, h, t, { ding: o.ding ?? false });
    s.split('\n').forEach((ln, i) => K.txt(p.x, p.y + i * (o.gap || 70), ln, { t: t + 0.2 + i * 0.2, size: o.size || 54, font: 'k', color: INK, silent: true })); };
  const brk = (x1, x2, y, t, up = false, o = {}) => K.path(`M${x1} ${y + (up ? 14 : -14)} L${x1} ${y} L${x2} ${y} L${x2} ${y + (up ? 14 : -14)}`, { t, dur: 0.4, width: 4, sfx: false, ...o });
  const count = (p, n, x = 1790, y = 300) => { if (p) for (let i = 0; i < n; i++) { K.txt(x, y, String(n - i), { t: p.t0 + i, size: 200, font: 'k', pop: true, out: p.t0 + i + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); } };

  // The band diagram. x0 = left Z line, yc = centre, L = sarcomere length (µm), s = px per µm, k = vertical scale.
  // T = cue times {A, H, z, thin, thick, m} (leave one out to skip it). Thick 1.6 µm, thin 1.0 µm: to scale.
  const band = (x0, yc, L, s, T, o = {}) => {
    const k = o.k ?? 1, xr = x0 + L * s, xm = (x0 + xr) / 2, hl = x0 + s, hr = xr - s;
    const g = { x0, xr, xm, aL: xm - 0.8 * s, aR: xm + 0.8 * s, hL: hl, hR: hr, top: yc - 125 * k, bot: yc + 125 * k };
    const rect = (a, b, col, t) => K.path(`M${a} ${g.top} L${b} ${g.top} L${b} ${g.bot} L${a} ${g.bot} Z`, { t, dur: 0.35, width: 1, color: col, fill: col, hl: true, sfx: false });
    if (T.A !== undefined) rect(g.aL, g.aR, '#DCD0BC', T.A);                        // A band: thick filament length
    if (T.H !== undefined && hr - hl > 3) { rect(g.aL, hl, '#E2D7C5', T.H); rect(hr, g.aR, '#E2D7C5', T.H); }   // overlap darker → H paler
    else if (T.H !== undefined) { rect(g.aL, g.aR, '#E2D7C5', T.H); }
    const zz = x => { let d = `M${x} ${g.top - 12}`; for (let y = g.top - 12, i = 0; y < g.bot + 12; y += 22 * k + 4, i++) d += ` L${x + (i % 2 ? -6 : 6)} ${y + 11 * k + 2}`; return d + ` L${x} ${g.bot + 12}`; };
    if (T.z !== undefined) { K.path(zz(x0), { t: T.z, dur: 0.4, width: 5, sfx: false }); K.path(zz(xr), { t: T.z + 0.3, dur: 0.4, width: 5, sfx: false }); }
    if (T.thin !== undefined) { let d = ''; [-95, -35, 35, 95].forEach(dy => { const y = yc + dy * k; d += `M${x0} ${y} L${hl} ${y} M${xr} ${y} L${hr} ${y} `; });
      K.path(d, { t: T.thin, dur: 0.8, width: Math.max(2.5, 4 * k), sfx: false }); }
    if (T.thick !== undefined) { let d = '', hd = ''; [-65, 0, 65].forEach(dy => { const y = yc + dy * k; d += `M${g.aL} ${y} L${g.aR} ${y} `;
        for (let x = g.aL + 8; x < g.aR - 4; x += Math.max(12, 0.075 * s)) { if (Math.abs(x - xm) < 0.12 * s) continue; const sg = x < xm ? -1 : 1; hd += `M${x} ${y - 4 * k} l ${sg * 9 * k} ${-12 * k} M${x} ${y + 4 * k} l ${sg * 9 * k} ${12 * k} `; } });
      K.path(d, { t: T.thick, dur: 0.6, width: Math.max(5, 11 * k), sfx: false }); K.path(hd, { t: T.thick + 0.4, dur: 0.5, width: Math.max(1.5, 3 * k), sfx: false }); }
    if (T.m !== undefined) K.path(`M${xm} ${g.top + 8} L${xm} ${g.bot - 8}`, { t: T.m, dur: 0.35, width: 3, color: SOFT, sfx: false });
    return g; };

  // ===== VO01 hook: nothing gets shorter [Cinema] =====
  FL(K.S[1], next(1), 1, { label: 'Flow 01 arm curling a dumbbell' });
  K.cine(K.S[1], next(1), () => {
    K.txt(120, 120, 'biceps: shortens a few cm', { t: w(1, 0, 'biceps'), size: 58 });
    K.circle(790, 505, 210, 150, w(1, 0, 'biceps') + 0.4, { out: w(1, 2, 'millions') - 0.2 });   // the biceps (upper arm) through the curl
    K.txt(120, 250, 'Nothing gets [shorter].', { t: w(1, 1, 'nothing inside'), size: 104, font: 'k' });
    K.txt(120, 400, 'not one protein filament', { t: w(1, 1, 'Not one'), size: 54 });
    K.txt(120, 600, 'millions of heads: grab · pull · let go', { t: w(1, 2, 'millions'), size: 56 });
    K.txt(120, 690, 'a few nanometres at a time', { t: w(1, 2, 'few nanometres'), size: 50 });
    K.txt(120, 830, 'letting go = the bit that costs [energy]', { t: w(1, 2, 'letting go'), size: 62, font: 'k' });
    K.theo('surprised', 1400, 560, 500, { t: w(1, 2, 'costs energy') });
  });

  // ===== VO02 what you'll be able to do [Notebook] =====
  card(K.S[2], next(2), 'new:02', { speed: 0.4, label: 'Flow 02 striped fibres' });
  K.page(K.S[2], next(2), () => {
    K.heading('By the end you can…', c(2, 0) + 0.3);
    [['1  The sarcomere', 'draw it · which bands shorten', 1, 'Draw'], ['2  Excitation–contraction coupling', 'how one AP releases Ca²⁺', 2, 'Explain'],
      ['3  The cross-bridge cycle', '4 steps · why no ATP = stuck', 3, 'cross-bridge']].forEach(([h, s, l, cue], i) => {
      K.txt(X, 270 + i * 175, h, { t: w(2, l, cue), size: 64, font: 'k' });
      K.txt(X + 62, 350 + i * 175, s, { t: w(2, l, cue) + 0.6, size: 48, color: SOFT }); });
    K.txt(X, 830, '+ a checkpoint after each', { t: w(2, 4, 'checkpoint'), size: 56 });
    K.underline(X, 900, 560, w(2, 4, 'checkpoint') + 0.5);
  });

  // ===== VO03 quick recall [Notebook] + NMJ sketch on the left =====
  K.theoOut(K.S[3] - 0.3, next(3) + 0.1);
  K.recall({ v: 3, t0: K.S[3], t1: next(3), sub: 'from the last videos: answer before I do', items: [
    ['Nerve terminal: what triggers ACh release?', w(3, 1, 'One.'), 'Ca²⁺ in through voltage-gated Ca²⁺ channels', c(3, 5)],
    ['Myasthenia gravis: antibodies attack…?', w(3, 2, 'Two.'), 'nicotinic ACh receptors (muscle side)', c(3, 6)],
    ['Action potential: which ion = upstroke?', w(3, 3, 'Three.'), 'Na⁺ in through voltage-gated Na⁺ channels', c(3, 7)]] });
  K.page(K.S[3], next(3), () => {
    const t0 = K.S[3] + 0.8;
    K.txt(170, 150, 'last video: the NMJ', { t: t0, size: 46, color: SOFT });
    K.path('M360 230 L360 360 M420 230 L420 360', { t: t0 + 0.3, dur: 0.5, width: 5, sfx: false });
    K.path('M360 360 C 250 380, 250 520, 390 530 C 530 520, 530 380, 420 360', { t: t0 + 0.6, dur: 0.6, width: 5, fill: '#F1E7D6', sfx: false });
    [[350, 430], [400, 410], [440, 450], [370, 480], [420, 495]].forEach(([x, y], i) => K.path(`M${x + 14} ${y} a14 14 0 1 0 -28 0 a14 14 0 1 0 28 0`, { t: t0 + 1 + i * 0.1, dur: 0.3, width: 3, sfx: false }));
    K.path('M160 600 C 300 590, 480 610, 640 598', { t: t0 + 1.2, dur: 0.6, width: 6, sfx: false });
    [250, 330, 450, 530].forEach((x, i) => K.path(`M${x} 598 l 0 -22 m -10 -10 l 10 10 l 10 -10`, { t: t0 + 1.5 + i * 0.1, dur: 0.25, width: 4, sfx: false }));
    K.txt(170, 640, 'muscle fibre', { t: t0 + 1.6, size: 44, color: SOFT });
    K.arrow(200, 760, 640, 760, w(3, 8, 'action potential'), { bend: 0, width: 7 });
    K.txt(200, 790, '→ muscle AP', { t: w(3, 8, 'action potential') + 0.3, size: 60, font: 'k' });
    K.txt(200, 880, 'today: we follow it inside', { t: w(3, 8, 'follow it'), size: 46, color: SOFT });
  });

  // ===== VO04 Part 1: where the force is made [Cinema → Notebook] =====
  FL(K.S[4], c(4, 2), 2, { label: 'Flow 02 striped fibres (push-in)' });
  K.cine(K.S[4], c(4, 2) - 0.1, () => {
    K.cineTitle(K.S[4] + 0.2, 'The [sarcomere]', { part: 'Part 1' });
    K.txt(120, 560, 'every disease · every drug · every exam diagram', { t: w(4, 1, 'every muscle disease'), size: 54 });
    K.txt(120, 650, '→ one small unit', { t: w(4, 1, 'one small unit'), size: 62, font: 'k' });
  });
  card(c(4, 2), next(4), 'new:02', { speed: 0.4, off: 60, label: 'Flow 02 striped fibres' });
  K.page(c(4, 2), next(4), () => {
    K.heading('Zoom in', c(4, 2));
    const cx = [890, 1095, 1300, 1510, 1735], y = 400;
    const tm = [w(4, 2, 'A muscle'), w(4, 2, 'fascicles'), w(4, 2, 'muscle fibres'), w(4, 3, 'myofibrils'), w(4, 3, 'protein filaments')];
    K.path(`M${cx[0] - 85} ${y} C ${cx[0] - 40} ${y - 80}, ${cx[0] + 40} ${y - 80}, ${cx[0] + 85} ${y} C ${cx[0] + 40} ${y + 80}, ${cx[0] - 40} ${y + 80}, ${cx[0] - 85} ${y} Z`, { t: tm[0], dur: 0.6, width: 5, fill: K.PEACH });
    K.path(`M${cx[1] + 72} ${y} a72 72 0 1 0 -144 0 a72 72 0 1 0 144 0`, { t: tm[1], dur: 0.5, width: 5, fill: '#F6DCC8', sfx: false });
    [[-30, -28], [12, -36], [38, 0], [10, 30], [-30, 22], [-6, -2], [40, -32]].forEach(([dx, dy], i) => K.path(`M${cx[1] + dx + 15} ${y + dy} a15 15 0 1 0 -30 0 a15 15 0 1 0 30 0`, { t: tm[1] + 0.4 + i * 0.05, dur: 0.2, width: 3, sfx: false }));
    K.path(`M${cx[2] - 90} ${y - 32} L${cx[2] + 90} ${y - 32} Q ${cx[2] + 105} ${y} ${cx[2] + 90} ${y + 32} L${cx[2] - 90} ${y + 32} Q ${cx[2] - 105} ${y} ${cx[2] - 90} ${y - 32} Z`, { t: tm[2], dur: 0.6, width: 5, fill: '#F6DCC8', sfx: false });
    [-60, -5, 50].forEach((dx, i) => K.path(`M${cx[2] + dx + 9} ${y - 24} a9 6 0 1 0 -18 0 a9 6 0 1 0 18 0`, { t: w(4, 2, 'many nuclei') + i * 0.12, dur: 0.2, width: 3, fill: INK, instantFill: true, sfx: false }));
    K.path(`M${cx[3] - 90} ${y - 16} L${cx[3] + 90} ${y - 16} M${cx[3] - 90} ${y + 16} L${cx[3] + 90} ${y + 16}`, { t: tm[3], dur: 0.5, width: 4, sfx: false });
    let st = ''; for (let i = 0; i < 9; i++) st += `M${cx[3] - 80 + i * 20} ${y - 14} L${cx[3] - 80 + i * 20} ${y + 14} `;
    K.path(st, { t: w(4, 3, 'sarcomeres'), dur: 0.5, width: 3, sfx: false });
    K.path(`M${cx[4] - 80} ${y - 30} L${cx[4] + 80} ${y - 30} M${cx[4] - 80} ${y + 30} L${cx[4] + 80} ${y + 30} M${cx[4] - 80} ${y - 10} L${cx[4] + 80} ${y - 10} M${cx[4] - 80} ${y + 10} L${cx[4] + 80} ${y + 10}`, { t: tm[4], dur: 0.5, width: 3, sfx: false });
    K.path(`M${cx[4] - 50} ${y} L${cx[4] + 50} ${y}`, { t: tm[4] + 0.3, dur: 0.3, width: 9, sfx: false });
    ['muscle', 'fascicle', 'fibre', 'myofibril', 'myofilament'].forEach((s, i) => {
      K.txt(cx[i], 510, s, { t: tm[i] + 0.2, size: 40, font: 'k', align: 'center' });
      if (i) K.arrow(cx[i - 1] + 88, y, cx[i] - 90, y, tm[i] - 0.2, { bend: 0, head: 14, width: 4, sfx: false }); });
    K.txt(cx[2], 575, 'one cell,', { t: w(4, 2, 'one long cell'), size: 38, color: SOFT, align: 'center' });
    K.txt(cx[2], 615, 'many nuclei', { t: w(4, 2, 'many nuclei'), size: 38, color: SOFT, align: 'center' });
    K.txt(cx[3], 575, 'chain of', { t: w(4, 3, 'sarcomeres'), size: 38, color: SOFT, align: 'center' });
    K.txt(cx[3], 615, 'sarcomeres', { t: w(4, 3, 'sarcomeres') + 0.2, size: 38, color: SOFT, align: 'center' });
    K.mnemonic(X, 760, ['Many', 'Fit', 'Folk', 'Make', 'Muscle'], ['Many', 'Fit', 'Folk', 'Make', 'Muscle.'].map(s => w(4, 4, s)), { size: 84, key: 'muscle · fascicle · fibre · myofibril · myofilament' });
  });

  // ===== VO05 the stripes, explained: the band diagram builds [Notebook] =====
  card3(K.S[5], next(5), 1, 1);
  K.page(K.S[5], next(5), () => {
    K.heading('Why muscle is striped', c(5, 0));
    K.txt(X, 225, 'striated = filaments lining up', { t: w(5, 0, 'The stripes'), size: 46, color: SOFT });
    const x0 = 880, yc = 480, s = 360;
    const g = band(x0, yc, 2.5, s, { z: w(5, 1, 'Z line'), thin: w(5, 2, 'Thin'), thick: w(5, 2, 'Thick'), m: w(5, 2, 'M line'), A: w(5, 3, 'A band'), H: w(5, 5, 'H zone') });
    K.txt(x0, 300, 'Z', { t: w(5, 1, 'Z line') + 0.2, size: 52, font: 'k', align: 'center' });
    K.txt(g.xr, 300, 'Z', { t: w(5, 1, 'Z line') + 0.5, size: 52, font: 'k', align: 'center' });
    K.txt(g.xm, 615, 'M', { t: w(5, 2, 'M line') + 0.3, size: 44, font: 'k', align: 'center', color: SOFT });
    brk(g.aL, g.aR, 680, w(5, 3, 'A band') + 0.3);
    K.txt(g.xm, 695, 'A band = d[A]rk · 1.6 µm', { t: w(5, 3, 'dArk'), size: 46, align: 'center' });
    brk(x0, g.aL, 680, w(5, 4, 'I band'), false, { color: SOFT }); brk(g.aR, g.xr, 680, w(5, 4, 'I band') + 0.2, false, { color: SOFT });
    K.txt(x0 + 10, 755, 'I = l[I]ght', { t: w(5, 4, 'lIght'), size: 46 });
    K.txt(g.xr - 10, 755, 'thin only', { t: w(5, 4, 'Thin filaments only'), size: 42, color: SOFT, align: 'right' });
    brk(g.hL, g.hR, 340, w(5, 5, 'H zone') + 0.3, true);
    K.txt(g.xm, 285, 'H zone: thick only', { t: w(5, 5, 'H zone'), size: 44, align: 'center' });
    K.path(`M${x0} 840 L${g.xr} 840 M${x0} 826 L${x0} 854 M${g.xr} 826 L${g.xr} 854`, { t: w(5, 1, 'two to two'), dur: 0.5, width: 3, color: SOFT, sfx: false });
    K.txt(g.xm, 852, 'Z to Z ≈ 2–2.5 µm at rest', { t: w(5, 1, 'two to two') + 0.3, size: 42, color: SOFT, align: 'center' });
    K.txt(X, 915, 'A anisotropic · I isotropic (polarised light)', { t: c(5, 6), size: 42, color: SOFT });
    K.txt(X, 975, 'Z = Zwischen (between) · H = heller (brighter) · M = middle', { t: w(5, 6, 'Z is from'), size: 42, color: SOFT });
  });

  // ===== VO06 the proteins on each filament [Notebook] =====
  card3(K.S[6], next(6), 2, 19);
  K.page(K.S[6], next(6), () => {
    K.heading('The proteins', c(6, 0));
    // myosin molecule
    const t1 = w(6, 1, 'myosin');
    K.txt(X, 225, 'thick filament = myosin', { t: t1, size: 50, font: 'k' });
    K.path(`M${X + 20} 340 C ${X + 140} 334, ${X + 280} 346, ${X + 400} 336`, { t: w(6, 1, 'long tail'), dur: 0.6, width: 10, sfx: false });
    K.path(`M${X + 400} 336 L${X + 440} 300 M${X + 400} 336 L${X + 445} 370`, { t: w(6, 1, 'two heads'), dur: 0.3, width: 7, sfx: false });
    K.path(`M${X + 512} 290 a42 26 0 1 0 -84 0 a42 26 0 1 0 84 0`, { t: w(6, 1, 'two heads') + 0.2, dur: 0.3, width: 4, fill: '#E3DCF2', sfx: false });
    K.path(`M${X + 518} 380 a42 26 0 1 0 -84 0 a42 26 0 1 0 84 0`, { t: w(6, 1, 'two heads') + 0.4, dur: 0.3, width: 4, fill: '#E3DCF2', sfx: false });
    K.txt(X + 120, 360, 'tail', { t: w(6, 1, 'long tail') + 0.3, size: 42, color: SOFT });
    K.label(X + 640, 250, 'actin-binding site', X + 525, 285, w(6, 1, 'binds actin'), { size: 44 });
    K.label(X + 640, 350, 'ATPase site (splits ATP)', X + 530, 380, w(6, 1, 'splits ATP'), { size: 44 });
    // thin filament: actin + tropomyosin + troponin
    const ty = 590, tx0 = X + 20, tx1 = X + 700;
    K.txt(X, 455, 'thin filament = actin + 2 helpers', { t: w(6, 2, 'actin'), size: 46, font: 'k' });
    let beads = ''; for (let x = tx0; x <= tx1; x += 34) [ty - 14, ty + 14].forEach((y, r) => { const xx = x + r * 17; if (xx <= tx1) beads += `M${xx + 16} ${y} a16 16 0 1 0 -32 0 a16 16 0 1 0 32 0 `; });
    K.path(beads, { t: w(6, 2, 'actin') + 0.3, dur: 1.0, width: 3, color: '#A8443C', sfx: false });
    let dots = ''; for (let x = tx0 + 40; x < tx1; x += 102) dots += `M${x + 8} ${ty - 2} a8 8 0 1 0 -16 0 a8 8 0 1 0 16 0 `;
    K.path(dots, { t: w(6, 2, 'covers the spots'), dur: 0.3, width: 3, color: '#D9A92E', fill: YEL, instantFill: true, sfx: false });
    K.path(`M${tx0 - 10} ${ty} C ${tx0 + 110} ${ty - 34}, ${tx0 + 230} ${ty + 34}, ${tx0 + 340} ${ty} S ${tx0 + 570} ${ty + 34}, ${tx1 + 10} ${ty}`, { t: w(6, 2, 'Tropomyosin'), dur: 0.8, width: 7, sfx: false });
    K.txt(X + 260, 632, 'binding sites (covered)', { t: w(6, 2, 'covers the spots') + 0.2, size: 40, color: SOFT });
    K.txt(tx0, 632, 'tropomyosin', { t: w(6, 2, 'Tropomyosin') + 0.4, size: 40, color: SOFT });
    const tnx = X + 330;
    [['C', -26, -34], ['I', 4, -40], ['T', 30, -30]].forEach(([L, dx, dy], i) => { const tt = w(6, 3, 'Troponin ' + L);
      K.path(`M${tnx + dx + 17} ${ty + dy} a17 17 0 1 0 -34 0 a17 17 0 1 0 34 0`, { t: i ? tt : w(6, 3, 'Troponin is'), dur: 0.3, width: 4, fill: '#C9DDF3', sfx: false });
      K.txt(tnx + dx, ty + dy - 15, L, { t: tt, size: 26, font: 'k', align: 'center', silent: true }); });
    K.txt(1600, 455, 'troponin', { t: w(6, 3, 'Troponin is'), size: 48, font: 'k' });
    K.txt(1600, 520, '[C] = Calcium', { t: w(6, 3, 'Troponin C'), size: 46 });
    K.txt(1600, 580, '[I] = Inhibits', { t: w(6, 3, 'Troponin I'), size: 46 });
    K.txt(1600, 640, '[T] = Tropomyosin', { t: w(6, 3, 'Troponin T'), size: 46 });
    // titin + cross-section
    const t4 = w(6, 4, 'Titin');
    K.path(`M${X + 20} 750 L${X + 20} 850`, { t: t4, dur: 0.3, width: 5, sfx: false });
    let sp = `M${X + 20} 800`; for (let i = 0; i < 14; i++) sp += ` q 20 -34 40 0`; K.path(sp, { t: t4 + 0.3, dur: 0.9, width: 4, color: '#B45574', sfx: false });
    K.path(`M${X + 600} 755 L${X + 600} 845`, { t: t4 + 1, dur: 0.3, width: 3, color: SOFT, sfx: false });
    K.txt(X + 10, 702, 'Z', { t: t4, size: 36, font: 'k', silent: true }); K.txt(X + 590, 702, 'M', { t: t4 + 1, size: 36, font: 'k', color: SOFT, silent: true });
    K.txt(X, 870, 'titin: Z → M spring', { t: w(6, 4, 'like a spring'), size: 48, font: 'k' });
    K.txt(X, 935, 'centres myosin · passive stretch', { t: w(6, 4, 'centred'), size: 44, color: SOFT });
    const hx = 1700, hy = 810, t5 = w(6, 5, 'cross-section');
    K.path(`M${hx + 22} ${hy} a22 22 0 1 0 -44 0 a22 22 0 1 0 44 0`, { t: t5, dur: 0.3, width: 5, fill: '#E3DCF2', sfx: false });
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = hx + 78 * Math.cos(a), y = hy + 78 * Math.sin(a);
      K.path(`M${x + 11} ${y} a11 11 0 1 0 -22 0 a11 11 0 1 0 22 0`, { t: w(6, 5, 'six thin') + i * 0.1, dur: 0.2, width: 3, fill: '#F2B6A0', sfx: false }); }
    K.txt(hx, 905, '6 thin : 1 thick', { t: w(6, 5, 'six thin') + 0.6, size: 42, align: 'center' });
  });

  // ===== VO07 sliding, not shrinking [Cinema: 3D A] =====
  F3(K.S[7], c(7, 1), 1, 0.2, 3);
  F3(c(7, 1), c(7, 2), 1, 3, 7.5);
  F3(c(7, 2), c(7, 4), 1, 7.5, 9);
  FL(c(7, 4), c(7, 4) + 3.2, 3, { label: 'Flow 03 filaments sliding' });
  F3(c(7, 4) + 3.2, next(7), 1, 12, 18);
  K.cine(K.S[7], c(7, 1), () => {
    K.cineTitle(K.S[7] + 0.1, 'Sliding, not [shrinking]', { y: 80, size: 84 });
    const t = K.S[7] + 1.2;
    brk(898, 1513, 810, t); K.txt(1205, 825, 'A 1.6 µm', { t: t + 0.2, size: 50, align: 'center' });
    brk(1513, 1844, 810, t + 0.4); K.txt(1680, 825, 'I 0.9', { t: t + 0.6, size: 50, align: 'center' });
    brk(1113, 1305, 250, t + 0.8, true); K.txt(1209, 185, 'H 0.5', { t: t + 1, size: 50, align: 'center' });
  });
  K.cine(c(7, 1), c(7, 2), () => {
    K.txt(120, 70, 'thin filaments slide → toward the middle', { t: w(7, 1, 'thin filaments'), size: 54 });
    K.txt(120, 150, 'Z lines pulled closer', { t: w(7, 1, 'Z lines'), size: 54 });
    K.arrow(700, 230, 800, 230, w(7, 1, 'Z lines'), { bend: 0, width: 6 }); K.arrow(1700, 230, 1610, 230, w(7, 1, 'Z lines') + 0.1, { bend: 0, width: 6 });
    K.txt(120, 820, 'sarcomere [shortens]', { t: w(7, 1, 'sarcomere shortens'), size: 72, font: 'k' });
  });
  K.cine(c(7, 2), c(7, 4), () => {
    K.txt(120, 70, 'thick: same length · thin: same length', { t: w(7, 2, 'thick ones'), size: 54 });
    K.txt(120, 150, 'they just [overlap] more', { t: w(7, 2, 'overlap more'), size: 54 });
    brk(903, 1519, 810, w(7, 3, 'A band')); K.txt(1211, 825, 'A 1.6 µm (same)', { t: w(7, 3, 'stays the same'), size: 50, align: 'center' });
    brk(1519, 1674, 810, w(7, 3, 'I band'), false, { color: YEL }); K.txt(1600, 825, 'I 0.4', { t: w(7, 3, 'I band shrinks'), size: 50, align: 'center', color: YEL });
    K.txt(1210, 175, 'H → 0', { t: w(7, 3, 'H zone'), size: 62, align: 'center' }); K.underline(1150, 255, 120, w(7, 3, 'H zone') + 0.4);
  });
  K.cine(c(7, 4), next(7), () => {
    K.txt(120, 100, '[H] and [I] shrink:', { t: w(7, 4, 'H and I'), size: 62, font: 'k' });
    K.txt(120, 190, '"HI, I\'m shortening"', { t: w(7, 4, 'HI,'), size: 84, font: 'k' });
    K.txt(1100, 190, '[A] = Always the same', { t: w(7, 4, 'Always'), size: 66, font: 'k' });
    stk(120, 770, 1240, 220, w(7, 5, 'In your exam'), 'I band + H zone shorten · A band constant\nfilaments do NOT change length', { size: 52, ding: true });
  });

  // ===== VO08 worked example: band numbers [Notebook] =====
  K.theoOut(K.S[8] - 0.3, next(8) + 0.1);
  K.page(K.S[8], next(8), () => {
    const tr = c(8, 1);
    K.txt(150, 150, 'rest · 2.5 µm', { t: tr, size: 50, font: 'k' });
    const g1 = band(160, 340, 2.5, 200, { z: tr, thin: tr + 0.3, thick: tr + 0.6, m: tr + 0.8, A: w(8, 2, 'A band is'), H: w(8, 3, 'H zone') }, { k: 0.62 });
    brk(g1.aL, g1.aR, 460, w(8, 2, 'A band is') + 0.2); K.txt(g1.xm, 470, 'A 1.6', { t: w(8, 2, 'A band is') + 0.3, size: 40, align: 'center' });
    K.txt(g1.x0 + 5, 470, 'I', { t: w(8, 2, 'I band is'), size: 40 });
    brk(g1.hL, g1.hR, 245, w(8, 3, 'H zone') + 0.2, true); K.txt(g1.xm, 195, 'H 0.5', { t: w(8, 3, 'H zone') + 0.3, size: 40, align: 'center' });
    const ts = w(8, 4, 'shortens to');
    K.txt(150, 590, 'contracted · 2.0 µm', { t: ts, size: 50, font: 'k' });
    const g2 = band(210, 790, 2.0, 200, { z: ts + 0.2, thin: ts + 0.4, thick: ts + 0.6, m: ts + 0.8, A: ts + 1, H: ts + 1.1 }, { k: 0.62 });
    brk(g2.aL, g2.aR, 910, w(8, 4, 'Still one')); K.txt(g2.xm, 920, 'A 1.6 (same)', { t: w(8, 4, 'Still one') + 0.2, size: 40, align: 'center' });
    K.txt(g2.xm, 650, 'H 0', { t: w(8, 4, 'Zero'), size: 40, align: 'center', color: RED });
  });
  K.worked({ t0: K.S[8], t1: next(8), title: 'Worked example: band lengths', given: [['thick ≈ 1.6 µm · thin ≈ 1.0 µm (rounded values)', w(8, 1, 'Thick')]],
    steps: [['A = thick = 1.6 µm', w(8, 2, 'A band is')], ['I = 2.5 − 1.6 = 0.9 µm', w(8, 2, 'I band is')], ['H = 2.5 − 2 × 1.0 = 0.5 µm', w(8, 3, 'H zone')],
      ['at 2.0: A 1.6 · I 0.4 · H 0', w(8, 4, 'shortens to')], ['10 cm ÷ 2.5 µm = 40,000 sarcomeres', w(8, 5, 'forty thousand')]],
    answer: ['× 0.5 µm each = 2 cm', w(8, 5, 'two centimetres')] });

  // ===== VO09 exam trap 1 [Notebook] =====
  card3(K.S[9], next(9), 1, 8);
  K.trap({ t0: K.S[9], t1: next(9), wrong: ['"the A band shortens"', '"actin filaments get shorter"'], wrongT: w(9, 0, 'A question'),
    right: ['only the I band + H zone shorten', 'the filaments slide'], rightT: w(9, 1, 'Nothing shrinks') });
  K.page(K.S[9], next(9), () => {
    const t = c(9, 2);
    K.txt(X, 840, 'rest', { t, size: 40, color: SOFT });
    band(X + 100, 900, 2.5, 120, { z: t, thin: t, thick: t, A: t + 0.2, H: t + 0.2 }, { k: 0.33 });
    K.arrow(X + 440, 900, X + 520, 900, t + 0.4, { bend: 0, sfx: false });
    band(X + 560, 900, 2.0, 120, { z: t + 0.6, thin: t + 0.6, thick: t + 0.6, A: t + 0.8, H: t + 0.8 }, { k: 0.33 });
    K.txt(X + 840, 840, 'contracted', { t: t + 0.6, size: 40, color: SOFT });
    K.txt(X, 960, 'a filament "shortens"? → cross it out', { t: w(9, 2, 'cross it out'), size: 46 });
  });

  // ===== VO10 checkpoint 1 =====
  card3(K.S[10], next(10), 1, 6);
  K.mcq({ v: 10, t0: K.S[10], t1: next(10), title: 'Checkpoint 1', q: ['A muscle fibre contracts.', 'Which stays the same length?'], qT: c(10, 1),
    opts: [['A', 'the sarcomere'], ['B', 'the I band'], ['C', 'the H zone'], ['D', 'the A band']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(10, 1, s)), answer: 3,
    why: [['A band = thick filament length', w(10, 3, 'The A band')], ['sarcomere, I band, H zone all shorten', w(10, 3, 'The sarcomere')]] });
  K.page(K.S[10], next(10), () => stk(1450, 830, 380, 180, w(10, 3, 'HI,'), "HI, I'm\nshortening", { size: 48, gap: 62 }));

  // ===== VO11 Part 2: getting the signal inside [Cinema → Notebook] =====
  FL(K.S[11], c(11, 2), 4, { label: 'Flow 04 sparks along a fibre' });
  K.cine(K.S[11], c(11, 2) - 0.1, () => {
    K.cineTitle(K.S[11] + 0.2, 'Excitation–contraction [coupling]', { part: 'Part 2', size: 84 });
    K.txt(120, 380, 'fibre: up to ~100 µm wide', { t: w(11, 1, 'hundred micrometres'), size: 56 });
    K.txt(120, 470, 'AP runs on the surface…', { t: w(11, 1, 'runs along the surface'), size: 56 });
    K.txt(120, 560, '…but the core must contract at the same moment', { t: w(11, 1, 'same moment'), size: 56 });
  });
  card3(c(11, 2), next(11), 2, 3);
  K.page(c(11, 2), next(11), () => {
    K.heading('T tubules + SR', c(11, 2));
    const fx = X, fy = 260, fw = 480, fh = 300, t2 = w(11, 2, 'dives inward');
    K.path(`M${fx} ${fy} L${fx + fw} ${fy - 3} M${fx} ${fy + fh} L${fx + fw} ${fy + fh + 2}`, { t: c(11, 2) + 0.3, dur: 0.6, width: 5, sfx: false });
    [fy + 60, fy + 150, fy + 240].forEach((y, i) => { let st = `M${fx + 10} ${y - 30} L${fx + fw - 10} ${y - 30} M${fx + 10} ${y + 30} L${fx + fw - 10} ${y + 30} `;
      for (let x = fx + 30; x < fx + fw - 10; x += 40) st += `M${x} ${y - 28} L${x} ${y + 28} `;
      K.path(st, { t: c(11, 2) + 0.6 + i * 0.2, dur: 0.6, width: 2.5, color: SOFT, sfx: false }); });
    [fx + 90, fx + 250, fx + 410].forEach((x, i) => K.path(`M${x - 14} ${fy - 30} Q ${x} ${fy - 2} ${x} ${fy + 20} L${x} ${fy + fh - 10}`, { t: t2 + i * 0.2, dur: 0.6, width: 9, color: '#D98A62', sfx: false }));
    K.txt(fx, 595, 'T tubules (transverse)', { t: w(11, 2, 'T tubules'), size: 48, font: 'k' });
    K.txt(fx, 655, 'carry the AP deep inside', { t: w(11, 2, 'deep into'), size: 42, color: SOFT });
    let sr = `M${fx + 100} ${fy + 120}`; for (let x = fx + 100; x < fx + 400; x += 30) sr += ` q 15 -14 30 0`;
    let sr2 = `M${fx + 100} ${fy + 180}`; for (let x = fx + 100; x < fx + 400; x += 30) sr2 += ` q 15 14 30 0`;
    K.path(sr + ' ' + sr2, { t: w(11, 3, 'Wrapped around'), dur: 0.8, width: 5, color: '#5D8FB8', sfx: false });
    K.txt(fx, 715, 'SR = the Ca²⁺ store', { t: w(11, 3, 'sarcoplasmic reticulum'), size: 48, font: 'k' });
    const cx = 1580, cy = 400, t3 = w(11, 3, 'terminal cisternae');
    K.path(`M${cx - 150} ${cy - 100} C ${cx - 70} ${cy - 110}, ${cx - 55} ${cy + 110}, ${cx - 150} ${cy + 100} C ${cx - 230} ${cy + 80}, ${cx - 230} ${cy - 80}, ${cx - 150} ${cy - 100} Z`, { t: t3, dur: 0.5, width: 5, color: '#5D8FB8', fill: '#DCEBF5', sfx: false });
    K.path(`M${cx + 150} ${cy - 100} C ${cx + 70} ${cy - 110}, ${cx + 55} ${cy + 110}, ${cx + 150} ${cy + 100} C ${cx + 230} ${cy + 80}, ${cx + 230} ${cy - 80}, ${cx + 150} ${cy - 100} Z`, { t: t3 + 0.3, dur: 0.5, width: 5, color: '#5D8FB8', fill: '#DCEBF5', sfx: false });
    K.path(`M${cx + 40} ${cy} a40 40 0 1 0 -80 0 a40 40 0 1 0 80 0`, { t: t3 + 0.6, dur: 0.4, width: 5, color: '#D98A62', fill: '#F6D5C2', sfx: false });
    K.txt(cx, 200, 'zoom: one triad', { t: t3, size: 42, color: SOFT, align: 'center' });
    K.txt(cx, cy - 22, 'T', { t: t3 + 0.8, size: 36, font: 'k', align: 'center', silent: true });
    brk(cx - 230, cx + 230, 535, w(11, 4, 'triad'));
    K.txt(cx, 550, 'TRIAD', { t: w(11, 4, 'triad'), size: 60, font: 'k', align: 'center' });
    K.txt(cx, 620, '= 1 T tubule + 2 cisternae', { t: w(11, 4, 'triad') + 0.5, size: 42, align: 'center' });
    const tb = w(11, 4, 'A band meets');
    const g = band(X + 600, 850, 2.5, 150, { z: tb - 0.6, thin: tb - 0.5, thick: tb - 0.4, A: tb - 0.2 }, { k: 0.4 });
    [g.aL, g.aR].forEach((x, i) => K.path(`M${x} ${g.top - 26} l -10 -16 l 20 0 Z`, { t: tb + 0.3 + i * 0.15, dur: 0.2, width: 3, fill: '#D98A62', instantFill: true, color: '#D98A62', sfx: false }));
    K.txt(X, 820, 'triads sit at the', { t: tb, size: 44 });
    K.txt(X, 875, '[A–I junction]', { t: tb + 0.3, size: 50, font: 'k' });
  });

  // ===== VO12 the plug and the mechanical link [Cinema: 3D B 0-14] =====
  F3(K.S[12], c(12, 1), 2, 0.2, 3.5);
  F3(c(12, 1), c(12, 3), 2, 3.5, 7.6);
  F3(c(12, 3), c(12, 4), 2, 7.6, 10.2);
  F3(c(12, 4), c(12, 5), 2, 10.2, 14);
  F3(c(12, 5), next(12), 2, 13, 14);
  K.cine(K.S[12], c(12, 3), () => {
    K.cineTitle(K.S[12] + 0.2, 'The key step: two proteins', { y: 880, size: 80 });
    lab(120, 700, 'DHP receptor', 705, 450, w(12, 1, 'DHP receptor'), { size: 62, font: 'k' });
    K.txt(120, 775, '= voltage sensor (T tubule)', { t: w(12, 1, 'voltage sensor'), size: 48 });
    lab(120, 140, 'ryanodine receptor (RyR1)', 700, 372, w(12, 2, 'ryanodine receptor'), { size: 58, font: 'k' });
    K.txt(120, 215, '= Ca²⁺ release channel (SR)', { t: w(12, 2, 'calcium release'), size: 48 });
  });
  K.cine(c(12, 3), c(12, 4), () => {
    K.txt(120, 140, 'AP → DHPR changes shape', { t: c(12, 3) + 0.2, size: 58 });
    K.txt(120, 225, '→ physically pulls RyR1 [open]', { t: w(12, 3, 'physically linked'), size: 58 });
    K.txt(120, 860, 'like a bath plug yanked out', { t: w(12, 3, 'plug yanked'), size: 54 });
    K.txt(120, 940, '(analogy)', { t: w(12, 3, 'analogy'), size: 44 });
  });
  K.cine(c(12, 4), c(12, 5), () => {
    K.txt(120, 140, 'Ca²⁺ floods out of the SR', { t: c(12, 4) + 0.2, size: 62, font: 'k' });
    K.circle(650, 320, 150, 95, c(12, 4) + 0.8, { color: WH, width: 7 });
    K.txt(120, 840, 'cytosolic Ca²⁺', { t: w(12, 4, 'concentration'), size: 50 });
    K.txt(120, 910, '≈ 0.1 µM → ≈ 10 µM (~[100×])', { t: w(12, 4, 'hundred times'), size: 62, font: 'k' });
  });
  K.cine(c(12, 5), next(12), () => {
    K.txt(120, 700, 'Memory trick: the order', { t: c(12, 5), size: 48 });
    K.mnemonic(120, 790, ['Tiny', 'Dancers', 'Release', 'Calcium'], [w(12, 5, 'Tiny'), w(12, 5, 'Dancers'), w(12, 5, 'Release'), w(12, 5, 'Calcium.')], { size: 84 });
    K.txt(120, 910, 'T tubule → DHP receptor → Ryanodine receptor → Calcium', { t: w(12, 5, 'T tubule'), size: 48 });
  });

  // ===== VO13 calcium flips the switch [Cinema: 3D B 14-23 → Notebook] =====
  F3(K.S[13], c(13, 1), 2, 14.2, 16.2);
  F3(c(13, 1), c(13, 2), 2, 16.2, 19.6);
  F3(c(13, 2), c(13, 3), 2, 19.6, 23);
  K.cine(K.S[13], c(13, 1), () => K.cineTitle(K.S[13] + 0.2, 'Calcium flips the [switch]', { y: 860 }));
  K.cine(c(13, 1), c(13, 2), () => {
    lab(120, 140, 'Ca²⁺ binds troponin C', 1240, 590, w(13, 1, 'troponin C'), { size: 60 });
    K.circle(1279, 600, 75, 55, w(13, 1, 'troponin C') + 0.6, { color: WH, width: 7 });
    lab(120, 850, 'tropomyosin → deeper into the groove', 800, 470, w(13, 1, 'drags tropomyosin'), { size: 54 });
  });
  K.cine(c(13, 2), c(13, 3), () => {
    lab(120, 140, 'binding sites uncovered', 720, 515, w(13, 2, 'uncovers'), { size: 60 });
    lab(120, 850, 'myosin heads grab on', 1210, 640, w(13, 2, 'grab on'), { size: 60 });
    K.txt(120, 940, '→ contraction starts', { t: w(13, 2, 'Contraction starts'), size: 54, font: 'k' });
  });
  card3(c(13, 3), next(13), 2, 19);
  K.page(c(13, 3), next(13), () => {
    K.heading('The chain to rebuild', c(13, 3));
    const q = s => w(13, 3, s);
    K.chain(880, 250, [{ label: 'AP', t: q('Action potential') }, { label: 'T tubule', t: q('T tubule') }, { label: 'DHPR', t: q('DHP receptor') }, { label: 'RyR1', t: q('ryanodine') }], { step: 260, size: 50 });
    K.chain(870, 420, [{ label: 'Ca²⁺ ↑', t: q('Calcium out'), sub: 'from the SR' }, { label: 'TnC', t: q('troponin C') }, { label: 'tropomyosin', t: q('Tropomyosin moves'), sub: 'moves' }, { label: 'myosin binds', t: q('Myosin binds'), sub: 'actin' }], { step: 280, size: 46 });
    K.arrow(1700, 300, 900, 405, q('Calcium out') - 0.3, { bend: 0.08, width: 3, color: SOFT, sfx: false, head: 16 });
    const t4 = c(13, 4);
    const g = band(X + 40, 680, 2.5, 220, { z: c(13, 3) + 0.4, thin: c(13, 3) + 0.5, thick: c(13, 3) + 0.6, m: c(13, 3) + 0.7, A: c(13, 3) + 0.8, H: c(13, 3) + 0.9 }, { k: 0.45 });
    K.path(`M${g.x0 + 20} ${680 - 43} L${g.hL - 10} ${680 - 43}`, { t: q('troponin C'), dur: 0.5, width: 14, color: YEL, hl: true, sfx: 'ui/marker-underline' });
    K.label(1490, 600, 'Ca²⁺ switch', g.hL - 30, 625, q('troponin C') + 0.2, { size: 52, font: 'k' });
    K.txt(1490, 665, '(on the thin filament)', { t: q('troponin C') + 0.6, size: 40, color: SOFT });
    stk(X - 20, 810, 1060, 200, w(13, 4, 'In your exam'), 'DHPR mechanically opens RyR1 → Ca²⁺ from the SR\n→ binds TnC → tropomyosin off the myosin sites', { size: 44, gap: 62 });
  });

  // ===== VO14 calcium's two jobs, and switching off [Notebook → Cinema: 3D B 24-32] =====
  card3(K.S[14], c(14, 4), 2, 12);
  K.page(K.S[14], c(14, 4) - 0.1, () => {
    K.heading('Calcium: two jobs, two places', c(14, 0));
    K.compare(X, 260, { title: 'Job 1: nerve', t: w(14, 1, 'Job one'), items: [['at the nerve terminal', w(14, 1, 'nerve terminal')], ['Ca²⁺ from OUTSIDE', w(14, 1, 'from outside')], ['→ releases ACh', w(14, 1, 'releases')]] },
      { title: 'Job 2: muscle', t: w(14, 2, 'Job two'), items: [['inside the fibre', w(14, 2, 'inside the muscle')], ['Ca²⁺ from the SR', w(14, 2, 'sarcoplasmic')], ['→ TnC → frees actin', w(14, 2, 'frees up')]] }, { w: 470, size: 48, titleSize: 62 });
    K.txt(X, 720, 'nerve: outside Ca²⁺ · muscle: its own store', { t: w(14, 3, 'outside calcium'), size: 54, font: 'k' });
    K.underline(X, 800, 980, w(14, 3, 'own store'));
  });
  F3(c(14, 4), next(14), 2, 24, 32);
  K.cine(c(14, 4), next(14), () => {
    K.txt(120, 120, 'Relaxation', { t: c(14, 4), size: 80, font: 'k' });
    K.txt(120, 230, 'the nerve stops firing', { t: w(14, 4, 'stops firing'), size: 48 });
    lab(120, 340, 'SERCA pumps Ca²⁺ back in', 1250, 560, w(14, 4, 'SERCA'), { size: 56 });
    K.txt(120, 410, '(uses ATP)', { t: w(14, 4, 'uses ATP'), size: 52, color: YEL });
    lab(120, 520, 'calsequestrin holds it', 1100, 470, w(14, 4, 'calsequestrin'), { size: 52 });
    K.txt(120, 800, 'Ca²⁺ ↓ → off troponin → tropomyosin back → relax', { t: c(14, 5), size: 52 });
    K.txt(120, 900, 'relaxing costs ATP too', { t: c(14, 6), size: 70, font: 'k' });
    K.underline(120, 990, 640, c(14, 6) + 0.6);
  });

  // ===== VO15 exam trap 2 [Notebook] =====
  card3(K.S[15], next(15), 2, 9.5);
  K.trap({ t0: K.S[15], t1: next(15), wrong: ['skeletal: Ca²⁺ entry via the DHPR', 'triggers SR Ca²⁺ release'], wrongT: w(15, 0, 'In skeletal'),
    right: ['skeletal = MECHANICAL link', '(the DHPR pulls RyR1 open)'], rightT: w(15, 2, 'mechanical') });
  K.page(K.S[15], next(15), () => {
    K.txt(X, 790, 'CARDIAC: Ca²⁺-induced Ca²⁺ release · RyR2', { t: w(15, 1, 'heart'), size: 48 });
    K.txt(X, 860, 'SKELETAL: mechanical · RyR1', { t: w(15, 2, 'mechanical') + 0.8, size: 48, font: 'k' });
    K.txt(X, 940, 'skeletal fibre: keeps contracting with no Ca²⁺ outside', { t: w(15, 2, 'keeps contracting'), size: 42, color: SOFT });
  });

  // ===== VO16 what happens if: calcium and the pump [Notebook] =====
  card3(K.S[16], next(16), 2, 12);
  K.page(K.S[16], next(16), () => {
    K.heading('What happens if…', c(16, 0));
    K.table(X - 20, 230, [{ cells: ['What if…', 'Result'], t: c(16, 0) + 0.6 },
      { cells: ['RyR1 blocked\n(dantrolene)', 'no Ca²⁺ release → no contraction\n(the AP is still normal)'], t: w(16, 1, 'blocked') },
      { cells: ['SERCA slow\n(Brody disease)', 'normal contraction,\nSLOW relaxation'], t: w(16, 2, 'SERCA is slow') },
      { cells: ["RyR1 won't close", ''], t: w(16, 3, "won't shut") }], { cols: [420, 620], rowH: 150, size: 46 });
    K.txt(X + 420, 700, '?', { t: w(16, 3, 'emergency'), size: 110, font: 'k', pop: true });
    K.highlight(X + 400, 770, 110, w(16, 3, 'emergency') + 0.3, 30);
    K.txt(X, 860, 'AP fine · Ca²⁺ is the switch', { t: w(16, 1, 'never rises'), size: 46, color: SOFT });
  });

  // ===== VO17 case file: malignant hyperthermia [Case file → Cinema 3D D → Case file] =====
  K.casePage(K.S[17], c(17, 1) - 0.1, () => {
    const q = s => w(17, 0, s);
    K.caseCard(120, 110, 820, 640, { title: 'Case: in theatre', t: K.S[17] + 0.2, lines: [
      ['young adult · routine surgery', q('young adult')], ['volatile anaesthetic gas', q('volatile')], ['+ succinylcholine (intubation)', q('succinylcholine')],
      ['jaw rigid', q('jaw is rigid'), { color: RED }], ['end-tidal CO₂ ↑ · HR ↑', q('Carbon dioxide')], ['temperature ↑ (late)', q('temperature')]] });
    K.txt(1080, 230, 'callback:', { t: q('succinylcholine') + 0.4, size: 44, color: SOFT });
    K.txt(1080, 290, 'succinylcholine → last video', { t: q('succinylcholine') + 0.6, size: 50 });
    K.txt(1080, 560, 'what is going on?', { t: q('temperature') + 0.5, size: 64, font: 'k' });
  });
  F3(c(17, 1), c(17, 2), 4, 0.2, 5.8, { label: '3D D mutant RyR1 stuck open' });
  K.cine(c(17, 1), c(17, 2), () => {
    lab(120, 150, 'mutant RyR1: stuck open', 1150, 380, w(17, 1, 'ryanodine receptor'), { size: 60, font: 'k' });
    K.txt(120, 640, 'RYR1 mutation · autosomal dominant', { t: w(17, 1, 'autosomal'), size: 54 });
    K.txt(120, 730, 'trigger drugs → Ca²⁺ leaks [nonstop]', { t: w(17, 1, 'leaks'), size: 54 });
    K.cineTitle(c(17, 1) + 0.2, 'Malignant [hyperthermia]', { y: 860, size: 84 });
  });
  K.casePage(c(17, 2), next(17), () => {
    const q = s => w(17, 2, s);
    K.chain(120, 110, [{ label: 'mutant RyR1 + trigger', t: c(17, 2) }, { label: 'Ca²⁺ stays high', t: q('Calcium stays'), sub: 'muscles stay contracted' },
      { label: 'SERCA + cross-bridges burn ATP', t: q('burn ATP') }, { label: 'CO₂ ↑ · heat ↑', t: q('carbon dioxide') }, { label: 'K⁺ ↑', t: q('potassium'), sub: '(damaged muscle)' }],
      { dir: 'v', step: 118, size: 54 });
    const tr = w(17, 3, 'dantrolene');
    K.box(1150, 130, 560, 140, tr, { width: 8, color: RED });
    K.txt(1185, 155, 'Rx: dantrolene', { t: tr + 0.2, size: 76, font: 'k', color: RED, pop: true });
    K.txt(1160, 310, 'shuts RyR1 Ca²⁺ release', { t: w(17, 3, 'shuts'), size: 48 });
    K.txt(1160, 380, '+ stop the trigger · cool · support', { t: w(17, 3, 'cooling'), size: 44, color: SOFT });
    stk(120, 760, 1640, 220, w(17, 4, 'In your exam'), 'MH = uncontrolled Ca²⁺ release through a mutant RyR1\ntriggers: volatile anaesthetics + succinylcholine · Rx dantrolene', { size: 50, ding: true });
  });

  // ===== VO18 checkpoint 2 =====
  card3(K.S[18], next(18), 2, 9.5);
  K.mcq({ v: 18, t0: K.S[18], t1: next(18), title: 'Checkpoint 2', q: ['Skeletal muscle: what directly links the', 'T-tubule AP to Ca²⁺ release?'], qT: c(18, 1),
    opts: [['A', 'Ca²⁺ entry through the DHPR'], ['B', 'DHPR shape change opens RyR1'], ['C', 'Ca²⁺ binding to troponin C'], ['D', 'SERCA pumping Ca²⁺ out of the SR']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(18, 1, s)), answer: 1,
    why: [['A = cardiac · C comes after release', w(18, 3, 'A is the cardiac')], ['SERCA pumps Ca²⁺ INTO the store', w(18, 3, 'SERCA pumps')]] });
  K.page(K.S[18], next(18), () => stk(1450, 830, 380, 180, w(18, 3, "It's B") + 0.8, 'Tiny Dancers\nRelease Calcium', { size: 44, gap: 60 }));

  // ===== VO19 Part 3: the cross-bridge cycle [Cinema] =====
  FL(K.S[19], c(19, 2), 3, { label: 'Flow 03 filaments sliding' });
  K.cine(K.S[19], c(19, 2) - 0.1, () => {
    K.cineTitle(K.S[19] + 0.2, 'The cross-bridge [cycle]', { part: 'Part 3' });
    K.txt(120, 560, 'sites open → how does a head move a filament?', { t: w(19, 1, 'how does'), size: 56 });
  });
  FL(c(19, 2), next(19), 5, { label: 'Flow 05 rowers at dawn' });
  K.cine(c(19, 2), next(19), () => {
    K.txt(120, 90, 'analogy', { t: w(19, 2, 'analogy'), size: 46, color: YEL });
    K.txt(120, 160, 'dip · pull · out · swing forward', { t: w(19, 2, 'dips in'), size: 58 });
    K.txt(120, 250, 'hundreds of strokes, out of step', { t: w(19, 2, 'Hundreds'), size: 54 });
    K.txt(120, 330, '→ one smooth glide', { t: w(19, 2, 'smooth glide'), size: 54 });
    K.txt(120, 700, 'oar = [myosin head]', { t: w(19, 3, 'Myosin heads'), size: 62, font: 'k' });
    K.txt(120, 790, 'water = actin', { t: w(19, 3, 'Actin is'), size: 62, font: 'k' });
    K.txt(120, 890, 'one stroke ≈ 10 nm → toward the M line', { t: w(19, 3, 'ten nanometres'), size: 56 });
  });

  // ===== VO20 the four steps [Cinema: 3D C 0-16 → Notebook] =====
  const seg = [[K.S[20], c(20, 1), 0.2, 2.0], [c(20, 1), c(20, 2), 2.0, 4.6], [c(20, 2), c(20, 3), 4.6, 8.6], [c(20, 3), c(20, 4), 8.6, 11.5], [c(20, 4), c(20, 5), 11.5, 16]];
  seg.forEach(([a, b, f, t]) => F3(a, b, 3, f, t));
  const state = (i, big, lines, more) => K.cine(seg[i][0], seg[i][1], () => {
    K.txt(120, 120, big, { t: seg[i][0] + 0.1, size: 86, font: 'k' });
    lines.forEach(([s, t], j) => K.txt(120, 430 + j * 62, s, { t, size: 46 })); more && more(); });
  state(0, 'RIGOR', [['head stuck to actin', w(20, 0, 'stuck')], ['nothing bound (no ATP)', w(20, 0, 'nothing bound')]], () => K.arrow(450, 175, 1080, 400, w(20, 0, 'rigor state'), { width: 6 }));
  state(1, '1  [Release]', [['ATP binds the head', w(20, 1, 'ATP binds')], ['→ head lets go of actin', w(20, 1, 'lets go')]], () => lab(1420, 520, 'ATP', 1150, 475, w(20, 1, 'ATP binds'), { size: 60, font: 'k' }));
  state(2, '2  [Cock]', [['ATP → ADP + Pi', w(20, 2, 'splits')], ['both stay on the head', w(20, 2, 'Both stay')], ['energy cocks it back (spring)', w(20, 2, 'cocks the head')]],
    () => lab(1420, 520, 'ADP + Pi', 1330, 470, w(20, 2, 'ADP and phosphate'), { size: 56, font: 'k' }));
  state(3, '3  [Catch]', [['binds the next site', w(20, 3, 'next site')], ['only if Ca²⁺ uncovered it', w(20, 3, 'as long as')]], () => lab(1420, 520, 'next site', 1265, 420, w(20, 3, 'next site'), { size: 56 }));
  state(4, '4  [Pull]', [['Pi leaves → head swings', w(20, 4, 'phosphate leaves')], ['= the power stroke', w(20, 4, 'power stroke')], ['actin slides ≈ 10 nm → M', w(20, 4, 'slides')], ['ADP leaves → rigor again', w(20, 4, 'ADP leaves')]],
    () => K.arrow(1300, 190, 760, 190, w(20, 4, 'slides'), { bend: 0, width: 8 }));
  card3(c(20, 5), next(20), 3, 16);
  K.page(c(20, 5), next(20), () => {
    const q = (s, n = 0) => w(20, 5, s, n);
    K.heading('The cycle', c(20, 5));
    K.loop(1320, 470, 300, 190, [{ label: 'Release', t: q('Release'), sub: 'ATP binds' }, { label: 'Cock', t: q('Cock'), sub: 'ATP → ADP + Pi' },
      { label: 'Catch', t: q('Catch'), sub: 'next site' }, { label: 'Pull', t: q('Pull.', 1), sub: 'Pi off → stroke' }], { size: 54, close: q('Pull.', 1) + 0.6 });
    K.txt(1320, 445, 'rigor', { t: c(20, 5) + 0.4, size: 40, color: SOFT, align: 'center' });
    K.mnemonic(X, 800, ['Really', 'Cold', 'Crews', 'Pull'], [q('Really'), q('Cold'), q('Crews'), q('Pull')], { size: 84, key: 'from the rowing crew at dawn', keyT: q('Really') + 1 });
  });

  // ===== VO21 why ATP is needed to let go [Notebook] =====
  card3(K.S[21], next(21), 3, 3.5);
  K.page(K.S[21], next(21), () => {
    K.txt(X, 120, 'ATP = [LET GO]', { t: w(21, 1, 'let go'), size: 130, font: 'k' });
    K.underline(X, 300, 860, w(21, 1, 'let go') + 0.6, { width: 22 });
    K.txt(X, 350, 'grab: no ATP needed · pull: energy stored when ATP was split', { t: w(21, 0, 'pull'), size: 44, color: SOFT });
    const q = s => w(21, 2, s), ix = [X + 120, X + 480, X + 840], iy = 560;
    // 1 head lets go
    K.path(`M${ix[0] - 110} ${iy - 70} L${ix[0] + 110} ${iy - 70}`, { t: q('lets the head'), dur: 0.3, width: 8, color: '#A8443C', sfx: false });
    K.path(`M${ix[0] - 20} ${iy + 70} L${ix[0]} ${iy}`, { t: q('lets the head'), dur: 0.3, width: 6, sfx: false });
    K.path(`M${ix[0] + 26} ${iy - 16} a26 18 0 1 0 -52 0 a26 18 0 1 0 52 0`, { t: q('lets the head') + 0.2, dur: 0.3, width: 4, fill: '#E3DCF2', sfx: false });
    K.arrow(ix[0] + 50, iy - 55, ix[0] + 50, iy - 10, q('lets the head') + 0.4, { bend: 0, head: 12, width: 4, sfx: false });
    // 2 head cocks
    K.path(`M${ix[1] - 20} ${iy + 70} L${ix[1]} ${iy}`, { t: q('Splitting'), dur: 0.3, width: 6, sfx: false });
    K.path(`M${ix[1] + 26} ${iy - 16} a26 18 0 1 0 -52 0 a26 18 0 1 0 52 0`, { t: q('Splitting') + 0.2, dur: 0.3, width: 4, fill: '#E3DCF2', sfx: false });
    K.path(`M${ix[1] + 60} ${iy - 10} A 70 70 0 0 0 ${ix[1] - 10} ${iy - 70} m 0 0 l 18 -6 m -18 6 l 10 16`, { t: q('Splitting') + 0.4, dur: 0.4, width: 4, sfx: false });
    // 3 SERCA pump
    K.path(`M${ix[2] - 110} ${iy} L${ix[2] + 110} ${iy}`, { t: q('runs SERCA'), dur: 0.3, width: 5, color: '#5D8FB8', sfx: false });
    K.path(`M${ix[2] + 28} ${iy} a28 40 0 1 0 -56 0 a28 40 0 1 0 56 0`, { t: q('runs SERCA') + 0.2, dur: 0.3, width: 4, fill: '#CFE8D8', sfx: false });
    K.arrow(ix[2], iy + 70, ix[2], iy - 75, q('runs SERCA') + 0.4, { bend: 0, head: 12, width: 4, sfx: false });
    K.txt(ix[2] + 40, iy - 90, 'Ca²⁺', { t: q('clears the calcium'), size: 36, color: SOFT });
    [['[L]et go', q('Let go')], ['[C]ock', q('cock,')], ['[C]lean up (SERCA)', q('clean up')]].forEach(([s, t], i) => K.txt(ix[i], 670, s, { t, size: 52, font: 'k', align: 'center' }));
    stk(X - 20, 790, 1060, 200, w(21, 3, 'In your exam'), 'ATP binds → detach · hydrolysis → re-cock\nno ATP → rigor', { size: 50, gap: 66 });
  });

  // ===== VO22 what happens if: no ATP, no calcium [Cinema: 3D C 20-30 → Notebook] =====
  F3(K.S[22], c(22, 2), 3, 20, 30);
  K.cine(K.S[22], c(22, 2), () => {
    K.txt(120, 120, 'No ATP?', { t: w(22, 1, 'No ATP'), size: 86, font: 'k' });
    lab(120, 400, 'RIGOR', 1090, 430, w(22, 1, 'locked'), { size: 72, font: 'k' });
    K.txt(120, 530, 'heads finish the stroke… then can\'t let go', { t: w(22, 1, 'finish'), size: 48 });
    K.txt(120, 930, 'after death: [rigor mortis]', { t: w(22, 1, 'rigor mortis'), size: 58 });
    K.txt(1200, 940, 'ATP supply has run out', { t: K.S[22] + 1, size: 50 });
  });
  card3(c(22, 2), next(22), 3, 27);
  K.page(c(22, 2), c(22, 4) - 0.1, () => {
    K.heading('Two opposite problems', c(22, 2));
    K.compare(X, 250, { title: 'No ATP', t: c(22, 2) + 0.2, items: [["heads can't detach", c(22, 2) + 0.8], ['rigor mortis: starts in hours', w(22, 2, 'within a few hours')],
      ['+ Ca²⁺ leak → more bind', w(22, 2, 'leaks')], ['fades in 1–2 days', w(22, 2, 'day or two')], ['(proteins break down)', w(22, 2, 'breaking down')]] },
      { title: 'No Ca²⁺', t: w(22, 3, 'no calcium'), items: [['sites stay covered', w(22, 3, 'tropomyosin stays')], ["cocked, but can't catch", w(22, 3, "can't catch")], ['→ stays relaxed', w(22, 3, 'stays relaxed')]] },
      { w: 470, size: 44, gap: 72 });
  });
  K.page(c(22, 4), next(22), () => {
    K.heading('What happens if… (all five)', c(22, 4));
    const t0 = c(22, 4) + 0.3;
    K.table(X - 20, 220, [{ cells: ['What if…', 'Result'], t: t0 }, { cells: ['RyR1 blocked', 'no Ca²⁺ release → no contraction'], t: t0 + 0.1 },
      { cells: ['SERCA slow', 'slow relaxation (Brody)'], t: t0 + 0.2 }, { cells: ["RyR1 won't close", 'Ca²⁺ stays high → MH'], t: t0 + 0.3 },
      { cells: ['no Ca²⁺', 'stuck relaxed'], t: w(22, 4, 'no calcium means') }, { cells: ['no ATP', 'stuck contracted (rigor)'], t: w(22, 4, 'No ATP means') }], { cols: [400, 640], rowH: 92, size: 44 });
    K.highlight(X - 10, 690, 1000, w(22, 4, 'No ATP means') + 0.5, 50);
    K.txt(X, 820, 'opposite problems · same cycle', { t: w(22, 4, 'Opposite'), size: 60, font: 'k' });
  });

  // ===== VO23 exam trap 3 + Theo [Notebook] =====
  K.theoOut(K.S[23] - 0.3, next(23) + 0.1);
  K.trap({ t0: K.S[23], t1: next(23), wrong: ['"ATP is needed for ATTACHMENT"'], wrongT: w(23, 0, 'ATP is needed'),
    right: ['ATP is needed for DETACHMENT', '(rigor = no ATP, still attached)'], rightT: w(23, 1, 'Myosin binds'), why: [['its hydrolysis re-cocks the head', w(23, 2, 'hydrolysis')]] });
  K.page(K.S[23], next(23), () => { K.theo('point', 130, 420, 620, { t: w(23, 1, 'Myosin binds') + 0.3 }); K.txt(160, 230, 'most common', { t: w(23, 0, 'most common'), size: 50, color: SOFT }); K.txt(160, 295, 'wrong answer!', { t: w(23, 0, 'wrong answer'), size: 56, font: 'k' }); });

  // ===== VO24 checkpoint 3 =====
  card3(K.S[24], next(24), 3, 12.5);
  K.mcq({ v: 24, t0: K.S[24], t1: next(24), title: 'Checkpoint 3', q: ['Cross-bridge cycle:', 'what triggers the power stroke?'], qT: c(24, 1),
    opts: [['A', 'ATP binding to the myosin head'], ['B', 'release of Pi from the myosin head'], ['C', 'Ca²⁺ binding to myosin'], ['D', 'ADP binding to actin']], optT: ['A:', 'B:', 'C:', 'D:'].map(s => w(24, 1, s)), answer: 1,
    why: [['ATP binding = let go', w(24, 3, 'ATP binding')], ['Ca²⁺ binds troponin C, not myosin', w(24, 3, 'troponin C')]] });
  K.page(K.S[24], next(24), () => {
    const t = w(24, 3, 'Really');
    K.loop(1640, 940, 165, 66, [{ label: 'Release', t }, { label: 'Cock', t: t + 0.3 }, { label: 'Catch', t: t + 0.6 }, { label: 'Pull', t: t + 0.9, color: RED }], { size: 34, ar: 0.62 });
  });

  // ===== VO25 viva [Notebook] =====
  card3(K.S[25], next(25), 2, 10);
  K.page(K.S[25], next(25), () => {
    const p = K.pause(25), t0 = K.S[25];
    K.box(X, 150, 900, 230, t0 + 0.1, { fill: '#FFFDF7', width: 6 });
    K.txt(X + 40, 170, 'Viva', { t: t0 + 0.3, size: 66, font: 'k' });
    K.txt(X + 230, 192, 'answer out loud', { t: w(25, 0, 'out loud'), size: 44, color: SOFT });
    K.txt(X + 40, 265, 'AP arrives at a skeletal fibre:', { t: c(25, 1), size: 50, font: 'k' });
    K.txt(X + 40, 320, 'walk me to the power stroke', { t: w(25, 1, 'Walk me'), size: 50, font: 'k' });
    count(p, 5, 1800, 200);
    K.txt(X, 440, 'Model answer · 3 marking points', { t: c(25, 3), size: 54, font: 'k' });
    const pts = [['AP along the sarcolemma + down the T tubules', null, 4], ['DHPR senses voltage → opens RyR1', 'SR releases Ca²⁺', 5], ['Ca²⁺ → TnC → tropomyosin moves', 'heads bind + cycle · ATP detaches · SERCA → relax', 6]];
    pts.forEach(([a, b, l], i) => { const y = 540 + i * 140, t = c(25, l);
      K.tick(X + 10, y + 40, t); K.txt(X + 80, y, a, { t: t + 0.1, size: 46 }); if (b) K.txt(X + 80, y + 58, b, { t: t + 1.2, size: 42, color: SOFT });
      const ic = X + 1000, iy = y + 40;   // mini icons
      if (i === 0) K.path(`M${ic - 50} ${iy - 20} L${ic - 10} ${iy - 20} L${ic - 10} ${iy + 30} M${ic + 10} ${iy + 30} L${ic + 10} ${iy - 20} L${ic + 50} ${iy - 20}`, { t, dur: 0.4, width: 5, color: '#D98A62', sfx: false });
      if (i === 1) [-38, 0, 38].forEach((dx, k) => K.path(`M${ic + dx + (k === 1 ? 14 : 18)} ${iy} a${k === 1 ? 14 : 18} ${k === 1 ? 14 : 26} 0 1 0 ${k === 1 ? -28 : -36} 0 a${k === 1 ? 14 : 18} ${k === 1 ? 14 : 26} 0 1 0 ${k === 1 ? 28 : 36} 0`, { t: t + k * 0.1, dur: 0.3, width: 4, color: k === 1 ? '#D98A62' : '#5D8FB8', sfx: false }));
      if (i === 2) { K.path(`M${ic - 55} ${iy - 30} L${ic + 55} ${iy - 30}`, { t, dur: 0.3, width: 7, color: '#A8443C', sfx: false }); K.path(`M${ic - 20} ${iy + 35} L${ic} ${iy - 10}`, { t: t + 0.2, dur: 0.3, width: 5, sfx: false });
        K.path(`M${ic + 20} ${iy - 18} a20 13 0 1 0 -40 0 a20 13 0 1 0 40 0`, { t: t + 0.3, dur: 0.3, width: 4, fill: '#E3DCF2', sfx: false }); } });
    K.txt(X, 970, 'in the app: viva mode', { t: c(25, 6) + 2, size: 40, color: SOFT });
  });

  // ===== VO26 recap + final question [Notebook] =====
  K.theoOut(K.S[26] - 0.3, next(26) + 0.1);
  K.page(K.S[26], c(26, 6) - 0.1, () => {
    K.txt(120, 50, 'Recap', { t: c(26, 0), size: 76, font: 'k' });
    const t2 = c(26, 2);
    K.txt(120, 170, '"HI, I\'m shortening" · [A] = Always', { t: w(26, 2, 'HI,'), size: 50, font: 'k' });
    const g = band(140, 380, 2.5, 300, { z: t2, thin: t2 + 0.2, thick: t2 + 0.4, m: t2 + 0.5, A: t2 + 0.7, H: t2 + 0.8 }, { k: 0.62 });
    K.txt(g.x0, 260, 'Z', { t: t2, size: 40, font: 'k', align: 'center', silent: true }); K.txt(g.xr, 260, 'Z', { t: t2, size: 40, font: 'k', align: 'center', silent: true });
    brk(g.aL, g.aR, 490, t2 + 1); K.txt(g.xm, 500, 'A', { t: t2 + 1, size: 40, font: 'k', align: 'center', silent: true });
    K.txt(g.x0 + 40, 500, 'I', { t: t2 + 1, size: 40, font: 'k', silent: true }); K.txt(g.xm, 270, 'H', { t: t2 + 1, size: 40, font: 'k', align: 'center', silent: true });
    K.txt(120, 600, 'sarcomere ≈ 2–2.5 µm · thick ≈ 1.6 µm', { t: t2 + 1.4, size: 44 });
    K.txt(120, 660, 'thin ≈ 1.0 µm · one stroke ≈ 10 nm', { t: t2 + 1.6, size: 44 });
    K.txt(120, 750, 'Ca²⁺ → TnC → tropomyosin moves', { t: w(26, 3, 'binds troponin'), size: 44 });
    K.txt(120, 810, 'SERCA takes it back (ATP)', { t: w(26, 3, 'SERCA'), size: 44 });
    K.txt(120, 870, 'no ATP: stuck contracted · no Ca²⁺: stuck relaxed', { t: w(26, 4, 'No ATP'), size: 44 });
    K.txt(120, 960, 'free mnemonic sheet: link in the description ↓', { t: w(26, 5, 'mnemonic sheet'), size: 48, font: 'k' });
    const S = [[1000, 120, 'Many Fit Folk\nMake Muscle', w(26, 1, 'Many')], [1450, 120, 'Tiny Dancers\nRelease Calcium', w(26, 3, 'Tiny')],
      [1000, 400, 'TnC Calcium\nTnI Inhibits\nTnT Tropomyosin', w(26, 3, 'troponin C')], [1450, 400, 'Really Cold\nCrews Pull', w(26, 4, 'Really')], [1000, 720, 'ATP = let go', w(26, 4, 'letting go')]];
    S.forEach(([x, y, s, t], i) => stk(x, y, 400, s.split('\n').length > 2 ? 230 : 190, t, s, { size: 46, gap: s.split('\n').length > 2 ? 60 : 64 }));
  });
  K.page(c(26, 6), next(26), () => {
    const s = K.sticky(X - 300, 170, 1200, 560, c(26, 6), { title: 'Final question' });
    K.txt(s.x, s.y + 20, 'Dantrolene treats malignant hyperthermia.', { t: w(26, 6, 'Dantrolene'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 110, 'Would it also stop the rigidity', { t: w(26, 6, 'Would it'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 190, 'of rigor mortis? Why?', { t: w(26, 6, 'rigor mortis'), size: 54, font: 'k', silent: true });
    K.txt(s.x, s.y + 300, '(explain from the mechanism)', { t: w(26, 6, 'Explain'), size: 46, silent: true });
    K.txt(X - 300, 800, 'answer in the comments ↓', { t: w(26, 6, 'Explain') + 0.6, size: 60 });
  });

  // ===== VO27 end screen =====
  K.endScreen(K.S[27], { title: 'Muscle\nmechanics', titleT: w(27, 0, 'real force'), sub: 'length–tension · twitch · summation · tetanus', bye: 'See you there.', byeT: w(27, 1, 'See you'),
    sources: 'Guyton & Hall 14e · Ganong 26e · Boron & Boulpaep 3e · Katzung 15e · Rosenberg 2015 (MH review)' });
  K.page(K.S[27], K.END + 1, () => K.txt(560, 700, 'free mnemonic sheet + practice questions: in the description', { t: K.S[27] + 2, size: 40, color: SOFT, align: 'center' }));
});
