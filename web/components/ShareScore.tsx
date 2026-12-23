'use client';
import { useState } from 'react';
import { loadPromo, siteHost, inviteLink } from '@/lib/promo';
import { CREDIT } from '@/lib/site';

const W = 1080, H = 1350;
const PAPER = '#FAF6EE', INK = '#2A2A2A', SOFT = '#5b5750', YEL = '#FFD45C';

/** Small seeded random so the hand-drawn wobble is the same every time for the same card. */
function rng(seed: number) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647); }

/** A rough, slightly open loop drawn twice, like a pen circling the score. */
function roughEllipse(c: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, r: () => number) {
  for (let pass = 0; pass < 2; pass++) {
    c.beginPath();
    const a0 = -2.2 + r() * 0.3, steps = 60, sweep = Math.PI * 2 + 0.35;
    for (let k = 0; k <= steps; k++) {
      const a = a0 + (sweep * k) / steps, j = 1 + (r() - 0.5) * 0.025 + pass * 0.03;
      const px = x + Math.cos(a) * rx * j, py = y + Math.sin(a) * ry * j;
      if (k) c.lineTo(px, py); else c.moveTo(px, py);
    }
    c.stroke();
  }
}
function roughLine(c: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, r: () => number) {
  c.beginPath(); c.moveTo(x1, y1);
  const mx = (x1 + x2) / 2 + (r() - 0.5) * 10, my = (y1 + y2) / 2 + (r() - 0.5) * 10;
  c.quadraticCurveTo(mx, my, x2 + (r() - 0.5) * 6, y2 + (r() - 0.5) * 6); c.stroke();
}
function roughRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: () => number) {
  roughLine(c, x, y, x + w, y + 2, r); roughLine(c, x + w, y, x + w - 2, y + h, r);
  roughLine(c, x + w, y + h, x, y + h - 2, r); roughLine(c, x, y + h, x + 2, y, r);
}
/** Wrap text into at most `max` lines that fit `width`. */
function wrap(c: CanvasRenderingContext2D, text: string, width: number, max: number) {
  const words = text.split(/\s+/), lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (c.measureText(t).width > width && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  if (lines.length > max) { lines.length = max; lines[max - 1] = lines[max - 1].replace(/\s*\S+$/, '') + '…'; }
  return lines;
}

export async function drawCard(o: { topic: string; pct: number; detail: string; site: string; code: string }) {
  await Promise.all(['700 80px Kalam', '400 40px Kalam', '700 60px Caveat'].map((f) => document.fonts.load(f).catch(() => null)));
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  const r = rng(Math.round(o.pct * 97 + o.topic.length * 13) || 7);
  c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
  // faint ruled lines, like a notebook page
  c.strokeStyle = 'rgba(42,42,42,.06)'; c.lineWidth = 2;
  for (let y = 190; y < H - 60; y += 64) { c.beginPath(); c.moveTo(60, y); c.lineTo(W - 60, y); c.stroke(); }
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = INK; c.fillStyle = INK; c.textBaseline = 'alphabetic';

  // header
  c.font = '400 40px Kalam'; c.fillStyle = SOFT; c.fillText('My practice score', 84, 130);
  // topic
  c.fillStyle = INK; c.font = '700 66px Kalam';
  const lines = wrap(c, o.topic, W - 168, 3);
  lines.forEach((l, i) => c.fillText(l, 84, 240 + i * 82));
  const top = 240 + lines.length * 82;

  // score: yellow highlighter swipe (the one accent), ink circle around it
  const cy = top + 270;
  c.font = '700 250px Kalam';
  const s = `${o.pct}%`, sw = c.measureText(s).width;
  c.fillStyle = YEL; c.beginPath();
  c.moveTo(W / 2 - sw / 2 - 30, cy - 10); c.lineTo(W / 2 + sw / 2 + 34, cy - 26);
  c.lineTo(W / 2 + sw / 2 + 26, cy + 48); c.lineTo(W / 2 - sw / 2 - 24, cy + 58); c.closePath(); c.fill();
  c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, W / 2, cy + 40);
  c.lineWidth = 7; roughEllipse(c, W / 2, cy - 50, sw / 2 + 110, 190, r);
  c.font = '400 40px Kalam'; c.fillStyle = SOFT; c.fillText(o.detail, W / 2, cy + 230);

  // challenge
  c.fillStyle = INK; c.font = '700 96px Caveat'; c.save(); c.translate(W / 2, cy + 390); c.rotate(-0.035);
  c.fillText('Can you beat it?', 0, 0);
  c.lineWidth = 6; roughLine(c, -300, 26, 300, 18, r); c.restore();

  // footer box: site + invite code
  const by = H - 250;
  c.lineWidth = 4; roughRect(c, 84, by, W - 168, 150, r);
  c.textAlign = 'left'; c.font = '700 54px Caveat';
  const lab = 'Free practice: ', lw = c.measureText(lab).width;
  c.fillText(lab, 120, by + 66);
  c.font = '400 44px Kalam'; c.fillText(o.site, 120 + lw, by + 66);
  c.font = '700 54px Caveat'; c.fillText(`Invite code: ${o.code}`, 120, by + 124);
  c.font = '400 28px Kalam'; c.fillStyle = SOFT; c.textAlign = 'center';
  c.fillText(CREDIT, W / 2, H - 52);
  return cv;
}

/** "Share my score" → a 1080×1350 card. Web Share with the image if the phone can, otherwise a download. */
export default function ShareScore({ topic, pct, detail }: { topic: string; pct: number; detail: string }) {
  const [busy, setBusy] = useState(false);
  const [img, setImg] = useState('');
  const [msg, setMsg] = useState('');

  async function go() {
    setBusy(true); setMsg('');
    try {
      const { code } = loadPromo();
      const site = siteHost();
      const cv = await drawCard({ topic: topic.replace(/^(Quiz|Mock):\s*/, ''), pct, detail, site, code });
      const blob: Blob | null = await new Promise((res) => cv.toBlob(res, 'image/png'));
      if (!blob) throw new Error('no image');
      const url = URL.createObjectURL(blob); setImg(url);
      const file = new File([blob], 'my-score.png', { type: 'image/png' });
      const text = `I got ${pct}% on ${topic.replace(/^(Quiz|Mock):\s*/, '')}. Can you beat it? ${inviteLink(code)}`;
      if (navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], text }); setMsg('Shared ✓'); return; }
        catch (e) { if ((e as Error).name === 'AbortError') return; }
      }
      const a = document.createElement('a'); a.href = url; a.download = 'my-score.png'; a.click();
      setMsg('Saved as my-score.png: post it in your class group.');
    } catch { setMsg('Couldn\'t make the image on this browser.'); }
    finally { setBusy(false); }
  }

  return (
    <div style={{ margin: '0 0 12px' }}>
      <button className="btn" onClick={go} disabled={busy}>{busy ? 'Drawing…' : 'Share my score'}</button>
      {msg && <span className="muted" role="status" style={{ marginLeft: 10 }}>{msg}</span>}
      {img && <img className="sharecard" src={img} alt={`Score card: ${pct}% on ${topic}`} width={270} height={338} />}
    </div>
  );
}
