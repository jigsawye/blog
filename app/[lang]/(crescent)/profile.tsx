import { ViewTransition, type ReactNode } from 'react';
import { zawa } from '@/lib/projects';
import styles from './crescent.module.css';

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/jigsawye' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jigsawye' },
  { name: 'Instagram', url: 'https://instagram.com/jigsaw.ye' },
];

const roles = [
  { title: 'Staff Engineer', name: 'Dcard', url: 'https://www.dcard.tw' },
  { title: 'Maintainer', name: zawa.name, url: zawa.url },
];

/** The transition type that links between Home, About and Archive carry. */
export const crescentTransition = 'crescent';

/** Content that fades out and in when you move between Home, About and Archive. */
export function PageMotion({ children }: { children: ReactNode }) {
  const motion = { [crescentTransition]: 'crescent-content', default: 'none' };
  return (
    <ViewTransition enter={motion} exit={motion} default="none">
      {children}
    </ViewTransition>
  );
}

/** Content that is on both pages. It moves from its old position to its new one. */
export function SharedMotion({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition
      name={`crescent-${name}`}
      share={{ [crescentTransition]: 'crescent-shared', default: 'none' }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/** The two role lines under the introduction. They stay in English for both languages. */
export function Roles() {
  return (
    <SharedMotion name="roles">
      <ul className={styles.roles}>
        {roles.map((role) => (
          <li key={role.name}>
            {role.title}{' '}
            <a href={role.url} target="_blank" rel="noopener noreferrer">
              @{role.name}
            </a>
          </li>
        ))}
      </ul>
    </SharedMotion>
  );
}
