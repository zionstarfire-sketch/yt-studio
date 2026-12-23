'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { load, streak, resetAll, exportJSON, today, type Store, type Tally } from '@/lib/progress';
import { getJSON, fmtTime } from '@/lib/base';
import { BLOOM } from '@/lib/types';

const pct = (s: number, m: number) => (m ? Math.round((s / m) * 100) : 0);

export default function ProgressView() {
  const [s, setS] = useState<Store | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => { setS(load()); getJSON<Record<string, string>>('data/topic-names.json').then(setNames).catch(() => {}); }, []);
  if (!s) return <p className="muted">Loading…</p>;

  const answered = s.attempts.reduce((a, x) => a + x.n, 0);
  const week = Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - k); return today(d); });
  const weekMin = week.reduce((a, d) => a + (s.studyMin[d] || 0), 0);
  const topics = Object.entries(s.topics).map(([k, t]) => ({ k, ...t, p: pct(t.s, t.m) })).sort((a, b) => a.p - b.p);
  const bloom: Record<string, Tally> = {};
  for (const a of s.attempts) for (const [b, t] of Object.entries(a.byBloom)) { bloom[b] ||= { s: 0, m: 0 }; bloom[b].s += t.s; bloom[b].m += t.m; }
  const days = Array.from({ length: 28 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - 27 + k); return today(d); });
  const daySet = new Set(s.days);

  if (!s.attempts.length && !Object.keys(s.studyMin).length) {
    return (
      <div className="card">
        <p className="head" style={{ fontSize: '1.4rem' }}>Nothing here yet</p>
        <p>Do a topic quiz, a mock or a viva card and your scores by topic and by skill appear here. Everything stays on this device.</p>
        <div className="row"><Link className="btn primary" href="/courses/">Pick a lesson</Link><Link className="btn" href="/mock/">Sit a mock</Link></div>
      </div>
    );
  }

  function download() {
    const blob = new Blob([exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `study-progress-${today()}.json`; a.click();
  }

  return (
    <div>
      <div className="grid three" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="card stat"><b>{streak(s)}</b>day streak</div>
        <div className="card stat"><b>{answered}</b>questions</div>
        <div className="card stat"><b>{weekMin}</b>min focus this week</div>
      </div>
      <div className="card flat">
        <h3>Last 4 weeks</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 4 }} aria-label="Days studied in the last 28 days">
          {days.map((d) => <span key={d} title={d} style={{ aspectRatio: '1', borderRadius: 4, border: '1.5px solid var(--ink)', background: daySet.has(d) ? 'var(--yellow)' : '#fff' }} />)}
        </div>
      </div>
      <h2>Topics: weakest first</h2>
      <div className="card flat bars">
        {topics.map((t) => (
          <div className="bar" key={t.k}>
            <span>{names[t.k] || t.k}<br /><small>{t.n} {t.n === 1 ? 'session' : 'sessions'} · last {new Date(t.last).toLocaleDateString()}</small></span>
            <span className="progressbar" aria-hidden><i style={{ width: `${t.p}%` }} /></span>
            <b style={{ textAlign: 'right' }}>{t.p}%</b>
          </div>
        ))}
      </div>
      <h2>By skill</h2>
      <div className="card flat bars">
        {Object.entries(bloom).sort(([a], [b]) => +a - +b).map(([b, t]) => (
          <div className="bar" key={b}><span>{BLOOM[+b]}</span><span className="progressbar" aria-hidden><i style={{ width: `${pct(t.s, t.m)}%` }} /></span><b style={{ textAlign: 'right' }}>{pct(t.s, t.m)}%</b></div>
        ))}
      </div>
      <h2>Recent</h2>
      <ul className="clean card flat">
        {s.attempts.slice(-12).reverse().map((a) => (
          <li key={a.id} className="spread" style={{ padding: '8px 0', borderBottom: '1.5px dashed var(--line)' }}>
            <span>{a.href ? <Link href={a.href}>{a.label}</Link> : a.label}<br /><small>{new Date(a.at).toLocaleString()} · {fmtTime(a.durationS)}</small></span>
            <b>{pct(a.score, a.max)}%</b>
          </li>
        ))}
      </ul>
      <p className="muted">Saved only in this browser on this device. Clearing browser data deletes it. Accounts with sync come in a later version.</p>
      <div className="row">
        <button className="btn small" onClick={download}>Download my data</button>
        <button className="btn small ghost" onClick={() => { if (confirm('Delete all progress on this device?')) { resetAll(); setS(load()); } }}>Reset progress</button>
      </div>
    </div>
  );
}
