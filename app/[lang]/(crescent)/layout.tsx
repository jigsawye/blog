import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { fontVariables } from './fonts';
import { CrescentShell } from './layout.client';

export default async function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <CrescentShell locale={lang} className={fontVariables}>
      {children}
    </CrescentShell>
  );
}
