// Free "quick retention sheet" PDF from a video's retention.md (owner's request, 23 Dec 2026).
// Usage: node tools/pdf/make_sheet.js videos/<folder> [out.pdf]   → downloads/<folder>.pdf by default
// Look matches the channel: off-white paper, Kalam headings, ONE yellow accent, mnemonics on yellow stickies.
// "## Answers" is printed upside down at the end, like a puzzle book.
const fs = require('fs'), path = require('path'), http = require('http');
const { marked } = require('marked'); const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../..'), vid = path.resolve(process.argv[2]);
const folder = path.basename(vid), out = path.resolve(process.argv[3] || path.join(root, 'downloads', folder + '.pdf'));
let md = fs.readFileSync(path.join(vid, 'retention.md'), 'utf8');
const script = fs.existsSync(path.join(vid, 'script.md')) ? fs.readFileSync(path.join(vid, 'script.md'), 'utf8') : '';
// title: first "# " line of retention.md, else of the script
const title = (md.match(/^# (.+)$/m) || script.match(/^# (.+)$/m) || [, folder])[1].replace(/^(Quick retention sheet|Retention sheet)[:·\-– ]*/i, '');
md = md.replace(/^# .+$/m, '');
// split into sections on "## "
const secs = md.split(/^## /m).map(s => s.trim()).filter(Boolean).map(s => { const i = s.indexOf('\n'); return { h: (i < 0 ? s : s.slice(0, i)).trim(), body: i < 0 ? '' : s.slice(i + 1) }; });
const sticky = h => /mnemonic/i.test(h), answers = h => /^answers/i.test(h);
const sources = (script.match(/## Sources\n([\s\S]*?)(\n## |$)/) || [, ''])[1].trim().split('\n').filter(l => l.trim()).slice(0, 4).map(l => l.replace(/^[-*]\s*/, '')).join(' · ');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Kalam;font-weight:700;src:url(/node_modules/@fontsource/kalam/files/kalam-latin-700-normal.woff2)}
@font-face{font-family:Kalam;font-weight:400;src:url(/node_modules/@fontsource/kalam/files/kalam-latin-400-normal.woff2)}
@font-face{font-family:Inter;font-weight:400;src:url(/node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2)}
@font-face{font-family:Inter;font-weight:700;src:url(/node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2)}
@page{size:A4;margin:14mm 13mm 16mm}
html{background:#FAF6EE}body{margin:0;font:10pt/1.42 Inter,sans-serif;color:#2A2A2A;-webkit-print-color-adjust:exact;print-color-adjust:exact}
header{display:flex;align-items:center;gap:12px;border-bottom:2.5px solid #2A2A2A;padding-bottom:6px;margin-bottom:10px}
header img{height:70px}header .k{font:700 11pt Kalam;color:#7a7268;letter-spacing:.5px}
h1{font:700 23pt/1.1 Kalam;margin:0}h1 span{background:linear-gradient(transparent 58%,#FFD45C 58%,#FFD45C 92%,transparent 92%)}
h2{font:700 14.5pt Kalam;margin:12px 0 4px;break-after:avoid}h2::after{content:'';display:block;width:60px;height:4px;background:#FFD45C;border-radius:3px;margin-top:1px}
.cols{columns:2;column-gap:20px}section{break-inside:avoid-column;margin-bottom:4px}section.wide{column-span:all}
ul,ol{margin:3px 0 3px 16px;padding:0}li{margin:1.5px 0}p{margin:3px 0}strong{font-weight:700}
table{border-collapse:collapse;width:100%;font-size:9pt;margin:3px 0}th,td{border-bottom:1px solid #d9d1c4;padding:2.5px 4px;text-align:left;vertical-align:top}th{font:700 10pt Kalam;border-bottom:2px solid #2A2A2A}
.sticky{background:#FFD45C;padding:6px 10px 8px;transform:rotate(-.6deg);box-shadow:2px 3px 0 #d9a92e55;margin:4px 0}.sticky h2::after{background:#2A2A2A}
.answers{transform:rotate(180deg);font-size:8.5pt;color:#555;border-top:1.5px dashed #999;padding-top:4px;margin-top:8px}
footer{margin-top:10px;border-top:1.5px solid #2A2A2A;padding-top:5px;font-size:7.8pt;color:#5d574f}footer b{font:700 9pt Kalam;color:#2A2A2A}
</style></head><body>
<header><img src="/characters/theo/poses/theo_tip_cut.png"><div><div class="k">QUICK RETENTION SHEET · FREE</div><h1><span>${title}</span></h1></div></header>
<div class="cols">${secs.filter(s => !answers(s.h)).map(s => `<section class="${sticky(s.h) ? 'sticky' : ''} ${/terms bank/i.test(s.h) ? 'wide' : ''}"><h2>${s.h}</h2>${marked.parse(s.body)}</section>`).join('')}</div>
${secs.filter(s => answers(s.h)).map(s => `<div class="answers"><b>Answers</b> ${marked.parse(s.body)}</div>`).join('')}
<footer><b>Written & reviewed by an MBBS medical student.</b> Educational content, not medical advice. Free to share with classmates, not for sale.${sources ? '<br>Sources: ' + sources : ''}</footer>
</body></html>`;
const srv = http.createServer((q, r) => { if (q.url === '/') { r.writeHead(200, { 'content-type': 'text/html' }); r.end(html); return; }
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200); r.end(d); }); }).listen(0, async () => {
  const b = await chromium.launch(); const p = await b.newPage(); await p.goto(`http://localhost:${srv.address().port}/`); await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(out), { recursive: true }); await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (process.env.PNG) await p.screenshot({ path: process.env.PNG, fullPage: true });
  await b.close(); srv.close(); console.log('made', path.relative(root, out)); });
