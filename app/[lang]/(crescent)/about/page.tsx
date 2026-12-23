import { Fragment, type ReactNode } from 'react';
import { createLocalizedMetadata } from '@/lib/metadata';
import { experiences } from '@/lib/experience';
import type { Locale } from '@/lib/i18n';
import { messages } from '@/lib/messages';
import { PageMotion, Roles, SharedMotion, socialLinks } from '../profile';
import styles from '../crescent.module.css';

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const text = messages.en;
  return createLocalizedMetadata(lang, '/about', {
    title: messages[lang].about,
    description: text.aboutDescription,
    openGraph: { images: `/og/${lang}/about` },
    twitter: { images: `/og/${lang}/about` },
  });
}

function parseMark(part: string) {
  if (part.startsWith('**') && part.endsWith('**')) return <strong>{part.slice(2, -2)}</strong>;
  if (part.startsWith('`') && part.endsWith('`')) return <code>{part.slice(1, -1)}</code>;
  return part;
}

/** Turns **bold** and `code` marks in an experience description into elements. */
function parseDescription(text: string) {
  const nodes: ReactNode[] = [];
  // The position of a part in the text identifies it. An empty part has none of its own.
  let position = 0;
  for (const part of text.split(/(?<mark>\*\*[^*]+\*\*|`[^`]+`)/g)) {
    if (part === '') continue;
    nodes.push(<Fragment key={position}>{parseMark(part)}</Fragment>);
    position += part.length;
  }
  return nodes;
}

/** Splits the introduction before its last clause, which the heading shows in a muted color. */
function splitIntroduction(text: string) {
  const index = text.lastIndexOf('— ');
  return index === -1 ? [text, ''] : [text.slice(0, index + 2), text.slice(index + 2)];
}

// The heading, the introduction, the companies and the roles stay in English.
// The period, the location and the details of each job follow the language.
export default async function AboutPage({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const text = messages.en;
  const [lead, tail] = splitIntroduction(text.introduction);
  return (
    <PageMotion>
      <main lang="en" className={styles.page}>
        <div className={styles.wrap}>
          <div className={styles.k}>{text.aboutHeading}</div>
          <SharedMotion name="introduction">
            <h1 className={styles.heading}>
              {lead}
              <span>{tail}</span>
            </h1>
          </SharedMotion>
          <Roles />
          <nav className={styles.links}>
            {socialLinks.map((item) => (
              <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer">
                {item.name} ↗
              </a>
            ))}
          </nav>
          <section className={styles.sec} aria-label={text.experience}>
            {experiences.en.map((job, index) => {
              // The two files have the same entries in the same order (check:i18n).
              const local = experiences[lang][index];
              if (!local) throw new Error(`Missing ${lang} experience: ${job.company}`);
              return (
                <article key={`${job.company}-${job.role}`} className={styles.job}>
                  <div className={styles.when} lang={lang}>
                    <b>{local.period}</b>
                    {local.location}
                  </div>
                  <div>
                    <h2>
                      {job.company} <span>· {job.role}</span>
                    </h2>
                    <div lang={lang}>
                      {local.categories?.map((category) => (
                        <div key={category.title} className={styles.grp}>
                          <h3>{category.title}</h3>
                          {category.items.map((item) => (
                            <p key={item.title}>
                              <b>{item.title}</b>
                              {parseDescription(item.description)}
                            </p>
                          ))}
                        </div>
                      ))}
                      {local.items && (
                        <div className={styles.grp}>
                          {local.items.map((item) => (
                            <p key={item.title}>
                              <b>{item.title}</b>
                              {parseDescription(item.description)}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      </main>
    </PageMotion>
  );
}
