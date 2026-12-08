export type CategorySlug = 'men' | 'women' | 'sandals' | 'sneakers';

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  /** One short line shown on cards, e.g. "Plain-toe leather derby". */
  kind: string;
  color: string;
  /** Price in BDT, whole taka. */
  price: number;
  /** EU sizes offered. */
  sizes: number[];
  /** Marks the product for the home page "new" rail. */
  featured?: boolean;
  /** 2-3 sentences: what it is, how it wears, who it is for. */
  description: string;
  /** How it fits relative to usual size, one sentence. */
  fit: string;
  /** Plain materials list, e.g. ["Leather upper", "Leather lining", "Rubber sole"]. */
  materials: string[];
  /** 2-3 short care instructions. */
  care: string[];
}

export interface Photo {
  /** Unsplash photo id (the part after images.unsplash.com/photo-). */
  id: string;
  /** Full images.unsplash.com base URL without query string. */
  src: string;
  alt: string;
  /** Photographer name and profile URL, for the credits page. */
  credit: string;
  creditUrl: string;
  /** Unsplash photo page URL. */
  page: string;
}
