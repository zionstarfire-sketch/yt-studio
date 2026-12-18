// Renders an HTML scene frame by frame with headless Chromium.
// The scene must define window.renderAt(t) and set window.ready = true.
// Usage: node tools/render.js <scene.html> <out_dir> [t1,t2,...]   (env DUR = seconds, FPS = frame rate,
//        FROM/TO = frame range for parallel chunks, TIMELINE = file to save window.timeline to)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const scene = process.argv[2];
const out = path.resolve(process.argv[3] || 'frames');
const times = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
const FPS = +(process.env.FPS || 30), DUR = +(process.env.DUR || 25);
if (!scene) { console.error('usage: node tools/render.js <scene.html> <out_dir> [times]'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root)) { r.writeHead(403); r.end(); return; }
  fs.readFile(f, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d);
  });
}).listen(0, async () => {
  const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +(process.env.W || 1920), height: +(process.env.H || 1080) } });
  p.on('pageerror', e => console.log('page error:', e.message));
  await p.goto(`http://localhost:${port}/${scene}`);
  await p.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const all = Array.from({ length: Math.round(FPS * DUR) }, (_, i) => i / FPS);
  const from = +(process.env.FROM || 0), to = +(process.env.TO || all.length);
  const list = times || all.slice(from, to);
  if (process.env.TIMELINE) fs.writeFileSync(process.env.TIMELINE, JSON.stringify(await p.evaluate(() => window.timeline || null)));
  const t0 = Date.now();
  for (let i = 0; i < list.length; i++) {
    await p.evaluate(t => window.renderAt(t), list[i]);
    const name = times ? `t${list[i]}` : String(i + (times ? 0 : from)).padStart(5, '0');
    await p.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 92 });
    if (i % 150 === 0) console.log(`frame ${i}/${list.length}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await b.close(); srv.close();
});
