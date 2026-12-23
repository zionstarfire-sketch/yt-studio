import type { Metadata } from 'next';
import MockSetup from '@/components/MockSetup';
export const metadata: Metadata = { title: 'Timed mock exam', description: 'Build a timed mock exam from any sub-course or lessons: countdown, flag for review, score by topic and by Bloom level.' };
export default function Mock() {
  return (
    <main>
      <h1>Mock exam</h1>
      <p className="lead">Sit it like the real thing: a countdown, a question list, flag and come back. Your score by topic and by skill at the end.</p>
      <MockSetup />
    </main>
  );
}
