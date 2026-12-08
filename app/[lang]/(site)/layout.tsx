import { notFound } from 'next/navigation';
import { SiteLayout } from '@/components/site-layout';
import { isLocale } from '@/lib/i18n';

export default async function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteLayout locale={lang}>{children}</SiteLayout>;
}
