'use client';
import { useEffect, useMemo, useState } from 'react';
import type { DataIndex, Question } from '@/lib/types';
import { isObjective } from '@/lib/types';
import { loadIndex, loadBanks, queryParam } from '@/lib/bank';
import { shuffle, fmtTime } from '@/lib/base';
import { loadPromo, BONUS_N } from '@/lib/promo';
import ExamRunner from './ExamRunner';
import QuizRunner from './QuizRunner';

type Run = { qs: Question[]; time: number; label: string; mode: 'exam' | 'practice'; neg: boolean };

/** Balanced pick: round-robin across lessons so one big bank doesn't crowd out the rest. */
function pick(byVideo: Question[][], n: number) {
  const pools = byVideo.map((p) => shuffle(p));
  const out: Question[] = [];
  while (out.length < n && pools.some((p) => p.length)) for (const p of pools) if (p.length && out.length < n) out.push(p.pop()!);
  return shuffle(out);
}

export default function MockSetup() {
  const [ix, setIx] = useState<DataIndex | null>(null);
  const [err, setErr] = useState('');
  const [scope, setScope] = useState<'sub' | 'lessons'>('sub');
  const [sub, setSub] = useState('');
  const [lessons, setLessons] = useState<string[]>([]);
  const [n, setN] = useState(20);
  const [mode, setMode] = useState<'exam' | 'practice'>('exam');
  const [neg, setNeg] = useState(false);
  const [pool, setPool] = useState<Question[][]>([]);
  const [run, setRun] = useState<Run | null>(null);
  const [key, setKey] = useState(0);
  const [bonus, setBonus] = useState(false);

  useEffect(() => {
    loadIndex().then((d) => {
      setIx(d);
      const banks = d.banks.filter((b) => !b.hidden);
      const l = queryParam('lesson');
      const s = queryParam('sub');
      if (l && banks.some((b) => b.video === l)) { setScope('lessons'); setLessons([l]); }
      const first = banks[0] ? `${banks[0].subject}/${banks[0].sub}` : '';
      setSub(s && d.subcourses[s] ? s : first);
      try { setBonus(!!loadPromo().unlocked); } catch { /* storage blocked */ }
    }).catch((e) => setErr(String(e.message || e)));
  }, []);

  const banks = useMemo(() => (ix ? ix.banks.filter((b) => !b.hidden) : []), [ix]);
  const chosen = useMemo(() => banks.filter((b) => (scope === 'sub' ? `${b.subject}/${b.sub}` === sub : lessons.includes(b.video))), [banks, scope, sub, lessons]);

  useEffect(() => {
    let live = true;
    Promise.all(chosen.map((b) => loadBanks([b]))).then((p) => { if (live) setPool(p.map((x) => x.filter(isObjective))); }).catch(() => {});
    return () => { live = false; };
  }, [chosen]);

  if (err) return <p className="muted">The question list couldn&apos;t load ({err}).</p>;
  if (!ix) return <p className="muted">Loading…</p>;
  if (!banks.length) return <p className="muted">Mock exams open as soon as the first question banks are reviewed.</p>;

  const total = pool.reduce((a, p) => a + p.length, 0);
  const count = Math.min(n, total);
  const avg = total ? pool.flat().reduce((a, q) => a + (q.time_s || 60), 0) / total : 60;
  const subs = Array.from(new Set(banks.map((b) => `${b.subject}/${b.sub}`)));

  /** Classmate bonus: a fresh mixed set from every published lesson (same checked questions, new mix). */
  async function startBonus() {
    const all = await Promise.all(banks.map((b) => loadBanks([b])));
    const qs = pick(all.map((x) => x.filter(isObjective)), BONUS_N);
    setRun({ qs, time: qs.reduce((a, q) => a + (q.time_s || 60), 0), label: 'Bonus mock: every lesson mixed', mode: 'exam', neg: false });
    setKey((k) => k + 1);
    window.scrollTo({ top: 0 });
  }

  function start() {
    const qs = pick(pool, count);
    const label = scope === 'sub' ? `Mock: ${ix!.subcourses[sub] || sub}` : `Mock: ${chosen.map((b) => b.title).join(' + ')}`;
    setRun({ qs, time: qs.reduce((a, q) => a + (q.time_s || 60), 0), label, mode, neg });
    setKey((k) => k + 1);
    window.scrollTo({ top: 0 });
  }

  if (run) {
    const again = () => setRun(null);
    return run.mode === 'exam'
      ? <ExamRunner key={key} questions={run.qs} timeS={run.time} label={run.label} negativeMtf={run.neg} href="/mock/" onRetry={again} />
      : <QuizRunner key={key} questions={run.qs} label={run.label} href="/mock/" onRetry={again} />;
  }

  return (
    <>
    {bonus && (
      <div className="card">
        <p className="head" style={{ fontSize: '1.4rem', marginBottom: 4 }}>Your bonus mock ✓</p>
        <p>Unlocked because a classmate joined through your link. {BONUS_N} questions mixed from every lesson, exam mode. A new mix every time.</p>
        <button className="btn primary" onClick={startBonus}>Start the bonus mock</button>
      </div>
    )}
    <div className="card">
      <p className="f" style={{ fontWeight: 700, margin: '0 0 6px' }}>1. What to cover</p>
      <div className="row" style={{ marginBottom: 10 }}>
        <button className={`btn small ${scope === 'sub' ? 'primary' : ''}`} onClick={() => setScope('sub')}>A whole sub-course</button>
        <button className={`btn small ${scope === 'lessons' ? 'primary' : ''}`} onClick={() => setScope('lessons')}>Pick lessons</button>
      </div>
      {scope === 'sub' ? (
        <select aria-label="Sub-course" value={sub} onChange={(e) => setSub(e.target.value)}>
          {subs.map((s) => <option key={s} value={s}>{ix.subcourses[s] || s}</option>)}
        </select>
      ) : (
        <div>
          {banks.map((b) => (
            <label key={b.video} className="check" style={{ margin: '6px 0' }}>
              <input type="checkbox" checked={lessons.includes(b.video)}
                onChange={(e) => setLessons((l) => (e.target.checked ? [...l, b.video] : l.filter((x) => x !== b.video)))} />
              <span>{b.title} <span className="muted">({b.published} q)</span></span>
            </label>
          ))}
        </div>
      )}

      <p className="f" style={{ fontWeight: 700, margin: '18px 0 6px' }}>2. How many questions</p>
      <div className="row">
        {[10, 20, 40, 60].map((k) => <button key={k} className={`btn small ${n === k ? 'primary' : ''}`} onClick={() => setN(k)}>{k}</button>)}
      </div>

      <p className="f" style={{ fontWeight: 700, margin: '18px 0 6px' }}>3. Mode</p>
      <div className="row">
        <button className={`btn small ${mode === 'exam' ? 'primary' : ''}`} onClick={() => setMode('exam')}>Exam: answers at the end</button>
        <button className={`btn small ${mode === 'practice' ? 'primary' : ''}`} onClick={() => setMode('practice')}>Practice: answer after each</button>
      </div>
      {mode === 'exam' && (
        <label className="check"><input type="checkbox" checked={neg} onChange={(e) => setNeg(e.target.checked)} />
          <span>Negative marking for multiple true/false (a wrong statement costs a mark, like many medical schools)</span></label>
      )}

      <div className="sticky" style={{ margin: '18px 2px' }}>
        <span className="head">{count ? `${count} questions · about ${fmtTime(count * avg)}` : 'Choose at least one lesson'}</span>
        Time comes from each question&apos;s exam timing{total < n && total ? ` (only ${total} available here)` : ''}.
      </div>
      <button className="btn primary block" disabled={!count} onClick={start}>Start the mock</button>
    </div>
    </>
  );
}
