'use client';
// Invite codes, tracked links and the classmate reward. No personal data: a random code per device,
// the utm tags of the first visit, and anonymous counts sent to /api/* (Cloudflare Pages Functions + KV).
// On a static host without the functions every call fails quietly and the app works as before.
import { BASE } from './base';

const KEY = 'study.promo.v1';
const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
export const CODE_RE = /^[A-HJ-NP-Z2-9]{8}$/;
export const BONUS_N = 20;

export interface Promo {
  code: string;                 // this device's invite code
  ref?: string;                 // the code of the classmate who invited this device
  utm?: { source?: string; medium?: string; campaign?: string };
  firstAt: number;
  hitSent?: boolean;            // the one anonymous visit count was sent
  refSent?: boolean;            // the invite-link visit was counted
  credited?: boolean;           // this device already counted for its inviter
  unlocked?: boolean;           // a classmate joined through this device's link
}

function newCode() {
  const b = new Uint8Array(8);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => ALPHA[x % ALPHA.length]).join('');
}

export function loadPromo(): Promo {
  let p: Promo | null = null;
  try { p = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { /* ignore */ }
  if (!p || !CODE_RE.test(p.code || '')) {
    p = { code: newCode(), firstAt: Date.now() };
    savePromo(p);
  }
  return p;
}
function savePromo(p: Promo) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* blocked */ } }
function update(f: (p: Promo) => void) { const p = loadPromo(); f(p); savePromo(p); return p; }

const api = (p: string) => `${BASE}/api/${p}`;
async function post(p: string, body: unknown) {
  const r = await fetch(api(p), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

/** First visit: keep utm tags + ref, send one anonymous count. Called once per page load from the layout. */
export function capture() {
  const q = new URLSearchParams(window.location.search);
  const ref = (q.get('ref') || '').toUpperCase();
  const p = update((p) => {
    if (!p.hitSent && !p.utm) {
      const utm = { source: q.get('utm_source') || undefined, medium: q.get('utm_medium') || undefined, campaign: q.get('utm_campaign') || undefined };
      if (utm.source || utm.medium || utm.campaign) p.utm = utm;
    }
    if (CODE_RE.test(ref) && ref !== p.code && !p.ref && !p.credited) { p.ref = ref; p.refSent = false; }
  });
  // one visit per device (by campaign), and one "opened an invite link" per device
  const body = { ...(p.hitSent ? {} : { first: true, ...(p.utm || {}) }), ...(p.ref && !p.refSent ? { ref: p.ref } : {}) };
  if (!Object.keys(body).length) return;
  post('hit', body)
    .then(() => update((x) => { x.hitSent = true; if (x.ref) x.refSent = true; }))
    .catch(() => { /* no functions here: fine */ });
}

/** This device joined the waitlist or finished a quiz: count it once for the classmate who invited it. */
export function creditInviter(via: 'waitlist' | 'quiz') {
  let p: Promo;
  try { p = loadPromo(); } catch { return; }
  if (!p.ref || p.credited || p.ref === p.code) return;
  post('ref', { code: p.ref, device: p.code, via })
    .then(() => update((x) => { x.credited = true; }))
    .catch(() => { /* retried next time */ });
}

export type RefStatus = { live: false } | { live: true; joins: number; visits: number };

/** How many classmates joined through this device's link. live:false = counting isn't switched on here. */
export async function refStatus(code: string): Promise<RefStatus> {
  try {
    const r = await fetch(api(`ref?code=${code}`), { cache: 'no-store' });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return { live: false };
    const d = await r.json();
    if (typeof d.joins !== 'number') return { live: false };
    if (d.joins >= 1) update((x) => { x.unlocked = true; });
    return { live: true, joins: d.joins, visits: d.visits || 0 };
  } catch { return { live: false }; }
}

export const inviteLink = (code: string) => `${window.location.origin}${BASE}/?ref=${code}`;
export const siteHost = () => `${window.location.host}${BASE}`;

/** Web Share if the phone has it, otherwise copy the link. Returns what happened, for the button label. */
export async function shareInvite(code: string): Promise<'shared' | 'copied' | 'failed'> {
  const url = inviteLink(code);
  const text = 'Free exam practice that matches the YouTube lessons: topic quizzes, timed mocks and viva cards. Try it:';
  if (navigator.share) {
    try { await navigator.share({ title: 'Study with me', text, url }); return 'shared'; }
    catch (e) { if ((e as Error).name === 'AbortError') return 'failed'; }
  }
  try { await navigator.clipboard.writeText(`${text} ${url}`); return 'copied'; }
  catch {
    window.prompt('Copy this link:', url);
    return 'copied';
  }
}
