import { useEffect, useState, type RefObject } from 'react';

interface Options {
  /** Grows the screen, so work can start just before something is visible. */
  margin?: string;
  /** How much must be visible, from 0 to 1. */
  threshold?: number;
}

export function useInView(ref: RefObject<Element | null>, { margin = '0px', threshold = 0 }: Options = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.at(-1)?.isIntersecting ?? false),
      { rootMargin: margin, threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, margin, threshold]);

  return inView;
}
