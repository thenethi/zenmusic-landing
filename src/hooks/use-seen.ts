import { useState, type RefObject } from 'react';
import { useInView } from './use-in-view';

/** Turns true the first time most of the element is on screen, and stays true. */
export function useSeen(ref: RefObject<Element | null>) {
  const inView = useInView(ref, { threshold: 0.6 });
  const [seen, setSeen] = useState(false);
  if (inView && !seen) setSeen(true);
  return seen;
}
