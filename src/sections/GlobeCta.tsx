import { Button } from '../components/Button';
import { Globe } from '../components/Globe';
import ui from '../components/ui.module.css';
import styles from './GlobeCta.module.css';

export function GlobeCta() {
  return (
    <section id="start" className={ui.dark} aria-labelledby="start-title">
      <div className={styles.card}>
        <div className={styles.say}>
          <h2 id="start-title">Your next song is out there.</h2>
          <p>Describe the scene, hear what fits, and license it from the people who own it, wherever they are.</p>
          <Button href="#access">Request early access</Button>
        </div>
        <Globe className={styles.globe} />
      </div>
    </section>
  );
}
