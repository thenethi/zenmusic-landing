import styles from './Header.module.css';

export function Header() {
  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <header className={styles.header}>
        <span className={styles.brand}>ZenMusic</span>
        <nav aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#search">Search</a>
          <a href="#access">Early access</a>
        </nav>
      </header>
    </>
  );
}
