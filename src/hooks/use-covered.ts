import { useEffect, useState, type RefObject } from 'react';

/** True when the next sibling has slid all the way over this element. */
export function useCovered(ref: RefObject<Element | null>) {
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const next = ref.current?.nextElementSibling;
    if (!next) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        // Once the next one reaches the top, it hides this one for good.
        if (entry) setCovered(entry.boundingClientRect.top <= 1);
      },
      { threshold: [0, 0.98, 1] },
    );
    observer.observe(next);
    return () => observer.disconnect();
  }, [ref]);

  return covered;
}
