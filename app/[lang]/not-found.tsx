'use client';

import { useParams } from 'next/navigation';
import { i18n, isLocale } from '@/lib/i18n';
import { NotFoundView } from './(crescent)/not-found-view';

/** The 404 page when a page in a known route calls notFound(). */
export default function NotFound() {
  const { lang } = useParams<{ lang: string }>();
  return <NotFoundView locale={isLocale(lang) ? lang : i18n.defaultLanguage} />;
}
