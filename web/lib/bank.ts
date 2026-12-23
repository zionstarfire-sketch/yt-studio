'use client';
import type { Bank, BankIndexEntry, DataIndex, Question } from './types';
import { getJSON } from './base';

let indexP: Promise<DataIndex> | null = null;
export const loadIndex = () => (indexP ||= getJSON<DataIndex>('data/index.json'));

const cache = new Map<string, Promise<Question[]>>();
/** Loads a bank and tags each question with its video, subject and sub-course (for progress by topic). */
export function loadBank(e: Pick<BankIndexEntry, 'file' | 'video' | 'subject' | 'sub'>): Promise<Question[]> {
  if (!cache.has(e.file)) {
    cache.set(e.file, getJSON<Bank>(`data/${e.file}`).then((b) =>
      b.questions.map((q) => ({ ...q, _video: e.video, _subject: e.subject, _sub: e.sub }))));
  }
  return cache.get(e.file)!;
}
export async function loadBanks(entries: BankIndexEntry[]): Promise<Question[]> {
  return (await Promise.all(entries.map(loadBank))).flat();
}
export function queryParam(name: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(name);
}
