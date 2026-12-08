import { Geist, Geist_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { CrescentShell } from './layout.client';

const geist = Geist({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-geist' });
const geistMono = Geist_Mono({ subsets: ['latin'], weight: '400', variable: '--font-geist-mono' });

export default async function Layout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <CrescentShell locale={lang} className={`${geist.variable} ${geistMono.variable}`}>
      {children}
    </CrescentShell>
  );
}
