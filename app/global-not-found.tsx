import type { Metadata } from 'next';
import { GlobalNotFoundView } from './global-not-found.client';
import './global.css';

export const metadata: Metadata = { title: '404 | JIGSAWYE' };

/**
 * The 404 page for a URL that matches no route. The root layout is app/[lang]/layout.tsx, so
 * Next.js cannot use it here. This file gives the full document.
 */
export default function GlobalNotFound() {
  return (
    <html lang="zh-TW" className="dark" suppressHydrationWarning>
      <body className="relative flex min-h-screen flex-col">
        <GlobalNotFoundView />
      </body>
    </html>
  );
}
