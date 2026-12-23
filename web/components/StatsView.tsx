'use client';
import { useEffect, useState } from 'react';
import { BASE } from '@/lib/base';

type Data = { hits: Record<string, number>; refVisits: Record<string, number>; refJoins: Record<string, number>; devicesCounted: number };

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  if (!rows.length) return <p className="muted">Nothing yet.</p>;
  return (
    <div className="card flat" style={{ overflowX: 'auto' }}>
      <table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody></table>
    </div>
  );
}

export default function StatsView() {
  const [d, setD] = useState<Data | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('key') || '';
    if (!key) { setErr('Open this page as /stats/?key=YOUR_STATS_KEY'); return; }
    fetch(`${BASE}/api/stats?key=${encodeURIComponent(key)}`, { cache: 'no-store' })
      .then(async (r) => {
        const j = await r.json().catch(() => null);
        if (!r.ok || !j) throw new Error(j?.error || `the stats function answered ${r.status} (is the site live with the PROMO binding?)`);
        setD(j);
      }).catch((e) => setErr(String(e.message || e)));
  }, []);
  if (err) return <p className="muted">{err}</p>;
  if (!d) return <p className="muted">Loading…</p>;

  const hits = Object.entries(d.hits).map(([k, n]) => [...k.split('|'), n]).sort((a, b) => +b[3] - +a[3]);
  const byCampaign: Record<string, number> = {};
  for (const h of hits) { const c = h[2] === '-' ? '(none: direct or invite)' : String(h[2]); byCampaign[c] = (byCampaign[c] || 0) + +h[3]; }
  const codes = Array.from(new Set([...Object.keys(d.refVisits), ...Object.keys(d.refJoins)]));
  const refs = codes.map((c) => [c, d.refVisits[c] || 0, d.refJoins[c] || 0]).sort((a, b) => +b[2] - +a[2] || +b[1] - +a[1]);
  const total = hits.reduce((a, h) => a + +h[3], 0);

  return (
    <div>
      <div className="grid three" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="card stat"><b>{total}</b>first visits</div>
        <div className="card stat"><b>{codes.length}</b>invite codes used</div>
        <div className="card stat"><b>{d.devicesCounted}</b>classmates joined</div>
      </div>
      <h2>By campaign (video)</h2>
      <Table head={['Campaign', 'First visits']} rows={Object.entries(byCampaign).sort((a, b) => b[1] - a[1])} />
      <h2>By link</h2>
      <Table head={['Source', 'Medium', 'Campaign', 'Visits']} rows={hits} />
      <h2>Referrals</h2>
      <Table head={['Invite code', 'Opened link', 'Joined']} rows={refs} />
      <p className="muted">Anonymous counts only: no names, emails, cookies or IP addresses. A device counts once. Counts can lag a few seconds (Cloudflare KV).</p>
    </div>
  );
}
