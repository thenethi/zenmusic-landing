const PATHS = {
  play: 'M6 3v18l15-9z',
  pause: 'M5 4h5v16H5zM14 4h5v16h-5z',
  next: 'M17 4h3v16h-3zM4 4v16l12-8z',
  search: 'M10 3a7 7 0 1 0 4.2 12.6l5 5 1.9-1.9-5-5A7 7 0 0 0 10 3zm0 2.6a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8z',
  right: 'M13 4.6l7.4 7.4-7.4 7.4-1.8-1.8 4.3-4.3H3.6v-2.6h11.9l-4.3-4.3z',
  up: 'M10.4 21V7.6L5 13l-2-2 9-9 9 9-2 2-5.4-5.4V21z',
};

export const Icon = ({ name }: { name: keyof typeof PATHS }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
);
