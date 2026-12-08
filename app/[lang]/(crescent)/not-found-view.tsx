'use client';

import Link from 'next/link';
import { localizedPath, type Locale } from '@/lib/i18n';
import { messages } from '@/lib/messages';
import { fontVariables } from './fonts';
import { CrescentShell } from './layout.client';
import styles from './crescent.module.css';

/** The 404 page in the crescent layout. */
export function NotFoundView({ locale }: { locale: Locale }) {
  const text = messages[locale];
  return (
    <CrescentShell locale={locale} className={fontVariables}>
      <main className={styles.page}>
        <div className={styles.wrap}>
          <div className={styles.k}>404</div>
          <h1 className={styles.heading}>{text.notFound}</h1>
          <p className={styles.summary}>{text.notFoundDescription}</p>
          <Link href={localizedPath('/', locale)} className={styles.back}>
            ← {text.home}
          </Link>
        </div>
      </main>
    </CrescentShell>
  );
}
