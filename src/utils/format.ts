/**
 * Format a date value using Intl.DateTimeFormat.
 *
 * @param date  - Date | string | number
 * @param locale - defaults to 'vi-VN'
 * @param options - Intl.DateTimeFormatOptions
 */
export function formatDate(
  date: Date | string | number,
  locale: string = 'vi-VN',
  options?: Intl.DateTimeFormatOptions,
): string {
  const d = date instanceof Date ? date : new Date(date)
  return new Intl.DateTimeFormat(locale, options).format(d)
}

/**
 * Format a number as currency.
 *
 * @param amount   - numeric value
 * @param locale   - defaults to 'vi-VN'
 * @param currency - defaults to 'VND'
 */
export function formatCurrency(
  amount: number,
  locale: string = 'vi-VN',
  currency: string = 'VND',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount)
}

/**
 * Truncate a string to maxLength, appending '…' if truncated.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 1) + '…'
}
