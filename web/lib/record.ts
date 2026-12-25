// Teleprompter recording page (/record): data types, on-device storage of takes (IndexedDB),
// recorder format, the redo-list parser and the export zip. See web/README.md "Teleprompter".
import { zipSync } from 'fflate';

export type Hint = { i: number; n: number; w: string; say: string };
export type Line = { n: number; text: string; say: string; who?: string; hints: Hint[] };
export type Section = { id: string; heading: string; lines: Line[] };
/** Lines Claude asks for again (videos/<folder>/voice/redo.txt). Takes made before `since` don't count. */
export type RedoAsk = { since: number; lines: { section: string; line: number; must: boolean; why: string }[] };
export type RecVideo = { folder: string; num?: number | null; title: string; sections: Section[]; redo?: RedoAsk };
export type RecIndexItem = { folder: string; num?: number | null; title: string; sections: number; lines: number; status: 'redo' | 'new' | 'done'; redo?: number };
export type FlatLine = Line & { section: string; heading: string; secLines: number };
export type Ref = { section: string; line: number };
export type Take = {
  id: string; folder: string; section: string; line: number; text: string;
  blob: Blob; mime: string; ext: string; dur: number; ts: number;
};

export const takeId = (folder: string, section: string, line: number) => `${folder}/${section}/${line}`;
/** The pipeline's file name: voNN-LL.<ext> (LL = spoken-line number in the section, from 1, two digits). */
export const fileName = (section: string, line: number, ext: string) => `${section}-${String(line).padStart(2, '0')}.${ext}`;

export function flatten(v: RecVideo): FlatLine[] {
  return v.sections.flatMap((s) => s.lines.map((l) => ({ ...l, section: s.id, heading: s.heading, secLines: s.lines.length })));
}

// ---------- IndexedDB ----------
const DB = 'teleprompter', STORE = 'takes';
let dbp: Promise<IDBDatabase> | null = null;
function db(): Promise<IDBDatabase> {
  if (!dbp) {
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id' });
      r.onsuccess = () => res(r.result);
      r.onerror = () => { dbp = null; rej(r.error); };
    });
  }
  return dbp;
}
function req<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return db().then((d) => new Promise<T>((res, rej) => {
    const tx = d.transaction(STORE, mode);
    const r = fn(tx.objectStore(STORE));
    tx.oncomplete = () => res(r.result as T);
    tx.onerror = () => rej(tx.error);
    tx.onabort = () => rej(tx.error);
  }));
}
const folderRange = (folder: string) => IDBKeyRange.bound(`${folder}/`, `${folder}/\uffff`);
export const putTake = (t: Take) => req<IDBValidKey>('readwrite', (s) => s.put(t));
export const getTakes = (folder: string) => req<Take[]>('readonly', (s) => s.getAll(folderRange(folder)));
export const deleteTakes = (folder: string) => req<undefined>('readwrite', (s) => s.delete(folderRange(folder)));
export const allTakeIds = () => req<IDBValidKey[]>('readonly', (s) => s.getAllKeys());

// ---------- blank or cut-off takes ----------
/** Why a take can't be kept (nothing heard, or far too short for its words), or '' when it is fine. */
export function badTake(text: string, seconds: number, heard: boolean): string {
  const n = text.trim().split(/\s+/).length;
  if (!heard) return "I didn't hear any words in that take. Record it again.";
  if (seconds < Math.max(0.6, n * 0.15)) return `That take is only ${seconds.toFixed(1)} s, too short for this line. It was probably cut off. Record it again.`;
  return '';
}

// ---------- recorder format ----------
/** Best format this browser can record: Opus in WebM on Android/Chrome, AAC in MP4 on iOS Safari. */
export function pickMime(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  for (const m of ['audio/webm;codecs=opus', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm']) {
    if (MediaRecorder.isTypeSupported?.(m)) return m;
  }
  return '';
}
export function extFor(mime: string): string {
  const m = mime.toLowerCase();
  if (m.includes('mp4') || m.includes('aac') || m.includes('m4a')) return 'm4a';
  if (m.includes('ogg')) return 'ogg';
  if (m.includes('wav')) return 'wav';
  return 'webm';
}

// ---------- redo list ----------
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
function bestByText(v: RecVideo, section: string, text: string): number | null {
  const sec = v.sections.find((s) => s.id === section);
  const want = words(text);
  if (!sec || want.length < 2) return null;
  let best = 0, at: number | null = null;
  for (const l of sec.lines) {
    const have = new Set([...words(l.text), ...words(l.say)]);
    const sc = want.filter((w) => have.has(w)).length / Math.max(want.length, words(l.text).length);
    if (sc > best) { best = sc; at = l.n; }
  }
  return best >= 0.6 ? at : null;
}

/**
 * Reads a list of lines to re-record. Understands, one or more per line:
 *   vo07 3 · VO07 line 3 · VO07 · line 3/6 · vo07-03 · vo7:3 · fix-vo07-3 · vo07 3-5 (range) · vo07 (whole section)
 * and align-report.md lines ("- vo04: **NOT FOUND**: <text>", "partial match (70%), check by ear: <text>",
 * "- vo05 line 3 (...): **word** (heard: ...). Line: <text>", "**vo09: nothing recorded**"); report lines
 * about moved line starts are ignored.
 */
export function parseRedo(input: string, v: RecVideo): { refs: Ref[]; unmatched: string[] } {
  const want = new Set<string>();
  const unmatched: string[] = [];
  const secId = (n: string) => v.sections.find((s) => Number(s.id.slice(2)) === Number(n))?.id;
  const add = (section: string, line: number) => {
    const s = v.sections.find((x) => x.id === section);
    if (s && line >= 1 && line <= s.lines.length) { want.add(`${section}/${line}`); return true; }
    return false;
  };
  const addSection = (section: string) => v.sections.find((x) => x.id === section)?.lines.forEach((l) => add(section, l.n));
  for (const raw of input.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || /line start.*moved|^\d+ long pauses|re-record a line only/i.test(line)) continue;
    const first = line.match(/vo\s*0*(\d{1,3})/i);
    if (!first) { if (/[a-z0-9]/i.test(line) && !/^(none|all lines found)/i.test(line)) unmatched.push(line); continue; }
    if (/nothing recorded/i.test(line)) { const s = secId(first[1]); if (s) addSection(s); else unmatched.push(line); continue; }
    // a report line that quotes the script text: match by text (more reliable than a number)
    const quoted = line.match(/Line:\s*(.+)$/i)?.[1] || line.match(/check by ear:\s*(.+)$/i)?.[1]
      || line.match(/NOT FOUND\**:?\s*(.+)$/i)?.[1];
    if (quoted) {
      const s = secId(first[1]);
      const n = s ? bestByText(v, s, quoted.replace(/\*\*/g, '')) : null;
      if (s && n) { add(s, n); continue; }
    }
    let ok = false;
    for (const m of line.matchAll(/vo\s*0*(\d{1,3})(?:(?:\s*(?:line\b|[-:.\/#·]))*\s*0*(\d{1,3})(?:\s*[-–]\s*0*(\d{1,3}))?)?/gi)) {
      const s = secId(m[1]);
      if (!s) continue;
      if (!m[2]) { addSection(s); ok = true; continue; }
      const a = Number(m[2]), b = m[3] ? Number(m[3]) : a;
      for (let k = Math.min(a, b); k <= Math.max(a, b); k++) ok = add(s, k) || ok;
    }
    if (!ok) unmatched.push(line);
  }
  const refs: Ref[] = [];
  for (const s of v.sections) for (const l of s.lines) if (want.has(`${s.id}/${l.n}`)) refs.push({ section: s.id, line: l.n });
  return { refs, unmatched };
}

// ---------- export ----------
export async function buildZip(folder: string, takes: Take[], mode: 'full' | 'redo', prefix = '', suffix = ''): Promise<File> {
  const sorted = takes.slice().sort((a, b) => a.section.localeCompare(b.section) || a.line - b.line);
  const files: Record<string, [Uint8Array, { level: 0 }]> = {};
  const lines = [];
  for (const t of sorted) {
    const name = fileName(t.section, t.line, t.ext);
    files[name] = [new Uint8Array(await t.blob.arrayBuffer()), { level: 0 }]; // audio is already compressed
    lines.push({ file: name, section: t.section, line: t.line, text: t.text, seconds: Math.round(t.dur * 10) / 10, mime: t.mime });
  }
  const manifest = { folder, mode, created: new Date().toISOString(), saveTo: `videos/${folder}/voice/raw/lines/`, lines };
  files['manifest.json'] = [new TextEncoder().encode(JSON.stringify(manifest, null, 2)), { level: 0 }];
  const zip = zipSync(files);
  const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
  return new File([zip as BlobPart], `${prefix}${folder}-${mode === 'redo' ? 'redo' : 'lines'}${suffix}-${stamp}.zip`, { type: 'application/zip' });
}

export function download(file: File) {
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url; a.download = file.name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
