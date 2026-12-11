export type Category = 'tshirt' | 'shirt' | 'hoodie' | 'jacket' | 'pants' | 'jeans' | 'shorts';
export type CategoryGroup = 'top' | 'bottom';

export type MeasurementKey =
  | 'chest'
  | 'shoulder'
  | 'length'
  | 'sleeve'
  | 'waist'
  | 'hip'
  | 'inseam'
  | 'rise'
  | 'thigh'
  | 'legOpening';

export type Measurements = Partial<Record<MeasurementKey, number>>;

type FitStyle = 'slim' | 'regular' | 'relaxed' | 'oversized';

export type Fiber = 'cotton' | 'wool' | 'linen' | 'polyester' | 'elastane' | 'viscose' | 'nylon';

export interface ProductEthics {
  fairTrade: boolean;
  organic: boolean;
  recycled: boolean;
}

export interface SizeVariant {
  size: string;
  measurements: Measurements;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  color: string;
  colorHex: string;
  material: string;
  fibers: Fiber[];
  originCountry: string;
  ethics: ProductEthics;
  fit: FitStyle;
  description: string;
  variants: SizeVariant[];
  imageUrl?: string;
  source: { shop: string; url: string };
}

export interface Need {
  id: string;
  category: Category;
  note: string;
  maxPrice?: number;
  done: boolean;
}

export interface Profile {
  preferredSizes: Record<CategoryGroup, string>;
  fit: Partial<Record<Category, Measurements>>;
  tolerance: number;
}
