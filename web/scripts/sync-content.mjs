#!/usr/bin/env node
// Copies and compiles the repo's content into the web app. Run before every build
// (`npm run build` does it). Reads ../courses, ../videos, ../questions, ../downloads;
// writes web/content/generated/*.json, web/public/data/** and web/public/downloads/**.
//
// Only questions with "reviewed": true are published, unless SHOW_UNREVIEWED=1
// (local testing only: the site then shows a "not yet reviewed" banner).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(WEB, '..');
const SHOW_UNREVIEWED = /^(1|true|yes)$/i.test(process.env.SHOW_UNREVIEWED || '');

const GEN = path.join(WEB, 'content', 'generated');
const PUB_DATA = path.join(WEB, 'public', 'data');
const PUB_DL = path.join(WEB, 'public', 'downloads');

const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const mk = (p) => fs.mkdirSync(p, { recursive: true });
const readJSON = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const writeJSON = (p, v, pretty = false) => {
  mk(path.dirname(p));
  fs.writeFileSync(p, JSON.stringify(v, null, pretty ? 2 : 0) + (pretty ? '\n' : ''));
};
const exists = (p) => fs.existsSync(p);
const stripNum = (s) => s.replace(/^\d+-/, '');

// Video-folder prefixes → subject slug (see plans: phys-01-06-07-…, bcm-04-01-03-…, ana-01-01-04-…)
const PREFIX = { phys: 'physiology', bcm: 'biochemistry', ana: 'anatomy', anat: 'anatomy', pharm: 'pharmacology', path: 'pathology', micro: 'microbiology', imm: 'immunology', hist: 'histology', emb: 'embryology', gen: 'genetics', nut: 'nutrition', epi: 'epidemiology-biostatistics' };

// ---------- 1. Courses ----------
function parseTable(md, headerStart) {
  const lines = md.split('\n');
  const i = lines.findIndex((l) => l.startsWith(headerStart));
  if (i < 0) return [];
  const rows = [];
  for (let j = i + 2; j < lines.length && lines[j].startsWith('|'); j++) {
    rows.push(lines[j].split('|').slice(1, -1).map((c) => c.trim()));
  }
  return rows;
}
function section(md, heading) {
  const m = md.split(/\n## /).find((s) => s.startsWith(heading));
  return m ? m.slice(heading.length).trim() : '';
}
const bullets = (txt) => txt.split('\n').filter((l) => /^[-*] /.test(l)).map((l) => l.slice(2).trim());
const plainMd = (s) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\(.+?\)/g, '$1');

const coursesDir = path.join(REPO, 'courses');
const subjects = [];
for (const dir of fs.readdirSync(coursesDir).filter((d) => /^\d\d-/.test(d)).sort()) {
  const full = path.join(coursesDir, dir);
  const readme = exists(path.join(full, 'README.md')) ? fs.readFileSync(path.join(full, 'README.md'), 'utf8') : '';
  const name = (readme.match(/^# (.+)$/m) || [, stripNum(dir)])[1].trim();
  const intro = plainMd((readme.split('\n').find((l, k) => k > 0 && l.trim() && !l.startsWith('#')) || '').trim());
  const subcourses = [];
  for (const f of fs.readdirSync(full).filter((x) => /^\d\d-.+\.md$/.test(x)).sort()) {
    const md = fs.readFileSync(path.join(full, f), 'utf8');
    const subName = (md.match(/^# (.+)$/m) || [, f])[1].trim();
    const level = (md.match(/\*\*Level:\*\*\s*([^\n·]+)/) || [, ''])[1].trim();
    const desc = plainMd((md.split('\n').find((l) => l.trim() && !l.startsWith('#') && !l.startsWith('**')) || '').trim());
    const topics = parseTable(md, '| # | Topic').map((r) => ({
      n: Number(r[0]), title: r[1], points: r[2] || '', status: (r[3] || 'idea').toLowerCase(), videos: [],
    })).filter((t) => Number.isFinite(t.n));
    subcourses.push({
      num: f.slice(0, 2), slug: f.replace(/\.md$/, ''), name: subName, level, description: desc,
      topics, favourites: bullets(section(md, 'Exam favourites')).map(plainMd),
    });
  }
  subjects.push({ num: dir.slice(0, 2), slug: stripNum(dir), name, intro, subcourses, videos: 0 });
}
const subjectBySlug = Object.fromEntries(subjects.map((s) => [s.slug, s]));

// ---------- 2. Question banks ----------
rm(path.join(PUB_DATA, 'questions'));
const banks = []; // index entries
const allPublished = [];
const qRoot = path.join(REPO, 'questions');
for (const sub of exists(qRoot) ? fs.readdirSync(qRoot) : []) {
  const dir = path.join(qRoot, sub);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    let bank;
    try { bank = readJSON(path.join(dir, f)); } catch (e) { console.warn(`! skipped ${sub}/${f}: ${e.message}`); continue; }
    const qs = (bank.questions || []).filter((q) => q && q.id && q.type);
    const shown = qs.filter((q) => SHOW_UNREVIEWED || q.reviewed === true);
    const video = bank.meta?.video || f.replace(/\.json$/, '');
    const out = { meta: { ...bank.meta, video, published: shown.length, total: qs.length }, questions: shown };
    if (shown.length) writeJSON(path.join(PUB_DATA, 'questions', sub, `${video}.json`), out);
    const types = {};
    for (const q of shown) types[q.type] = (types[q.type] || 0) + 1;
    banks.push({
      video, course: sub, file: shown.length ? `questions/${sub}/${video}.json` : null,
      title: bank.meta?.title || video, published: shown.length, total: qs.length,
      reviewed: qs.filter((q) => q.reviewed === true).length, types,
    });
    for (const q of shown) allPublished.push({ ...q, _video: video, _course: sub });
  }
}

// ---------- 3. Videos ----------
const editablePath = path.join(WEB, 'content', 'videos.json');
const editable = exists(editablePath) ? readJSON(editablePath) : {};
const videosDir = path.join(REPO, 'videos');
const videos = [];
for (const folder of fs.readdirSync(videosDir).filter((d) => !d.startsWith('_') && fs.statSync(path.join(videosDir, d)).isDirectory()).sort()) {
  const parts = folder.split('-');
  const subject = PREFIX[parts[0]];
  if (!subject || !subjectBySlug[subject]) { console.warn(`! unknown prefix for videos/${folder}`); continue; }
  const subNum = parts[1];
  const topics = [];
  for (let k = 2; k < parts.length && /^\d+$/.test(parts[k]); k++) topics.push(Number(parts[k]));
  const sc = subjectBySlug[subject].subcourses.find((s) => s.num === subNum);
  let title = '';
  const scriptPath = path.join(videosDir, folder, 'script.md');
  if (exists(scriptPath)) {
    title = fs.readFileSync(scriptPath, 'utf8').split('\n')[0].replace(/^#\s*/, '').replace(/^Script:\s*/i, '').trim();
  }
  if (!title || title.includes('[TOPIC]')) {
    const names = topics.map((n) => sc?.topics.find((t) => t.n === n)?.title).filter(Boolean);
    title = names.length ? names.join(' · ') : folder;
  }
  // "Title (topics 1–3)" → keep the title only; the app shows topic numbers itself.
  title = title.replace(/\s*\(topics?[^)]*\)\s*$/i, '');
  const [main, ...rest] = title.split(' · ');
  const ed = editable[folder] || {};
  if (!editable[folder]) editable[folder] = { youtube: null, hidden: false, note: '' };
  const bank = banks.find((b) => b.video === folder);
  videos.push({
    folder, subject, sub: subNum, subSlug: sc?.slug || null, topics, title: main.trim(),
    subtitle: rest.join(' · ').trim(), youtube: ed.youtube || null, hidden: !!ed.hidden,
    bank: bank?.file || null, questions: bank?.published || 0, pdfs: [],
  });
}
// keep the owner-editable file sorted and up to date (never overwrites values)
const sortedEditable = Object.fromEntries(Object.keys(editable).sort().map((k) => [k, editable[k]]));
writeJSON(editablePath, sortedEditable, true);

// banks whose video folder doesn't exist still get a lesson entry
for (const b of banks) {
  if (videos.some((v) => v.folder === b.video)) continue;
  const parts = b.video.split('-');
  const subject = PREFIX[parts[0]];
  if (!subject) continue;
  const topics = [];
  for (let k = 2; k < parts.length && /^\d+$/.test(parts[k]); k++) topics.push(Number(parts[k]));
  const sc = subjectBySlug[subject]?.subcourses.find((s) => s.num === parts[1]);
  videos.push({ folder: b.video, subject, sub: parts[1], subSlug: sc?.slug || null, topics, title: b.title, subtitle: '', youtube: null, hidden: false, bank: b.file, questions: b.published, pdfs: [] });
}

// ---------- 4. Downloads (retention sheets / mnemonic PDFs) ----------
rm(PUB_DL);
mk(PUB_DL);
const downloads = [];
const prettyName = (f) => f.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
function addPdf(src, rel, videoHint) {
  const outName = rel.replace(/[\\/]/g, '__');
  fs.copyFileSync(src, path.join(PUB_DL, outName));
  const base = path.basename(rel);
  const video = videoHint || videos.find((v) => rel.includes(v.folder))?.folder || null;
  const v = videos.find((x) => x.folder === video);
  const stem = base.replace(/\.pdf$/i, '');
  const kind = v && stem === v.folder ? 'Retention sheet'
    : v && stem.startsWith(`${v.folder}-`) ? prettyName(stem.slice(v.folder.length + 1)) : prettyName(base);
  const entry = {
    file: `downloads/${outName}`, name: v ? `${v.title}: ${kind}` : kind,
    video, subject: v?.subject || null, kb: Math.round(fs.statSync(src).size / 1024),
  };
  downloads.push(entry);
  if (v) v.pdfs.push(entry.file);
}
function walkPdfs(dir, relBase = '') {
  if (!exists(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.join(relBase, e.name);
    if (e.isDirectory()) walkPdfs(path.join(dir, e.name), rel);
    else if (/\.pdf$/i.test(e.name)) addPdf(path.join(dir, e.name), rel);
  }
}
walkPdfs(path.join(REPO, 'downloads'));
// PDFs sitting in a video folder (e.g. videos/<folder>/cheatsheet.pdf) are that lesson's sheets
for (const v of videos) {
  const d = path.join(videosDir, v.folder);
  if (!exists(d)) continue;
  for (const f of fs.readdirSync(d).filter((x) => /\.pdf$/i.test(x))) addPdf(path.join(d, f), `${v.folder}-${f}`, v.folder);
}

// ---------- 5. Link videos into the course map ----------
for (const v of videos.filter((x) => !x.hidden)) {
  const s = subjectBySlug[v.subject];
  s.videos++;
  const sc = s.subcourses.find((x) => x.num === v.sub);
  if (!sc) continue;
  for (const n of v.topics) sc.topics.find((t) => t.n === n)?.videos.push(v.folder);
}

// Topic names for the progress page (only sub-courses that have questions)
const topicNames = {};
for (const v of videos) {
  const sc = subjectBySlug[v.subject]?.subcourses.find((x) => x.num === v.sub);
  if (!sc) continue;
  for (const t of sc.topics) topicNames[`${v.subject}/${v.sub}/${t.n}`] = t.title;
  topicNames[`${v.subject}/${v.sub}`] = `${subjectBySlug[v.subject].name}: ${sc.name}`;
}

// ---------- 6. Free sample mock: 10 published questions, mixed formats ----------
const objective = allPublished.filter((q) => !['essay', 'viva'].includes(q.type));
const pattern = ['mcq', 'mcq', 'mcq', 'mcq', 'tf', 'tf', 'sata', 'mtf', 'gap', 'mcq'];
const sample = [];
const used = new Set();
const pickFrom = (pool) => {
  // spread picks across banks and topics: take every k-th item
  const k = Math.max(1, Math.floor(pool.length / 3));
  for (let i = 0; i < pool.length; i += 1) {
    const q = pool[(i * k + sample.length) % pool.length];
    if (!used.has(q.id)) return q;
  }
  return null;
};
for (const t of pattern) {
  const q = pickFrom(objective.filter((x) => x.type === t)) || pickFrom(objective);
  if (q) { used.add(q.id); sample.push(q); }
  if (sample.length >= 10) break;
}

// ---------- write ----------
const toPublicVideo = (v) => v;
writeJSON(path.join(GEN, 'courses.json'), subjects);
writeJSON(path.join(GEN, 'videos.json'), videos.map(toPublicVideo));
writeJSON(path.join(GEN, 'downloads.json'), downloads);
writeJSON(path.join(GEN, 'banks.json'), banks);
writeJSON(path.join(GEN, 'config.json'), { showUnreviewed: SHOW_UNREVIEWED, builtAt: new Date().toISOString() });
writeJSON(path.join(PUB_DATA, 'index.json'), {
  showUnreviewed: SHOW_UNREVIEWED,
  banks: banks.filter((b) => b.file).map((b) => {
    const v = videos.find((x) => x.folder === b.video);
    return { ...b, subject: v?.subject, sub: v?.sub, title: v?.title || b.title, hidden: !!v?.hidden };
  }),
  subcourses: Object.fromEntries(Object.entries(topicNames).filter(([k]) => k.split('/').length === 2)),
});
writeJSON(path.join(PUB_DATA, 'topic-names.json'), topicNames);
writeJSON(path.join(PUB_DATA, 'sample.json'), {
  questions: sample.map((q) => {
    const v = videos.find((x) => x.folder === q._video);
    return { ...q, _subject: v?.subject, _sub: v?.sub };
  }),
});

const nTopics = subjects.reduce((a, s) => a + s.subcourses.reduce((b, c) => b + c.topics.length, 0), 0);
console.log(`sync: ${subjects.length} subjects, ${nTopics} topics, ${videos.length} videos, ` +
  `${banks.length} banks (${allPublished.length} questions published${SHOW_UNREVIEWED ? ', UNREVIEWED SHOWN' : ''}), ` +
  `${downloads.length} PDFs, sample mock ${sample.length}/10`);
if (sample.length < 10) console.warn('! fewer than 10 reviewed questions: the free sample mock will be short.');
