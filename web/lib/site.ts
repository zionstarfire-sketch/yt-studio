// Site-wide settings. Set these as environment variables at build time (see README).
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Study Desk';
export const YOUTUBE_URL = process.env.NEXT_PUBLIC_YOUTUBE_URL || '';
export const WAITLIST_URL = process.env.NEXT_PUBLIC_WAITLIST_URL || '';
/** 'cors' (Formspree, Supabase, most APIs) or 'no-cors' (Google Apps Script web apps). */
export const WAITLIST_MODE = (process.env.NEXT_PUBLIC_WAITLIST_MODE || 'cors') as 'cors' | 'no-cors';
/** 'form' (url-encoded, no CORS preflight) or 'json'. */
export const WAITLIST_FORMAT = (process.env.NEXT_PUBLIC_WAITLIST_FORMAT || 'form') as 'form' | 'json';
export const CORRECTIONS_EMAIL = process.env.NEXT_PUBLIC_CORRECTIONS_EMAIL || 'corrections@example.com';
export const CREDIT = 'Written & reviewed by an MBBS medical student';
export const NOT_ADVICE = 'Educational content, not medical advice';
