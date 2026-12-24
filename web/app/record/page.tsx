import type { Metadata } from 'next';
import Teleprompter from '@/components/Teleprompter';
export const metadata: Metadata = { title: 'Teleprompter', robots: { index: false, follow: false, nocache: true } };
/** Owner-only recording page: not linked anywhere, not indexed. Reads public/data/record/*.json (scripts/build-record-data.mjs). */
export default function Record() {
  return <Teleprompter />;
}
