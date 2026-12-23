'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Question } from '@/lib/types';
import { isObjective } from '@/lib/types';
import { loadIndex, loadBank } from '@/lib/bank';
import { shuffle } from '@/lib/base';
import QuizRunner from './QuizRunner';

export default function LessonQuiz({ folder, topics, title }: { folder: string; topics: { n: number; title: string }[]; title?: string }) {
  const [all, setAll] = useState<Question[] | null>(null);
  const [err, setErr] = useState('');
  const [topic, setTopic] = useState<number | 0>(0);
  const [n, setN] = useState(10);
  const [run, setRun] = useState<Question[] | null>(null);
  const [key, setKey] = useState(0);

  useEffect(() => {
    loadIndex().then((ix) => {
      const e = ix.banks.find((b) => b.video === folder);
      if (!e) { setAll([]); return; }
      return loadBank(e).then(setAll);
    }).catch((e) => setErr(String(e.message || e)));
  }, [folder]);

  if (err) return <p className="muted">Questions couldn&apos;t load ({err}).</p>;
  if (!all) return <p className="muted">Loading questions…</p>;
  const obj = all.filter(isObjective);
  const viva = all.length - obj.length;
  if (!obj.length) return <p className="muted">This lesson&apos;s quiz is being checked and will appear here soon.</p>;

  const pool = topic ? obj.filter((q) => q.topic.includes(topic)) : obj;
  const label = `Quiz: ${topic ? topics.find((t) => t.n === topic)?.title : title || 'whole lesson'}`;
  const start = () => { setRun(shuffle(pool).slice(0, n)); setKey((k) => k + 1); };

  if (run) return <QuizRunner key={key} questions={run} label={label} href={`/lesson/${folder}/`} onRetry={() => setRun(null)} />;
  return (
    <div className="card">
      <p style={{ marginBottom: 6 }}><b>{obj.length}</b> practice questions{viva ? <> · <Link href={`/viva/?lesson=${folder}`}>{viva} viva/essay cards</Link></> : ''}. Instant feedback with an explanation after each one.</p>
      {topics.length > 1 && (
        <>
          <p className="f" style={{ fontWeight: 600, margin: '12px 0 6px' }}>Which topic?</p>
          <div className="row">
            <button className={`btn small ${topic === 0 ? 'primary' : ''}`} onClick={() => setTopic(0)}>All topics</button>
            {topics.filter((t) => obj.some((q) => q.topic.includes(t.n))).map((t) => (
              <button key={t.n} className={`btn small ${topic === t.n ? 'primary' : ''}`} onClick={() => setTopic(t.n)}>{t.n}. {t.title}</button>
            ))}
          </div>
        </>
      )}
      <p className="f" style={{ fontWeight: 600, margin: '14px 0 6px' }}>How many?</p>
      <div className="row" style={{ marginBottom: 16 }}>
        {[5, 10, 20].map((k) => <button key={k} className={`btn small ${n === k ? 'primary' : ''}`} onClick={() => setN(k)}>{k}</button>)}
      </div>
      <button className="btn primary block" onClick={start}>Start: {Math.min(n, pool.length)} questions</button>
    </div>
  );
}
