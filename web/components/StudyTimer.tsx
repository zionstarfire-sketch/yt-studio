'use client';
import { useEffect, useRef, useState } from 'react';
import { recordStudy } from '@/lib/progress';
import { fmtTime } from '@/lib/base';

type Phase = 'setup' | 'focus' | 'break' | 'between';

function chime() {
  try {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new C();
    [660, 880, 990].forEach((f, k) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, ctx.currentTime + k * 0.22);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + k * 0.22 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + k * 0.22 + 0.5);
      o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + k * 0.22); o.stop(ctx.currentTime + k * 0.22 + 0.55);
    });
  } catch { /* no audio */ }
  try { navigator.vibrate?.([200, 100, 200]); } catch { /* ignore */ }
}

export default function StudyTimer() {
  const [focusMin, setFocusMin] = useState(25);
  const [breakMin, setBreakMin] = useState(5);
  const [task, setTask] = useState('');
  const [phase, setPhase] = useState<Phase>('setup');
  const [left, setLeft] = useState(0);
  const [paused, setPaused] = useState(false);
  const [blocks, setBlocks] = useState(0);
  const end = useRef(0);
  const pausedLeft = useRef(0);
  const credited = useRef(0); // focus seconds already saved for this block

  useEffect(() => {
    document.body.classList.toggle('focus-mode', phase === 'focus' || phase === 'break');
    return () => document.body.classList.remove('focus-mode');
  }, [phase]);

  useEffect(() => {
    if ((phase !== 'focus' && phase !== 'break') || paused) return;
    const t = setInterval(() => {
      const l = Math.ceil((end.current - Date.now()) / 1000);
      setLeft(Math.max(0, l));
      document.title = `${fmtTime(Math.max(0, l))} · ${phase === 'focus' ? 'Focus' : 'Break'}`;
      if (l <= 0) {
        chime();
        if (phase === 'focus') {
          recordStudy(Math.round((focusMin * 60 - credited.current) / 60)); credited.current = 0;
          setBlocks((b) => b + 1);
          go('break', breakMin);
        } else { setPhase('between'); document.title = 'Break over'; }
      }
    }, 300);
    return () => clearInterval(t);
  }, [phase, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  function go(p: Phase, minutes: number) {
    end.current = Date.now() + minutes * 60 * 1000; setLeft(minutes * 60); setPaused(false); setPhase(p);
  }
  function stop() {
    if (phase === 'focus') { const done = focusMin * 60 - left - credited.current; recordStudy(Math.floor(done / 60)); }
    credited.current = 0; setPhase('setup'); setPaused(false); document.title = 'Study timer';
  }
  function togglePause() {
    if (!paused) { pausedLeft.current = left; setPaused(true); }
    else { end.current = Date.now() + pausedLeft.current * 1000; setPaused(false); }
  }

  if (phase === 'focus' || phase === 'break') {
    const total = (phase === 'focus' ? focusMin : breakMin) * 60;
    const frac = 1 - left / total;
    return (
      <div className="focus" role="dialog" aria-label={phase === 'focus' ? 'Focus session' : 'Break'}>
        <p className="label">{phase === 'focus' ? (task || 'Focus') : 'Break: stand up, drink water, look far away'}</p>
        <svg className="ring" viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r="44" fill="none" stroke="#e6dfd0" strokeWidth="6" />
          <circle cx="50" cy="50" r="44" fill="none" stroke={phase === 'focus' ? '#FFD45C' : '#2A2A2A'} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={`${frac * 276.5} 276.5`} transform="rotate(-90 50 50)" />
        </svg>
        <div className="clockbig" role="timer" style={{ marginTop: '-0.2em' }}>{fmtTime(left)}</div>
        <p className="muted">{phase === 'focus' ? `Block ${blocks + 1} · phone face down, one tab` : `Next focus block: ${focusMin} min`}</p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button className="btn" onClick={togglePause}>{paused ? 'Resume' : 'Pause'}</button>
          <button className="btn ghost" onClick={stop}>{phase === 'focus' ? 'Stop' : 'End session'}</button>
          {phase === 'break' && <button className="btn primary" onClick={() => go('focus', focusMin)}>Skip break</button>}
        </div>
      </div>
    );
  }

  return (
    <div>
      {phase === 'between' && (
        <div className="sticky" role="status"><span className="head">Break&apos;s over</span>{blocks} focus {blocks === 1 ? 'block' : 'blocks'} done today. Ready for another?
          <div className="row" style={{ marginTop: 10 }}><button className="btn primary" onClick={() => go('focus', focusMin)}>Start the next block</button></div>
        </div>
      )}
      <div className="card">
        <label className="f" htmlFor="task">What are you studying? (optional)</label>
        <input id="task" type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="e.g. Membrane potentials + quiz" />
        <p className="f" style={{ fontWeight: 600, margin: '16px 0 6px' }}>Focus</p>
        <div className="row">
          {[25, 45, 50, 90].map((m) => <button key={m} className={`btn small ${focusMin === m ? 'primary' : ''}`} onClick={() => setFocusMin(m)}>{m} min</button>)}
          <input type="number" min={1} max={240} aria-label="Custom focus minutes" value={focusMin} onChange={(e) => setFocusMin(Math.max(1, Math.min(240, +e.target.value || 1)))} style={{ width: 90 }} />
        </div>
        <p className="f" style={{ fontWeight: 600, margin: '16px 0 6px' }}>Break</p>
        <div className="row" style={{ marginBottom: 18 }}>
          {[5, 10, 15].map((m) => <button key={m} className={`btn small ${breakMin === m ? 'primary' : ''}`} onClick={() => setBreakMin(m)}>{m} min</button>)}
        </div>
        <button className="btn primary block" onClick={() => { credited.current = 0; go('focus', focusMin); }}>Start focusing</button>
      </div>
      <p className="muted">A chime and a vibration tell you when to break. Focus minutes count towards your streak on the progress page. Keep this tab open: browsers slow down timers in hidden tabs, but the clock catches up when you come back.</p>
    </div>
  );
}
