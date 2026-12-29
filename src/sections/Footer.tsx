import styles from './Footer.module.css';

/** The film credit is a condition of the CC BY licence. Keep it visible. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        A design concept for ZenMusic. Demo tracks and artists are made up. Catalog figures are from{' '}
        <a href="https://www.zenmusicgroup.com/">zenmusicgroup.com</a>, December 2026.
      </p>
      <p>
        Scenes, trimmed, cropped and mirrored: <a href="https://mango.blender.org">Tears of Steel</a> and <a href="https://durian.blender.org">Sintel</a>, ©
        Blender Foundation, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>
      </p>
    </footer>
  );
}
