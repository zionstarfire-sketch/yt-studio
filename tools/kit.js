// Hand-drawn diagram kit for long videos: paper page, clip card on the left, dark-ink notes on the right.
// Built from the builders in videos/phys-01-01-what-is-physiology/edit/scene.html.
//
// A video's edit/scene.html loads this file and its edit/scenes.js, which calls:
//   Kit({vid:'/videos/<folder>', n:24, sets:{v1:{frames:'/renders/p0101', clips:'videos/.../clips'}, ...}})
//     .run(K => { ...one block of data per VO section... })
// Timing helpers: K.c(v,line,frac)  K.w(v,line,'word',nth)  K.lineEnd(v,line)  K.S[v]  K.vEnd(v)
// Builders: page txt path underline highlight circle arrow tick img clip/cuts theoOut
// Components: partTitle heading bullets boxes table compare loop chain ladder sticky mnemonic mcq tipPage endScreen doodle.*
// Checks: window.layoutCheck() lists text off the page or overlapping; window.checkTimes = one time per page.
(function () {
// Credit line on every end screen (YouTube "inauthentic content" policy: a real, accountable human behind the channel).
// It must stay literally true. Change it here only.
const CREDIT = 'Written & reviewed by an MBBS medical student';
const INK = '#1F1F23', YEL = '#FFD45C', SOFT = '#6b6660', RED = '#C8524A', PAPER = '#FAF6EE', BLUE = '#A9DCE2', PEACH = '#F3C9A8';
const FONTS = `
@font-face{font-family:Kalam;font-weight:700;src:url(/node_modules/@fontsource/kalam/files/kalam-latin-700-normal.woff2)}
@font-face{font-family:Kalam;font-weight:400;src:url(/node_modules/@fontsource/kalam/files/kalam-latin-400-normal.woff2)}
@font-face{font-family:Caveat;font-weight:700;src:url(/node_modules/@fontsource/caveat/files/caveat-latin-700-normal.woff2)}
@font-face{font-family:Caveat;font-weight:500;src:url(/node_modules/@fontsource/caveat/files/caveat-latin-500-normal.woff2)}`;
const CSS = FONTS + `
html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:${PAPER}}
#stage{position:absolute;inset:0;overflow:hidden}
#paper{position:absolute;inset:0}
#card{position:absolute;left:150px;top:60px;width:540px;height:960px;border-radius:26px;overflow:hidden;
  box-shadow:0 18px 40px rgba(60,40,20,.22),0 3px 8px rgba(60,40,20,.15);transform-origin:50% 50%;background:#ddd}
#card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#ph{position:absolute;inset:0;display:none;background:#E9E1D2;color:#8a7a62;font-family:Caveat;font-weight:700;font-size:58px;
  text-align:center;padding-top:390px;box-sizing:border-box;line-height:1.1;border:6px dashed #B9AB93;border-radius:26px;white-space:pre-line}
#ink{position:absolute;inset:0}
.t{position:absolute;white-space:pre;color:${INK};line-height:1.05}
.k{font-family:Kalam;font-weight:700}
.c{font-family:Caveat;font-weight:700}
.mk{background:linear-gradient(transparent 18%,${YEL} 18%,${YEL} 88%,transparent 88%);border-radius:6px;padding:0 2px}
.theo{position:absolute;transform-origin:50% 100%;filter:drop-shadow(0 6px 10px rgba(60,40,20,.12))}
svg.layer{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
.hl{mix-blend-mode:multiply}
#full{position:absolute;inset:0;display:none;background:#000}
#full img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.92) contrast(1.04)}
#full .grade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,10,6,.62) 0%,rgba(20,10,6,.22) 45%,rgba(0,0,0,0) 70%),linear-gradient(0deg,rgba(15,8,5,.55) 0%,rgba(0,0,0,0) 38%),radial-gradient(ellipse at 60% 45%,transparent 55%,rgba(0,0,0,.4))}
#fph{position:absolute;inset:0;display:none;background:#3a2f2a;color:#d9c9b0;font-family:Caveat;font-weight:700;font-size:70px;text-align:center;padding-top:470px;box-sizing:border-box}
.cine .t{text-shadow:0 2px 18px rgba(0,0,0,.5)} .cine .mk{background:none;color:${YEL}} .cine .hl{mix-blend-mode:normal}
.case{background:#F6F2E8;background-image:linear-gradient(rgba(120,150,170,.16) 2px,transparent 2px),linear-gradient(90deg,rgba(120,150,170,.16) 2px,transparent 2px);background-size:48px 48px}
.ccard{position:absolute;background:#FFFEFA;box-shadow:0 14px 30px rgba(60,40,20,.18),0 2px 6px rgba(60,40,20,.12)}
.tape{position:absolute;width:170px;height:46px;background:rgba(255,212,92,.75)}
.pol{position:absolute;background:#fff;padding:20px 20px 86px;box-shadow:0 16px 34px rgba(60,40,20,.25)} .pol img{display:block;object-fit:cover}`;
const DEFS = `<svg width="0" height="0" style="position:absolute"><defs>
 ${[3, 14, 27].map((s, i) => `<filter id="b${i}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${s}"/><feDisplacementMap in="SourceGraphic" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>`).join('')}
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.07 0"/></filter>
</defs></svg>
<div id="stage">
 <svg id="paper" width="1920" height="1080"><rect width="1920" height="1080" fill="${PAPER}"/><rect width="1920" height="1080" filter="url(#grain)"/>
  <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#5a4020" stop-opacity=".10"/></radialGradient>
  <rect width="1920" height="1080" fill="url(#vig)"/></svg>
 <div id="full"><img id="fimg"><div class="grade"></div><div id="fph"></div></div>
 <div id="card"><img id="imgB"><img id="imgA"><div id="ph"></div></div>
 <div id="ink"></div>
</div>`;

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function ease(x) { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 3); }
function back(x) { x = Math.min(1, Math.max(0, x)); const s = 1.7; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); }

function Kit(cfg) {
  const K = { INK, YEL, SOFT, RED, PAPER, BLUE, PEACH, X: 800, R: 1840, T: {}, S: {}, END: 0, items: [], sfx: [], clips: [], pages: [], fulls: [], pols: [], ink: INK };
  const GAP = cfg.gap ?? 0.8, LEAD = cfg.lead ?? 0.6, OUTRO = cfg.outro ?? 6;
  let ink, curPage = null; const counts = {};
  const mctx = document.createElement('canvas').getContext('2d');

  // ---------- timing ----------
  K.c = (v, l, f = 0) => { const x = K.T[v][l]; return K.S[v] + x.start + f * (x.end - x.start); };
  K.w = (v, l, word, n = 0) => { const x = K.T[v][l]; let i = -1; for (let k = 0; k <= n; k++) i = (x.text || '').indexOf(word, i + 1);
    if (i < 0) { console.log('cue missing', v, l, word); i = 0; } return K.c(v, l, i / x.text.length); };
  K.lineEnd = (v, l) => K.S[v] + K.T[v][l].end;
  K.vEnd = v => K.S[v] + K.T[v][K.T[v].length - 1].end;            // last word of the section
  K.next = v => v < cfg.n ? K.S[v + 1] - 0.2 : K.END;              // when the next section takes over
  K.pause = v => { const i = K.T[v].findIndex(x => x.pause); return i < 0 ? null : { i, t0: K.S[v] + K.T[v][i].start, t1: K.S[v] + K.T[v][i].end }; };
  K.measure = (s, size = 52, font = 'c') => { mctx.font = `700 ${size}px ${font === 'k' ? 'Kalam' : 'Caveat'}`; return mctx.measureText(s.replace(/[\[\]]/g, '')).width; };

  // ---------- low-level builders ----------
  K.page = (tin, tout, fn, cls) => { const g = document.createElement('div'); g.style.cssText = 'position:absolute;inset:0'; if (cls) g.className = cls; ink.appendChild(g);
    const p = { el: g, tin, tout, kind: 'page', kids: [] }; K.items.push(p); K.pages.push(p); const prev = curPage; curPage = p; fn && fn(); curPage = prev; return p; };
  const host = () => curPage ? curPage.el : ink;
  const own = it => { if (curPage) { curPage.kids.push(it); it.page = curPage; } K.items.push(it); return it; };
  // txt: "[C]ool" puts a yellow marker behind C. o: t size font('c'|'k') color align('center'|'right') pop out silent dur
  K.txt = (x, y, s, o = {}) => { const d = document.createElement('div'); d.className = 't ' + (o.font || 'c');
    d.innerHTML = esc(s).replace(/\[([^\]]*)\]/g, '<span class="mk">$1</span>');
    d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.fontSize = (o.size || 52) + 'px'; if (o.color || K.ink !== INK) d.style.color = o.color || K.ink;
    if (o.align === 'center') d.style.transform = 'translateX(-50%)'; if (o.align === 'right') d.style.transform = 'translateX(-100%)';
    host().appendChild(d); const dur = o.dur ?? Math.min(1.6, 0.25 + s.length * 0.035);
    const it = own({ el: d, tin: o.t, dur, kind: o.pop ? 'pop' : 'write', tout: o.out, text: s });
    if (!o.silent && o.pop) K.sfx.push({ t: o.t, s: 'ui/pop-in', v: 0.5 }); return it; };   // no pen-writing sounds (owner: annoying)
  K.svg = () => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'layer'); host().appendChild(s); return s; };
  K.path = (d, o = {}) => { const s = K.svg(); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
    p.setAttribute('fill', 'none'); p.setAttribute('stroke', o.color || K.ink); p.setAttribute('stroke-width', o.width || 5);
    p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('pathLength', '1');
    if (o.hl) { s.classList.add('hl'); p.setAttribute('stroke-opacity', '.9'); }
    if (o.dash) p.setAttribute('stroke-dasharray', o.dash);
    s.appendChild(p); const it = own({ el: p, svg: s, tin: o.t, dur: o.dur || 0.6, kind: o.dash ? 'fadein' : 'draw', tout: o.out, fillAfter: o.fill, instantFill: o.instantFill });
    const sf = o.sfx === false ? null : (o.sfx || (o.hl ? 'ui/marker-underline' : null));
    if (sf && !/pen-write/.test(sf)) K.sfx.push({ t: o.t, s: sf, v: /marker/.test(sf) ? 0.3 : 0.45 }); return it; };
  K.underline = (x, y, len, t, o = {}) => K.path(`M${x} ${y} C ${x + len * .3} ${y + 4}, ${x + len * .7} ${y - 5}, ${x + len} ${y + 2}`, { t, dur: 0.45, hl: true, color: YEL, width: 16, ...o });
  K.highlight = (x, y, len, t, h = 46, o = {}) => K.path(`M${x} ${y} L ${x + len} ${y - 3}`, { t, dur: 0.5, hl: true, color: YEL, width: h, sfx: 'ui/marker-underline', ...o });
  K.circle = (cx, cy, rx, ry, t, o = {}) => { const d = `M${cx + rx} ${cy} C ${cx + rx} ${cy - ry * 1.1}, ${cx - rx * 1.05} ${cy - ry * 1.05}, ${cx - rx} ${cy} C ${cx - rx} ${cy + ry * 1.1}, ${cx + rx * 0.9} ${cy + ry * 1.15}, ${cx + rx * 1.08} ${cy - ry * 0.25}`;
    return K.path(d, { t, dur: 0.6, color: YEL, width: 9, sfx: 'ui/marker-circle', hl: true, ...o }); };
  K.arrow = (x1, y1, x2, y2, t, o = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), L = o.head || 22, bend = o.bend ?? .12;
    const d = `M${x1} ${y1} Q ${(x1 + x2) / 2 + (y2 - y1) * bend} ${(y1 + y2) / 2 - (x2 - x1) * bend} ${x2} ${y2} M ${x2 - L * Math.cos(a - 0.45)} ${y2 - L * Math.sin(a - 0.45)} L ${x2} ${y2} L ${x2 - L * Math.cos(a + 0.45)} ${y2 - L * Math.sin(a + 0.45)}`;
    return K.path(d, { t, dur: 0.45, width: 5, ...o, sfx: o.sfx ?? 'ui/pen-write-short' }); };
  K.tick = (x, y, t, o = {}) => K.path(`M${x} ${y} l 14 16 l 30 -38`, { t, dur: 0.3, width: 7, ...o });
  K.cross = (x, y, t, o = {}) => K.path(`M${x - 22} ${y - 22} L${x + 22} ${y + 22} M${x + 22} ${y - 22} L${x - 22} ${y + 22}`, { t, dur: 0.35, width: 8, color: RED, ...o });
  K.box = (x, y, w, h, t, o = {}) => K.path(`M${x} ${y} L${x + w} ${y - 3} L${x + w + 3} ${y + h} L${x - 2} ${y + h + 3} Z`, { t, dur: 0.5, width: 5, ...o });
  K.img = (src, x, y, h, o = {}) => { const d = document.createElement('img'); d.src = src; d.className = 'theo'; d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.height = h + 'px';
    host().appendChild(d); const it = own({ el: d, tin: o.t, tout: o.out, kind: 'theo', dur: 0.5, bob: o.bob !== false }); if (o.sfx !== false) K.sfx.push({ t: o.t, s: 'ui/pop-in', v: 0.4 }); return it; };
  // Theo's look: scrubs (20 poses, characters/theo/README.md) from video 6 on; videos 1-5 keep the first look (owner, 25 Dec 2026).
  const theoDir = /\/phys-01-(01|04|06|08|10)-/.test(cfg.vid) ? 'poses' : 'scrubs';
  K.theo = (pose, x, y, h, o = {}) => K.img(`/characters/theo/${theoDir}/theo_${pose}_cut.png`, x, y, h, o);

  // ---------- clips on the card ----------
  // ref 'v1:06' = shot06 of set v1. If that set has no frames yet the card shows a placeholder with o.label.
  // o.fallback ('v1:17') stands in until the set's frames exist; with no fallback the card shows a placeholder.
  K.clip = (t0, t1, ref, o = {}) => { let [set, n] = ref.split(':'); if (!(counts[set] && counts[set][n]) && o.fallback) { [set, n] = o.fallback.split(':'); o = { ...o, off: o.fbOff ?? o.off }; }
    const cs = cfg.sets[set], have = counts[set] && counts[set][n];
    K.clips.push({ t0, t1, n: +n, set, speed: o.speed ?? 0.5, off: o.off || 0, frames: have || 96, ph: have ? null : (o.label || `shot ${n}`),
      file: cs.clips ? `${cs.clips}/shot${n}.mp4` : null, base: cs.frames }); };
  // cuts([[t, ref, opts], ...], tEnd): each clip runs until the next one starts
  K.cuts = (list, tEnd) => list.forEach(([t, ref, o], i) => K.clip(t, i + 1 < list.length ? list[i + 1][0] : tEnd, ref, o));
  K.theoOut = (t0, t1) => K.clips.push({ t0, t1, n: 0 });   // card slides away (Theo sections)

  // ---------- Cinema template: full-frame footage or 3D (16:9 frame sets) with white ink ----------
  // full(t0, t1, 'new:02' | '3d:01', {speed, off, label}): fills the frame; the card slides away meanwhile.
  K.full = (t0, t1, ref, o = {}) => { const [set, n] = ref.split(':'); const cs = cfg.sets[set], have = counts[set] && counts[set][n];
    K.fulls.push({ t0, t1, n: +n, set, speed: o.speed ?? (set === '3d' ? 1 : 0.5), off: o.off || 0, frames: have || 96, base: cs.frames,
      ph: have ? null : (o.label || ref), file: cs.clips ? `${cs.clips}/shot${n}.mp4` : null });
    K.theoOut(t0 - 0.3, t1 + 0.1); };
  // cine(t0, t1, fn): a page drawn in white ink over the full-frame layer (yellow stays yellow).
  K.cine = (t0, t1, fn) => { const prev = K.ink; K.ink = '#FFFFFF'; const p = K.page(t0, t1, fn, 'cine'); K.ink = prev; return p; };
  // cineTitle: small yellow part label top-left + big Kalam title bottom-left ("[word]" = yellow word).
  K.cineTitle = (t, s, o = {}) => { if (o.part) K.txt(120, 70, o.part, { t, size: 46, color: YEL, silent: true });
    return K.txt(120, o.y ?? 860, s, { t: t + 0.3, size: o.size || 92, font: 'k' }); };
  // label: Caveat note with an arrow to a point on the footage.
  K.label = (x, y, s, tx, ty, t, o = {}) => { K.txt(x, y, s, { t, size: o.size || 60, ...o });
    const w = K.measure(s.split('\n')[0], o.size || 60), sy = y + (o.size || 60) * 0.6;
    return K.arrow(tx < x ? x - 20 : x + w + 20, sy, tx, ty, t + 0.4, { width: 5, sfx: false }); };

  // ---------- Case-file template: grid paper, taped case card, polaroid of a clip ----------
  K.casePage = (t0, t1, fn) => { K.theoOut(t0 - 0.3, t1 + 0.1); return K.page(t0, t1, fn, 'case'); };
  // caseCard(x, y, w, h, {title, t, rot, lines: [[text, t, {color,size}], ...]})
  K.caseCard = (x, y, w, h, o) => { const d = document.createElement('div'); d.className = 'ccard';
    d.style.cssText += `left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${o.rot ?? -1.5}deg)`;
    d.innerHTML = `<div style="position:absolute;left:0;right:0;top:108px;height:3px;background:${RED};opacity:.7"></div><div class="tape" style="left:${w / 2 - 85}px;top:-22px;transform:rotate(-4deg)"></div>`;
    host().appendChild(d); own({ el: d, tin: o.t, tout: o.out, kind: 'pop', dur: 0.45 }); K.sfx.push({ t: o.t, s: 'ui/pop-in', v: 0.4 });
    const prev = curPage, holder = { el: d, kids: [] }; curPage = holder;
    K.txt(44, 30, o.title, { t: o.t + 0.3, size: 60, font: 'k', color: INK, silent: true });
    (o.lines || []).forEach(([s, t, lo = {}], i) => K.txt(44, 140 + i * 70, s, { t, size: 56, color: INK, silent: true, ...lo }));
    curPage = prev; holder.kids.forEach(k => { if (prev) { prev.kids.push(k); k.page = prev; } }); return d; };
  // polaroid(x, y, w, h, ref, t, {caption, rot, speed}): a live clip in a white photo frame.
  K.polaroid = (x, y, w, h, ref, t, o = {}) => { const [set, n] = ref.split(':'); const cs = cfg.sets[set], have = counts[set] && counts[set][n];
    const d = document.createElement('div'); d.className = 'pol'; d.style.cssText += `left:${x}px;top:${y}px;transform:rotate(${o.rot ?? 3}deg)`;
    const im = document.createElement('img'); im.style.width = w + 'px'; im.style.height = h + 'px'; d.appendChild(im); host().appendChild(d);
    if (o.caption) { const c = document.createElement('div'); c.className = 't c'; c.style.cssText = `left:26px;top:${h + 34}px;font-size:48px;color:${INK}`; c.textContent = o.caption; d.appendChild(c); }
    const it = own({ el: d, tin: t, tout: o.out, kind: 'pop', dur: 0.5 });
    K.pols.push({ img: im, t0: t, n: +n, speed: o.speed ?? 0.5, off: o.off || 0, frames: have || 96, base: cs.frames, ph: !have, it }); };

  // ---------- components ----------
  // Big part title: "Part 2" + title + yellow highlight.
  K.partTitle = (t0, t1, num, title, sub, subT) => K.page(t0, t1, () => {
    K.txt(K.X, 250, 'Part ' + num, { t: t0 + 0.1, size: 70, color: SOFT });
    title.split('\n').forEach((s, i) => K.txt(K.X, 350 + i * 130, s, { t: t0 + 0.4 + i * 0.5, size: 120, font: 'k' }));
    const n = title.split('\n').length;
    K.highlight(K.X, 350 + n * 130 + 30, Math.min(900, K.measure(title.split('\n')[n - 1], 120, 'k')), t0 + 0.9 + n * 0.3, 18);
    if (sub) K.txt(K.X, 350 + n * 130 + 90, sub, { t: subT ?? t0 + 1.4, size: 54, color: SOFT });
  });
  K.heading = (s, t, o = {}) => { const x = o.x ?? K.X, y = o.y ?? 110, size = o.size || 70;
    const it = K.txt(x, y, s, { t, size, font: 'k', ...o }); if (o.line !== false) K.underline(x, y + size * 1.25, Math.min(1000, K.measure(s, size, 'k')), t + 0.5);
    return it; };
  // bullets(x, y, [[text, t, {opts}], ...], {gap, size, tick, dot, color})
  K.bullets = (x, y, lines, o = {}) => { const gap = o.gap || 80, size = o.size || 52;
    lines.forEach(([s, t, lo = {}], i) => { const yy = y + i * gap;
      if (o.tick) K.tick(x - 55, yy + size * 0.7, t + 0.2, { sfx: false });
      if (o.dot) K.path(`M${x - 30} ${yy + size * 0.55} l 1 1`, { t, dur: 0.1, width: 12, sfx: false });
      K.txt(x, yy, s, { t, size, color: o.color, font: o.font, ...lo }); }); };
  // boxes(x, y, [{title, sub, note, t}], {w, h, gap, size})
  K.boxes = (x, y, cells, o = {}) => { const w = o.w || 320, h = o.h || 220, gap = o.gap || 40, size = o.size || 54;
    return cells.map((b, i) => { const bx = x + i * (w + gap); K.box(bx, y, w, h, b.t - 0.2, { fill: b.fill, sfx: i ? false : undefined });
      K.txt(bx + w / 2, y + (o.titleY ?? 22), b.title, { t: b.t, size, font: 'k', align: 'center' });
      if (b.sub) b.sub.split('\n').forEach((s, j) => K.txt(bx + w / 2, y + (o.subY ?? 110) + j * (o.subGap || 54), s, { t: (b.subT ?? b.t + 0.5) + j * 0.3, size: o.subSize || 44, align: 'center', silent: j > 0 }));
      if (b.note) K.txt(bx + w / 2, y + h + 25, b.note, { t: b.noteT ?? b.t + 0.8, size: o.noteSize || 44, color: SOFT, align: 'center' });
      return { x: bx, y, w, h }; }); };
  // table(x, y, rows, {cols:[w..], rowH, size, head:true}); rows: [{cells:[...], t}]
  K.table = (x, y, rows, o = {}) => { const cols = o.cols, rowH = o.rowH || 90, size = o.size || 50, W = cols.reduce((a, b) => a + b, 0);
    rows.forEach((r, i) => { const yy = y + i * rowH; let cx = x;
      r.cells.forEach((s, j) => { K.txt(cx + 14, yy + 14, s, { t: r.t + j * 0.25, size: i === 0 && o.head !== false ? size * 0.9 : size, font: (i === 0 && o.head !== false) || j === 0 ? 'k' : 'c', color: i === 0 && o.head !== false ? SOFT : undefined, silent: j > 0 }); cx += cols[j]; });
      K.path(`M${x} ${yy + rowH} L${x + W} ${yy + rowH + (i % 2 ? 2 : -2)}`, { t: r.t, dur: 0.35, width: i === 0 ? 5 : 3, color: i === 0 ? INK : '#9a938a', sfx: false }); });
    return { W, H: rows.length * rowH }; };
  // compare(x, y, L, R, {w, size}); L/R = {title, t, items: [[text, t], ...]}
  K.compare = (x, y, L, R, o = {}) => { const w = o.w || 500, size = o.size || 50, gap = o.gap || 75, mid = x + w + 20;
    [[L, x], [R, mid + 40]].forEach(([c, cx]) => { K.txt(cx, y, c.title, { t: c.t, size: o.titleSize || 66, font: 'k', color: c.color });
      K.underline(cx, y + (o.titleSize || 66) * 1.25, Math.min(w - 20, K.measure(c.title, o.titleSize || 66, 'k')), c.t + 0.4);
      c.items.forEach(([s, t], i) => K.txt(cx, y + 120 + i * gap, s, { t, size })); });
    K.path(`M${mid} ${y - 10} L${mid} ${y + 120 + Math.max(L.items.length, R.items.length) * gap}`, { t: Math.min(L.t, R.t), dur: 0.4, width: 4, dash: '10 14' }); };
  // loop(cx, cy, rx, ry, [{label, t, sub}], {size, close, start}) - nodes clockwise from the top, arrows between them.
  K.loop = (cx, cy, rx, ry, nodes, o = {}) => { const N = nodes.length, a0 = o.start ?? -Math.PI / 2, size = o.size || 46;
    const P = nodes.map((_, i) => { const a = a0 + i * 2 * Math.PI / N; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), a]; });
    nodes.forEach((nd, i) => { const [x, y] = P[i];
      nd.label.split('\n').forEach((s, j) => K.txt(x, y - size * 0.6 + j * size * 1.05, s, { t: nd.t + j * 0.2, size, font: 'k', align: 'center', color: nd.color, silent: j > 0 }));
      if (nd.sub) K.txt(x, y + size * (0.55 + 1.05 * (nd.label.split('\n').length - 1)), nd.sub, { t: nd.subT ?? nd.t + 0.4, size: size * 0.8, color: SOFT, align: 'center' });
      const last = i === N - 1; if (last && o.close === false) return;
      const j = (i + 1) % N, tArrow = last ? (o.close ?? nodes[i].t + 0.8) : nodes[j].t - 0.25;
      const am = (P[i][2] + (last ? P[j][2] + 2 * Math.PI : P[j][2])) / 2, sp = (o.span ?? 0.42) * Math.PI / N;
      const ar = o.ar ?? 0.8, q = f => [cx + rx * ar * Math.cos(am + f * sp), cy + ry * ar * Math.sin(am + f * sp)];
      const [x1, y1] = q(-1), [x2, y2] = q(1);
      K.arrow(x1, y1, x2, y2, tArrow, { bend: -0.18, color: o.arrowColor, sfx: i ? false : undefined }); });
    return P; };
  // chain(x, y, [{label, t, sub}], {dir:'h'|'v', step, size}) - labels joined by arrows.
  K.chain = (x, y, nodes, o = {}) => { const v = o.dir === 'v', step = o.step || 260, size = o.size || 46;
    nodes.forEach(nd => { if (nd.w === undefined) nd.w = K.measure(nd.label, size, nd.font || 'k') / 2 + 18; });
    nodes.forEach((nd, i) => { const nx = v ? x : x + i * step, ny = v ? y + i * step : y;
      K.txt(nx, ny, nd.label, { t: nd.t, size, font: nd.font || 'k', align: v ? undefined : 'center', color: nd.color });
      if (nd.sub) K.txt(v ? nx + K.measure(nd.label, size, nd.font || 'k') + 20 : nx, v ? ny + size * 0.15 : ny + size * 1.2, nd.sub, { t: nd.subT ?? nd.t + 0.3, size: size * 0.8, color: SOFT, align: v ? undefined : 'center' });
      if (i) { const t = nd.t - 0.25; if (v) K.arrow(x + 30, ny - step + size * 1.2, x + 30, ny - 4, t, { bend: 0, sfx: false });
        else K.arrow(nx - step + nodes[i - 1].w, ny + size * 0.6, nx - nd.w, ny + size * 0.6, t, { bend: 0, sfx: false }); } }); };
  // ladder(x0, y0, steps, cues, {dx, dy, size}) - stairs rising to the right (v1 levels ladder).
  K.ladder = (x0, y0, steps, cues, o = {}) => { const dx = o.dx || 170, dy = o.dy || 110, size = o.size || 46;
    return steps.map((s, i) => { const x = x0 + i * dx, y = y0 - i * dy;
      K.path(`M${x} ${y} L${x} ${y - dy} L${x + dx} ${y - dy}`, { t: cues[i], dur: 0.45, width: 6 });
      K.txt(x + 10, y - dy - size * 1.2, s, { t: cues[i] + 0.2, size, font: 'k' }); return [x, y - dy]; }); };
  // sticky(x, y, w, h, t, {title, color, tilt}) - yellow note; returns inner origin.
  K.sticky = (x, y, w, h, t, o = {}) => { const n = K.path(`M${x} ${y} L${x + w} ${y - 8} L${x + w + 8} ${y + h} L${x - 6} ${y + h + 8} Z`, { t, dur: 0.25, width: 3, color: '#D9A92E', fill: o.color || YEL, instantFill: true, sfx: 'ui/sticky-note-slap' });
    n.svg.style.filter = 'drop-shadow(0 8px 10px rgba(90,60,20,.18))';
    if (o.title) K.txt(x + 40, y + 24, o.title, { t: t + 0.2, size: o.titleSize || 60, font: 'k', silent: true });
    if (o.ding !== false) K.sfx.push({ t: t + 0.15, s: 'ui/exam-tip-ding', v: 0.5 });
    return { x: x + 40, y: y + (o.title ? 120 : 30) }; };
  // mnemonic(x, y, words, cues, {size, key}) - words written one by one, first letters on a yellow marker.
  K.mnemonic = (x, y, words, cues, o = {}) => { const size = o.size || 72, sp = K.measure(' ', size, 'k') * 1.2; let cx = x, row = 0;
    words.forEach((wd, i) => { const ww = K.measure(wd.replace('~', ''), size, 'k'); if (o.wrap && cx + ww > o.wrap) { cx = x; row++; }
      const plain = wd[0] === '~'; if (plain) wd = wd.slice(1);
      K.txt(cx, y + row * size * 1.3, plain ? wd : `[${wd[0]}]${wd.slice(1)}`, { t: cues[i], size, font: 'k', silent: i % 2 === 1 }); cx += ww + sp; });
    if (o.key) K.txt(x, y + (row + 1) * size * 1.3 + 10, o.key, { t: o.keyT ?? cues[cues.length - 1] + 0.6, size: o.keySize || 44, color: SOFT });
  };
  // mcq({v, t0, t1, title, q:[lines], qT, opts:[[letter, text], ...], optT:[t...], answer, x}) - checkpoint card, 3-2-1 over the pause, answer circled.
  K.mcq = o => K.page(o.t0, o.t1, () => { const x = o.x ?? K.X, p = K.pause(o.v), w = o.w || 1020;
    K.txt(x, 70, o.title, { t: o.t0 + 0.1, size: 66, font: 'k' }); K.txt(x + K.measure(o.title, 66, 'k') + 30, 92, '(pause and answer)', { t: o.t0 + 0.6, size: 44, color: SOFT });
    const qh = o.q.length * 62, top = 190;
    K.box(x, top, w, 120 + qh + o.opts.length * (o.optGap || 95), o.qT - 0.3, { fill: '#FFFDF7' });
    o.q.forEach((s, i) => K.txt(x + 40, top + 30 + i * 62, s, { t: o.qT + i * 0.6, size: o.qSize || 50, font: 'k', silent: i > 0 }));
    o.opts.forEach(([L, s], i) => K.txt(x + 70, top + 70 + qh + i * (o.optGap || 95), L + ')  ' + s, { t: o.optT[i], size: o.optSize || 52 }));
    if (p) ['3', '2', '1'].forEach((n, i) => { K.txt(1790, 300, n, { t: p.t0 + i, size: 200, font: 'k', pop: true, out: p.t0 + i + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
    const ay = top + 70 + qh + o.answer * (o.optGap || 95) + 30, aw = K.measure(o.opts[o.answer][0] + ')  ' + o.opts[o.answer][1], o.optSize || 52, 'c');
    const rT = p ? p.t1 + 0.1 : o.revealT; K.circle(x + 70 + aw / 2, ay, aw / 2 + 28, 46, rT, { width: 9 });
    K.sfx.push({ t: rT, s: 'ui/correct-answer-chime', v: 0.5 });
    if (o.why) o.why.forEach(([s, t], i) => K.txt(x, top + 150 + qh + o.opts.length * (o.optGap || 95) + i * 60, s, { t, size: 44, color: SOFT }));
    if (o.extra) o.extra(top + 150 + qh + o.opts.length * (o.optGap || 95));
  });
  // ---------- teaching formats (lecture v2, 21 Dec 2026) ----------
  // recall({v, t0, t1, title, items:[[question, qT, answer, aT], ...], x}) - quick recall opener: questions from earlier
  // videos, a 3-2-1 over the section's pause, then each answer written in under its question with a tick.
  K.recall = o => K.page(o.t0, o.t1, () => { const x = o.x ?? K.X, p = K.pause(o.v), gap = o.gap || 230;
    K.heading(o.title || 'Quick recall', o.t0 + 0.1, { x });
    K.txt(x, 215, o.sub || 'from the last videos: answer before I do', { t: o.t0 + 0.6, size: 44, color: SOFT });
    o.items.forEach(([q, qT, a, aT], i) => { const y = 320 + i * gap;
      const fit = (str, sz, f) => Math.min(sz, sz * (o.maxW || 860) / K.measure(str, sz, f)), qs = fit((i + 1) + '.  ' + q, o.size || 52, 'k'), as = fit(a, 50, 'c');
      K.txt(x, y, (i + 1) + '.  ' + q, { t: qT, size: qs, font: 'k' });
      const at = aT ?? (p ? p.t1 + 0.2 + i * 0.6 : qT + 3);
      K.tick(x + 10, y + 108, at); K.txt(x + 70, y + 80, a, { t: at + 0.15, size: as, color: SOFT });
      K.highlight(x + 66, y + 118, K.measure(a, as), at + 0.3, 30); });
    if (p) ['3', '2', '1'].forEach((n, i) => { K.txt(1790, 300, n, { t: p.t0 + i, size: 200, font: 'k', pop: true, out: p.t0 + i + 0.72, silent: true, align: 'center' }); K.sfx.push({ t: p.t0 + i, s: 'ui/soft-tick', v: 0.6 }); });
  });
  // trap({t0, t1, wrong, wrongT, right, rightT, why:[[text, t]], x, title}) - EXAM TRAP: the tempting wrong answer is
  // written then crossed out, the correct statement goes on a yellow sticky, then the one-line reason.
  K.trap = o => K.page(o.t0, o.t1, () => { const x = o.x ?? K.X, w = o.w || 1000;
    K.heading(o.title || 'Exam trap', o.t0 + 0.1, { x });
    const wl = [].concat(o.wrong), rl = [].concat(o.right);
    K.txt(x, 230, 'Tempting:', { t: o.wrongT - 0.3, size: 46, color: SOFT });
    wl.forEach((s, i) => K.txt(x, 300 + i * 66, s, { t: o.wrongT + i * 0.4, size: 54, silent: i > 0 }));
    const ww = Math.max(...wl.map(s => K.measure(s, 54)));
    wl.forEach((s, i) => K.path(`M${x - 10} ${300 + i * 66 + 36} L${x + K.measure(s, 54) + 10} ${300 + i * 66 + 30}`, { t: o.rightT - 0.6 + i * 0.15, dur: 0.35, width: 7, color: RED, sfx: i ? false : undefined }));
    K.cross(x + ww + 60, 330, o.rightT - 0.5);
    const sy = 330 + wl.length * 66 + 60, s = K.sticky(x - 20, sy, w, 50 + rl.length * 72, o.rightT - 0.15, { title: null, ding: false });
    rl.forEach((r, i) => K.txt(s.x, s.y + i * 72, r, { t: o.rightT + i * 0.5, size: 58, font: 'k', silent: i > 0 }));
    K.tick(x + w - 60, sy + 60, o.rightT + 0.3);
    (o.why || []).forEach(([str, t], i) => K.txt(x, sy + 110 + rl.length * 72 + i * 62, str, { t, size: 48, color: SOFT }));
  });
  // worked({t0, t1, title, given:[[text, t]], steps:[[text, t, {note}]], answer:[text, t], x}) - a worked calculation:
  // the given values in a box, then numbered steps written one by one, the answer boxed and highlighted.
  K.worked = o => K.page(o.t0, o.t1, () => { const x = o.x ?? K.X, size = o.size || 50, gap = o.gap || 82;
    K.heading(o.title || 'Worked example', o.t0 + 0.1, { x });
    let y = 250; const g = o.given || [];
    if (g.length) { K.box(x - 20, y - 20, o.w || 1000, 40 + g.length * 64, g[0][1] - 0.3, { width: 3, color: SOFT, sfx: false });
      g.forEach(([s, t], i) => K.txt(x + 10, y + i * 64, s, { t, size: 46, color: SOFT })); y += 70 + g.length * 64; }
    o.steps.forEach(([s, t, lo = {}], i) => { K.txt(x, y, (i + 1) + '.', { t, size, font: 'k', color: SOFT });
      K.txt(x + 60, y, s, { t, size, ...lo }); if (lo.note) K.txt(x + 80 + K.measure(s, size), y + 6, lo.note, { t: lo.noteT ?? t + 0.6, size: 40, color: SOFT });
      y += gap; });
    if (o.answer) { const [s, t] = o.answer, aw = K.measure(s, 64, 'k');
      K.txt(x + 60, y + 20, s, { t, size: 64, font: 'k' }); K.highlight(x + 50, y + 70, aw + 20, t + 0.3, 50);
      K.box(x + 30, y, aw + 60, 110, t + 0.5, { sfx: false }); }
  });

  // tipPage(t0, t1, {pose, title, lines:[[text, t, {opts}]]}) - card slides out, Theo + big yellow sticky (exam tips).
  K.tipPage = (t0, t1, o) => { K.theoOut(t0 - 0.2, t1); return K.page(t0 - 0.2, t1, () => {
    K.theo(o.pose || 'tip', 90, 1060 - 520 * 1.45 - 20, 520 * 1.45, { t: t0 - 0.1 });
    const nx = 860, ny = 150, s = K.sticky(nx, ny, 960, o.h || 700, t0, { title: o.title || 'EXAM TIP' });
    (o.lines || []).forEach(([str, t, lo = {}], i) => K.txt(s.x + (lo.indent || 0), s.y + (lo.y ?? i * 80), str, { t, size: 56, font: 'k', ...lo }));
  }); };
  K.endScreen = (t0, o) => { K.theoOut(t0 - 0.2, K.END); return K.page(t0 - 0.2, K.END + 1, () => {
    K.txt(960, 90, 'Next video', { t: t0, size: 70, font: 'k', align: 'center' });
    K.path('M160 230 L960 224 L966 680 L156 686 Z', { t: t0 + 0.2, dur: 0.7, width: 6, dash: '18 16' });
    o.title.split('\n').forEach((s, i) => K.txt(560, 380 + i * 95, s, { t: o.titleT + i * 0.4, size: 76, font: 'k', align: 'center' }));
    if (o.sub) K.txt(560, 590, o.sub, { t: o.titleT + 1, size: 46, color: SOFT, align: 'center' });
    K.path('M1430 470 a170 170 0 1 0 -340 0 a170 170 0 1 0 340 0', { t: t0 + 0.8, dur: 0.7, width: 6, dash: '18 16' });
    K.txt(1260, 400, 'subscribe', { t: t0 + 1.0, size: 56, font: 'k', align: 'center' });
    K.theo('wave', theoDir === 'scrubs' ? 1395 : 1450, 560, 520, { t: t0 + 0.4 });
    if (o.bye) K.txt(960, 800, o.bye, { t: o.byeT, size: 64, font: 'k', align: 'center' });
    K.txt(960, 935, CREDIT, { t: t0 + 1.4, size: 40, color: SOFT, align: 'center', silent: true });
    if (o.sources) K.txt(960, 985, 'Sources: ' + o.sources, { t: t0 + 1.6, size: 34, color: SOFT, align: 'center', silent: true });
  }); };

  // ---------- doodles ----------
  K.doodle = {
    rbc: (cx, cy, r, t, o = {}) => { K.path(`M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, { t, dur: 0.6, color: '#A8443C', width: 6, fill: '#F0A39A', ...o });
      K.path(`M${cx - r * .4} ${cy} a${r * .4} ${r * .4} 0 1 0 ${r * .8} 0 a${r * .4} ${r * .4} 0 1 0 ${-r * .8} 0`, { t: t + 0.4, dur: 0.4, color: '#C46A60', width: 3, fill: '#F7C9C2', sfx: false }); },
    rbcSide: (sx, sy, r, t) => K.path(`M${sx - r} ${sy} C ${sx - r} ${sy - r * .34} ${sx - r * .66} ${sy - r * .34} ${sx - r * .34} ${sy - r * .15} C ${sx - r * .12} ${sy - r * .07} ${sx + r * .12} ${sy - r * .07} ${sx + r * .34} ${sy - r * .15} C ${sx + r * .66} ${sy - r * .34} ${sx + r} ${sy - r * .34} ${sx + r} ${sy} C ${sx + r} ${sy + r * .34} ${sx + r * .66} ${sy + r * .34} ${sx + r * .34} ${sy + r * .15} C ${sx + r * .12} ${sy + r * .07} ${sx - r * .12} ${sy + r * .07} ${sx - r * .34} ${sy + r * .15} C ${sx - r * .66} ${sy + r * .34} ${sx - r} ${sy + r * .34} ${sx - r} ${sy} Z`, { t, dur: 0.7, color: '#A8443C', width: 6, fill: '#F0A39A' }),
    sickle: (cx, cy, r, t) => K.path(`M${cx - r} ${cy + r * .2} C ${cx - r * .6} ${cy - r * .9}, ${cx + r * .6} ${cy - r * .9}, ${cx + r} ${cy + r * .2} C ${cx + r * .5} ${cy - r * .35}, ${cx - r * .5} ${cy - r * .35}, ${cx - r} ${cy + r * .2} Z`, { t, dur: 0.6, color: '#A8443C', width: 5, fill: '#E58C82' }),
    cell: (cx, cy, rx, ry, t, o = {}) => K.path(`M${cx + rx} ${cy} C ${cx + rx} ${cy - ry * 1.12}, ${cx - rx * 1.06} ${cy - ry * 1.08}, ${cx - rx} ${cy} C ${cx - rx} ${cy + ry * 1.1}, ${cx + rx * 1.04} ${cy + ry * 1.1}, ${cx + rx} ${cy} Z`, { t, dur: 0.8, width: 6, ...o }),
    body: (bx, by, sc, t, o = {}) => { const d = 'M -28 -188 L -28 -175 C -90 -170 -110 -150 -115 -110 L -135 40 C -137 55 -115 60 -110 45 L -88 -70 L -80 60 L -95 250 C -97 268 -70 270 -66 252 L -15 80 L 15 80 L 66 252 C 70 270 97 268 95 250 L 80 60 L 88 -70 L 110 45 C 115 60 137 55 135 40 L 115 -110 C 110 -150 90 -170 28 -175 L 28 -188 Z';
      const id = 'bc' + Math.round(bx) + Math.round(by), s = K.svg();
      s.innerHTML = `<defs><clipPath id="${id}"><path transform="translate(${bx} ${by}) scale(${sc})" d="${d}"/><circle cx="${bx}" cy="${by - 230 * sc}" r="${42 * sc}"/></clipPath></defs><rect x="${bx - 200 * sc}" y="${by}" width="${400 * sc}" height="0" fill="#9FD3DA" clip-path="url(#${id})" opacity=".85"/>`;
      if (o.fill) { const wt = own({ el: s.querySelector('rect'), tin: o.fillT, dur: 2.2, kind: 'water', top: by + 270 * sc, bottom: by - 272 * sc, frac: o.fill, tout: o.out }); K.sfx.push({ t: o.fillT, s: 'body/bubbles-underwater', v: 0.35 }); }
      const bp = K.path(d, { t, dur: 1.0, width: 6 }); bp.el.setAttribute('transform', `translate(${bx} ${by}) scale(${sc})`); bp.el.setAttribute('stroke-width', 6 / sc);
      K.path(`M${bx + 42 * sc} ${by - 230 * sc} a${42 * sc} ${42 * sc} 0 1 0 ${-84 * sc} 0 a${42 * sc} ${42 * sc} 0 1 0 ${84 * sc} 0`, { t: t + 0.2, dur: 0.5, width: 6, sfx: false }); },
    // thermostat dial: value shown as a needle angle from 35 (left) to 41 (right)
    thermo: (cx, cy, r, t, o = {}) => { K.path(`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`, { t, dur: 0.6, width: 7 });
      for (let k = 0; k <= 6; k++) { const a = Math.PI + k * Math.PI / 6; K.path(`M${cx + r * .86 * Math.cos(a)} ${cy + r * .86 * Math.sin(a)} L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`, { t: t + 0.3, dur: 0.2, width: 4, sfx: false }); }
      const needle = (val, tt, col) => { const a = Math.PI + (val - 35) / 6 * Math.PI; return K.path(`M${cx} ${cy} L${cx + r * .78 * Math.cos(a)} ${cy + r * .78 * Math.sin(a)}`, { t: tt, dur: 0.35, width: 8, color: col || INK, sfx: false, ...(o.needleOpts || {}) }); };
      K.path(`M${cx + 10} ${cy} a10 10 0 1 0 -20 0 a10 10 0 1 0 20 0`, { t: t + 0.3, dur: 0.2, width: 6, fill: INK, instantFill: true, sfx: false });
      return needle; },
  };

  // ---------- render ----------
  function frameSrc(k, t) { if (!k || !k.n || k.ph) return null; let f = Math.floor((t - k.t0) * k.speed * 24 + k.off); const n = k.frames, per = 2 * n - 2; f = ((f % per) + per) % per; if (f >= n) f = per - f;
    return `${k.base}/c${String(k.n).padStart(2, '0')}/${String(f + 1).padStart(4, '0')}.jpg`; }
  function load(el, src) { return new Promise(r => { if (!src) { r(); return; } if (el.getAttribute('src') === src && el.complete) { r(); return; } el.onload = el.onerror = () => r(); el.src = src; }); }
  window.renderAt = async function (t) {
    const imgA = document.getElementById('imgA'), imgB = document.getElementById('imgB'), card = document.getElementById('card'), ph = document.getElementById('ph');
    ink.style.filter = 'url(#b' + (Math.floor(t * 8) % 3) + ')';
    const cl = K.clips; let i = cl.findIndex(k => t >= k.t0 && t < k.t1); if (i < 0) { for (let j = cl.length - 1; j >= 0; j--) if (cl[j].t0 <= t) { i = j; break; } }
    const k = cl[i], prev = i > 0 ? cl[i - 1] : null, visible = k && k.n, cardIn = ease((t - 0.15) / 0.6);
    let cx = 0;
    if (!visible) { const o = k ? ease((t - k.t0) / 0.5) : 1; cx = -900 * (prev && !prev.n ? 1 : o); }
    else if (prev && prev.n === 0) cx = -900 * (1 - ease((t - k.t0) / 0.5));
    card.style.transform = `translateX(${cx - 900 * (1 - cardIn)}px) rotate(-1.2deg)`;
    { const full = document.getElementById('full'), fimg = document.getElementById('fimg'), fph = document.getElementById('fph');
      const fl = K.fulls.find(f => t >= f.t0 && t < f.t1) || K.fulls.find(f => t >= f.t1 && t < f.t1 + 0.4);   // back-to-back fulls cut, no dip
      full.style.display = fl ? 'block' : 'none';
      if (fl) { const joined = K.fulls.some(g => g !== fl && Math.abs(g.t1 - fl.t0) < 0.3); full.style.opacity = (joined ? 1 : Math.min(1, (t - fl.t0) / 0.4)) * (t > fl.t1 ? Math.max(0, 1 - (t - fl.t1) / 0.4) : 1);
        fph.style.display = fl.ph ? 'block' : 'none'; if (fl.ph) fph.textContent = fl.ph + ' (placeholder)';
        await load(fimg, frameSrc(fl, t)); fimg.style.opacity = fl.ph ? 0 : 1; } }
    // a polaroid's frame only advances while it can be seen (its page shown, not faded out), so hidden ones don't mark frames as changed
    const polOn = ({ it }) => { const pg = it.page; if (pg && pg.tin !== undefined && (t < pg.tin || (pg.tout !== undefined && t >= pg.tout + 0.4))) return false; return it.tout === undefined || t < it.tout + 0.3; };
    await Promise.all(K.pols.map(pl => load(pl.img, t >= pl.t0 && !pl.ph && polOn(pl) ? frameSrc(pl, t) : null)));
    const fade = prev && prev.n && !prev.ph && visible && !k.ph ? Math.min(1, (t - k.t0) / 0.35) : 1;
    ph.style.display = visible && k.ph ? 'block' : 'none'; if (visible && k.ph) ph.textContent = k.ph + '\n(placeholder)';
    await Promise.all([load(imgA, frameSrc(k, t)), load(imgB, fade < 1 ? frameSrc(prev, t) : null)]);
    imgA.style.opacity = visible && !k.ph ? fade : 0; imgB.style.opacity = fade < 1 ? 1 : 0;
    for (const it of K.items) {
      if (it.tin === undefined) continue;
      const on = t >= it.tin, gone = it.tout !== undefined && t >= it.tout, p = (t - it.tin) / it.dur;
      if (it.kind === 'page') { const fo = gone ? Math.max(0, 1 - (t - it.tout) / 0.35) : 1; it.el.style.display = (on && fo > 0) ? 'block' : 'none'; it.el.style.opacity = fo; continue; }
      if (it.page && (t < it.page.tin || (it.page.tout !== undefined && t >= it.page.tout + 0.4))) continue;
      const fo = gone ? Math.max(0, 1 - (t - it.tout) / 0.25) : 1;
      // hidden: skip the per-frame transform/opacity maths so a hidden item doesn't mark the frame as changed (render.js reuse)
      if (!(on && fo > 0) && (it.kind === 'pop' || it.kind === 'fadein' || it.kind === 'theo')) { (it.svg || it.el).style.visibility = 'hidden'; continue; }
      if (it.kind === 'write') { it.el.style.visibility = on && fo > 0 ? 'visible' : 'hidden'; it.el.style.opacity = fo; it.el.style.clipPath = `inset(-20% ${p >= 1 ? -15 : 100 - 115 * ease(p)}% -20% -4%)`; }
      else if (it.kind === 'pop') { it.el.style.visibility = on && fo > 0 ? 'visible' : 'hidden'; const sc = 0.5 + 0.5 * back(p * 1.6); const tr = it.el.style.transform.match(/translateX\([^)]*\)/);
        it.el.style.transform = (tr ? tr[0] + ' ' : '') + `scale(${sc})`; it.el.style.opacity = Math.min(1, p * 3) * fo; }
      else if (it.kind === 'draw') { it.svg.style.visibility = on && fo > 0 ? 'visible' : 'hidden'; it.svg.style.opacity = fo;
        it.el.setAttribute('stroke-dasharray', '1 1'); it.el.setAttribute('stroke-dashoffset', String(1 - ease(p)));
        if (it.fillAfter) { const fp = it.instantFill ? 1 : Math.max(0, Math.min(1, (p - 0.7) / 0.6)); it.el.setAttribute('fill', it.fillAfter); it.el.setAttribute('fill-opacity', on ? fp : 0); } }
      else if (it.kind === 'fadein') { it.svg.style.visibility = on && fo > 0 ? 'visible' : 'hidden'; it.svg.style.opacity = Math.min(1, p) * fo; }
      else if (it.kind === 'theo') { it.el.style.visibility = on && fo > 0 ? 'visible' : 'hidden'; const e = back(p);
        const bob = it.bob ? Math.sin((t - it.tin) * 2.1) * 4 : 0; it.el.style.transform = `translateY(${(1 - e) * 260 + bob}px) rotate(${Math.sin((t - it.tin) * 1.3) * 0.6}deg)`; it.el.style.opacity = Math.min(1, p * 2) * fo; }
      else if (it.kind === 'water') { const e = on ? ease(p) : 0; const top = it.top + (it.bottom - it.top) * it.frac * e; it.el.setAttribute('y', top); it.el.setAttribute('height', Math.max(0, it.top - top + 10)); }
    }
    boilRegion();
  };
  // Render speed: the boil filter costs in proportion to its area, and a filter spanning the clip card is re-run whenever the
  // clip frame changes. So it only covers the ink that can be seen (+64 px for strokes, shadows and glyph overhang, snapped
  // to 32 px). The turbulence is fixed to page coordinates, so cropping bare paper changes no pixel.
  let boilKey = '';
  function boilRegion() {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    const add = e => { const r = e.getBoundingClientRect(); if ((r.width > 0 || r.height > 0) && getComputedStyle(e).visibility !== 'hidden') {
      x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); } };
    const wrapper = e => { if (e instanceof SVGSVGElement) return true; if (e.style.inset !== '0px') return false;   // pages: full-screen, paint nothing themselves
      const cs = getComputedStyle(e); return cs.backgroundImage === 'none' && cs.backgroundColor === 'rgba(0, 0, 0, 0)'; };
    for (const c of ink.children) { if (c.style.display === 'none') continue; if (!wrapper(c)) add(c);
      for (const e of c.querySelectorAll('*')) if (!(e instanceof SVGSVGElement)) add(e); }
    let v = x1 < x0 ? [0, 0, 32, 32] : [Math.max(-8, Math.floor((x0 - 64) / 32) * 32), Math.max(-8, Math.floor((y0 - 64) / 32) * 32)];
    if (x1 >= x0) v.push(Math.min(1928, Math.ceil((x1 + 64) / 32) * 32) - v[0], Math.min(1088, Math.ceil((y1 + 64) / 32) * 32) - v[1]);
    // a live polaroid photo resamples a little differently in a smaller filter region (up to 15 levels): keep the full one then
    const units = K.pols.some(pl => pl.img.src && getComputedStyle(pl.img).visibility !== 'hidden' && pl.img.getBoundingClientRect().width > 0) ? (v = ['-10%', '-10%', '120%', '120%'], 'objectBoundingBox') : 'userSpaceOnUse';
    const key = units + v.join(' '); if (key === boilKey) return; boilKey = key;   // setting even the same value re-runs the filter
    for (let i = 0; i < 3; i++) { const f = document.getElementById('b' + i); f.setAttribute('filterUnits', units); ['x', 'y', 'width', 'height'].forEach((a, k) => f.setAttribute(a, v[k])); } }

  // Lists text that leaves the safe area or overlaps other text on screen at the same time.
  window.layoutCheck = function () {
    const out = [], txts = K.items.filter(it => (it.kind === 'write' || it.kind === 'pop') && it.text !== undefined);
    const life = it => [it.tin, Math.min(it.tout ?? 1e9, it.page ? (it.page.tout ?? 1e9) : 1e9)];
    K.pages.forEach(p => p.el.style.display = 'block');
    txts.forEach(it => { it.el.style.visibility = 'visible'; it.el.style.clipPath = 'none'; it.r = it.el.getBoundingClientRect(); });
    txts.forEach(it => { const r = it.r; if (r.right > 1900 || r.bottom > 1075 || r.left < 0 || r.top < 0) out.push(`OFF  t=${it.tin.toFixed(1)} "${it.text}" [${r.left | 0},${r.top | 0},${r.right | 0},${r.bottom | 0}]`); });
    for (let a = 0; a < txts.length; a++) for (let b = a + 1; b < txts.length; b++) { const A = txts[a], B = txts[b], [a0, a1] = life(A), [b0, b1] = life(B);
      if (Math.max(a0, b0) >= Math.min(a1, b1)) continue; const ra = A.r, rb = B.r, pad = 6;
      if (ra.left + pad < rb.right && rb.left + pad < ra.right && ra.top + pad * 2 < rb.bottom && rb.top + pad * 2 < ra.bottom) out.push(`OVER t=${Math.max(a0, b0).toFixed(1)} "${A.text}" x "${B.text}"`); }
    return out; };

  K.run = async build => {
    document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`); document.body.insertAdjacentHTML('afterbegin', DEFS);
    ink = document.getElementById('ink');
    for (const [name, s] of Object.entries(cfg.sets)) { try { const r = await fetch(s.frames + '/counts.json'); if (r.ok) counts[name] = await r.json(); } catch (e) { } }
    for (let v = 1; v <= cfg.n; v++) K.T[v] = await (await fetch(`${cfg.vid}/voice/vo${String(v).padStart(2, '0')}.json`)).json();
    K.S[1] = LEAD; for (let v = 2; v <= cfg.n; v++) K.S[v] = K.S[v - 1] + K.T[v - 1][K.T[v - 1].length - 1].end + GAP;
    K.END = K.vEnd(cfg.n) + OUTRO;
    await document.fonts.load('700 50px Kalam'); await document.fonts.load('700 50px Caveat'); await document.fonts.ready;
    build(K);
    K.clips.sort((a, b) => a.t0 - b.t0);
    K.clips.forEach((k, i) => { if (i && k.n) K.sfx.push({ t: k.t0, s: 'ui/whoosh-transition', v: 0.22 }); });
    window.timeline = { S: K.S, END: K.END, sfx: K.sfx.filter(e => e.t !== undefined).sort((a, b) => a.t - b.t),
      clips: K.clips.concat(K.fulls).sort((a, b) => a.t0 - b.t0).map(k => ({ t0: k.t0, t1: k.t1, n: k.n, file: k.n && !k.ph ? k.file : null })) };
    window.checkTimes = K.pages.map(p => +Math.max(p.tin + 0.5, (p.tout ?? K.END) - 0.5).toFixed(2));
    // Frame signature for tools/render.js: it changes whenever renderAt left any DOM attribute, text or node different
    // from the previous call, so render.js can reuse the last JPEG for unchanged frames. null = "always render"
    // (a canvas, video or CSS animation would change pixels without touching the DOM).
    let sig = 0, pend = [], lost = false;   // lost: records dropped because nobody asked for a signature in a long while
    const mo = new MutationObserver(rs => { pend.push(...rs); if (pend.length > 20000) { pend = []; lost = true; } });
    mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeOldValue: true });
    window.frameSig = () => {
      const recs = pend.concat(mo.takeRecords()), first = new Map(); pend = [];
      if (document.querySelector('canvas,video') || document.getAnimations().length) return null;
      if (lost) { lost = false; return ++sig; }
      for (const r of recs) {
        if (r.type !== 'attributes') { sig++; return sig; }
        const key = r.attributeNamespace ? r.attributeNamespace + ' ' + r.attributeName : r.attributeName;
        let m = first.get(r.target); if (!m) first.set(r.target, m = new Map());
        if (!m.has(key)) m.set(key, r.oldValue);
      }
      for (const [el, m] of first) for (const [key, old] of m) {
        const sp = key.indexOf(' '), now = sp < 0 ? el.getAttribute(key) : el.getAttributeNS(key.slice(0, sp), key.slice(sp + 1));
        if (now !== old) { sig++; return sig; } }
      return sig; };
    window.K = K; window.ready = true;
  };
  return K;
}
window.Kit = Kit;
})();
