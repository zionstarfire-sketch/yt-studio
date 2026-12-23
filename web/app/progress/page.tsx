import type { Metadata } from 'next';
import ProgressView from '@/components/ProgressView';
import InvitePanel from '@/components/InvitePanel';
export const metadata: Metadata = { title: 'My progress' };
export default function Progress() {
  return (<main><h1>My progress</h1><ProgressView /><h2>Study with your class</h2><InvitePanel /></main>);
}
