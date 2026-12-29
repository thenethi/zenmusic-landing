import { expect, test } from 'vitest';
import { formatUsd, splitFee } from './split-fee';

test('splits by share', () => expect(splitFee(6000, [0.5, 0.25, 0.25])).toEqual([3000, 1500, 1500]));

test('every slider step adds up to the fee', () => {
  for (let fee = 1000; fee <= 20000; fee += 500) {
    expect(splitFee(fee, [0.5, 0.25, 0.25]).reduce((a, b) => a + b)).toBe(fee);
  }
});

test('uneven shares lose nothing to rounding', () => expect(splitFee(100, [1 / 3, 1 / 3, 1 / 3])).toEqual([33.34, 33.33, 33.33]));
test('formats dollars', () => expect(formatUsd(12500)).toBe('$12,500'));
