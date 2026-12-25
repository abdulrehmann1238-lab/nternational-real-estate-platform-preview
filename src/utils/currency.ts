import type { CurrencyCode } from '../types';

// Fixed illustrative demo exchange rates relative to AED
export const EXCHANGE_RATES: Record<CurrencyCode, number> = {
  AED: 1,
  USD: 0.27229,
  EUR: 0.2515,
  GBP: 0.2145,
  SAR: 1.0211,
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  AED: 'AED',
  USD: 'USD $',
  EUR: 'EUR €',
  GBP: 'GBP £',
  SAR: 'SAR',
};

export function convertPrice(amount: number, from: CurrencyCode, to: CurrencyCode): number {
  const inAED = amount / EXCHANGE_RATES[from];
  return Math.round(inAED * EXCHANGE_RATES[to]);
}

export function formatPrice(amount: number, from: CurrencyCode, to: CurrencyCode): string {
  const converted = convertPrice(amount, from, to);
  return `${CURRENCY_SYMBOLS[to]} ${converted.toLocaleString('en-US')}`;
}

export function formatCompactPrice(amount: number, from: CurrencyCode, to: CurrencyCode): string {
  const converted = convertPrice(amount, from, to);
  if (converted >= 1_000_000) {
    return `${to} ${(converted / 1_000_000).toFixed(2).replace(/\.00$/, '')}M`;
  }
  if (converted >= 1_000) {
    return `${to} ${Math.round(converted / 1_000)}K`;
  }
  return `${to} ${converted.toLocaleString('en-US')}`;
}
