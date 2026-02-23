export const USD_TO_XCD_RATE = 2.7;

export type Currency = 'USD' | 'XCD';

export function formatPrice(amountUsd: number, currency: Currency, showBoth = false): string {
  const usdFormatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountUsd);

  const xcdAmount = amountUsd * USD_TO_XCD_RATE;
  const xcdFormatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'XCD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(xcdAmount);

  if (showBoth) {
    return `${usdFormatted} | ${xcdFormatted}`;
  }
  return currency === 'USD' ? usdFormatted : xcdFormatted;
}

export function usdToXcd(amountUsd: number): number {
  return Math.round(amountUsd * USD_TO_XCD_RATE * 100) / 100;
}
