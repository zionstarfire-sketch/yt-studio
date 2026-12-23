import type { Metadata } from 'next';
import { CORRECTIONS_EMAIL } from '@/lib/site';
export const metadata: Metadata = { title: 'Privacy' };
export default function Privacy() {
  return (
    <main>
      <h1>Privacy</h1>
      <p className="lead">Short version: we collect as little as possible and never sell it.</p>
      <h2>No account, no tracking cookies</h2>
      <p>You don&apos;t need an account. Your quiz scores, streak and study minutes are saved <b>only in your browser on this device</b> (local storage). We can&apos;t see them. Clearing your browser data deletes them; the progress page lets you download a copy.</p>
      <h2>Invite codes and link counts</h2>
      <p>Your phone gets a random <b>invite code</b> (8 letters, e.g. <code>K7QM2XPA</code>). It isn&apos;t linked to your name, email or anything else about you. If you arrive through a classmate&apos;s link, their code is saved on your device, and when you join the waitlist or finish your first quiz we add <b>one</b> to their count, once per device. They see a number, never who.</p>
      <p>On your first visit we also note which link brought you (for example &ldquo;YouTube, video description, Osmosis video&rdquo;) and add one to that link&apos;s count. That&apos;s all: <b>no cookies, no IP addresses, no device fingerprinting</b>, and no scores or answers. The counts are kept on our host (Cloudflare) so we can see which videos and invites help students find the app.</p>
      <h2>The waitlist</h2>
      <p>If you join the waitlist we store your email and, if you give them, your course, year and country, so we know which courses to build first. We use it to email you when the app opens and about big updates. One click unsubscribes. We never sell or share your details with advertisers. The list is kept by our form provider on our behalf.</p>
      <p>To see or delete what we hold about you, email <a href={`mailto:${CORRECTIONS_EMAIL}?subject=Privacy`}>{CORRECTIONS_EMAIL}</a>.</p>
      <h2>Videos</h2>
      <p>Lesson videos are embedded from YouTube in privacy-enhanced mode (youtube-nocookie.com). YouTube&apos;s own privacy policy applies when you play one.</p>
      <h2>Under 18?</h2>
      <p>Ask a parent or guardian before joining the waitlist.</p>
    </main>
  );
}
