import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cx } from '../lib/cx';
import styles from './Shot.module.css';

interface Props extends ComponentPropsWithRef<'section'> {
  as?: 'section' | 'li' | 'div';
  /** What fills the frame, usually a Film. */
  backdrop: ReactNode;
}

/** A full-screen frame: backdrop, shade, then content along the bottom. */
export function Shot({ as = 'section', backdrop, className, children, ...rest }: Props) {
  const Tag = as as 'section';
  return (
    <Tag className={cx(styles.shot, className)} {...rest}>
      {backdrop}
      <div className={styles.shade} />
      {children}
    </Tag>
  );
}
