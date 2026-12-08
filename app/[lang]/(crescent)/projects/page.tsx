import { createLocalizedMetadata } from '@/lib/metadata';
import type { Locale } from '@/lib/i18n';
import { messages } from '@/lib/messages';
import { projects } from '@/lib/projects';
import { PageMotion } from '../profile';
import styles from '../crescent.module.css';

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return createLocalizedMetadata(lang, '/projects', {
    title: messages[lang].projects,
    description: projects.map((project) => `${project.name}: ${project.description}`).join(' '),
    openGraph: { images: `/og/${lang}/projects` },
    twitter: { images: `/og/${lang}/projects` },
  });
}

// The project text stays in English for both languages, like the About page.
export default function ProjectsPage() {
  return (
    <PageMotion>
      <main lang="en" className={styles.page}>
        <div className={styles.wrap}>
          <h1 id="side-projects-heading" className={styles.heading}>
            {messages.en.projects}
          </h1>
          <ul className={`${styles.sec} ${styles.list}`}>
            {projects.map((project) => (
              <li key={project.name} className={styles.job}>
                <div className={styles.when}>{project.title}</div>
                <div>
                  <h2>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      {project.name} ↗
                    </a>
                  </h2>
                  <div className={styles.grp}>
                    <p>{project.description}</p>
                    <ul className={styles.highlights}>
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </PageMotion>
  );
}
