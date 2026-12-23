'use client';
// Progress saved on this device only (localStorage). Scores are never sent anywhere (lib/promo.ts sends only anonymous invite counts).
import type { Question } from './types';
import type { Grade } from './grade';

export interface Tally { s: number; m: number }
export interface Attempt {
  id: string;
  kind: 'quiz' | 'mock' | 'sample' | 'viva';
  label: string;
  href?: string;
  at: number;
  score: number;
  max: number;
  n: number;
  durationS: number;
  byTopic: Record<string, Tally>;
  byBloom: Record<string, Tally>;
}
export interface Store {
  v: 1;
  attempts: Attempt[];
  topics: Record<string, { s: number; m: number; n: number; last: number }>;
  days: string[];               // yyyy-mm-dd on which the student practised or studied
  studyMin: Record<string, number>;
}

const KEY = 'study.progress.v1';
const empty = (): Store => ({ v: 1, attempts: [], topics: {}, days: [], studyMin: {} });

export function load(): Store {
  if (typeof window === 'undefined') return empty();
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    return s && s.v === 1 ? { ...empty(), ...s } : empty();
  } catch { return empty(); }
}
function save(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full or blocked */ }
}
export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function markDay(s: Store) {
  const t = today();
  if (!s.days.includes(t)) s.days.push(t);
  if (s.days.length > 400) s.days = s.days.slice(-400);
}

export const topicKeys = (q: Question) =>
  (q.topic || []).map((n) => `${q._subject || '?'}/${q._sub || '?'}/${n}`);

/** Build per-topic and per-Bloom tallies from graded questions. */
export function tallies(items: { q: Question; g: Grade }[]) {
  const byTopic: Record<string, Tally> = {}, byBloom: Record<string, Tally> = {};
  for (const { q, g } of items) {
    for (const k of topicKeys(q)) {
      byTopic[k] ||= { s: 0, m: 0 };
      byTopic[k].s += g.score; byTopic[k].m += g.max;
    }
    const b = String(q.bloom || 1);
    byBloom[b] ||= { s: 0, m: 0 };
    byBloom[b].s += g.score; byBloom[b].m += g.max;
  }
  return { byTopic, byBloom };
}

export function recordAttempt(a: Omit<Attempt, 'id' | 'at'>) {
  const s = load();
  const at = Date.now();
  s.attempts.push({ ...a, id: `${at.toString(36)}`, at });
  if (s.attempts.length > 300) s.attempts = s.attempts.slice(-300);
  for (const [k, t] of Object.entries(a.byTopic)) {
    const cur = s.topics[k] || { s: 0, m: 0, n: 0, last: 0 };
    s.topics[k] = { s: cur.s + t.s, m: cur.m + t.m, n: cur.n + 1, last: at };
  }
  markDay(s);
  save(s);
}

export function recordStudy(minutes: number) {
  if (minutes <= 0) return;
  const s = load();
  const t = today();
  s.studyMin[t] = (s.studyMin[t] || 0) + minutes;
  markDay(s);
  save(s);
}

export function streak(s: Store): number {
  const set = new Set(s.days);
  const d = new Date();
  if (!set.has(today(d))) d.setDate(d.getDate() - 1); // today not done yet: count up to yesterday
  let n = 0;
  while (set.has(today(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function resetAll() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
export function exportJSON(): string { return JSON.stringify(load(), null, 2); }
