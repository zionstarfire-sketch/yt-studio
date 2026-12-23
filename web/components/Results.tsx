'use client';
import { useEffect, useState } from 'react';
import type { Question, Response } from '@/lib/types';
import { BLOOM } from '@/lib/types';
import type { Grade } from '@/lib/grade';
import { tallies, type Tally } from '@/lib/progress';
import { getJSON, fmtTime } from '@/lib/base';
import QuestionView from './QuestionView';
import ShareScore from './ShareScore';
import InvitePanel from './InvitePanel';
import { creditInviter } from '@/lib/promo';

export interface Item { q: Question; r: Response; g: Grade; answered: boolean }

const pct = (t: Tally) => (t.m ? Math.round((t.s / t.m) * 100) : 0);

function Bars({ rows }: { rows: { id: string; label: string; t: Tally }[] }) {
  return (
    <div className="bars">
      {rows.map(({ id, label, t }) => (
        <div className="bar" key={id}>
          <span>{label}</span>
          <span className="progressbar" aria-hidden><i style={{ width: `${pct(t)}%` }} /></span>
          <b style={{ textAlign: 'right' }}>{pct(t)}%</b>
        </div>
      ))}
    </div>
  );
}

export default function Results({ items, durationS, title, onRetry, negativeMtf }: {
  items: Item[]; durationS: number; title: string; onRetry?: () => void; negativeMtf?: boolean;
}) {
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => { getJSON<Record<string, string>>('data/topic-names.json').then(setNames).catch(() => {}); }, []);
  useEffect(() => { creditInviter('quiz'); }, []); // a finished quiz counts for the classmate who invited this device
  const score = items.reduce((a, x) => a + x.g.score, 0);
  const max = items.reduce((a, x) => a + x.g.max, 0);
  const p = max ? Math.round((score / max) * 100) : 0;
  const { byTopic, byBloom } = tallies(items);
  const topicRows = Object.entries(byTopic).map(([k, t]) => ({ id: k, label: names[k] || `Topic ${k.split('/').pop()}`, t }))
    .sort((a, b) => pct(a.t) - pct(b.t));
  const bloomRows = Object.entries(byBloom).sort(([a], [b]) => +a - +b).map(([k, t]) => ({ id: k, label: BLOOM[+k] || k, t }));
  const weakest = topicRows[0];
  const right = items.filter((x) => x.g.correct).length;
  const skipped = items.filter((x) => !x.answered).length;

  return (
    <div>
      <div className="card" style={{ textAlign: 'center' }}>
        <p className="head" style={{ fontSize: '1.3rem', margin: 0 }}>{title}</p>
        <div className="bigscore"><span className="hl">{p}%</span></div>
        <p className="muted" style={{ margin: '6px 0 0' }}>
          {Math.round(score * 10) / 10} of {max} marks · {right}/{items.length} fully right
          {skipped ? ` · ${skipped} skipped` : ''} · {fmtTime(durationS)}{negativeMtf ? ' · negative marking on' : ''}
        </p>
      </div>
      <ShareScore topic={title} pct={p} detail={`${right}/${items.length} fully right · ${fmtTime(durationS)}`} />
      <InvitePanel compact />
      {weakest && topicRows.length > 1 && pct(weakest.t) < 80 && (
        <div className="sticky"><span className="head">Fix this first</span>{weakest.label}: {pct(weakest.t)}%. Rewatch that part of the lesson, then try its topic quiz.</div>
      )}
      <div className="grid two">
        <div className="card flat"><h3>By topic</h3><Bars rows={topicRows} /></div>
        <div className="card flat">
          <h3>By skill (Bloom level)</h3><Bars rows={bloomRows} />
          <p className="muted" style={{ marginTop: 8 }}>Remember = recall facts · Understand = explain · Apply = use it on a new case · Analyse/Evaluate = reason through it.</p>
        </div>
      </div>
      {onRetry && <p><button className="btn primary" onClick={onRetry}>Try another set</button></p>}
      <h2>Review every answer</h2>
      {items.map((x, i) => (
        <details key={x.q.id} className="card flat" open={!x.g.correct && items.length <= 12}>
          <summary style={{ cursor: 'pointer', fontWeight: 600, minHeight: 32 }}>
            {x.g.correct ? '✓' : x.answered ? '✗' : '–'} Q{i + 1}. {x.q.stem.length > 90 ? x.q.stem.slice(0, 88) + '…' : x.q.stem}
          </summary>
          <div style={{ marginTop: 12 }}>
            <QuestionView q={x.q} r={x.r} set={() => {}} reveal negativeMtf={negativeMtf} />
          </div>
        </details>
      ))}
    </div>
  );
}
