'use client';
import { useEffect } from 'react';
import { capture } from '@/lib/promo';

/** Keeps the first visit's utm tags / invite code on this device and sends one anonymous count. */
export default function PromoCapture() {
  useEffect(() => {
    if (/\/(record|stats)\/?$/.test(location.pathname)) return; // owner-only pages: not a student visit
    try { capture(); } catch { /* storage blocked: the app still works */ } }, []);
  return null;
}
