import Link from 'next/link';
import SampleMock from '@/components/SampleMock';
import WaitlistForm from '@/components/WaitlistForm';
import InvitePanel from '@/components/InvitePanel';
import { DOWNLOADS, PUBLIC_VIDEOS, SUBJECTS } from '@/lib/data';
import { BASE } from '@/lib/base';
import { CREDIT } from '@/lib/site';

export default function Home() {
  const live = SUBJECTS.filter((s) => s.videos > 0);
  const sheets = DOWNLOADS.filter((d) => !d.video || PUBLIC_VIDEOS.some((v) => v.folder === d.video));
  return (
    <main>
      <section className="hero">
        <div>
          <h1>Watch the lesson. <span className="scribble">Drill the questions.</span> Know you&apos;re ready.</h1>
          <p className="lead">Free exam practice that matches our YouTube lessons in {live.map((s) => s.name.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1') || 'physiology'}: topic quizzes, timed mock exams, viva cards and one-page retention sheets.</p>
          <div className="row">
            <a className="btn primary" href="#sample">Try the free sample mock</a>
            <Link className="btn" href="/courses/">Browse the courses</Link>
          </div>
        </div>
        <img src={`${BASE}/img/theo-wave.webp`} alt="Theo, the channel's hand-drawn medical-student guide, waving" width={240} height={229} />
      </section>

      <h2>Who it&apos;s for</h2>
      <div className="card flat">
        <p style={{ marginBottom: 8 }}>University health-sciences students who want to <span className="hl">understand</span> the mechanism, not memorise a page:</p>
        <div className="row">
          {['Medicine (MBBS / MD)', 'USMLE Step 1', 'Nursing (NCLEX)', 'Pharmacy', 'Physiotherapy', 'Medical lab science', 'A-level / MCAT biology'].map((x) => <span key={x} className="pill">{x}</span>)}
        </div>
      </div>

      <h2>What you can use today, free</h2>
      <div className="grid two">
        <Link href="/courses/" className="card tile"><h3>Course map</h3><p className="muted" style={{ margin: 0 }}>Subject → sub-course → topic, in the same order as the videos.</p></Link>
        <Link href="/mock/" className="card tile"><h3>Timed mock exams</h3><p className="muted" style={{ margin: 0 }}>Countdown, flag for review, score by topic and by skill.</p></Link>
        <Link href="/viva/" className="card tile"><h3>Viva cards</h3><p className="muted" style={{ margin: 0 }}>Answer out loud, reveal the marking points, mark yourself.</p></Link>
        <Link href="/progress/" className="card tile"><h3>Progress + study timer</h3><p className="muted" style={{ margin: 0 }}>Streaks and weak topics, saved on your phone. No account needed.</p></Link>
      </div>

      <h2 id="sample">The free sample mock</h2>
      <p>Ten exam-style questions in five formats: single best answer, true/false, select all that apply, multiple true/false and fill in the gap.</p>
      <SampleMock />

      {sheets.length > 0 && (
        <>
          <h2 id="sheets">Free retention sheets</h2>
          <p>One page per lesson: the mnemonics, the numbers and the exam traps. Print it or keep it on your phone.</p>
          <ul className="clean card flat">
            {sheets.map((d) => (
              <li key={d.file} className="spread" style={{ padding: '8px 0', borderBottom: '1.5px dashed var(--line)' }}>
                <span>{d.name}</span>
                <a className="btn small" href={`${BASE}/${d.file}`} download>PDF · {d.kb > 1024 ? `${(d.kb / 1024).toFixed(1)} MB` : `${d.kb} KB`}</a>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>Coming next</h2>
      <ol className="steps">
        <li><b>Accounts and sync</b>: your progress on every device.</li>
        <li><b>Flashcards with spaced repetition</b>, an exam-date planner and a full focus mode.</li>
        <li><b>Oral viva drill</b>: the app asks out loud, listens, and marks you against the checked marking points.</li>
        <li><b>Study groups</b>: a shared timer and group mocks with your class.</li>
      </ol>

      <h2 id="invite">Studying with your class?</h2>
      <InvitePanel />

      <h2 id="waitlist">Get told when it opens</h2>
      <WaitlistForm />

      <div className="sticky">
        <span className="head">Who checks this?</span>
        {CREDIT}. Every question is checked before it goes live, and every lesson lists its sources. <Link href="/about/">How we make it</Link>
      </div>
    </main>
  );
}
