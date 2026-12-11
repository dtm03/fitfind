import type { Product } from '../types';
import { PRODUCTS } from './products';

export async function loadProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 80));
  return PRODUCTS;
}
