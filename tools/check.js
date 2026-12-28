// Loads a kit scene without rendering: prints missed word cues, page errors, total length and
// text that runs off the page or overlaps other text on screen at the same time.
// Usage: node tools/check.js <scene.html>   (env TIMES=1 also prints window.checkTimes)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
}).listen(0, async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('console', m => { const s = m.text(); if (!/404|Failed to load/.test(s)) console.log('log:', s); });
  p.on('pageerror', e => console.log('page error:', e.message));
  await p.goto(`http://localhost:${srv.address().port}/${process.argv[2]}`);
  await p.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const r = await p.evaluate(() => ({ END: window.timeline.END, pages: window.checkTimes.length, issues: window.layoutCheck(), times: window.checkTimes }));
  console.log(`END ${r.END.toFixed(1)} s (${(r.END / 60).toFixed(1)} min), ${r.pages} pages`);
  r.issues.forEach(s => console.log(s));
  // HIDDEN: items that only start after their page has closed, so they are never seen (e.g. a countdown on a page that ends too early)
  (await p.evaluate(() => window.K.items.filter(i => i.kind !== 'page' && i.page && i.page.tout !== undefined && i.tin >= i.page.tout - 0.05).map(i => `HIDDEN t=${i.tin.toFixed(1)} ${i.text !== undefined ? '"' + i.text + '"' : i.kind} (page closes ${i.page.tout.toFixed(1)})`))).forEach(s => console.log(s));
  // BARE: stretches of 4 s or more where a page shows only text (or nothing): no drawing, 3D, clip or Theo (owner, 28 Dec 2026)
  const bare = await p.evaluate(() => { const K = window.K, END = window.timeline.END; K.pages.forEach(g => g.el.style.display = 'block');
    const pic = K.items.filter(i => i.kind !== 'page' && i.tin !== undefined && i.text === undefined && !(i.svg && i.svg.classList.contains('hl'))).map(i => { let a = 1e9; if (i.svg) { const b = i.el.getBBox(); a = Math.max(b.width, 12) * Math.max(b.height, 12); }
      return { t0: i.tin, t1: Math.min(i.tout ?? 1e9, i.page ? (i.page.tout ?? 1e9) : 1e9), a }; });
    const vid = K.fulls.concat(K.clips.filter(k => k.n)); const out = []; let s = null;
    for (let t = 0; t <= END; t += 0.25) { const has = vid.some(k => t >= k.t0 && t < k.t1) || pic.reduce((x, i) => x + (t >= i.t0 && t < i.t1 ? i.a : 0), 0) > 25000;
      if (!has && s === null) s = t; if ((has || t + 0.25 > END) && s !== null) { if (t - s >= 4) out.push([s, t]); s = null; } } return out; });
  for (const [a, b] of bare) { const at = await p.evaluate(a => { const K = window.K; let r = ''; for (const v in K.S) K.T[v].forEach((l, i) => { if (K.S[v] + l.start <= a + 0.3) r = `VO${String(v).padStart(2, '0')} line ${i}: ${(l.text || l.words?.map(x => x.w ?? x.word ?? x[0]).join(' ') || '').slice(0, 60)}`; }); return r; }, a);
    console.log(`BARE ${a.toFixed(1)}-${b.toFixed(1)} (${(b - a).toFixed(1)} s without a picture) ${at}`); }
  if (process.env.TIMES) console.log(r.times.join(','));
  await b.close(); srv.close();
});
