import type { ServicePageId } from './insectraData';

/**
 * Exact URL paths used by the live aljazeerahpestcontrol.ae site (from its sitemap),
 * so existing backlinks keep resolving after the switch. Do not change without a redirect.
 */
export const PAGE_PATHS: Record<ServicePageId, string> = {
  'general-pest-control': '/pest-control/',
  'cockroach-pest-control': '/cockroach-pest-control/',
  'ant-pest-control': '/ant-pest-control/',
  'bed-bug-pest-control': '/bed-bug-pest-control/',
  'termite-control': '/termite-control/',
  'rat-control': '/rat-pest-control-service/',
  'pest-mosquito-control': '/pest-mosquito-control/',
  'flies-control': '/flies-pest-control/',
  'bird-pest-control': '/bird-pest-control-dubai/',
  'honey-bee-control': '/honey-bee-control-services/',
  'lizards-pest-control': '/lizard-pest-control-dubai/',
  'wasp-control': '/wasp-control-services/',
  'snake-control': '/snake-control/',
  cleaning: '/cleaning/',
  'general-cleaning': '/cleaning/general-cleaning/',
  'villa-cleaning': '/cleaning/general-cleaning/villa-cleaning/',
  'glass-cleaning': '/cleaning/general-cleaning/glass-cleaning/',
  'water-tank-cleaning': '/cleaning/general-cleaning/water-tank-cleaning/',
  'elevator-cleaning': '/cleaning/elevator-cleaning/',
  'elevator-polishing': '/cleaning/elevator-cleaning/elevator-polishing/',
  'paper-removal': '/cleaning/elevator-cleaning/paper-removal/',
};

const normalize = (p: string) => (p.endsWith('/') ? p : p + '/').toLowerCase();

const PATH_TO_ID = new Map<string, ServicePageId>(
  (Object.entries(PAGE_PATHS) as [ServicePageId, string][]).map(([id, path]) => [path, id])
);

export const pathForPage = (id: 'home' | ServicePageId): string =>
  id === 'home' ? '/' : PAGE_PATHS[id];

export const pageForPath = (pathname: string): 'home' | ServicePageId =>
  PATH_TO_ID.get(normalize(pathname)) ?? 'home';
