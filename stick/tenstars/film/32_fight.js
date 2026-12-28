/* TEN STARS: gold (ZERO) against the violet giant (VOID) */
const Z = ZERO, V = VOID;
/* ---- act 1: stand-off, then they meet in the middle ---- */
Z.k(0, 'stand', { x: -160, yaw: 0 }).k(1.6, 'stand').k(2.4, 'calm', { d: .4 }).k(3.6, 'low', { d: .4, step: 'AB' }).k(4.3, 'dashW', { x: -150 });
V.k(0, 'vtall', { x: 760, yaw: 180 }).k(1.9, 'vneckA').k(2.5, 'vtall').k(3.5, 'vlow', { d: .3, step: 'AB' }).k(4.2, 'vdashO', { pin: 'B', i: 1.5 });
run(Z, 4.34, 4.95, -150, 40, { n: 1 }); run(V, 4.3, 4.95, 760, 420, { n: 1 });
Z.k(5.02, 'crossW', { x: 70 }).k(5.16, 'cross', { x: 112, hit: 1, step: 'B' }).k(5.3, 'cross', { x: 112 }).k(5.75, 'slideK', { x: -20, sk: 1, ex: 'outC' }).k(6.2, 'guard', { x: -10, step: 'AB' });
V.k(5.02, 'vcrossW', { x: 372, yaw: 180 }).k(5.16, 'vcross', { x: 328, hit: 1 }).k(5.3, 'vcross', { x: 328 }).k(5.75, 'vblock', { x: 450, sk: 1, ex: 'outC' }).k(6.2, 'vguard', { x: 440 });
/* ---- first exchange ---- */
Z.k(6.55, 'jabW', { x: 90, step: 'AB' }).k(6.74, 'jab', { x: 130, hit: 1 }).k(6.86, 'guard').k(7.0, 'crossW', { x: 130 }).k(7.14, 'cross', { x: 150, hit: 1, step: 'B' }).k(7.3, 'guard', { x: 150 })
  .k(7.56, 'slipW', { step: 'A' }).k(7.74, 'slip', { x: 150 }).k(7.92, 'slip').k(8.06, 'crossW', { x: 140 }).k(8.18, 'cross', { x: 160, hit: 1, step: 'B' })
  .k(8.34, 'hook', { x: 191, hit: 1, step: 'AB' }).k(8.46, 'hook').k(8.66, 'rhW', { x: 220, step: 'B' }).k(8.8, 'rh', { pin: 'B', hit: 1 }).k(9.05, 'rh', { pin: 'B' }).k(9.5, 'guard', { x: 170, step: 'AB' });
V.k(6.55, 'vguard', { x: 300, step: 'AB' }).k(6.74, 'vparry', { x: 264 }).k(6.95, 'vparry').k(7.14, 'vblock', { x: 278 }).k(7.36, 'vblock', { x: 286 })
  .k(7.56, 'vhookW', { x: 280 }).k(7.76, 'vhook', { x: 262, i: 1.4, step: 'A' }).k(7.94, 'vhookF', { x: 270 }).k(8.18, 'vhookF', { x: 276 })
  .k(8.34, ['vgasp', { h: 80 }], { x: 280 }).k(8.55, 'vopen', { x: 292, step: 'A' }).k(8.8, 'vopen', { x: 290 }).k(9.02, 'vhitL', { x: 330 }).k(9.4, 'vopen', { x: 420, sk: 1, ex: 'outC' }).k(9.9, 'vguard', { x: 420 });
/* rage, push kick, leap and hammer */
V.k(10.3, 'vrage', { step: 'AB' }).k(11.0, 'vrage').k(11.3, 'vteepW', { x: 390, step: 'AB' }).k(11.5, 'vteep', { x: 352, pin: 'B', hit: 1 }).k(11.75, 'vteep', { x: 352 }).k(12.2, 'vlow', { x: 330, step: 'AB' })
  .k(12.6, 'vcoil', { x: 320 }).k(12.8, 'vjump', { x: 230, y: 190 }).k(13.15, 'vhamW', { x: 90, y: 330 }).k(13.4, 'vhamW', { x: 20, y: 290 }).k(13.62, 'vthree', { x: -30, ey: 'inQ', hit: 1.4 }).k(14.2, 'vthree').k(14.55, 'vrise', { d: .2, x: -30 }).k(14.9, 'vgasp', { x: -44 });
Z.k(10.5, 'ready').k(11.2, 'guard', { x: 220, step: 'AB' }).k(11.5, 'xguard', { x: 226 }).k(11.62, 'xguard').k(12.2, 'xguard', { x: -10, sk: 1, ex: 'outC' }).k(12.8, 'low')
  .k(13.3, 'guard').k(13.52, 'dodgeB', { x: -190, step: 'AB', i: 1.3 }).k(14.1, 'dodgeB', { x: -196 }).k(14.5, 'low', { x: -190, step: 'AB' })
  .k(14.7, 'sideW', { x: -180, step: 'B' }).k(14.86, 'sideC', { pin: 'B' }).k(15.0, 'sideK', { x: -164, pin: 'B', hit: 1 }).k(15.5, 'sideK', { pin: 'B' }).k(15.8, 'sideF', { pin: 'B' }).k(16.2, 'guard', { x: -170, step: 'A' });
V.k(15.0, 'vgasp', { x: -44 }).k(15.14, 'vfold', { x: 20, y: 140, ln: 10, i: 1.4 }).k(15.6, 'vfly', { x: 520, y: 160, ln: -24 }).k(15.95, 'vfly', { x: 760, y: 34, ln: -84, ey: 'inQ' }).k(16.2, 'vlie', { x: 790, y: 16, ln: -88 })
  .k(17.4, 'vlie').k(18.1, 'push1', { x: 780, ln: 0 }).k(18.7, 'vkneelD', { x: 770 }).k(19.3, 'rise1', { x: 750 }).k(19.9, 'vguard', { x: 720, step: 'AB' });
Z.k(17.0, 'stand', { step: 'AB' }).k(17.8, 'stand').k(18.4, 'beckon').k(18.62, 'beckonF').k(18.84, 'beckon').k(19.06, 'beckonF').k(19.3, 'beckon').k(20, 'guard', { step: 'AB' });
/* ---- act 3: the giant's light ---- */
V.k(20.6, 'vlow', { x: 700, step: 'AB' }).k(21.3, 'vcharge', { d: .4 }).k(22.8, 'vcharge').k(23.3, 'vthW', { step: 'AB' }).k(24.0, 'vthW').k(24.25, 'vbeam', { x: 700, hit: 1 }).k(27.2, 'vbeam').k(28.0, 'vrise', { step: 'AB' }).k(29.0, 'vneckA').k(30, 'vtall');
Z.k(21.5, 'ready').k(23.6, 'guard', { x: -170 }).k(24.25, 'xguard', { x: -170, step: 'AB' }).k(24.6, 'xguard').k(26.6, 'xguard', { x: -640, sk: 1, ex: 'ioS' }).k(26.85, 'vhitB' in {} ? 'vhitB' : 'thrown', { x: -760, y: 120, ln: -30 }).k(27.3, 'limpB', { x: -900, y: 30, ln: -80 }).k(27.7, 'prone', { x: -920, y: 16, ln: -86 });
/* ---- act 4: ten stars ---- */
Z.k(29.4, 'prone').k(30.3, 'push1', { ln: 0, x: -910 }).k(31.2, 'kneel', { x: -900 }).k(32.2, 'kneelF').k(33.0, 'rise1', { x: -890 }).k(33.8, 'low', { x: -880, step: 'AB' }).k(34.4, 'gather').k(35.2, 'powerup', { d: .3 }).k(36.3, 'powerup').k(36.8, 'dashW', { step: 'AB' }).k(37.1, 'dashO', { x: -860 });
V.k(31, 'vtall', { x: 660 }).k(33, 'vlook').k(34.6, 'vguard', { step: 'AB' }).k(36.4, 'vlow', { x: 620, step: 'AB' }).k(37.5, 'vguard', { x: 600 });
/* gone, and there */
Z.k(37.42, 'crossW', { x: 440, tp: 1 }).k(37.56, 'cross', { x: 484, hit: 1, step: 'B' }).k(37.7, 'hook', { x: 508, hit: 1, step: 'AB' }).k(37.86, 'crossW', { x: 500 }).k(37.98, 'cross', { x: 520, hit: 1 })
  .k(38.16, 'rhW', { x: 550, step: 'B' }).k(38.3, 'rh', { pin: 'B', hit: 1 }).k(38.55, 'rh', { pin: 'B' }).k(38.9, 'low', { x: 590, step: 'AB' }).k(39.1, 'upW', { x: 620 }).k(39.28, 'up', { x: 640, hit: 1, step: 'B' }).k(39.7, 'up');
V.k(37.56, 'vhookF', { x: 600 }).k(37.7, ['vgasp', { h: 80 }], { x: 602 }).k(37.98, 'vopen', { x: 612 }).k(38.3, 'vopen', { x: 626, step: 'A' }).k(38.52, 'vhitL', { x: 660 }).k(39.0, 'vgasp', { x: 728, sk: 1 }).k(39.28, 'vgasp', { x: 730 })
  .k(39.44, 'vfold', { x: 750, y: 190, i: 1.5 }).k(40.2, 'vfly', { x: 790, y: 620, ln: -30 }).k(41.3, 'vfly', { x: 800, y: 660, ln: -60 });
Z.k(40.0, 'low', { x: 660 }).k(40.2, 'launchW').k(40.45, 'launch', { x: 690, y: 300 }).k(40.9, 'flipT', { x: 730, y: 760, flip: 360 }).k(41.15, 'axeW', { x: 730, y: 740 }).k(41.35, 'axe', { x: 735, y: 700, hit: 1 }).k(41.7, 'axe', { y: 640 });
V.k(41.55, 'vfold', { x: 800, y: 500, ln: -70 }).k(42.0, 'vlie', { x: 810, y: 16, ln: -88, ey: 'inQ' }).k(43.4, 'vlie').k(44.0, 'push1', { ln: 0, x: 800 }).k(44.6, 'vkneelD').k(45.2, 'vrage', { x: 790, step: 'AB' }).k(46.0, 'vrage');
Z.k(42.3, 'descend', { x: 560, y: 260 }).k(43.0, 'land' in {} ? 'land' : 'low', { x: 300, y: 90 }).k(43.3, 'low', { x: 200, step: 'AB' }).k(44.6, 'stand', { x: 60, step: 'AB' }).k(45.6, 'stand');
/* ---- act 5: two lights ---- */
Z.k(46.2, 'ready', { x: 40, step: 'AB' }).k(46.8, 'beamW').k(47.6, 'beamW').k(47.85, 'beam', { x: 40, hit: 1 }).k(49.2, 'beam', { x: 40 }).k(49.8, 'beam', { x: 90, step: 'B' }).k(50.6, 'beam', { x: 110 }).k(51.2, 'weary', { x: 100, step: 'AB' }).k(52.6, 'low', { step: 'AB' }).k(53.3, 'dashW').k(53.6, 'dashO', { x: 130, pin: 'B' });
V.k(46.8, 'vthW', { x: 790 }).k(47.6, 'vthW').k(47.85, 'vbeam', { x: 790, hit: 1 }).k(49.4, 'vbeam').k(50.0, 'vbeam', { x: 830, sk: 1 }).k(50.6, 'vbeam', { x: 850 }).k(50.75, 'vhitB', { x: 900 }).k(51.5, 'vkneelD', { x: 930 }).k(52.8, 'vkneelD').k(53.6, 'vgasp', { x: 920, step: 'AB' });
run(Z, 53.65, 54.2, 130, 740, { n: 2 });
Z.k(54.35, 'crossW', { x: 764 }).k(54.6, 'cross', { x: 804, hit: 1, step: 'B' }).k(55.3, 'cross', { x: 804 }).k(56.2, 'guard', { x: 790, step: 'AB' }).k(56.9, 'stand', { step: 'AB' }).k(60, 'stand');
V.k(54.4, 'vgasp', { x: 920 }).k(54.6, 'vgasp', { x: 920 }).k(54.78, 'vfold', { x: 990, y: 140, ln: 10, i: 1.4 }).k(55.4, 'vfly', { x: 1500, y: 190, ln: -30 }).k(56.0, 'vfly', { x: 1800, y: 40, ln: -84, ey: 'inQ' }).k(56.3, 'vlie', { x: 1840, y: 16, ln: -88 }).k(60, 'vlie');
/* ---- contacts ---- */
const P_ = (t, limb, tj, dir, o) => hit(t, Z, limb, tj, dir, { col: 'b', ...o }), E2 = (t, limb, tj, dir, o) => hit(t, V, limb, tj, dir, { col: 'r', ...o });
hit(5.16, Z, 'HA', mid(V, HB, HB), [1, 0], { pw: .85, stop: .1, frame: 1, snd: 'heavy', ring: 1, off: 6 });
P_(6.74, 'HB', mid(V, HA, HB), [1, 0], { pw: .3, stop: .03, snd: 'jab' }); P_(7.14, 'HA', mid(V, WA, WB), [1, 0], { pw: .45, stop: .035, snd: 'punch' });
P_(8.18, 'HA', MID, [1, -.1], { pw: .55, stop: .04, snd: 'punch' }); P_(8.34, 'HB', HEAD, [.5, -.5], { pw: .65, stop: .05, snd: 'punch' }); P_(8.8, 'FA', HEAD, [.9, -.2], { pw: .85, stop: .08, snd: 'kick', ring: 1, zap: 1, pre: .08 });
E2(11.5, 'FA', mid(Z, WA, WB), [-1, 0], { pw: .8, stop: .06, frame: 1, snd: 'heavy', post: .2 });
E2(13.62, 'HA', null, [0, 1], { pw: .95, stop: .09, frame: 2, snd: 'heavy', ring: 1, ground: 1, rc: 0, point: [-112, -8, 0] });
P_(15.0, 'FA', LOW, [1, -.15], { pw: 1, stop: .11, frame: 1, snd: 'kick', ring: 1, zap: 1, pre: .08, post: .3, rc: 1.2 });
P_(37.56, 'HA', MID, [1, -.1], { pw: .55, stop: .045, snd: 'punch' }); P_(37.7, 'HB', HEAD, [.5, -.5], { pw: .65, stop: .045, snd: 'punch' }); P_(37.98, 'HA', MID, [1, 0], { pw: .65, stop: .045, snd: 'punch' });
P_(38.3, 'FA', HEAD, [.9, -.2], { pw: .85, stop: .08, snd: 'kick', ring: 1, zap: 1, pre: .08 }); P_(39.28, 'HA', HEAD, [.3, -1], { pw: 1, stop: .11, frame: 1, snd: 'heavy', ring: 1, pre: .08, post: .2 });
P_(41.35, 'FA', MID, [0, 1], { pw: 1, stop: .12, frame: 2, snd: 'kick', ring: 1, zap: 1, pre: .09, post: .2 });
P_(54.6, 'HA', MID, [1, -.15], { pw: 1, stop: .16, frame: 1, snd: 'heavy', ring: 1, zap: 1, pre: .09, post: .3, rc: 1.3 });
SLOW.push([13.25, 13.55, .35, .06], [14.72, 14.95, .3, .05], [41.0, 41.3, .3, .06], [54.3, 54.56, .25, .06]);
Z.breath = C([0, .7], [9, 1.6], [20, 1], [28, 2.4], [34, 1.4], [44, 1], [51, 2.2], [57, 1.8], [60, 1.2]);
V.breath = C([0, .8], [10, 1.8], [20, 1.4], [30, .9], [43, 2.4], [52, 2.2], [56, .5], [60, .3]);
