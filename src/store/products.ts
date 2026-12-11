import { createContext, useContext } from 'react';
import type { Product } from '../types';

export interface ProductsState {
  products: Product[];
  byId: Map<string, Product>;
  brands: string[];
  origins: string[];
  loading: boolean;
  error?: string;
}

export const ProductsContext = createContext<ProductsState | null>(null);

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used inside <ProductsProvider>');
  return ctx;
}
