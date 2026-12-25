'use client';
// Owner-only teleprompter for recording the main videos line by line (/record). Everything stays on the
// phone (IndexedDB) until the owner exports a zip of voNN-LL.<ext> files + manifest.json for
// videos/<folder>/voice/raw/lines/. See web/README.md and guides/voiceover.md.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getJSON } from '@/lib/base';
import {
  type FlatLine, type RecIndexItem, type RecVideo, type Ref, type Take,
  allTakeIds, badTake, buildZip, deleteTakes, extFor, fileName, flatten, getTakes, parseRedo, pickMime, putTake, takeId,
} from '@/lib/record';

type Screen = 'pick' | 'video' | 'redo' | 'check' | 'rec' | 'export';
type Mode = 'full' | 'redo';
type RecState = 'idle' | 'starting' | 'recording' | 'review';
type CheckResult = { noise: number; speech: number | null; peak: number; verdicts: { kind: 'ok' | 'warn' | 'bad'; text: string }[] };

const SILENCE_STOP_MS = 1200; // auto-stop after this much quiet following speech
const MIN_SPEECH_MS = 200;
const MAX_TAKE_MS = 90_000;
const CHECK_SENTENCE = 'This is my normal voice, and I am ready to record.';
const db = (x: number) => 20 * Math.log10(Math.max(x, 1e-6));
const pct = (a: number[], p: number) => { if (!a.length) return -100; const b = a.slice().sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(p * b.length))]; };
const fmtDb = (x: number) => `${Math.round(x)} dB`;
const ls = {
  get<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } },
  set(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* full or private mode */ } },
};

/** The microphone, opened once per visit: raw voice (no echo cancelling, noise suppression or auto gain). */
class Mic {
  stream: MediaStream | null = null;
  ctx: AudioContext | null = null;
  an: AnalyserNode | null = null;
  buf = new Float32Array(2048);
  async open() {
    if (this.stream && this.stream.getAudioTracks().some((t) => t.readyState === 'live')) { await this.ctx?.resume(); return; }
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 },
    });
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AC();
    await this.ctx.resume();
    this.an = this.ctx.createAnalyser();
    this.an.fftSize = 2048;
    this.ctx.createMediaStreamSource(this.stream).connect(this.an);
  }
  level() {
    if (!this.an) return { rms: 0, peak: 0 };
    this.an.getFloatTimeDomainData(this.buf);
    let s = 0, p = 0;
    for (const x of this.buf) { s += x * x; const a = Math.abs(x); if (a > p) p = a; }
    return { rms: Math.sqrt(s / this.buf.length), peak: p };
  }
  close() { this.stream?.getTracks().forEach((t) => t.stop()); this.ctx?.close().catch(() => {}); this.stream = null; this.ctx = null; this.an = null; }
}

function LineText({ line, big }: { line: FlatLine; big?: boolean }) {
  const parts: React.ReactNode[] = [];
  let at = 0;
  line.hints.forEach((h, k) => {
    if (h.i > at) parts.push(line.say.slice(at, h.i));
    parts.push(<span key={k} className="tp-hard">{line.say.slice(h.i, h.i + h.n)}</span>);
    at = h.i + h.n;
  });
  parts.push(line.say.slice(at));
  const uniq = [...new Map(line.hints.map((h) => [h.w.toLowerCase(), h])).values()];
  return (
    <>
      <p className={big ? 'tp-line' : 'tp-next'}>{line.who && <small className="tp-who">{line.who}: </small>}{parts}</p>
      {big && uniq.length > 0 && (
        <ul className="tp-hints" aria-label="How to say">
          {uniq.map((h) => <li key={h.w}><b>{h.w}</b> → {h.say}</li>)}
        </ul>
      )}
    </>
  );
}

// Skips copies an older service worker kept on the phone (sw.js itself now fetches record data fresh).
const FRESH = '?v=2';
const shortTitle = (v: { title: string; num?: number | null }) => v.title.split(' · ').slice(0, v.num ? 2 : 1).join(' · ');

export default function Teleprompter() {
  const [screen, setScreen] = useState<Screen>('pick');
  const [index, setIndex] = useState<RecIndexItem[] | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [video, setVideo] = useState<RecVideo | null>(null);
  const [takes, setTakes] = useState<Record<string, Take>>({});
  const [mode, setMode] = useState<Mode>('full');
  const [redo, setRedo] = useState<{ refs: Ref[]; created: number } | null>(null);
  const [only, setOnly] = useState<Set<string> | null>(null); // full mode: just the lines without a take
  const [pos, setPos] = useState(0);
  const [err, setErr] = useState('');
  const [checked, setChecked] = useState(false);
  const [noise, setNoise] = useState(-60);
  const mic = useRef(new Mic());
  const support = useMemo(() => {
    if (typeof window === 'undefined') return 'ok';
    if (!window.isSecureContext) return 'https';
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return 'nomic';
    return 'ok';
  }, []);

  useEffect(() => {
    getJSON<RecIndexItem[]>(`data/record/index.json${FRESH}`).then(setIndex).catch((e) => setErr(String(e.message || e)));
    allTakeIds().then((ids) => {
      const c: Record<string, number> = {};
      for (const id of ids) { const f = String(id).split('/')[0]; c[f] = (c[f] || 0) + 1; }
      setCounts(c);
    }).catch(() => {});
    navigator.storage?.persist?.().catch(() => {});
    const m = mic.current;
    return () => m.close();
  }, []);

  const flat = useMemo(() => (video ? flatten(video) : []), [video]);
  const list: FlatLine[] = useMemo(() => {
    if (mode === 'full' || !redo) return only ? flat.filter((l) => only.has(`${l.section}/${l.n}`)) : flat;
    const want = new Set(redo.refs.map((r) => `${r.section}/${r.line}`));
    return flat.filter((l) => want.has(`${l.section}/${l.n}`));
  }, [flat, mode, redo, only]);
  const isDone = useCallback((l: FlatLine) => {
    const t = video && takes[takeId(video.folder, l.section, l.n)];
    return !!t && (mode === 'full' || !redo || t.ts >= redo.created);
  }, [takes, video, mode, redo]);

  const redoLines = useMemo(() => {
    const want = new Set((redo?.refs || []).map((r) => `${r.section}/${r.line}`));
    return flat.filter((l) => want.has(`${l.section}/${l.n}`));
  }, [flat, redo]);
  const redoDone = (l: FlatLine) => { const t = video && takes[takeId(video.folder, l.section, l.n)]; return !!t && !!redo && t.ts >= redo.created; };
  const redoLeft = redoLines.filter((l) => !redoDone(l)).length;
  const why = (l: { section: string; n: number }) => video?.redo?.lines.find((r) => r.section === l.section && r.line === l.n);

  async function openVideo(folder: string) {
    setErr('');
    try {
      const v = await getJSON<RecVideo>(`data/record/${folder}.json${FRESH}`);
      const ts = await getTakes(folder);
      setTakes(Object.fromEntries(ts.map((t) => [t.id, t])));
      setVideo(v);
      // Claude's list (from the repo) wins over an older list pasted on this phone
      const mine = ls.get<{ refs: Ref[]; created: number } | null>(`rec:redo:${folder}`, null);
      const ask = v.redo ? { refs: v.redo.lines.map((l) => ({ section: l.section, line: l.line })), created: v.redo.since } : null;
      setRedo(ask && (!mine || mine.created < ask.created) ? ask : mine);
      setScreen('video');
    } catch (e) { setErr(String((e as Error).message || e)); }
  }
  function begin(m: Mode, all = false) {
    if (!video) return;
    setMode(m);
    if (m === 'full') {
      // only the lines still to record, unless the owner asks for all of them
      const left = flat.filter((x) => !takes[takeId(video.folder, x.section, x.n)]);
      setOnly(!all && left.length ? new Set(left.map((x) => `${x.section}/${x.n}`)) : null);
      setPos(0);
    } else {
      const k = redoLines.findIndex((x) => !redoDone(x));
      setPos(Math.max(0, k));
    }
    setScreen(checked ? 'rec' : 'check');
  }

  const kept = video ? flat.filter((l) => takes[takeId(video.folder, l.section, l.n)]).length : 0;

  return (
    <div className="tp">
      <header className="tp-top">
        {screen !== 'pick'
          ? <button className="tp-back" onClick={() => setScreen(screen === 'video' || !video ? 'pick' : 'video')} aria-label="Back">←</button>
          : <span className="tp-back" aria-hidden />}
        <b>Teleprompter</b>
        <span className="tp-top-r">{video && screen !== 'pick' ? `${kept}/${flat.length}` : ''}</span>
      </header>
      <div className="tp-body">
        {support === 'https' && <p className="tp-warn bad">The microphone only works over HTTPS (the live site) or on localhost.</p>}
        {support === 'nomic' && <p className="tp-warn bad">This browser can&apos;t record audio. Use Chrome on Android or Safari on iPhone.</p>}
        {err && <p className="tp-warn bad">{err}</p>}

        {screen === 'pick' && (
          <section>
            <h1 className="tp-h">Which video?</h1>
            {!index && !err && <p className="muted">Loading…</p>}
            {index?.length === 0 && <p className="muted">No reading sheets yet (videos/&lt;folder&gt;/voice/RECORD.md).</p>}
            {index && index.some((v) => v.status === 'redo') && (
              <>
                <h2 className="tp-group">Record again</h2>
                <ul className="tp-videos">
                  {index.filter((v) => v.status === 'redo').map((v) => (
                    <li key={v.folder}>
                      <button className="tp-video redo" onClick={() => openVideo(v.folder)}>
                        <span className="tp-video-t">{shortTitle(v)}</span>
                        <small><b>{v.redo} lines</b> to record again. The rest is done.</small>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {index && index.some((v) => v.status === 'new') && <h2 className="tp-group">New to record</h2>}
            <ul className="tp-videos">
              {index?.filter((v) => v.status === 'new').map((v) => (
                <li key={v.folder}>
                  <button className="tp-video" onClick={() => openVideo(v.folder)}>
                    <span className="tp-video-t">{shortTitle(v)}</span>
                    <span className="tp-bar"><i style={{ width: `${Math.min(100, ((counts[v.folder] || 0) / v.lines) * 100)}%` }} /></span>
                    <small>{counts[v.folder] || 0}/{v.lines} lines kept · {v.sections} sections</small>
                  </button>
                </li>
              ))}
            </ul>
            {index && index.some((v) => v.status === 'done') && (
              <details className="tp-card">
                <summary>Finished ({index.filter((v) => v.status === 'done').length})</summary>
                <ul className="tp-missing">
                  {index.filter((v) => v.status === 'done').map((v) => <li key={v.folder}><button className="linkish" onClick={() => openVideo(v.folder)}>{shortTitle(v)}</button></li>)}
                </ul>
              </details>
            )}
            <p className="tp-note">Private page. Takes stay on this phone until you export them.</p>
          </section>
        )}

        {screen === 'video' && video && (
          <section>
            <h1 className="tp-h">{shortTitle(video)}</h1>
            {redoLines.length > 0 && (
              <div className="tp-card tp-redo">
                <h2 className="tp-group">Record again: {redoLines.length} lines</h2>
                <ol className="tp-redolist">
                  {redoLines.map((l) => (
                    <li key={`${l.section}-${l.n}`} className={redoDone(l) ? 'done' : ''}>
                      <span>{redoDone(l) ? '✓ ' : ''}{l.say}</span>
                      {why(l) && <small>{why(l)!.why}{why(l)!.must ? '' : ' (skip it if your take sounds right)'}</small>}
                    </li>
                  ))}
                </ol>
                {redoLeft > 0
                  ? <button className="btn primary block" onClick={() => begin('redo')} disabled={support !== 'ok'}>{redoLeft === redoLines.length ? `Record these ${redoLeft} lines` : `Carry on: ${redoLeft} left`}</button>
                  : <p><b>All recorded ✓</b></p>}
                {redoLeft < redoLines.length && <button className="btn block" onClick={() => { setMode('redo'); setScreen('export'); }}>Export the {redoLines.length - redoLeft} new lines</button>}
              </div>
            )}
            {!video.redo && <>
            <p className="muted">{kept} of {flat.length} lines kept · {video.sections.length} sections</p>
            <span className="tp-bar big"><i style={{ width: `${(kept / Math.max(1, flat.length)) * 100}%` }} /></span></>}
            <div className="tp-stack">
              {!video.redo && kept < flat.length && (
                <button className="btn primary block" onClick={() => begin('full')} disabled={support !== 'ok'}>
                  {kept === 0 ? 'Start recording' : `Carry on: ${flat.length - kept} lines left`}
                </button>
              )}
              {(kept > 0 || video.redo) && <button className="btn block" onClick={() => begin('full', true)} disabled={support !== 'ok'}>Go through every line</button>}
              <button className="btn block" onClick={() => setScreen('redo')} disabled={support !== 'ok'}>
                Choose other lines to redo
              </button>
              <button className="btn block" onClick={() => { setMode('full'); setScreen('export'); }}>Export takes</button>
              <button className="btn ghost block" onClick={() => setScreen('check')} disabled={support !== 'ok'}>Sound check</button>
            </div>
          </section>
        )}

        {screen === 'redo' && video && (
          <RedoSetup video={video} current={redo} onUse={(refs) => {
            const r = { refs, created: Date.now() };
            setRedo(r); ls.set(`rec:redo:${video.folder}`, r);
            setMode('redo'); setPos(0); setScreen(checked ? 'rec' : 'check');
          }} onResume={() => begin('redo')} onExport={() => { setMode('redo'); setScreen('export'); }} />
        )}

        {screen === 'check' && (
          <SoundCheck mic={mic.current} onDone={(n) => { setNoise(n); setChecked(true); setScreen(video ? 'rec' : 'pick'); }}
            onSkip={() => { setChecked(true); setScreen(video ? 'rec' : 'pick'); }} />
        )}

        {screen === 'rec' && video && list.length > 0 && (
          <Recorder key={`${video.folder}:${mode}`} video={video} list={list} total={flat.length} kept={kept} mode={mode}
            note={mode === 'redo' ? why(list[Math.min(pos, list.length - 1)])?.why : undefined}
            pos={pos} setPos={setPos} takes={takes} isDone={isDone} mic={mic.current} noise={noise}
            onKeep={(t) => { setTakes((x) => ({ ...x, [t.id]: t })); setCounts((c) => ({ ...c, [video.folder]: (c[video.folder] || 0) + (takes[t.id] ? 0 : 1) })); }}
            onFinish={() => setScreen('export')} />
        )}
        {screen === 'rec' && video && list.length === 0 && <p className="muted">No lines in this list.</p>}

        {screen === 'export' && video && (
          <Exporter video={video} flat={flat} list={list} mode={mode} takes={takes} isDone={isDone}
            onJump={(i) => { if (mode === 'full') setOnly(null); setPos(i); setScreen('rec'); }}
            onDeleted={() => { setTakes({}); setCounts((c) => ({ ...c, [video.folder]: 0 })); }} />
        )}
      </div>
    </div>
  );
}

function RedoSetup({ video, current, onUse, onResume, onExport }: {
  video: RecVideo; current: { refs: Ref[]; created: number } | null;
  onUse: (r: Ref[]) => void; onResume: () => void; onExport: () => void;
}) {
  const [text, setText] = useState('');
  const parsed = useMemo(() => (text.trim() ? parseRedo(text, video) : null), [text, video]);
  return (
    <section>
      <h1 className="tp-h">Redo list</h1>
      {current && current.refs.length > 0 && (
        <div className="tp-card">
          <p>Current list: <b>{current.refs.length} lines</b> ({current.refs.slice(0, 6).map((r) => `${r.section.toUpperCase()}·${r.line}`).join(', ')}{current.refs.length > 6 ? '…' : ''})</p>
          <div className="tp-row"><button className="btn primary small" onClick={onResume}>Continue it</button><button className="btn small" onClick={onExport}>Export it</button></div>
        </div>
      )}
      <p>Paste the lines to re-record (from <code>align-report.md</code> or Claude), e.g. <code>vo07 3</code>, <code>VO12 line 2-4</code>, <code>vo05</code> for a whole section.</p>
      <textarea className="tp-ta" rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder={'vo04 1\nvo08 2-3\n- vo15: partial match (69%), check by ear: The kidney version…'} aria-label="Lines to re-record" />
      <label className="btn small tp-file">Open a file…
        <input type="file" accept=".md,.txt,text/plain,text/markdown" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setText(await f.text()); }} hidden />
      </label>
      {parsed && (
        <div className="tp-card">
          <p><b>{parsed.refs.length} lines</b> to record{parsed.refs.length ? ': ' + parsed.refs.map((r) => `${r.section.toUpperCase()}·${r.line}`).join(', ') : ''}</p>
          {parsed.unmatched.length > 0 && <p className="tp-warn warn">Not understood: {parsed.unmatched.slice(0, 5).map((u, i) => <span key={i}><br />“{u.slice(0, 80)}”</span>)}</p>}
          <button className="btn primary block" disabled={!parsed.refs.length} onClick={() => onUse(parsed.refs)}>Record these {parsed.refs.length} lines</button>
        </div>
      )}
    </section>
  );
}

function SoundCheck({ mic, onDone, onSkip }: { mic: Mic; onDone: (noise: number) => void; onSkip: () => void }) {
  const [phase, setPhase] = useState<'ready' | 'quiet' | 'speak' | 'done'>('ready');
  const [level, setLevel] = useState(-100);
  const [res, setRes] = useState<CheckResult | null>(null);
  const [url, setUrl] = useState('');
  const [err, setErr] = useState('');
  const timer = useRef<number>(0);
  useEffect(() => () => { window.clearInterval(timer.current); }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function run() {
    setErr(''); setRes(null); setUrl('');
    try { await mic.open(); } catch (e) { setErr(`Microphone blocked: ${(e as Error).message}. Allow the mic for this site and try again.`); return; }
    const quiet: number[] = [], speak: number[] = [];
    let peak = 0, clips = 0;
    const mime = pickMime();
    const chunks: Blob[] = [];
    let rec: MediaRecorder | null = null;
    try { rec = new MediaRecorder(mic.stream!, mime ? { mimeType: mime } : undefined); rec.ondataavailable = (e) => e.data.size && chunks.push(e.data); rec.start(); } catch { rec = null; }
    const t0 = performance.now();
    setPhase('quiet');
    timer.current = window.setInterval(() => {
      const { rms, peak: p } = mic.level();
      const d = db(rms), t = performance.now() - t0;
      setLevel(d);
      if (t < 300) return; // let the mic settle
      if (t < 2300) { quiet.push(d); return; }
      if (t < 2500) { setPhase('speak'); return; }
      if (t < 7000) { speak.push(d); peak = Math.max(peak, p); if (p >= 0.985) clips++; return; }
      window.clearInterval(timer.current);
      if (rec && rec.state !== 'inactive') { rec.onstop = () => setUrl(URL.createObjectURL(new Blob(chunks, { type: rec!.mimeType || mime }))); rec.stop(); }
      const noise = pct(quiet, 0.5);
      const voiced = speak.filter((x) => x > noise + 8);
      const speech = voiced.length >= 6 ? pct(voiced, 0.9) : null;
      const v: CheckResult['verdicts'] = [];
      if (noise > -45) v.push({ kind: 'bad', text: 'Too noisy. Turn off fans/AC, shut the door, or move somewhere softer (wardrobe, duvet).' });
      else if (noise > -55) v.push({ kind: 'warn', text: 'A little background noise. OK, but quieter is better.' });
      else v.push({ kind: 'ok', text: 'Quiet room.' });
      if (speech === null) v.push({ kind: 'bad', text: "Didn't hear your sentence. Check the mic isn't covered, then run the check again." });
      else if (speech < -38) v.push({ kind: 'bad', text: 'Too quiet. Hold the phone a hand-span (15–20 cm) from your mouth.' });
      else if (speech - noise < 25) v.push({ kind: 'warn', text: 'Voice is only just above the noise. Get closer or find a quieter spot.' });
      else v.push({ kind: 'ok', text: 'Good voice level.' });
      if (clips > 2 || peak >= 0.999) v.push({ kind: 'bad', text: 'Clipping (too loud, it will crackle). Move the phone a little further away or speak softer.' });
      setRes({ noise, speech, peak: db(peak), verdicts: v });
      setPhase('done');
    }, 50);
  }

  const meter = Math.max(0, Math.min(100, ((level + 70) / 70) * 100));
  return (
    <section>
      <h1 className="tp-h">Sound check</h1>
      <p>About 7 seconds: first stay <b>silent</b>, then read one sentence in your normal recording voice.</p>
      {err && <p className="tp-warn bad">{err}</p>}
      <div className="tp-check" aria-live="polite">
        {phase === 'ready' && <p className="tp-say">Ready when you are.</p>}
        {phase === 'done' && <p className="tp-say">Done ✓</p>}
        {phase === 'quiet' && <p className="tp-say">Shh… stay silent</p>}
        {phase === 'speak' && <p className="tp-say">Now say:<br /><span className="tp-line">“{CHECK_SENTENCE}”</span></p>}
        {(phase === 'quiet' || phase === 'speak') && <div className="tp-meter" role="meter" aria-valuenow={Math.round(level)} aria-valuemin={-70} aria-valuemax={0} aria-label="Input level"><i style={{ width: `${meter}%` }} /></div>}
      </div>
      {res && (
        <div className="tp-card">
          <p className="tp-nums">Noise floor <b>{fmtDb(res.noise)}</b> · Voice <b>{res.speech === null ? '–' : fmtDb(res.speech)}</b> · Peak <b>{fmtDb(res.peak)}</b></p>
          <ul className="tp-verdicts">{res.verdicts.map((v, i) => <li key={i} className={v.kind}>{v.kind === 'ok' ? '✓' : v.kind === 'warn' ? '!' : '✗'} {v.text}</li>)}</ul>
          {url && <audio controls src={url} className="tp-audio" />}
        </div>
      )}
      <div className="tp-stack">
        {phase === 'ready' && <button className="btn primary block" onClick={run}>Start sound check</button>}
        {phase === 'done' && <button className="btn primary block" onClick={() => onDone(res!.noise)}>Looks fine · start</button>}
        {phase === 'done' && <button className="btn block" onClick={() => { setPhase('ready'); void run(); }}>Check again</button>}
        {(phase === 'ready' || phase === 'done') && <button className="btn ghost block" onClick={onSkip}>Skip</button>}
      </div>
    </section>
  );
}

function Recorder({ video, list, total, kept, mode, note, pos, setPos, takes, isDone, mic, noise, onKeep, onFinish }: {
  video: RecVideo; list: FlatLine[]; total: number; kept: number; mode: Mode; note?: string; pos: number; setPos: (n: number) => void;
  takes: Record<string, Take>; isDone: (l: FlatLine) => boolean; mic: Mic; noise: number;
  onKeep: (t: Take) => void; onFinish: () => void;
}) {
  const [state, setState] = useState<RecState>('idle');
  const [level, setLevel] = useState(-100);
  const [heard, setHeard] = useState(false);
  const [pending, setPending] = useState<{ blob: Blob; url: string; mime: string; dur: number; bad: string } | null>(null);
  const [oldUrl, setOldUrl] = useState('');
  const [err, setErr] = useState('');
  const recRef = useRef<MediaRecorder | null>(null);
  const timer = useRef(0);
  const audio = useRef<HTMLAudioElement>(null);
  const wake = useRef<{ release: () => Promise<void> } | null>(null);
  const line = list[Math.min(pos, list.length - 1)];
  const next = list[pos + 1];
  const old = takes[takeId(video.folder, line.section, line.n)];
  const thr = Math.min(-32, Math.max(-52, noise + 14));

  useEffect(() => {
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } };
    const get = () => nav.wakeLock?.request('screen').then((w) => { wake.current = w; }).catch(() => {});
    get();
    const vis = () => { if (document.visibilityState === 'visible') get(); };
    document.addEventListener('visibilitychange', vis);
    return () => { document.removeEventListener('visibilitychange', vis); wake.current?.release().catch(() => {}); window.clearInterval(timer.current); if (recRef.current?.state === 'recording') recRef.current.stop(); };
  }, []);
  useEffect(() => {
    if (!old) { setOldUrl(''); return; }
    const u = URL.createObjectURL(old.blob); setOldUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [old]);
  useEffect(() => () => { if (pending) URL.revokeObjectURL(pending.url); }, [pending]);

  const stop = useCallback(() => {
    window.clearInterval(timer.current);
    const r = recRef.current;
    if (r && r.state !== 'inactive') r.stop();
  }, []);

  async function start() {
    setErr(''); setPending(null); setHeard(false);
    setState('starting');
    try { await mic.open(); } catch (e) { setErr(`Microphone blocked: ${(e as Error).message}`); setState('idle'); return; }
    const mime = pickMime();
    let r: MediaRecorder;
    try { r = new MediaRecorder(mic.stream!, mime ? { mimeType: mime } : undefined); } catch (e) { setErr(String((e as Error).message)); setState('idle'); return; }
    const chunks: Blob[] = [];
    let t0 = 0, spoke = false;
    r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    r.onstop = () => {
      const type = r.mimeType || mime || 'audio/webm';
      const blob = new Blob(chunks, { type });
      const url = URL.createObjectURL(blob);
      const dur = (performance.now() - t0) / 1000;
      setPending({ blob, url, mime: type, dur, bad: badTake(line.say, dur, spoke) });
      setState('review');
      setTimeout(() => audio.current?.play().catch(() => {}), 50);
    };
    r.onstart = () => {
      t0 = performance.now();
      setState('recording');
      let speechMs = 0, lastLoud = 0;
      timer.current = window.setInterval(() => {
        const now = performance.now();
        const d = db(mic.level().rms);
        setLevel(d);
        if (d > thr) { speechMs += 50; lastLoud = now; if (speechMs >= MIN_SPEECH_MS && !spoke) { spoke = true; setHeard(true); } }
        else if (d < thr - 3 && !spoke) speechMs = Math.max(0, speechMs - 50);
        if ((spoke && now - lastLoud >= SILENCE_STOP_MS) || now - t0 > MAX_TAKE_MS) stop();
      }, 50);
    };
    recRef.current = r;
    r.start(250);
  }

  async function keep() {
    if (!pending) return;
    const t: Take = {
      id: takeId(video.folder, line.section, line.n), folder: video.folder, section: line.section, line: line.n,
      text: line.text, blob: pending.blob, mime: pending.mime, ext: extFor(pending.mime), dur: pending.dur, ts: Date.now(),
    };
    try { await putTake(t); } catch (e) { setErr(`Couldn't save the take on this phone: ${(e as Error).message}`); return; }
    onKeep(t);
    setPending(null); setState('idle');
    if (pos + 1 < list.length) setPos(pos + 1); else onFinish();
  }
  function redo() { setPending(null); void start(); }
  function go(d: number) { if (state === 'recording' || state === 'starting') return; setPending(null); setState('idle'); setPos(Math.max(0, Math.min(list.length - 1, pos + d))); }

  const doneInList = list.filter(isDone).length;
  const meter = Math.max(0, Math.min(100, ((level + 70) / 70) * 100));
  const secIdx = video.sections.findIndex((s) => s.id === line.section);
  return (
    <section className="tp-rec">
      <div className="tp-progress">
        <span className="tp-pos"><b>{line.section.toUpperCase()}</b> · line {line.n}/{line.secLines} · {mode === 'redo' ? `redo ${doneInList}/${list.length}` : `${kept}/${total} lines`}</span>
        {mode === 'full' && (
          <select aria-label="Jump to section" value={line.section} onChange={(e) => { const i = list.findIndex((l) => l.section === e.target.value); if (i >= 0) go(i - pos); }}>
            {video.sections.filter((s) => list.some((l) => l.section === s.id)).map((s) => <option key={s.id} value={s.id}>{s.id.toUpperCase()} {s.heading.slice(0, 28)}</option>)}
          </select>
        )}
      </div>
      <span className="tp-bar"><i style={{ width: `${((mode === 'redo' ? doneInList / list.length : kept / total)) * 100}%` }} /></span>
      {secIdx >= 0 && line.n === 1 && <p className="tp-sec">{video.sections[secIdx].heading}</p>}

      <div className="tp-prompt">
        <LineText line={line} big />
        {note && <p className="tp-small">{note}</p>}
        {mode === 'full' && next && <LineText line={next} />}
      </div>

      {err && <p className="tp-warn bad">{err}</p>}

      <div className="tp-controls">
        {state === 'review' && pending ? (
          <>
            <audio ref={audio} controls src={pending.url} className="tp-audio" />
            {pending.bad && <p className="tp-warn bad" role="alert">{pending.bad}</p>}
            <div className="tp-row">
              <button className={`btn block${pending.bad ? ' primary' : ''}`} onClick={redo}>↺ Redo</button>
              {pending.bad
                ? <button className="btn ghost small" onClick={() => { if (confirm('Play it first. Keep this take anyway?')) void keep(); }}>Keep anyway</button>
                : <button className="btn primary block" onClick={keep}>✓ Keep · next</button>}
            </div>
          </>
        ) : (
          <>
            <button className={`tp-recbtn ${state}`} onClick={state === 'recording' ? stop : start} disabled={state === 'starting'}
              aria-label={state === 'recording' ? 'Stop recording' : 'Record this line'}
              style={state === 'recording' ? { boxShadow: `0 0 0 ${4 + meter / 6}px rgba(255,212,92,.8)` } : undefined}>
              <i />
            </button>
            <p className="tp-status" aria-live="polite">
              {state === 'idle' && (old && isDone(line) ? 'Kept ✓ · tap to record it again' : 'Tap, then read the line')}
              {state === 'starting' && 'Getting the mic…'}
              {state === 'recording' && (heard ? 'Recording… stops by itself when you finish' : 'Recording… go ahead')}
            </p>
            {state === 'recording' && <div className="tp-meter small"><i style={{ width: `${meter}%` }} /></div>}
            {state === 'idle' && old && oldUrl && <audio controls src={oldUrl} className="tp-audio" aria-label="Kept take" />}
          </>
        )}
      </div>

      <div className="tp-row tp-nav">
        <button className="btn small ghost" onClick={() => go(-1)} disabled={pos === 0}>← Back</button>
        <button className="btn small ghost" onClick={onFinish}>Export</button>
        <button className="btn small ghost" onClick={() => go(1)} disabled={pos >= list.length - 1}>Skip →</button>
      </div>
    </section>
  );
}

function Exporter({ video, flat, list, mode, takes, isDone, onJump, onDeleted }: {
  video: RecVideo; flat: FlatLine[]; list: FlatLine[]; mode: Mode; takes: Record<string, Take>;
  isDone: (l: FlatLine) => boolean; onJump: (i: number) => void; onDeleted: () => void;
}) {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [part, setPart] = useState('all');
  const [ready, setReady] = useState<{ file: File; url: string } | null>(null);
  const scope = mode === 'redo' ? list : flat;
  // Parts of 6 sections, so a very long recording can go out in smaller zips if one big file won't save.
  const secIds = [...new Set(scope.map((l) => l.section))];
  const parts = secIds.length > 6 ? Array.from({ length: Math.ceil(secIds.length / 6) }, (_, i) => secIds.slice(i * 6, i * 6 + 6)) : [];
  const inPart = (l: FlatLine) => part === 'all' || (parts[Number(part)] || []).includes(l.section);
  const chosen = scope.filter((l) => isDone(l) && inPart(l)).map((l) => takes[takeId(video.folder, l.section, l.n)]);
  const missing = scope.map((l, i) => ({ l, i })).filter(({ l }) => !isDone(l));
  const bytes = chosen.reduce((a, t) => a + t.blob.size, 0);
  const label = video.num ? `V${video.num}` : video.folder;
  const nav = (typeof navigator !== 'undefined' ? navigator : undefined) as (Navigator & { canShare?: (d: ShareData) => boolean }) | undefined;

  useEffect(() => () => { if (ready) URL.revokeObjectURL(ready.url); }, [ready]);
  useEffect(() => { setReady(null); }, [part]);

  // Step 1: pack the zip (can take several seconds). Step 2 (a separate tap) saves or shares it, so the
  // phone sees the save as coming straight from a tap and doesn't block it.
  async function prepare() {
    setBusy(true); setMsg(''); setReady(null);
    try {
      const suffix = part === 'all' ? '' : `-part${Number(part) + 1}`;
      const file = await buildZip(video.folder, chosen, mode, video.num ? `V${video.num}-` : '', suffix);
      setReady({ file, url: URL.createObjectURL(file) });
      setMsg('Ready. Tap “Save zip to phone”, then open the Google Drive app → Voice overs folder → + → Upload, and pick the zip from Downloads.');
    } catch (e) { setMsg(`Couldn't pack the zip: ${(e as Error).name} ${(e as Error).message}. Try exporting one part at a time.`); }
    setBusy(false);
  }
  async function shareFiles() {
    const files = chosen.map((t) => new File([t.blob], fileName(t.section, t.line, t.ext), { type: t.mime.split(';')[0] }));
    try { await navigator.share({ files, title: `${label} voice lines` }); setMsg(`Shared ${files.length} audio files.`); }
    catch (e) { setMsg((e as Error).name === 'AbortError' ? 'Share cancelled.' : `Couldn't share ${files.length} files (${(e as Error).name}). Try one part at a time.`); }
  }
  const canShareFiles = !!nav?.canShare?.({ files: [new File([new Uint8Array(1)], 'x.webm', { type: 'audio/webm' })] });

  return (
    <section>
      <h1 className="tp-h">Export {mode === 'redo' ? 'redo list' : 'takes'}</h1>
      {parts.length > 0 && (
        <label className="tp-small">What to export{' '}
          <select value={part} onChange={(e) => setPart(e.target.value)}>
            <option value="all">Everything (one zip)</option>
            {parts.map((p, i) => <option key={i} value={String(i)}>Part {i + 1}: {p[0].toUpperCase()}–{p[p.length - 1].toUpperCase()}</option>)}
          </select>
        </label>
      )}
      <p><b>{chosen.length}</b> lines in this export · {(bytes / 1e6).toFixed(1)} MB</p>
      <div className="tp-stack">
        {!ready && <button className="btn primary block" onClick={prepare} disabled={busy || !chosen.length}>{busy ? 'Packing… (keep this page open)' : '1 · Prepare zip'}</button>}
        {ready && <a className="btn primary block" href={ready.url} download={ready.file.name}>2 · Save zip to phone ({(ready.file.size / 1e6).toFixed(1)} MB)</a>}
        {canShareFiles && <button className="btn ghost block" onClick={shareFiles} disabled={!chosen.length}>Or share the audio files without a zip</button>}
      </div>
      {msg && <p className="tp-card" role="status">{msg}</p>}
      <p className="tp-small">One file per line, named <code>voNN-LL</code> (section, line), plus <code>manifest.json</code>. Put them in the video&apos;s Google Drive folder (or <code>videos/{video.folder}/voice/raw/lines/</code>); Claude does the rest.</p>
      {missing.length > 0 && (
        <details className="tp-card" open={missing.length <= 12}>
          <summary><b>{missing.length} lines not recorded yet</b></summary>
          <ul className="tp-missing">
            {missing.slice(0, 60).map(({ l, i }) => (
              <li key={`${l.section}-${l.n}`}><button className="linkish" onClick={() => onJump(i)}>{l.section.toUpperCase()}·{l.n}</button> {l.say.slice(0, 60)}{l.say.length > 60 ? '…' : ''}</li>
            ))}
          </ul>
        </details>
      )}
      <button className="btn ghost small" onClick={async () => {
        if (!confirm(`Delete all ${Object.keys(takes).length} takes for this video from this phone? Only do this after the zip is safely in Drive.`)) return;
        await deleteTakes(video.folder); onDeleted(); setMsg('Takes deleted from this phone.');
      }}>Delete takes from this phone</button>
    </section>
  );
}
