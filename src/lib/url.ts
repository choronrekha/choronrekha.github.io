import type { Photo } from './types';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Base-aware internal URL. The site lives under /choronrekha on GitHub Pages, so every
 * internal href and asset path goes through here. Page paths get a trailing slash to
 * avoid a redirect on GitHub Pages.
 */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  const [pathname, rest = ''] = p.split(/(?=[?#])/);
  const lastSegment = pathname.split('/').pop() ?? '';
  const needsSlash = !pathname.endsWith('/') && !lastSegment.includes('.');
  return `${BASE}${pathname}${needsSlash ? '/' : ''}${rest}`;
}

export type Ratio = '4/5' | '1/1' | '3/2' | '16/9' | '3/4' | '2/3' | '5/4' | '21/9';

const ratioToNumber = (r: Ratio) => {
  const [w, h] = r.split('/').map(Number);
  return w / h;
};

/** Unsplash (imgix) sized URL. */
export function img(photo: Photo, width: number, ratio?: Ratio): string {
  const params = new URLSearchParams({ w: String(width), q: '72', auto: 'format', fit: 'crop' });
  if (ratio) params.set('h', String(Math.round(width / ratioToNumber(ratio))));
  return `${photo.src}?${params}`;
}

export function srcset(photo: Photo, ratio?: Ratio, widths = [400, 640, 900, 1200, 1600]): string {
  return widths.map((w) => `${img(photo, w, ratio)} ${w}w`).join(', ');
}

export function dims(width: number, ratio: Ratio) {
  return { width, height: Math.round(width / ratioToNumber(ratio)) };
}
