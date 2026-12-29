/**
 * Eases mouse wheel scrolling. Touch screens keep their own native feel, and
 * reduced motion keeps scrolling untouched. Loads after the page is ready.
 */
export function startSmoothScroll(): () => void {
  const wanted = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
  if (!wanted) return () => undefined;

  let stop: (() => void) | null = null;
  let cancelled = false;

  void import('lenis').then(({ default: Lenis }) => {
    if (cancelled) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    stop = () => lenis.destroy();
  });

  return () => {
    cancelled = true;
    stop?.();
  };
}
