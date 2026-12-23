'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { creditInviter } from '@/lib/promo';
import { WAITLIST_URL, WAITLIST_MODE, WAITLIST_FORMAT, YOUTUBE_URL } from '@/lib/site';

const YEARS = ['A-level / pre-university', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Year 6 / final year', 'Graduate / exam prep (USMLE, NCLEX…)', 'Teacher / tutor', 'Other'];
const COURSES = ['Medicine (MBBS / MD)', 'Nursing', 'Pharmacy', 'Physiotherapy', 'Medical lab science', 'Dentistry', 'Biomedical science', 'A-level / MCAT biology', 'Other'];
const PENDING = 'study.waitlist.pending';
const DONE = 'study.waitlist.done';

type State = 'idle' | 'sending' | 'ok' | 'error';

export default function WaitlistForm() {
  const [f, setF] = useState({ email: '', year: '', country: '', course: '' });
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<State>('idle');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(PENDING) || 'null');
      if (p?.email) { setF(p); setState('error'); setMsg('Your last sign-up did not go through. Press the button to try again.'); }
      else if (localStorage.getItem(DONE)) setState('ok');
    } catch { /* ignore */ }
  }, []);

  if (!WAITLIST_URL) {
    return (
      <div className="card">
        <p className="head" style={{ fontSize: '1.4rem', marginBottom: 4 }}>Sign-up opens soon</p>
        <p style={{ marginBottom: 8 }}>The launch list isn&apos;t open yet, so nothing is collected here.
          {YOUTUBE_URL ? <> Subscribe on <a href={YOUTUBE_URL} rel="noopener">YouTube</a> and you&apos;ll hear first.</> : ' Follow the YouTube channel and you\'ll hear first.'}</p>
      </div>
    );
  }
  if (state === 'ok') {
    return (
      <div className="card" role="status">
        <p className="head" style={{ fontSize: '1.5rem', marginBottom: 4 }}>You&apos;re on the list ✓</p>
        <p style={{ margin: 0 }}>One email when the app opens, then only big updates. Unsubscribe any time.</p>
      </div>
    );
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) { setState('error'); setMsg('Please check the email address.'); return; }
    if (!consent) { setState('error'); setMsg('Please tick the box so we may email you.'); return; }
    const data = { email: f.email.trim(), year: f.year, country: f.country.trim(), course: f.course };
    try { localStorage.setItem(PENDING, JSON.stringify(data)); } catch { /* ignore */ }
    setState('sending'); setMsg('');
    try {
      const body = WAITLIST_FORMAT === 'json' ? JSON.stringify(data) : new URLSearchParams(data).toString();
      const headers: Record<string, string> = WAITLIST_FORMAT === 'json'
        ? { 'Content-Type': WAITLIST_MODE === 'no-cors' ? 'text/plain;charset=utf-8' : 'application/json', Accept: 'application/json' }
        : { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' };
      const res = await fetch(WAITLIST_URL, { method: 'POST', mode: WAITLIST_MODE, headers, body });
      // no-cors gives an opaque response: the request was sent, we can't read the result
      if (WAITLIST_MODE !== 'no-cors' && !res.ok) throw new Error(`The sign-up server answered ${res.status}.`);
      try { localStorage.removeItem(PENDING); localStorage.setItem(DONE, '1'); } catch { /* ignore */ }
      creditInviter('waitlist');
      setState('ok');
    } catch (err) {
      setState('error');
      setMsg(`${err instanceof Error && err.message.startsWith('The sign-up') ? err.message : 'We couldn\'t reach the sign-up server.'} Your details are kept on this phone only: press the button again to retry.`);
    }
  }

  return (
    <form className="card" onSubmit={send} noValidate>
      <label className="f" htmlFor="wl-email">Email</label>
      <input id="wl-email" type="email" inputMode="email" autoComplete="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="you@example.com" />
      <div className="grid two" style={{ gap: '0 14px' }}>
        <div>
          <label className="f" htmlFor="wl-course">Course</label>
          <select id="wl-course" value={f.course} onChange={(e) => setF({ ...f, course: e.target.value })}>
            <option value="">Choose…</option>{COURSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="f" htmlFor="wl-year">Year</label>
          <select id="wl-year" value={f.year} onChange={(e) => setF({ ...f, year: e.target.value })}>
            <option value="">Choose…</option>{YEARS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <label className="f" htmlFor="wl-country">Country</label>
      <input id="wl-country" type="text" autoComplete="country-name" value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} placeholder="e.g. Nigeria, UK, India, USA" />
      <label className="check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>Email me when the app opens and about big updates. I can unsubscribe any time.</span></label>
      {state === 'error' && <p role="alert" style={{ fontWeight: 600 }}>⚠ {msg}</p>}
      <button className="btn primary block" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Join the waitlist'}</button>
      <p className="muted" style={{ margin: '10px 0 0' }}>We only ask what helps us build the right courses. We never sell or share your data. <Link href="/privacy/">Privacy</Link></p>
    </form>
  );
}
