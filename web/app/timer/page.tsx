import type { Metadata } from 'next';
import StudyTimer from '@/components/StudyTimer';
export const metadata: Metadata = { title: 'Study timer', description: 'A simple focus timer with break reminders.' };
export default function Timer() {
  return (<main><h1>Study timer</h1><p className="lead">Pick a length, put the phone face down, and take the break when it tells you to.</p><StudyTimer /></main>);
}
