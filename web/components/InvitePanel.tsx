'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { loadPromo, refStatus, shareInvite, BONUS_N, type RefStatus } from '@/lib/promo';

/** "Invite a classmate" + the honest reward panel. compact = one line under a result. */
export default function InvitePanel({ compact }: { compact?: boolean }) {
  const [code, setCode] = useState('');
  const [st, setSt] = useState<RefStatus | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [said, setSaid] = useState('');

  useEffect(() => {
    try {
      const p = loadPromo();
      setCode(p.code); setUnlocked(!!p.unlocked);
      if (!compact) refStatus(p.code).then((s) => { setSt(s); if (s.live && s.joins >= 1) setUnlocked(true); });
    } catch { /* storage blocked */ }
  }, [compact]);
  if (!code) return null;

  async function invite() {
    const r = await shareInvite(code);
    setSaid(r === 'copied' ? 'Link copied: paste it in your class group ✓' : r === 'shared' ? 'Thanks for sharing ✓' : '');
  }
  const button = <button className="btn primary" onClick={invite}>Invite a classmate</button>;

  if (compact) {
    return (
      <div className="row" style={{ margin: '0 0 18px' }}>
        {button}
        <span className="muted">{said || 'Studying is easier with your class. Send them the free practice.'}</span>
      </div>
    );
  }

  return (
    <div className="card invite">
      <p className="head" style={{ fontSize: '1.45rem', marginBottom: 4 }}>Invite a classmate</p>
      <p style={{ marginBottom: 10 }}>Send your link to your class group. When <b>one classmate</b> joins through it, you unlock a <span className="hl">bonus {BONUS_N}-question mock</span>.</p>
      <div className="row" style={{ marginBottom: 6 }}>
        {button}
        <span className="pill" title="Your invite code">Code {code}</span>
      </div>
      {said && <p role="status" style={{ margin: '6px 0 0', fontWeight: 600 }}>{said}</p>}
      <div className="reward">
        {unlocked ? (
          <>
            <p style={{ margin: '0 0 8px' }}><b>Unlocked ✓</b> A classmate joined through your link. Thank you!</p>
            <Link className="btn small" href="/mock/?bonus=1">Start the bonus mock</Link>
          </>
        ) : st === null ? (
          <p className="muted" style={{ margin: 0 }}>Checking your link…</p>
        ) : st.live ? (
          <>
            <p style={{ margin: '0 0 6px' }}><b>{st.joins} of 1</b> classmate joined{st.visits ? ` · ${st.visits} opened your link` : ''}.</p>
            <span className="progressbar" style={{ display: 'block', maxWidth: 260 }} aria-hidden><i style={{ width: `${Math.min(1, st.joins) * 100}%` }} /></span>
          </>
        ) : (
          <p className="muted" style={{ margin: 0 }}>Counting turns on when the site is live. Your link already works, so you can share it now.</p>
        )}
      </div>
      <p className="muted" style={{ margin: '10px 0 0' }}>A classmate counts once, on their own phone, when they join the waitlist or finish their first quiz. We only count a number: never who. The bonus mock uses the same checked questions as the rest of the app, mixed into a new set; it&apos;s a thank-you, not paid content.</p>
    </div>
  );
}
