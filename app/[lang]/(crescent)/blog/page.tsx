import Link from 'next/link';
import { PathUtils } from 'fumadocs-core/source';
import { blog } from '@/lib/source';
import { createLocalizedMetadata } from '@/lib/metadata';
import type { Locale } from '@/lib/i18n';
import { messages } from '@/lib/messages';
import { crescentTransition, PageMotion, SharedMotion } from '../profile';
import styles from '../crescent.module.css';

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const text = messages[lang];
  return createLocalizedMetadata(lang, '/blog', {
    title: text.blog,
    description: text.blogDescription,
    openGraph: { images: `/og/${lang}/blog` },
    twitter: { images: `/og/${lang}/blog` },
  });
}

function publishedOn(page: ReturnType<typeof blog.getPages>[number]) {
  const name = PathUtils.basename(page.path, PathUtils.extname(page.path));
  return new Date(page.data.date ?? name.slice(0, 10)).toISOString().slice(0, 10);
}

export default async function ArchivePage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const text = messages[lang];
  const posts = blog
    .getPages(lang)
    .map((page) => ({ page, date: publishedOn(page) }))
    .sort((a, b) => b.date.localeCompare(a.date));
  const years = Map.groupBy(posts, (post) => post.date.slice(0, 4));

  return (
    <PageMotion>
      <main className={styles.page}>
        <div className={styles.wrap}>
          <div className={styles.k}>{text.blogHeading}</div>
          <h1 className={styles.heading}>{text.blogDescription}</h1>
          <div className={styles.sec}>
            {[...years].map(([year, items]) => (
              <section key={year} className={styles.yr} aria-label={year}>
                <span>{year}</span>
                <div>
                  {items.map(({ page, date }) => (
                    <Link
                      key={page.url}
                      href={page.url}
                      transitionTypes={[crescentTransition]}
                      className={styles.post}
                    >
                      {/* The same title as on the article page. It moves to there. */}
                      <SharedMotion name={`post-${page.slugs[0]}`}>
                        <b>{page.data.title}</b>
                      </SharedMotion>
                      <span>{date.slice(5).replace('-', '.')}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </PageMotion>
  );
}
