// Prints where named 3D anchors land on a 1920x1080 frame at given footage times, for placing label arrows.
// Usage: node tools/proj3d.js "<3d page>?s=A" 6,9,12   (the page must define window.proj(t, names))
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..'), [page, ts] = process.argv.slice(2);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 320, height: 180 } });
  await p.goto(`http://localhost:${srv.address().port}/${page}`); await p.waitForFunction('window.ready === true');
  for (const t of ts.split(',').map(Number)) console.log(t, JSON.stringify(await p.evaluate(t => window.proj(t), t)));
  await b.close(); srv.close(); });
