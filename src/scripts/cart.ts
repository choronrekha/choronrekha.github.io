/**
 * Client-side bag stored in localStorage. No backend.
 * Every change dispatches `cart:change` on window with the new items as detail.
 * Other tabs stay in sync through the `storage` event.
 */
import type { LiteProduct } from '../lib/catalog';
import { site } from '../data/site';

export interface CartItem {
  slug: string;
  size: number;
  qty: number;
}

const KEY = 'cr-bag-v1';
const MAX_QTY = site.maxQtyPerLine;

export const lineKey = (item: Pick<CartItem, 'slug' | 'size'>) => `${item.slug}:${item.size}`;

function read(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && i.slug && i.size && i.qty > 0) : [];
  } catch {
    return [];
  }
}

function write(items: CartItem[]): CartItem[] {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage full or blocked: the bag still works for this page view */
  }
  window.dispatchEvent(new CustomEvent<CartItem[]>('cart:change', { detail: items }));
  return items;
}

const clamp = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(n)));

export const getCart = (): CartItem[] => read();

export const count = (items = read()): number => items.reduce((sum, i) => sum + i.qty, 0);

export function addItem(item: CartItem): CartItem[] {
  const items = read();
  const existing = items.find((i) => lineKey(i) === lineKey(item));
  const next = existing
    ? items.map((i) => (i === existing ? { ...i, qty: clamp(i.qty + item.qty) } : i))
    : [...items, { ...item, qty: clamp(item.qty) }];
  return write(next.filter((i) => i.qty > 0));
}

export function setQty(key: string, qty: number): CartItem[] {
  const next = read()
    .map((i) => (lineKey(i) === key ? { ...i, qty: clamp(qty) } : i))
    .filter((i) => i.qty > 0);
  return write(next);
}

export const removeItem = (key: string): CartItem[] => write(read().filter((i) => lineKey(i) !== key));

export const clearCart = (): CartItem[] => write([]);

/** Calls fn now and on every change (this tab or another). Returns an unsubscribe function. */
export function subscribe(fn: (items: CartItem[]) => void): () => void {
  const onChange = (e: Event) => fn((e as CustomEvent<CartItem[]>).detail);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) fn(read());
  };
  window.addEventListener('cart:change', onChange);
  window.addEventListener('storage', onStorage);
  fn(read());
  return () => {
    window.removeEventListener('cart:change', onChange);
    window.removeEventListener('storage', onStorage);
  };
}

/** Product data embedded by CartDrawer.astro in <script type="application/json" id="catalog-data">. */
let catalogCache: Map<string, LiteProduct> | null = null;
export function catalog(): Map<string, LiteProduct> {
  if (catalogCache) return catalogCache;
  const el = document.getElementById('catalog-data');
  const list: LiteProduct[] = el?.textContent ? JSON.parse(el.textContent) : [];
  catalogCache = new Map(list.map((p) => [p.slug, p]));
  return catalogCache;
}

export interface PricedLine extends CartItem {
  key: string;
  product: LiteProduct;
  lineTotal: number;
}

/** Bag lines joined with product data; unknown slugs (removed products) are dropped. */
export function priced(items = read()): PricedLine[] {
  const cat = catalog();
  return items.flatMap((i) => {
    const product = cat.get(i.slug);
    return product ? [{ ...i, key: lineKey(i), product, lineTotal: product.price * i.qty }] : [];
  });
}

export const subtotal = (lines: PricedLine[]): number => lines.reduce((s, l) => s + l.lineTotal, 0);

/** Ask the layout to open the bag drawer. */
export const openBag = () => window.dispatchEvent(new CustomEvent('cart:open'));
