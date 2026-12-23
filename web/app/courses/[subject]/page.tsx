import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SUBJECTS, subject } from '@/lib/data';

export const dynamicParams = false;
export function generateStaticParams() { return SUBJECTS.map((s) => ({ subject: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const s = subject((await params).subject);
  return { title: s?.name, description: s?.intro };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const s = subject((await params).subject);
  if (!s) notFound();
  return (
    <main>
      <div className="crumbs"><Link href="/courses/">Courses</Link> /</div>
      <h1>{s.name}</h1>
      <p className="lead">{s.intro}</p>
      <ul className="clean">
        {s.subcourses.map((c) => {
          const vids = new Set(c.topics.flatMap((t) => t.videos));
          return (
            <li key={c.slug}>
              <Link href={`/courses/${s.slug}/${c.slug}/`} className={`card tile ${vids.size ? '' : 'flat'}`}>
                <div className="spread"><h3 style={{ margin: 0 }}>{Number(c.num)}. {c.name}</h3>{vids.size > 0 && <span className="pill y">{vids.size} {vids.size === 1 ? 'lesson' : 'lessons'}</span>}</div>
                <p className="muted" style={{ margin: '6px 0 0' }}>{c.topics.length} topics{c.level ? ` · ${c.level}` : ''}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
