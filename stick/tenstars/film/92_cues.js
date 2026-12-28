/* =====================================================================
   9b. CUE SHEET — what is heard, when, from where, how loud
   cue(second, recording, loudness dB, options)   blow(second, pan, loudness of the whole stack, [[recording, weight, options] ...])
   P(strength) gives the loudness of a blow. Order of loudness: last blow, heavy blows, light blows, moves, steps, rain, music.
   Every blow has its own recipe out of a sharp part, a body, a low part and what the place adds. The list of recordings is
   data/sounds.json. A cue with a landing point (whoosh, riser) is placed at the moment it arrives, not at its start.
   ===================================================================== */
(() => {
  const { cue, duck, gap, lane, blow, blink, P } = DESK, FALLS = /*FALLS*/[]/*END*/;

  cue(0, 'rain_close_loop', -34, { len: 60, fi: .5, fo: 1.5, w: .6 }); cue(0, 'wind_ruins_loop', -29, { len: 60, fi: .8, fo: 1.6, w: .8 }); cue(22, 'rain_heavy_loop', -31, { len: 30, fi: 2, fo: 3, w: .9 });
  for (const [t, id, v] of [[3.4, 'thunder_far_1', -22], [13.7, 'thunder_close_2', -25], [24.3, 'thunder_far_3', -20], [35.5, 'thunder_close_3', -20], [42.1, 'thunder_close_2', -22], [56, 'thunder_far_2', -27]]) cue(t, id, v, { hall: -9, lp: 2000 });
  /* every contact gets its own stack, by strength */
  const SHARP = ['punch_snap_kungfu_4', 'punch_face_crack_film', 'punch_snap_kungfu_1', 'kick_whack_film_3', 'punch_snap_kungfu_2', 'kick_whack_film_2', 'punch_smack_film_3', 'block_forearm_1'], BODY = ['body_deep_film_1', 'body_wall_1', 'body_thud_1', 'body_wall_2', 'body_big_film_2', 'body_wall_3'], LOW = ['body_dull_1', 'sub_thump_1', 'sub_thump_2', 'sub_thump_3'], AIR = ['whoosh_heavy_1', 'whoosh_heavy_2', 'whoosh_heavy_4', 'whoosh_kick_4', 'whoosh_kick_1', 'whoosh_heavy_3'];
  [[5.16,.85],[6.74,.3],[7.14,.45],[8.18,.55],[8.34,.65],[8.8,.85],[11.5,.8],[13.62,.95],[15,1],[37.56,.55],[37.7,.65],[37.98,.65],[38.3,.85],[39.28,1],[41.35,1],[54.6,1]].map(([t, pw]) => ({ t, pw })).forEach((h, i) => { const big = h.pw > .8, pick = (L, o = 0) => L[(i * 3 + o) % L.length];
    cue(h.t - .03, pick(AIR), -18, { r: .9 + (i % 4) * .08, dec: 45 });
    blow(h.t, .05, big ? -8.5 : P(h.pw), [[pick(SHARP), 0], [pick(BODY, 1), -2], [pick(LOW, 2), -3], ...(big ? [['sub_blast_2', -3], ['ground_crack_1', -9]] : [])]); duck(h.t, big ? 7 : 2.5, big ? .14 : .04, big ? .5 : .2); });
  for (const t of [14.75, 41.05, 54.32]) cue(t + .24, 'suck_air_2', -18, { len: .37, fo: .02 });
  cue(4.3, 'blast_small_2', -16); cue(5.16, 'boom_cinematic_2', -12, { dec: 14 }); cue(10.4, 'beast_roar_1', -18, { hall: -10, len: .7, fo: .3 });
  cue(13.62, 'slab_stone_1', -12); cue(16.0, 'slab_cement_film', -12, { dec: 16 }); cue(16.05, 'debris_crash_long', -23, { dec: 9 });
  cue(21.4, 'heartbeat_1', -20, { len: 1.6, fo: .3 }); cue(21.5, 'beast_growl_1', -18, { deep: -9 }); cue(24.2, 'boom_cinematic_3', -9, { dec: 13 }); cue(24.3, 'blast_debris_2', -13, { len: 2.6, fo: .5 });
  cue(26.8, 'sub_blast_4', -8); cue(27.3, 'fall_body_1', -11); cue(28.4, 'pebbles_1', -26); cue(30.4, 'breath_strained_1', -24, { len: 1.2, fo: .3 }); cue(32.4, 'breath_strained_2', -26, { len: 1.2, fo: .3 });
  cue(34.6, 'heartbeat_1', -17, { len: .8, fo: .2 }); cue(35.4, 'boom_cinematic_2', -7, { dec: 16 }); cue(35.45, 'blast_air', -12, { w: .8 }); cue(37.38, 'whip_cut_1', -14);
  cue(39.3, 'blast_small_1', -12); cue(42.0, 'slab_room_film', -9, { dec: 16 }); cue(42.02, 'boom_cinematic_3', -8, { dec: 13 }); cue(42.3, 'debris_rocks_1', -22, { dec: 14 });
  cue(45.3, 'beast_roar_1', -16, { len: .8, fo: .3 }); cue(47.85, 'boom_cinematic_2', -9, { dec: 14 }); cue(47.9, 'blast_debris_2', -12, { len: 2.7, fo: .4 }); cue(50.65, 'sub_blast_4', -6); cue(50.68, 'boom_cinematic_3', -7, { dec: 14 });
  cue(53.6, 'whip_cut_3', -15); cue(54.62, 'thunder_close_3', -11, { w: .5 }); cue(56.1, 'fall_body_1', -13); cue(56.2, 'dust_fall', -28); cue(57.7, 'boom_hits_low', -21, { dec: 14, lp: 900, hall: -9 });
  const last = {}; FALLS.forEach(([t, v, pan, speed], i) => { if (speed > 900 || t - (last[v] ?? -1) < .07) return; last[v] = t; const lv = Math.min(-22, -38 + 17 * Math.log10(speed / 60)) + (v ? 2 : 0), S = v ? ['step_low_1', 'step_rubble_1', 'step_stone_3', 'step_rubble_2'] : ['step_stone_1', 'step_rubble_1', 'step_stone_2', 'step_stone_4']; cue(t, S[i % S.length], lv, { pan, r: (v ? .78 : 1) + (i * 7 % 5) * .03, city: -13 }); });
  lane('music', [[0, -7], [4, -7], [5, -9], [19, -10], [21, -8], [27, -9], [28, -13], [33, -11], [35.4, -5], [46, -6], [50.7, -7], [52, -14], [54.5, -6], [57, -12], [60, -60]]);
  lane('master', [[0, 1.5]]);
  lane('ambience', [[0, 0], [5, -4], [17, 0], [46, -5], [56, 0], [60, 0]]);
})();
