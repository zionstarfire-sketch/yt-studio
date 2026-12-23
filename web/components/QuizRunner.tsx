'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Question, Response } from '@/lib/types';
import { emptyResponse, grade, isAnswered } from '@/lib/grade';
import { recordAttempt, tallies } from '@/lib/progress';
import QuestionView from './QuestionView';
import Results, { type Item } from './Results';

/** Practice mode: one question at a time, check, see the explanation, next. */
export default function QuizRunner({ questions, label, href, onRetry }: {
  questions: Question[]; label: string; href?: string; onRetry?: () => void;
}) {
  const [i, setI] = useState(0);
  const [resp, setResp] = useState<Response[]>(() => questions.map(emptyResponse));
  const [shown, setShown] = useState<boolean[]>(() => questions.map(() => false));
  const [done, setDone] = useState(false);
  const [dur, setDur] = useState(0);
  const start = useRef(Date.now());
  const root = useRef<HTMLDivElement>(null);
  const toTop = () => setTimeout(() => root.current?.scrollIntoView({ block: 'start' }), 0);
  useEffect(() => { toTop(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const q = questions[i];

  const items: Item[] = useMemo(() => questions.map((q, k) => ({
    q, r: resp[k], g: grade(q, resp[k]), answered: isAnswered(q, resp[k]),
  })), [questions, resp]);

  function finish() {
    const dur = (Date.now() - start.current) / 1000;
    const { byTopic, byBloom } = tallies(items.filter((x) => x.answered));
    recordAttempt({
      kind: 'quiz', label, href, score: items.reduce((a, x) => a + x.g.score, 0),
      max: items.reduce((a, x) => a + x.g.max, 0), n: items.length, durationS: dur, byTopic, byBloom,
    });
    setDur(dur);
    setDone(true);
    toTop();
  }

  if (!questions.length) return <p className="muted">No questions here yet.</p>;
  if (done) return <div ref={root} className="runner"><Results items={items} durationS={dur} title={label} onRetry={onRetry} /></div>;

  const answered = isAnswered(q, resp[i]);
  const set = (r: Response) => setResp((a) => { const b = a.slice(); b[i] = r; return b; });
  return (
    <div ref={root} className="runner">
      <div className="spread" style={{ marginBottom: 10 }}>
        <span className="muted">Question {i + 1} of {questions.length}</span>
        <span className="progressbar" style={{ flex: 1, maxWidth: 260 }} aria-hidden><i style={{ width: `${((i + (shown[i] ? 1 : 0)) / questions.length) * 100}%` }} /></span>
      </div>
      <div className="card">
        <QuestionView q={q} r={resp[i]} set={set} reveal={shown[i]} />
      </div>
      <div className="row">
        {!shown[i] ? (
          <>
            <button className="btn primary" disabled={!answered} onClick={() => setShown((s) => { const b = s.slice(); b[i] = true; return b; })}>Check answer</button>
            <button className="btn ghost" onClick={() => { setShown((s) => { const b = s.slice(); b[i] = true; return b; }); }}>I don&apos;t know: show me</button>
          </>
        ) : i < questions.length - 1 ? (
          <button className="btn primary" onClick={() => { setI(i + 1); toTop(); }}>Next question →</button>
        ) : (
          <button className="btn primary" onClick={finish}>See my score</button>
        )}
      </div>
    </div>
  );
}
