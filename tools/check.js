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
  if (process.env.TIMES) console.log(r.times.join(','));
  await b.close(); srv.close();
});
