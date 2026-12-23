import type { Metadata, Viewport } from 'next';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/kalam/400.css';
import '@fontsource/kalam/700.css';
import '@fontsource/caveat/latin-700.css';
import './globals.css';
import Nav from '@/components/Nav';
import SWRegister from '@/components/SWRegister';
import PromoCapture from '@/components/PromoCapture';
import { CONFIG } from '@/lib/data';
import { SITE_NAME, CREDIT, NOT_ADVICE } from '@/lib/site';
import { BASE } from '@/lib/base';

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: physiology, anatomy & biochemistry practice`, template: `%s · ${SITE_NAME}` },
  description: 'Free exam-style practice for health-sciences students: topic quizzes, timed mock exams, viva cards and retention sheets that match the YouTube lessons. MBBS, nursing (NCLEX), USMLE and A-level.',
  manifest: `${BASE}/manifest.webmanifest`,
  icons: { icon: `${BASE}/favicon.ico`, apple: `${BASE}/icons/apple-touch-icon.png` },
};
export const viewport: Viewport = { themeColor: '#FAF6EE', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {CONFIG.showUnreviewed && (
          <div className="banner" role="status">TEST BUILD · <b>some questions are not yet reviewed</b> · do not publish</div>
        )}
        <PromoCapture />
        <Nav siteName={SITE_NAME} />
        {children}
        <footer className="foot">
          <p><strong>{CREDIT}.</strong></p>
          <p>{NOT_ADVICE}. Exam-style original questions, not real past papers.</p>
          <nav aria-label="Footer">
            <a href={`${BASE}/about/`}>About & sources</a>
            <a href={`${BASE}/privacy/`}>Privacy</a>
            <a href={`${BASE}/progress/`}>My progress</a>
          </nav>
        </footer>
        <SWRegister />
      </body>
    </html>
  );
}
