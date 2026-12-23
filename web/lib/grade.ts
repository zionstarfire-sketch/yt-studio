import type { Question, Response } from './types';

export function emptyResponse(q: Question): Response {
  switch (q.type) {
    case 'mcq': return { kind: 'choice', value: null };
    case 'tf': return { kind: 'bool', value: null };
    case 'sata': return { kind: 'multi', value: [] };
    case 'mtf': return { kind: 'mtf', value: (q.statements || []).map(() => null) };
    case 'gap': return { kind: 'gap', value: (q.answers as string[][] || []).map(() => '') };
    default: return { kind: 'choice', value: null };
  }
}

export function isAnswered(q: Question, r?: Response): boolean {
  if (!r) return false;
  switch (r.kind) {
    case 'choice': case 'bool': return r.value !== null;
    case 'multi': return r.value.length > 0;
    case 'mtf': return r.value.some((v) => v !== null);
    case 'gap': return r.value.some((v) => v.trim() !== '');
  }
}

const norm = (s: string) => s.normalize('NFKC').toLowerCase()
  .replace(/[\u2212\u2013\u2014]/g, '-').replace(/\s+/g, ' ').replace(/[.,;:!]+$/, '').trim();
const num = (s: string) => {
  const t = s.normalize('NFKC').replace(/[\u2212\u2013]/g, '-').replace(/[·,]/g, '.').trim();
  const m = t.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i);
  return m ? Number(m[0]) : NaN;
};

export function gapBlankCorrect(q: Question, i: number, input: string): boolean {
  const accepted = ((q.answers as string[][]) || [])[i] || [];
  const v = norm(input);
  if (!v) return false;
  const tol = Array.isArray(q.tolerance) ? q.tolerance[i] : q.tolerance;
  return accepted.some((a) => {
    if (norm(a) === v) return true;
    const an = num(a), vn = num(input);
    const numeric = (x: string) => /^\s*[-+\u2212]?(\d[\d.,·]*|[.·]\d+)\s*[a-zµμ%/0-9]*\s*$/i.test(x.normalize('NFKC'));
    if (!isNaN(an) && !isNaN(vn) && numeric(a) && numeric(input)) {
      const t = typeof tol === 'number' ? tol : 0;
      return Math.abs(an - vn) <= t + 1e-9;
    }
    return false;
  });
}

export interface Grade { score: number; max: number; correct: boolean; partial: boolean }

/**
 * Marks one answer. mtf: marks split per statement; negative marking (optional)
 * takes one statement-mark off for each wrong statement (floor 0 per question).
 * sata: (right picks - wrong picks) / number of right answers, floor 0.
 */
export function grade(q: Question, r: Response | undefined, opts: { negativeMtf?: boolean } = {}): Grade {
  const max = q.marks || 1;
  if (!r) return { score: 0, max, correct: false, partial: false };
  let frac = 0;
  switch (q.type) {
    case 'mcq': frac = r.kind === 'choice' && r.value === q.answer ? 1 : 0; break;
    case 'tf': frac = r.kind === 'bool' && r.value !== null && r.value === q.answer ? 1 : 0; break;
    case 'sata': {
      if (r.kind !== 'multi') break;
      const right = new Set(q.answers as number[]);
      const hits = r.value.filter((x) => right.has(x)).length;
      const wrong = r.value.length - hits;
      frac = Math.max(0, (hits - wrong) / right.size);
      break;
    }
    case 'mtf': {
      if (r.kind !== 'mtf') break;
      const st = q.statements || [];
      let pts = 0;
      st.forEach((s, i) => {
        const v = r.value[i];
        if (v === null || v === undefined) return;
        if (v === s.answer) pts += 1; else if (opts.negativeMtf) pts -= 1;
      });
      frac = Math.max(0, pts / (st.length || 1));
      break;
    }
    case 'gap': {
      if (r.kind !== 'gap') break;
      const n = (q.answers as string[][] || []).length || 1;
      frac = r.value.filter((v, i) => gapBlankCorrect(q, i, v)).length / n;
      break;
    }
  }
  const score = Math.round(frac * max * 100) / 100;
  return { score, max, correct: frac >= 0.999, partial: frac > 0 && frac < 0.999 };
}
