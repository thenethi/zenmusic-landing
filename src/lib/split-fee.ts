/**
 * Splits a fee by share in whole cents. Rounding leftovers go to the first
 * owner, so the parts always add up to exactly what was paid.
 */
export function splitFee(dollars: number, shares: number[]): number[] {
  const cents = Math.round(dollars * 100);
  const parts = shares.map((share) => Math.floor(cents * share));
  const left = cents - parts.reduce((sum, part) => sum + part, 0);
  return parts.map((part, i) => (part + (i === 0 ? left : 0)) / 100);
}

export const formatUsd = (dollars: number) =>
  dollars.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 });
