import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';
import styles from './Button.module.css';
import { Icon } from './Icon';

interface Look {
  children: ReactNode;
  /** Black, for white backgrounds. */
  onLight?: boolean;
  /** Shorter, for the header. */
  small?: boolean;
  /** As wide as its parent. */
  wide?: boolean;
}

type Props = Look & (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

/** The main button. The disc around the arrow grows to fill the pill on hover. */
export function Button({ children, onLight, small, wide, ...rest }: Props) {
  const className = cx(styles.button, onLight && styles.onLight, small && styles.small, wide && styles.wide);
  const inside = (
    <>
      <span className={styles.label}>{children}</span>
      <span className={styles.arrow}>
        <Icon name="right" />
        <Icon name="right" />
      </span>
    </>
  );
  if (rest.href !== undefined) {
    return (
      <a {...rest} className={className}>
        {inside}
      </a>
    );
  }
  return (
    <button {...rest} className={className}>
      {inside}
    </button>
  );
}
