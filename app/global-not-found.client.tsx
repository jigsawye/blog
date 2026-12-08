'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { SiteProvider } from '@/components/site-provider';
import { i18n } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';
import { NotFoundView } from './[lang]/(crescent)/not-found-view';

/** The 404 page for a URL that matches no route. The language comes from the URL. */
export function GlobalNotFoundView() {
  const pathname = usePathname() ?? '/';
  const locale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : i18n.defaultLanguage;
  // The document is static, so set its language here.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return (
    <SiteProvider
      locale={locale}
      search={{ enabled: false }}
      theme={{ forcedTheme: 'dark', defaultTheme: 'dark', enableSystem: false }}
      i18n={i18nProvider(translations, locale)}
    >
      <NotFoundView locale={locale} />
    </SiteProvider>
  );
}
