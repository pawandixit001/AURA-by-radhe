import { SITE_CONFIG } from '../config/siteConfig';

const preloaded = new Set<string>();

export const GALLERY_HERO_WEBP = '/images/gallery_hero_exhibition.webp';
export const GALLERY_HERO_JPG = '/images/gallery_hero_exhibition.jpg';

/** Converts `/images/name.jpg` to `/images/thumbs/name.webp` for fast card rendering. */
export function getGalleryThumbUrl(jpgUrl: string): string {
  const match = jpgUrl.match(/^\/images\/([^/]+)\.jpg$/);
  return match ? `/images/thumbs/${match[1]}.webp` : jpgUrl;
}

/** Converts `/images/name.jpg` to `/images/name.webp` for crisp lightbox viewing. */
export function getGalleryFullWebpUrl(jpgUrl: string): string {
  const match = jpgUrl.match(/^\/images\/([^/]+)\.jpg$/);
  return match ? `/images/${match[1]}.webp` : jpgUrl;
}

export function preloadImage(url: string): void {
  if (typeof window === 'undefined' || !url || preloaded.has(url)) return;
  preloaded.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
}

let heroPreloaded = false;

/** Preloads the gallery hero + top above-the-fold plates on nav hover/focus. */
export function preloadGalleryEntry(): void {
  if (heroPreloaded || typeof window === 'undefined') return;
  heroPreloaded = true;
  preloadImage(GALLERY_HERO_WEBP);
  const first = SITE_CONFIG.gallery[0];
  if (first) preloadImage(getGalleryFullWebpUrl(first.imageUrl));
  SITE_CONFIG.gallery.slice(1, 6).forEach((item) => {
    preloadImage(getGalleryThumbUrl(item.imageUrl));
  });
}
