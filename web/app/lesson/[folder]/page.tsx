import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PUBLIC_VIDEOS, DOWNLOADS, subcourseOf, video, youtubeId } from '@/lib/data';
import { BASE } from '@/lib/base';
import { YOUTUBE_URL } from '@/lib/site';
import LessonQuiz from '@/components/LessonQuiz';

export const dynamicParams = false;
export function generateStaticParams() { return PUBLIC_VIDEOS.map((v) => ({ folder: v.folder })); }
export async function generateMetadata({ params }: { params: Promise<{ folder: string }> }): Promise<Metadata> {
  const v = video((await params).folder);
  return { title: v?.title, description: v ? `${v.title}${v.subtitle ? `: ${v.subtitle}` : ''}. Video lesson, retention sheet and practice quiz.` : undefined };
}

const BOOKS: Record<string, { name: string; url: string }[]> = {
  physiology: [{ name: 'OpenStax Anatomy & Physiology 2e (free, CC BY)', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e' }],
  anatomy: [{ name: 'OpenStax Anatomy & Physiology 2e (free, CC BY)', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e' }],
  biochemistry: [{ name: 'LibreTexts Biochemistry (free)', url: 'https://bio.libretexts.org/Bookshelves/Biochemistry' }],
};

export default async function Lesson({ params }: { params: Promise<{ folder: string }> }) {
  const v = video((await params).folder);
  if (!v || v.hidden) notFound();
  const { s, sc } = subcourseOf(v);
  const topics = v.topics.map((n) => ({ n, title: sc?.topics.find((t) => t.n === n)?.title || `Topic ${n}` }));
  const yt = youtubeId(v.youtube);
  const pdfs = DOWNLOADS.filter((d) => d.video === v.folder);
  const siblings = PUBLIC_VIDEOS.filter((x) => x.subject === v.subject && x.sub === v.sub);
  const k = siblings.findIndex((x) => x.folder === v.folder);
  const books = [...(BOOKS[v.subject] || []), { name: 'NCBI Bookshelf (free textbooks)', url: 'https://www.ncbi.nlm.nih.gov/books/' }];

  return (
    <main>
      <div className="crumbs">
        <Link href="/courses/">Courses</Link> / {s && <Link href={`/courses/${s.slug}/`}>{s.name}</Link>} / {s && sc && <Link href={`/courses/${s.slug}/${sc.slug}/`}>{sc.name}</Link>}
      </div>
      <h1>{v.title}</h1>
      {v.subtitle && <p className="lead">{v.subtitle}</p>}
      <div className="row" style={{ marginBottom: 14 }}>
        {topics.map((t) => <span key={t.n} className="pill">{t.n}. {t.title}</span>)}
      </div>

      {yt ? (
        <div className="video">
          <iframe src={`https://www.youtube-nocookie.com/embed/${yt}?rel=0`} title={v.title} loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen />
        </div>
      ) : (
        <div className="video video-soon">
          <div>
            <p className="head">Video coming soon</p>
            <p style={{ margin: 0 }}>The quiz and sheet below are ready now.{YOUTUBE_URL && <> <a href={YOUTUBE_URL} style={{ color: '#FAF6EE' }}>Subscribe on YouTube</a> to catch it.</>}</p>
          </div>
        </div>
      )}

      {pdfs.length > 0 && (
        <div className="card flat">
          <h3>Retention sheet</h3>
          {pdfs.map((d) => (
            <p key={d.file} className="spread" style={{ margin: '6px 0' }}>
              <span>{d.name.replace(`${v.title}: `, '')}</span>
              <a className="btn small primary" href={`${BASE}/${d.file}`} download>Download PDF</a>
            </p>
          ))}
        </div>
      )}

      <h2>Practise this lesson</h2>
      <LessonQuiz folder={v.folder} topics={topics} title={v.title} />
      <div className="row">
        {v.questions > 0 && <Link className="btn" href={`/mock/?lesson=${v.folder}`}>Timed mock on this lesson</Link>}
        <Link className="btn ghost" href={`/viva/?lesson=${v.folder}`}>Viva cards</Link>
      </div>

      <h2>Read more (free and legal)</h2>
      <ul>
        {books.map((b) => <li key={b.url}><a href={b.url} rel="noopener" target="_blank">{b.name}</a></li>)}
        <li className="muted">Using Guyton, Ganong, Gray&apos;s, Harper or Lippincott? Chapter references are listed in the video description.</li>
      </ul>

      <div className="spread" style={{ marginTop: 26 }}>
        {k > 0 ? <Link className="btn small" href={`/lesson/${siblings[k - 1].folder}/`}>← {siblings[k - 1].title}</Link> : <span />}
        {k >= 0 && k < siblings.length - 1 ? <Link className="btn small" href={`/lesson/${siblings[k + 1].folder}/`}>{siblings[k + 1].title} →</Link> : <span />}
      </div>
    </main>
  );
}
