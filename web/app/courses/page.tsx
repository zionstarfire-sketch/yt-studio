import Link from 'next/link';
import type { Metadata } from 'next';
import { SUBJECTS } from '@/lib/data';

export const metadata: Metadata = { title: 'Courses', description: 'Physiology, anatomy, biochemistry and more: every sub-course and topic, with lessons and quizzes as they are released.' };

export default function Courses() {
  const live = SUBJECTS.filter((s) => s.videos > 0);
  const later = SUBJECTS.filter((s) => s.videos === 0);
  const count = (s: (typeof SUBJECTS)[number]) => s.subcourses.reduce((a, c) => a + c.topics.length, 0);
  return (
    <main className="wide">
      <h1>Courses</h1>
      <p className="lead">Pick a subject. Topics with a lesson have a video, a quiz and a retention sheet.</p>
      <h2>Now teaching</h2>
      <div className="grid three">
        {live.map((s) => (
          <Link key={s.slug} href={`/courses/${s.slug}/`} className="card tile">
            <h3>{s.name}</h3>
            <p className="muted" style={{ marginBottom: 8 }}>{s.subcourses.length} sub-courses · {count(s)} topics</p>
            <span className="pill y">{s.videos} {s.videos === 1 ? 'lesson' : 'lessons'}</span>
          </Link>
        ))}
      </div>
      <h2>On the plan</h2>
      <div className="grid three">
        {later.map((s) => (
          <Link key={s.slug} href={`/courses/${s.slug}/`} className="card flat tile">
            <h3>{s.name}</h3>
            <p className="muted" style={{ margin: 0 }}>{s.subcourses.length} sub-courses · {count(s)} topics</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
