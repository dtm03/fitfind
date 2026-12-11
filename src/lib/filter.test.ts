import { expect, test } from 'vitest';
import { PRODUCTS } from '../data/products';
import { applyFilters, DEFAULT_FILTERS, withCategories } from './filter';

const profile = { preferredSizes: { top: 'M', bottom: '32' }, fit: {}, tolerance: 2 };
const chestAndWaist = { ...DEFAULT_FILTERS, ranges: { chest: { min: 50 }, waist: { min: 30 } } };

test('picking a category drops ranges it does not measure', () => {
  const filters = withCategories(chestAndWaist, ['jeans']);

  expect(filters.ranges).toEqual({ waist: { min: 30 } });
  expect(applyFilters(PRODUCTS, filters, profile)).not.toHaveLength(0);
});

test('clearing the categories keeps all ranges', () => {
  expect(withCategories(chestAndWaist, []).ranges).toEqual(chestAndWaist.ranges);
});
