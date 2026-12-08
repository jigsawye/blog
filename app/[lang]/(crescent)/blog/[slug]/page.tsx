import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import path from 'node:path';
import { InlineTOC } from 'fumadocs-ui/components/inline-toc';
import { blog, getPageImage } from '@/lib/source';
import { createLocalizedMetadata } from '@/lib/metadata';
import { formatDate, localizedPath, type Locale } from '@/lib/i18n';
import { messages } from '@/lib/messages';
import { getMDXComponents } from '@/mdx-components';
import { crescentTransition, PageMotion, SharedMotion } from '../../profile';
import { ShareButton } from './page.client';
import styles from '../../crescent.module.css';

export default async function Page(props: { params: Promise<{ lang: Locale; slug: string }> }) {
  const params = await props.params;
  const text = messages[params.lang];
  const page = blog.getPage([params.slug], params.lang);

  if (!page) notFound();
  const { body: Mdx, toc } = await page.data.load();
  const date = page.data.date ?? path.basename(page.path, path.extname(page.path));

  return (
    <PageMotion>
      <main className={styles.page}>
        <article className={styles.article}>
          <Link
            href={localizedPath('/blog', params.lang)}
            transitionTypes={[crescentTransition]}
            className={styles.k}
          >
            {text.blogHeading}
          </Link>
          {/* The same title as in the Archive list. It moves from the list to here. */}
          <SharedMotion name={`post-${params.slug}`}>
            <h1 className={styles.heading}>{page.data.title}</h1>
          </SharedMotion>
          <div className={styles.meta}>
            <time dateTime={new Date(date).toISOString().slice(0, 10)}>
              {formatDate(date, params.lang)}
            </time>
            <ShareButton url={page.url} shareLabel={text.share} copiedLabel={text.copied} />
          </div>
          {page.data.description ? <p className={styles.summary}>{page.data.description}</p> : null}
          <div className={`prose ${styles.body}`}>
            <InlineTOC items={toc} />
            <Mdx components={getMDXComponents()} />
          </div>
          <Link
            href={localizedPath('/blog', params.lang)}
            transitionTypes={[crescentTransition]}
            className={styles.back}
          >
            ← {text.back}
          </Link>
        </article>
      </main>
    </PageMotion>
  );
}

export async function generateMetadata(props: {
  params: Promise<{ lang: Locale; slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = blog.getPage([params.slug], params.lang);

  if (!page) notFound();

  return createLocalizedMetadata(params.lang, `/blog/${params.slug}`, {
    title: page.data.title,
    description: page.data.description ?? page.data.title,
    openGraph: {
      images: getPageImage(page).url,
    },
    twitter: { images: getPageImage(page).url },
  });
}

export function generateStaticParams({ params }: { params: { lang: string } }): { slug: string }[] {
  return blog.getPages(params.lang).map((page) => ({
    slug: page.slugs[0],
  }));
}
