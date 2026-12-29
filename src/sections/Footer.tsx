import { Film } from '../components/Film';
import { INSTAGRAM, LINKEDIN, OFFICIAL_SITE, PRIVACY, TERMS } from '../data/links';
import styles from './Footer.module.css';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'How it works', href: '#how' },
      { label: 'Search', href: '#search' },
      { label: 'Catalog', href: '#catalog' },
      { label: 'Early access', href: '#access' },
    ],
  },
  {
    title: 'Follow',
    links: [
      { label: 'LinkedIn', href: LINKEDIN },
      { label: 'Instagram', href: INSTAGRAM },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Official site', href: OFFICIAL_SITE },
      { label: 'Terms', href: TERMS },
      { label: 'Privacy', href: PRIVACY },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <p className={styles.pitch}>Music licensing in one place, for the people who make scenes and the people who make songs.</p>
        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        <Film clip="dome" />
        <p>Zen Music Group</p>
      </div>

      {/* The film credit is a condition of the CC BY licence. Keep it visible. */}
      <div className={styles.credits}>
        <p>
          A design concept, not the official site. Demo tracks and artists are made up. Catalog figures and typical times are from{' '}
          <a href={OFFICIAL_SITE}>zenmusicgroup.com</a>, December 2026.
        </p>
        <p>
          Film, trimmed, cropped and mirrored: <a href="https://mango.blender.org">Tears of Steel</a> and{' '}
          <a href="https://durian.blender.org">Sintel</a>, © Blender Foundation, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>
        </p>
      </div>
    </footer>
  );
}
