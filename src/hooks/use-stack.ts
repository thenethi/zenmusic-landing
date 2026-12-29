import { useEffect, useState, type RefObject } from 'react';

/**
 * For sticky cards that pile up. Writes how far each card is covered by the
 * next one (0 to 1) into its --covered property, and returns the fully covered ones.
 */
export function useStack(list: RefObject<HTMLElement | null>) {
  const [covered, setCovered] = useState<boolean[]>([]);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let queued = 0;

    const measure = () => {
      queued = 0;
      const cards = [...el.children] as HTMLElement[];
      const boxes = cards.map((card) => card.getBoundingClientRect());
      const amounts = boxes.map((box, i) => {
        const next = boxes[i + 1];
        return next ? Math.min(1, Math.max(0, (box.bottom - next.top) / box.height)) : 0;
      });
      cards.forEach((card, i) => card.style.setProperty('--covered', (amounts[i] ?? 0).toFixed(3)));
      // The edges of lower cards stay visible, so "fully" is a little less than 1.
      const next = amounts.map((amount) => amount > 0.93);
      setCovered((now) => (now.length === next.length && now.every((c, i) => c === next[i]) ? now : next));
    };
    const queue = () => {
      queued ||= requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [list]);

  return covered;
}
