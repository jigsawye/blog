import { createLocalizedMetadata } from '@/lib/metadata';
import type { Locale } from '@/lib/i18n';
import { messages } from '@/lib/messages';
import { PageMotion, Roles, SharedMotion, socialLinks } from './profile';
import styles from './crescent.module.css';

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return createLocalizedMetadata(lang, '/', {
    description: messages.en.homeDescription,
    openGraph: { images: `/og/${lang}/home` },
    twitter: { images: `/og/${lang}/home` },
  });
}

export default function HomePage() {
  const text = messages.en;
  return (
    <PageMotion>
      <main lang="en" className={styles.home}>
        <div className={styles.txt}>
          <h1 className={styles.title}>{text.greeting}</h1>
          <SharedMotion name="introduction">
            <p className={styles.lede}>{text.introduction}</p>
          </SharedMotion>
          <Roles />
          <nav className={styles.links}>
            {socialLinks.map((item) => (
              <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer">
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </main>
    </PageMotion>
  );
}
