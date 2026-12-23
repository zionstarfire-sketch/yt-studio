import type { Metadata } from 'next';
import Link from 'next/link';
import { CREDIT, NOT_ADVICE, CORRECTIONS_EMAIL, SITE_NAME } from '@/lib/site';
import { BASE } from '@/lib/base';
export const metadata: Metadata = { title: 'About, sources and corrections' };
export default function About() {
  return (
    <main>
      <h1>About {SITE_NAME}</h1>
      <div className="hero" style={{ gridTemplateColumns: 'auto' }}>
        <p className="lead" style={{ margin: 0 }}>{SITE_NAME} is the practice side of a YouTube channel for university health-sciences students. The videos explain the mechanism; this app lets you drill it until it sticks.</p>
      </div>
      <h2>Who makes it</h2>
      <p>{CREDIT}. The channel is faceless and the guide in the videos, Theo, is a drawn character, a medical student like our viewers. Nobody here is presented as a doctor or a specialist, and nothing here replaces your lecturers, your textbooks or your exam board&apos;s official material.</p>
      <p>AI tools help with production (drafting questions from the scripts, voice, animation), and every question and script is checked by the student author before it goes live. Questions that haven&apos;t been checked are not shown.</p>
      <h2>Sources</h2>
      <p>Each lesson is written from standard textbooks (Guyton &amp; Hall, Ganong, Boron &amp; Boulpaep, Gray&apos;s, Snell, Harper, Lippincott) and peer-reviewed papers where numbers matter. Every video lists its sources on the end screen and in the description. We link to free, legal books (OpenStax, LibreTexts, NCBI Bookshelf) and never host copyrighted textbooks.</p>
      <p>All questions are original and exam-<i>style</i>. They are not real NCLEX, USMLE or university past papers.</p>
      <h2>Found a mistake?</h2>
      <p>Tell us and we&apos;ll fix it and credit the correction in the next video&apos;s pinned comment if you like: <a href={`mailto:${CORRECTIONS_EMAIL}?subject=Correction`}>{CORRECTIONS_EMAIL}</a>. Please include the lesson or question ID (e.g. <code>phys-0104-013</code>).</p>
      <div className="sticky"><span className="head">{NOT_ADVICE}</span>We teach how the body works. For any health question about yourself or someone else, see a qualified clinician.</div>
      <p><Link href="/privacy/">Privacy</Link> · <a href={`${BASE}/`}>Home</a></p>
    </main>
  );
}
