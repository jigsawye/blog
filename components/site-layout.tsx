import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { AlbumIcon, UserIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';
import { messages } from '@/lib/messages';

export function SiteLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const text = messages[locale];
  return (
    <HomeLayout
      {...baseOptions(locale)}
      links={[
        {
          icon: <AlbumIcon />,
          text: text.blog,
          url: localizedPath('/blog', locale),
          active: 'nested-url',
        },
        {
          icon: <UserIcon />,
          text: text.about,
          url: localizedPath('/about', locale),
          active: 'nested-url',
        },
      ]}
    >
      {children}
    </HomeLayout>
  );
}
