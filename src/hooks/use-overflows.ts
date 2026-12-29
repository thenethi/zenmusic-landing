import { useEffect, useState, type RefObject } from 'react';

/** True while the element scrolls sideways, so it can take keyboard focus only when that is useful. */
export function useOverflows(ref: RefObject<HTMLElement | null>) {
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setOverflows(el.scrollWidth > el.clientWidth + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return overflows;
}
