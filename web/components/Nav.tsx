'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BASE } from '@/lib/base';

const I = {
  map: <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />,
  mock: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l3 2M9 2h6" /></>,
  viva: <><path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  prog: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  timer: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5h4" /></>,
};
const LINKS: [string, string, keyof typeof I][] = [
  ['/courses/', 'Courses', 'map'],
  ['/mock/', 'Mock exam', 'mock'],
  ['/viva/', 'Viva cards', 'viva'],
  ['/progress/', 'Progress', 'prog'],
  ['/timer/', 'Timer', 'timer'],
];

export default function Nav({ siteName }: { siteName: string }) {
  const path = usePathname() || '/';
  const cur = (href: string) => (path.startsWith(href) || (href === '/courses/' && path.startsWith('/lesson')) ? 'page' : undefined);
  return (
    <>
      <header className="top">
        <div className="top-in">
          <Link href="/" className="brand"><img src={`${BASE}/icons/icon-192.png`} alt="" width={34} height={34} />{siteName}</Link>
          <nav className="nav" aria-label="Main">
            {LINKS.map(([h, l]) => <Link key={h} href={h} aria-current={cur(h)}>{l}</Link>)}
          </nav>
        </div>
      </header>
      <nav className="tabbar" aria-label="Main">
        {LINKS.map(([h, l, i]) => (
          <Link key={h} href={h} aria-current={cur(h)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[i]}</svg>
            {l.replace(' exam', '').replace(' cards', '')}
          </Link>
        ))}
      </nav>
    </>
  );
}
