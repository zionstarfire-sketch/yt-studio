'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { BankIndexEntry, Question } from '@/lib/types';
import { BLOOM } from '@/lib/types';
import { loadIndex, loadBanks, queryParam } from '@/lib/bank';
import { recordAttempt, tallies } from '@/lib/progress';
import { fmtTime, shuffle, BASE } from '@/lib/base';

export default function VivaDeck() {
  const [banks, setBanks] = useState<BankIndexEntry[] | null>(null);
  const [lesson, setLesson] = useState('all');
  const [cards, setCards] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [marks, setMarks] = useState<(boolean | null)[]>([]);
  const [t0, setT0] = useState(Date.now());
  const [now, setNow] = useState(Date.now());
  const [running, setRunning] = useState(false);
  const [saved, setSaved] = useState(0);
  const [err, setErr] = useState('');
  const stopAt = useRef<number | null>(null);

  useEffect(() => {
    loadIndex().then((ix) => {
      const b = ix.banks.filter((x) => !x.hidden && ((x.types.essay || 0) + (x.types.viva || 0)) > 0);
      setBanks(b);
      const l = queryParam('lesson');
      if (l && b.some((x) => x.video === l)) setLesson(l);
    }).catch((e) => setErr(String(e.message || e)));
  }, []);

  useEffect(() => {
    if (!banks) return;
    const chosen = lesson === 'all' ? banks : banks.filter((b) => b.video === lesson);
    loadBanks(chosen).then((qs) => {
      setCards(shuffle(qs.filter((q) => q.type === 'essay' || q.type === 'viva')));
      setI(0); reset();
    }).catch((e) => setErr(String(e.message || e)));
  }, [banks, lesson]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [running]);

  const q = cards?.[i];
  const points = useMemo(() => q?.marking_points || [], [q]);
  function reset() { setRevealed(false); setMarks([]); setRunning(false); stopAt.current = null; setT0(Date.now()); setNow(Date.now()); }

  if (err) return <p className="muted">Viva cards couldn&apos;t load ({err}).</p>;
  if (!banks || !cards) return <p className="muted">Loading…</p>;
  if (!banks.length || !cards.length) return <p className="muted">Viva cards appear here as soon as essay and viva questions are reviewed.</p>;

  const elapsed = ((stopAt.current ?? now) - t0) / 1000;
  const target = q!.type === 'viva' ? 90 : 120;
  const got = points.reduce((a, p, k) => a + (marks[k] ? p.marks : 0), 0);
  const max = points.reduce((a, p) => a + p.marks, 0) || q!.marks;
  const allMarked = points.length > 0 && marks.length === points.length && marks.every((m) => m !== null);

  function reveal() { stopAt.current = Date.now(); setRunning(false); setRevealed(true); setMarks(points.map(() => null)); }
  function next(save: boolean) {
    if (save && q) {
      const g = { score: got, max, correct: got >= max, partial: got > 0 && got < max };
      const { byTopic, byBloom } = tallies([{ q, g }]);
      recordAttempt({ kind: 'viva', label: `Viva: ${q.stem.slice(0, 60)}`, href: '/viva/', score: got, max, n: 1, durationS: elapsed, byTopic, byBloom });
      setSaved((s) => s + 1);
    }
    setI((k) => (k + 1) % cards!.length); reset(); window.scrollTo({ top: 0 });
  }

  return (
    <div>
      <div className="spread" style={{ marginBottom: 12 }}>
        <select aria-label="Lesson" value={lesson} onChange={(e) => setLesson(e.target.value)} style={{ maxWidth: 420 }}>
          <option value="all">All lessons ({banks.reduce((a, b) => a + (b.types.essay || 0) + (b.types.viva || 0), 0)} cards)</option>
          {banks.map((b) => <option key={b.video} value={b.video}>{b.title}</option>)}
        </select>
        <span className="muted">Card {i + 1} of {cards.length}{saved ? ` · ${saved} self-marked` : ''}</span>
      </div>
      <div className="card">
        <div className="q-meta">
          <span className="pill y">{q!.type === 'viva' ? 'Viva' : 'Essay'}</span>
          <span className="pill dash">{BLOOM[q!.bloom]}</span>
          <span className="pill dash">{max} marking points</span>
        </div>
        <p className="q-stem" style={{ fontSize: '1.25rem' }}>{q!.stem}</p>
        {!revealed ? (
          <>
            <p className="muted">Answer out loud, as if an examiner is sitting across the table. {q!.type === 'essay' ? 'For an essay, talk through your outline: intro, mechanism, clinical link, conclusion.' : 'Short and structured: definition, mechanism, one example.'}</p>
            <div className="row" style={{ margin: '12px 0' }}>
              <span className="clock" role="timer">{fmtTime(elapsed)}</span>
              {!running
                ? <button className="btn" onClick={() => { setT0(Date.now() - elapsed * 1000); stopAt.current = null; setRunning(true); }}>{elapsed > 0.5 ? 'Resume' : 'Start answering'}</button>
                : <button className="btn" onClick={() => { stopAt.current = Date.now(); setRunning(false); }}>Pause</button>}
              <span className="muted">aim for about {fmtTime(target)}</span>
            </div>
            <button className="btn primary block" onClick={reveal}>Done: show the marking points</button>
          </>
        ) : (
          <>
            <p className="muted">You spoke for {fmtTime(elapsed)}. Be honest: tick only what you actually said.</p>
            <ul className="clean viva-points">
              {points.map((p, k) => (
                <li key={k}>
                  <span>{p.point} <span className="muted">({p.marks})</span></span>
                  <span className="tfbtns">
                    <button className={marks[k] === true ? 'right' : ''} aria-pressed={marks[k] === true} aria-label="I said it"
                      onClick={() => setMarks((m) => { const b = m.slice(); b[k] = true; return b; })}>✓</button>
                    <button className={marks[k] === false ? 'sel' : ''} aria-pressed={marks[k] === false} aria-label="I missed it"
                      onClick={() => setMarks((m) => { const b = m.slice(); b[k] = false; return b; })}>✗</button>
                  </span>
                </li>
              ))}
            </ul>
            {allMarked && <div className="feedback"><span className="verdict">{got} / {max}</span>
              {got >= max * 0.8 ? 'Examiner-ready.' : got >= max * 0.5 ? 'Good base: say the missed points out loud twice.' : 'Rewatch the lesson part, then try this card again tomorrow.'}</div>}
            {q!.model_answer && (
              <details style={{ marginTop: 14 }}>
                <summary style={{ cursor: 'pointer', fontWeight: 600, minHeight: 32 }}>Model answer</summary>
                <p style={{ whiteSpace: 'pre-line', marginTop: 8 }}>{q!.model_answer}</p>
              </details>
            )}
            <div className="row" style={{ marginTop: 16 }}>
              <button className="btn primary" disabled={!allMarked} onClick={() => next(true)}>Save & next card</button>
              <button className="btn ghost" onClick={() => next(false)}>Skip</button>
            </div>
          </>
        )}
      </div>
      <div className="sticky" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <img src={`${BASE}/img/theo-tip.webp`} alt="" width={70} height={70} style={{ width: 70, height: 'auto' }} />
        <span><span className="head">Coming later: oral drill</span>The app will ask the question out loud, listen to your answer and mark it against these same points.</span>
      </div>
    </div>
  );
}
