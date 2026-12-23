'use client';
import { useEffect, useState } from 'react';
import type { Question } from '@/lib/types';
import { getJSON, fmtTime } from '@/lib/base';
import ExamRunner from './ExamRunner';

export default function SampleMock() {
  const [qs, setQs] = useState<Question[] | null>(null);
  const [err, setErr] = useState('');
  const [run, setRun] = useState(0);
  useEffect(() => { getJSON<{ questions: Question[] }>('data/sample.json').then((d) => setQs(d.questions)).catch((e) => setErr(String(e.message || e))); }, []);
  if (err) return <p className="muted">The sample mock couldn&apos;t load ({err}). Check your connection and reload.</p>;
  if (!qs) return <p className="muted">Loading the sample mock…</p>;
  if (!qs.length) return <p className="muted">The free sample mock opens as soon as the first questions are reviewed.</p>;
  const time = qs.reduce((a, q) => a + (q.time_s || 60), 0);
  if (run) return <ExamRunner key={run} questions={qs} timeS={time} label="Free sample mock" kind="sample" href="/#sample" onRetry={() => setRun(0)} />;
  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 10 }}>
        <span className="pill y">{qs.length} questions</span><span className="pill">{fmtTime(time)} timer</span>
        <span className="pill">5 formats</span><span className="pill">explanations at the end</span>
      </div>
      <p>Exam conditions: a countdown, a question list, flag anything you want to come back to. When you submit you get your score by topic and by skill, and every explanation.</p>
      <button className="btn primary block" onClick={() => { setRun(1); }}>Start the timed sample mock</button>
    </div>
  );
}
