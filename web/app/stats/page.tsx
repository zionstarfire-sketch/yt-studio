import type { Metadata } from 'next';
import StatsView from '@/components/StatsView';
export const metadata: Metadata = { title: 'Stats', robots: { index: false, follow: false } };
/** Owner-only counts. Not linked anywhere; the numbers come from /api/stats, which checks ?key= against STATS_KEY. */
export default function Stats() {
  return (<main className="stats"><h1>Link stats</h1><StatsView /></main>);
}
