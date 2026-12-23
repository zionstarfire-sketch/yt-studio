import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SUBJECTS, subject, video } from '@/lib/data';
import banks from '@/content/generated/banks.json';

export const dynamicParams = false;
export function generateStaticParams() {
  return SUBJECTS.flatMap((s) => s.subcourses.map((c) => ({ subject: s.slug, sub: c.slug })));
}
const find = (a: string, b: string) => { const s = subject(a); return { s, c: s?.subcourses.find((x) => x.slug === b) }; };
export async function generateMetadata({ params }: { params: Promise<{ subject: string; sub: string }> }): Promise<Metadata> {
  const p = await params; const { s, c } = find(p.subject, p.sub);
  return { title: c ? `${c.name} (${s?.name})` : 'Not found', description: c?.description };
}

const STATUS: Record<string, string> = { idea: 'planned', scripted: 'in production', recorded: 'in production', published: 'lesson' };

export default async function SubPage({ params }: { params: Promise<{ subject: string; sub: string }> }) {
  const p = await params;
  const { s, c } = find(p.subject, p.sub);
  if (!s || !c) notFound();
  const lessonFolders = Array.from(new Set(c.topics.flatMap((t) => t.videos)));
  const hasMock = lessonFolders.some((f) => (banks as { video: string; published: number }[]).some((b) => b.video === f && b.published > 0));
  return (
    <main>
      <div className="crumbs"><Link href="/courses/">Courses</Link> / <Link href={`/courses/${s.slug}/`}>{s.name}</Link> /</div>
      <h1>{c.name}</h1>
      <p className="lead">{c.description}</p>
      {hasMock && <p><Link className="btn primary" href={`/mock/?sub=${s.slug}/${c.num}`}>Mock exam for this sub-course</Link></p>}
      <div className="card flat" style={{ paddingTop: 4, paddingBottom: 4 }}>
        {c.topics.map((t) => (
          <div className="topic" key={t.n}>
            <span className="n">{t.n}</span>
            <div>
              <span className="t">{t.title}</span>{' '}
              {t.videos.length === 0 && <span className="pill dash">{STATUS[t.status] || t.status}</span>}
              {t.videos.map((f) => {
                const v = video(f);
                return v ? <div key={f} style={{ marginTop: 4 }}><Link href={`/lesson/${f}/`}>▶ Lesson: {v.title}</Link></div> : null;
              })}
            </div>
            <span className="p">{t.points}</span>
          </div>
        ))}
      </div>
      {c.favourites.length > 0 && (
        <div className="sticky"><span className="head">Exam favourites</span>
          <ul style={{ margin: 0, paddingLeft: '1.1em' }}>{c.favourites.map((f, k) => <li key={k}>{f}</li>)}</ul>
        </div>
      )}
    </main>
  );
}
