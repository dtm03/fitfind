import { render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { StoreProvider } from './StoreProvider';

afterEach(() => vi.restoreAllMocks());

test('keeps the app running when storage is blocked', () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });

  render(<StoreProvider>shop</StoreProvider>);

  expect(screen.getByText('shop')).toBeTruthy();
});
