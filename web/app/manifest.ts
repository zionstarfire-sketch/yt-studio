import type { MetadataRoute } from 'next';
import { SITE_NAME } from '@/lib/site';
import { BASE } from '@/lib/base';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: exam practice`,
    short_name: SITE_NAME,
    description: 'Topic quizzes, timed mocks and viva cards for health-sciences students.',
    start_url: `${BASE}/`,
    scope: `${BASE}/`,
    display: 'standalone',
    background_color: '#FAF6EE',
    theme_color: '#FAF6EE',
    icons: [
      { src: `${BASE}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${BASE}/icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
      { src: `${BASE}/icons/maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
