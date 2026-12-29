import { useEffect } from 'react';
import { startSmoothScroll } from '../engines/smooth-scroll';
import { usePageReady } from '../state/page-ready';

export function useSmoothScroll() {
  const ready = usePageReady();
  useEffect(() => (ready ? startSmoothScroll() : undefined), [ready]);
}
