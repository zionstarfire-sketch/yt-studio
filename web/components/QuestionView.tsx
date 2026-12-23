'use client';
import type { Question, Response } from '@/lib/types';
import { BLOOM, TYPE_LABEL } from '@/lib/types';
import { grade, gapBlankCorrect } from '@/lib/grade';

const L = 'ABCDEFGHIJ';

export default function QuestionView({ q, r, set, reveal, num, negativeMtf }: {
  q: Question; r: Response; set: (r: Response) => void; reveal: boolean; num?: string; negativeMtf?: boolean;
}) {
  const g = reveal ? grade(q, r, { negativeMtf }) : null;
  return (
    <div>
      <div className="q-meta">
        {num && <span className="pill y">{num}</span>}
        <span className="pill">{TYPE_LABEL[q.type]}</span>
        <span className="pill dash">{BLOOM[q.bloom] || 'Remember'}</span>
        <span className="pill dash">{q.marks} {q.marks === 1 ? 'mark' : 'marks'}</span>
      </div>
      <p className="q-stem">{q.stem}</p>

      {q.type === 'mcq' && r.kind === 'choice' && (q.options || []).map((o, i) => {
        const right = reveal && i === q.answer, wrong = reveal && r.value === i && i !== q.answer;
        return (
          <button key={i} type="button" disabled={reveal} aria-pressed={r.value === i}
            className={`opt ${r.value === i ? 'sel' : ''} ${right ? 'right' : ''} ${wrong ? 'wrong' : ''}`}
            onClick={() => set({ kind: 'choice', value: i })}>
            <span className="key">{L[i]}</span><span>{o}</span>
            {right && <span className="mark">✓</span>}{wrong && <span className="mark">✗</span>}
          </button>
        );
      })}

      {q.type === 'tf' && r.kind === 'bool' && [true, false].map((v) => {
        const right = reveal && v === q.answer, wrong = reveal && r.value === v && v !== q.answer;
        return (
          <button key={String(v)} type="button" disabled={reveal} aria-pressed={r.value === v}
            className={`opt ${r.value === v ? 'sel' : ''} ${right ? 'right' : ''} ${wrong ? 'wrong' : ''}`}
            onClick={() => set({ kind: 'bool', value: v })}>
            <span className="key">{v ? 'T' : 'F'}</span><span>{v ? 'True' : 'False'}</span>
            {right && <span className="mark">✓</span>}{wrong && <span className="mark">✗</span>}
          </button>
        );
      })}

      {q.type === 'sata' && r.kind === 'multi' && (q.options || []).map((o, i) => {
        const on = r.value.includes(i);
        const isAns = (q.answers as number[]).includes(i);
        const right = reveal && isAns, wrong = reveal && on && !isAns;
        return (
          <button key={i} type="button" role="checkbox" aria-checked={on} disabled={reveal}
            className={`opt ${on ? 'sel' : ''} ${right ? 'right' : ''} ${wrong ? 'wrong' : ''}`}
            onClick={() => set({ kind: 'multi', value: on ? r.value.filter((x) => x !== i) : [...r.value, i].sort() })}>
            <span className="key" style={{ borderRadius: 6 }}>{on ? '✓' : ''}</span><span>{o}</span>
            {reveal && isAns && !on && <span className="mark">missed</span>}
            {right && on && <span className="mark">✓</span>}{wrong && <span className="mark">✗</span>}
          </button>
        );
      })}

      {q.type === 'mtf' && r.kind === 'mtf' && (
        <div className="card flat" style={{ padding: '4px 14px' }}>
          {(q.statements || []).map((s, i) => (
            <div className="tfrow" key={i}>
              <span><b>{L[i]}.</b> {s.text}</span>
              <span className="tfbtns" role="group" aria-label={`Statement ${L[i]}`}>
                {[true, false].map((v) => {
                  const right = reveal && v === s.answer;
                  return (
                    <button key={String(v)} type="button" disabled={reveal} aria-pressed={r.value[i] === v}
                      className={`${r.value[i] === v ? 'sel' : ''} ${right ? 'right' : ''}`}
                      onClick={() => { const nv = r.value.slice(); nv[i] = nv[i] === v ? null : v; set({ kind: 'mtf', value: nv }); }}>
                      {v ? 'T' : 'F'}
                    </button>
                  );
                })}
              </span>
              {reveal && (
                <span className="why">
                  {r.value[i] === null ? '– not answered. ' : r.value[i] === s.answer ? '✓ ' : '✗ '}
                  <b>{s.answer ? 'True' : 'False'}</b>{s.why ? `: ${s.why}` : ''}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {q.type === 'gap' && r.kind === 'gap' && (q.answers as string[][]).map((acc, i) => (
        <div key={i}>
          <div className="gap-in">
            <span>{i + 1}.</span>
            <input type="text" inputMode="text" autoComplete="off" autoCapitalize="off" spellCheck={false}
              aria-label={`Blank ${i + 1}`} value={r.value[i] || ''} disabled={reveal}
              onChange={(e) => { const nv = r.value.slice(); nv[i] = e.target.value; set({ kind: 'gap', value: nv }); }} />
            {reveal && <b aria-hidden>{gapBlankCorrect(q, i, r.value[i] || '') ? '✓' : '✗'}</b>}
          </div>
          {reveal && !gapBlankCorrect(q, i, r.value[i] || '') && (
            <p className="muted" style={{ margin: '-4px 0 10px 36px' }}>Accepted: {acc.join(' / ')}</p>
          )}
        </div>
      ))}

      {reveal && g && (
        <div className="feedback" role="status">
          <span className="verdict">{g.correct ? 'Correct ✓' : g.partial ? 'Partly right' : 'Not quite'}</span>
          <span className="muted">{g.score} / {g.max} {g.max === 1 ? 'mark' : 'marks'}</span>
          {q.explanation && <p style={{ margin: '6px 0 0' }}>{q.explanation}</p>}
        </div>
      )}
    </div>
  );
}
