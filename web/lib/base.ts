/** Prefix for files in /public when the site is served from a sub-path (GitHub Pages). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p: string) => `${BASE}/${p.replace(/^\//, '')}`;

export async function getJSON<T>(p: string): Promise<T> {
  const res = await fetch(asset(p));
  if (!res.ok) throw new Error(`Could not load ${p} (${res.status})`);
  return res.json() as Promise<T>;
}

export function shuffle<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export const fmtTime = (s: number) => {
  s = Math.max(0, Math.round(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? `${h}:${String(m).padStart(2, '0')}` : `${m}`) + `:${String(x).padStart(2, '0')}`;
};
