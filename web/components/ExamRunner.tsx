'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Question, Response } from '@/lib/types';
import { emptyResponse, grade, isAnswered } from '@/lib/grade';
import { recordAttempt, tallies } from '@/lib/progress';
import { fmtTime } from '@/lib/base';
import QuestionView from './QuestionView';
import Results, { type Item } from './Results';

/** Exam mode: countdown, navigator, flag for review, review page, auto-submit at zero. Answers at the end. */
export default function ExamRunner({ questions, timeS, label, kind = 'mock', href, negativeMtf, onRetry }: {
  questions: Question[]; timeS: number; label: string; kind?: 'mock' | 'sample'; href?: string;
  negativeMtf?: boolean; onRetry?: () => void;
}) {
  const [i, setI] = useState(0);
  const [resp, setResp] = useState<Response[]>(() => questions.map(emptyResponse));
  const [flags, setFlags] = useState<boolean[]>(() => questions.map(() => false));
  const [stage, setStage] = useState<'exam' | 'review' | 'done'>('exam');
  const [showNav, setShowNav] = useState(false);
  const start = useRef(Date.now());
  const root = useRef<HTMLDivElement>(null);
  const toTop = () => setTimeout(() => root.current?.scrollIntoView({ block: 'start' }), 0);
  useEffect(() => { toTop(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const end = useRef(Date.now() + timeS * 1000);
  const [left, setLeft] = useState(timeS);
  const [used, setUsed] = useState(0);

  const items: Item[] = useMemo(() => questions.map((q, k) => ({
    q, r: resp[k], g: grade(q, resp[k], { negativeMtf }), answered: isAnswered(q, resp[k]),
  })), [questions, resp, negativeMtf]);

  const submit = useCallback(() => {
    if (stage === 'done') return;
    const dur = Math.min(timeS, (Date.now() - start.current) / 1000);
    const { byTopic, byBloom } = tallies(items);
    recordAttempt({
      kind, label, href, score: items.reduce((a, x) => a + x.g.score, 0), max: items.reduce((a, x) => a + x.g.max, 0),
      n: items.length, durationS: dur, byTopic, byBloom,
    });
    setUsed(dur);
    setStage('done');
    toTop();
  }, [items, kind, label, href, stage, timeS]);

  useEffect(() => {
    if (stage === 'done') return;
    const t = setInterval(() => {
      const l = Math.round((end.current - Date.now()) / 1000);
      setLeft(l);
      if (l <= 0) submit();
    }, 500);
    return () => clearInterval(t);
  }, [stage, submit]);

  // warn before closing the tab mid-exam
  useEffect(() => {
    if (stage === 'done') return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [stage]);

  if (stage === 'done') return <div ref={root} className="runner"><Results items={items} durationS={used} title={label} onRetry={onRetry} negativeMtf={negativeMtf} /></div>;

  const answeredN = items.filter((x) => x.answered).length;
  const header = (
    <div className="examhead spread">
      <span className={`clock ${left <= 60 ? 'low' : ''}`} role="timer" aria-label="Time left">{fmtTime(left)}</span>
      <span className="muted">{answeredN}/{questions.length} answered</span>
      <button className="btn small" onClick={() => setShowNav((s) => !s)} aria-expanded={showNav}>Questions ▾</button>
    </div>
  );
  const navGrid = (
    <div className="navgrid" style={{ margin: '0 0 16px' }}>
      {questions.map((q, k) => (
        <button key={q.id} className={`${items[k].answered ? 'done' : ''} ${k === i && stage === 'exam' ? 'cur' : ''} ${flags[k] ? 'flag' : ''}`}
          aria-label={`Question ${k + 1}${items[k].answered ? ', answered' : ''}${flags[k] ? ', flagged' : ''}`}
          onClick={() => { setI(k); setStage('exam'); setShowNav(false); }}>{k + 1}</button>
      ))}
    </div>
  );

  if (stage === 'review') {
    const unanswered = items.map((x, k) => (!x.answered ? k + 1 : 0)).filter(Boolean);
    const flagged = flags.map((f, k) => (f ? k + 1 : 0)).filter(Boolean);
    return (
      <div ref={root} className="runner">
        {header}
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Review before you submit</h2>
          <p>{answeredN} of {questions.length} answered.
            {unanswered.length ? ` Not answered: ${unanswered.join(', ')}.` : ' Everything answered.'}
            {flagged.length ? ` Flagged: ${flagged.join(', ')}.` : ''}</p>
          <p className="muted">Tap a number to go back to it.</p>
          {navGrid}
          <div className="row">
            <button className="btn primary" onClick={submit}>Submit and see my score</button>
            <button className="btn ghost" onClick={() => setStage('exam')}>Back to the exam</button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[i];
  const set = (r: Response) => setResp((a) => { const b = a.slice(); b[i] = r; return b; });
  return (
    <div ref={root} className="runner">
      {header}
      {showNav && navGrid}
      <div className="card">
        <QuestionView q={q} r={resp[i]} set={set} reveal={false} num={`Q${i + 1}/${questions.length}`} />
      </div>
      <div className="spread">
        <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>← Back</button>
        <button className="btn ghost small" aria-pressed={flags[i]} onClick={() => setFlags((f) => { const b = f.slice(); b[i] = !b[i]; return b; })}>
          {flags[i] ? '⚑ Flagged' : '⚐ Flag'}
        </button>
        {i < questions.length - 1
          ? <button className="btn primary" onClick={() => { setI(i + 1); toTop(); }}>Next →</button>
          : <button className="btn primary" onClick={() => setStage('review')}>Review & submit</button>}
      </div>
      {i < questions.length - 1 && (
        <p style={{ textAlign: 'center', marginTop: 18 }}><button className="btn ghost small" onClick={() => setStage('review')}>Finish early: review & submit</button></p>
      )}
    </div>
  );
}
