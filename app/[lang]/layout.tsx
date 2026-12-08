import { translations } from '@/lib/layout.shared';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { i18n, isLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { SiteProvider } from '@/components/site-provider';
import type { ReactNode } from 'react';
import { createMetadata, baseUrl } from '@/lib/metadata';
import '../global.css';

export const metadata = createMetadata({
  title: {
    template: '%s | JIGSAWYE',
    default: 'JIGSAWYE',
  },
  metadataBase: baseUrl,
});

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="relative flex min-h-screen flex-col">
        <SiteProvider
          locale={lang}
          search={{ enabled: false }}
          // The site has one dark theme. There is no theme switch.
          theme={{ forcedTheme: 'dark', defaultTheme: 'dark', enableSystem: false }}
          i18n={i18nProvider(translations, lang)}
        >
          {children}
        </SiteProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
