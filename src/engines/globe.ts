import type { Globe } from 'cobe';

type Place = [latitude: number, longitude: number];

/** Decoration only: large cities spread around the world, not offices or customers. */
const LOS_ANGELES: Place = [34.05, -118.24];
const NEW_YORK: Place = [40.71, -74.01];
const SAO_PAULO: Place = [-23.55, -46.63];
const LONDON: Place = [51.51, -0.13];
const LAGOS: Place = [6.52, 3.38];
const MUMBAI: Place = [19.08, 72.88];
const SEOUL: Place = [37.57, 126.98];
const SYDNEY: Place = [-33.87, 151.21];

const PLACES = [LOS_ANGELES, NEW_YORK, SAO_PAULO, LONDON, LAGOS, MUMBAI, SEOUL, SYDNEY];
const ROUTES: [Place, Place][] = [
  [LOS_ANGELES, NEW_YORK],
  [NEW_YORK, LONDON],
  [SAO_PAULO, LAGOS],
  [LONDON, MUMBAI],
  [MUMBAI, SEOUL],
  [SEOUL, SYDNEY],
];

const BLUE: [number, number, number] = [0.05, 0.65, 0.91]; // --blue

/** Puts a white dotted globe in the box. The library is fetched only when this is called. */
export async function createGlobe(canvas: HTMLCanvasElement, size: number): Promise<Globe> {
  const { default: create } = await import('cobe');
  return create(canvas, {
    width: size,
    height: size,
    devicePixelRatio: Math.min(window.devicePixelRatio, 2),
    phi: 0,
    theta: 0.28,
    dark: 0,
    diffuse: 0.5,
    mapSamples: 18000,
    mapBrightness: 1.3,
    baseColor: [1, 1, 1],
    glowColor: [1, 1, 1],
    markerColor: BLUE,
    markers: PLACES.map((location) => ({ location, size: 0.045 })),
    markerElevation: 0,
    arcs: ROUTES.map(([from, to]) => ({ from, to })),
    arcColor: BLUE,
    arcWidth: 0.4,
    arcHeight: 0.22,
  });
}
