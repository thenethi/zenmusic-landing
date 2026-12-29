import { Button } from '../components/Button';
import styles from './Header.module.css';

export function Header() {
  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <header className={styles.header}>
        <a className={styles.brand} href="#main">
          Zen Music Group
        </a>
        <nav className={styles.links} aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#search">Search</a>
          <a href="#catalog">Catalog</a>
          <a href="#faq">FAQ</a>
        </nav>
        <Button small href="#access">
          Early access
        </Button>
      </header>
    </>
  );
}
