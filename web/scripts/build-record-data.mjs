#!/usr/bin/env node
// Data for the owner's teleprompter recording page (/record, private, unlinked).
// For every videos/<folder>/ that has voice/RECORD.md, reads script.md the same way tools/tts/voice.py
// `sections()` does: "## VOnn" starts a section, lines starting with "> " belong to it. Directions
// (lines starting with "*(", e.g. *(pause 3 seconds)*, *(beat)*) are not spoken and not numbered, so line
// numbers are spoken lines only, from 1 (the same numbers as RECORD.md and align.py's fix-voNN-L files).
// Pronunciation hints: web/content/record-hints.txt + tools/tts/pronounce.txt (data files, "word = say it").
// Writes web/public/data/record/index.json and web/public/data/record/<folder>.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(WEB, '..');
const OUT = path.join(WEB, 'public', 'data', 'record');
const videosDir = path.join(REPO, 'videos');

// Same symbol spellings as tools/tts/readout.py (what the owner sees on RECORD.md).
const SAY = [['→', ' to '], ['µm', ' micrometres'], ['m²', ' square metres'], ['⅔', 'two-thirds'], ['⅓', 'one-third'],
  ['Na⁺', 'sodium'], ['K⁺', 'potassium'], ['Ca²⁺', 'calcium'], ['Cl⁻', 'chloride'], ['H⁺', 'hydrogen ions'],
  ['CO₂', 'CO2'], ['O₂', 'O2'], ['×', ' times '], ['≈', 'about '], ['~', 'about ']];

/** tools/tts/voice.py sections(): [[ 'vo01', heading, [raw lines] ], ...] */
function sections(script) {
  const out = [];
  let cur = null;
  for (const line of script.split('\n')) {
    const m = line.match(/^## (VO\d+)(.*)$/);
    if (m) {
      cur = [m[1].toLowerCase(), m[2].replace(/^[\s·:–-]+/, '').replace(/\s*\[[^\]]*\]\s*$/, '').trim(), []];
      out.push(cur);
      continue;
    }
    if (cur && line.startsWith('> ')) cur[2].push(line.slice(2).trim());
  }
  return out;
}

function readHints(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n')
    .filter((l) => l.includes('=') && !l.trimStart().startsWith('#'))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })
    .filter(([w, s]) => w && s);
}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hintMap = new Map();
for (const [w, s] of readHints(path.join(REPO, 'tools', 'tts', 'pronounce.txt'))) hintMap.set(w, s);
for (const [w, s] of readHints(path.join(WEB, 'content', 'record-hints.txt'))) hintMap.set(w, s); // hand list wins
const HINTS = [...hintMap]
  .filter(([w, s]) => w.toLowerCase() !== s.replace(/"/g, '').toLowerCase())
  .sort((a, b) => b[0].length - a[0].length)
  .map(([w, say]) => {
    // all-lowercase or Capitalised words ignore case; acronyms (GLUT, cAMP, Km) must match exactly
    const ci = w === w.toLowerCase() || (w[0] === w[0].toUpperCase() && w.slice(1) === w.slice(1).toLowerCase());
    const plural = /[a-z]$/i.test(w) ? '(?:e?s)?' : '';
    return { w, say, rx: new RegExp(`(?<![\\w-])${esc(w)}${plural}(?![\\w])`, ci ? 'gi' : 'g') };
  });

function hintsFor(text) {
  const taken = new Array(text.length).fill(false);
  const found = [];
  for (const h of HINTS) {
    for (const m of text.matchAll(h.rx)) {
      const i = m.index, n = m[0].length;
      if (taken.slice(i, i + n).some(Boolean)) continue;
      for (let k = i; k < i + n; k++) taken[k] = true;
      found.push({ i, n, w: m[0], say: h.say });
    }
  }
  return found.sort((a, b) => a.i - b.i);
}

// Video numbers: web/content/record-order.txt ("4 = folder"); unnumbered videos go last.
const ORDER = new Map();
const orderFile = path.join(WEB, 'content', 'record-order.txt');
if (fs.existsSync(orderFile)) for (const l of fs.readFileSync(orderFile, 'utf8').split('\n')) {
  const m = l.match(/^\s*(\d+)\s*=\s*(\S+)/);
  if (m) ORDER.set(m[2], Number(m[1]));
}

// Scripts waiting for a rewrite (web/content/record-hold.txt, one folder per line) are left off the page.
const holdFile = path.join(WEB, 'content', 'record-hold.txt');
const HOLD = new Set(fs.existsSync(holdFile) ? fs.readFileSync(holdFile, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')) : []);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const index = [];
const folders = fs.existsSync(videosDir) ? fs.readdirSync(videosDir).filter((d) => !d.startsWith('_')).sort() : [];
for (const folder of folders) {
  if (HOLD.has(folder)) continue;
  const dir = path.join(videosDir, folder);
  if (!fs.existsSync(path.join(dir, 'voice', 'RECORD.md')) || !fs.existsSync(path.join(dir, 'script.md'))) continue;
  const script = fs.readFileSync(path.join(dir, 'script.md'), 'utf8');
  const title = (script.split('\n')[0] || folder).replace(/^#\s*/, '').replace(/^Script:\s*/i, '')
    .replace(/\s*\(topics?[^)]*\)\s*$/i, '').trim() || folder;
  const num = ORDER.get(folder) ?? null;
  const name = num ? `Video ${num} · ${title}` : title;
  const secs = [];
  let total = 0;
  for (const [id, heading, raw] of sections(script)) {
    const lines = [];
    for (const r of raw) {
      if (r.startsWith('*(')) continue; // direction, not spoken, not numbered
      const tag = r.match(/^\[(\w+)\]\s*/);
      const text = r.replace(/^\[\w+\]\s*/, ''); // what align.py matches against
      let say = text;
      for (const [a, b] of SAY) say = say.split(a).join(b);
      say = say.replace(/\*/g, '').replace(/\s{2,}/g, ' ').trim();
      lines.push({ n: lines.length + 1, text, say, ...(tag ? { who: tag[1] } : {}), hints: hintsFor(say) });
    }
    if (!lines.length) continue;
    total += lines.length;
    secs.push({ id, heading, lines });
  }
  if (!total) continue;
  fs.writeFileSync(path.join(OUT, `${folder}.json`), JSON.stringify({ folder, num, title: name, sections: secs }));
  index.push({ folder, num, title: name, sections: secs.length, lines: total });
}
index.sort((a, b) => (a.num ?? 1e9) - (b.num ?? 1e9) || a.folder.localeCompare(b.folder));
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
console.log(`record data: ${index.length} videos, ${index.reduce((a, v) => a + v.lines, 0)} lines → public/data/record/`);
