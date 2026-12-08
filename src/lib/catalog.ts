import { products } from '../data/products';
import photos from '../data/photos.json';
import type { CategorySlug, Photo, Product } from './types';
import { img, url } from './url';

export interface Category {
  slug: CategorySlug;
  /** Short nav label. */
  label: string;
  /** Page title. */
  title: string;
}

export const categories: Category[] = [
  { slug: 'men', label: 'Men', title: 'Men’s leather' },
  { slug: 'women', label: 'Women', title: 'Women’s' },
  { slug: 'sandals', label: 'Sandals', title: 'Sandals & chappals' },
  { slug: 'sneakers', label: 'Sneakers', title: 'Sneakers' },
];

const productPhotos = photos.products as Record<string, Photo[]>;
export const brandPhotos = photos.brand as Record<'hero' | 'men' | 'women' | 'sandals' | 'sneakers' | 'story', Photo>;

export const getProducts = (): Product[] => products;
export const getProduct = (slug: string): Product | undefined => products.find((p) => p.slug === slug);
export const getByCategory = (cat: CategorySlug): Product[] => products.filter((p) => p.category === cat);
export const getFeatured = (): Product[] => products.filter((p) => p.featured);
export const getCategory = (slug: string): Category | undefined => categories.find((c) => c.slug === slug);
export const imagesFor = (slug: string): Photo[] => productPhotos[slug] ?? [];

/** Other products to suggest on a product page: same category first, then the rest. */
export function related(product: Product, count = 4): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  const same = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, count);
}

/** Minimal product data embedded in pages for the client-side bag and checkout. */
export interface LiteProduct {
  slug: string;
  name: string;
  price: number;
  color: string;
  thumb: string;
  href: string;
}

export function liteCatalog(): LiteProduct[] {
  return products.map((p) => {
    const first = imagesFor(p.slug)[0];
    return {
      slug: p.slug,
      name: p.name,
      price: p.price,
      color: p.color,
      thumb: first ? img(first, 240, '4/5') : '',
      href: url(`/products/${p.slug}/`),
    };
  });
}
