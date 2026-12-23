import type { Metadata } from 'next';
import ProgressView from '@/components/ProgressView';
export const metadata: Metadata = { title: 'My progress' };
export default function Progress() {
  return (<main><h1>My progress</h1><ProgressView /></main>);
}
