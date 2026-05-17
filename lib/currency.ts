export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.0 },
  { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92 },
  { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.79 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rate: 149.5 },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rate: 1.53 },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rate: 1.36 },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', rate: 0.88 },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', rate: 7.24 },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 83.12 },
  { code: 'MXN', symbol: '$', name: 'Mexican Peso', rate: 17.05 },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rate: 1.35 },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar', rate: 7.81 },
]

export function getCurrencySymbol(code: string): string {
  const currency = CURRENCIES.find(c => c.code === code)
  return currency?.symbol || '$'
}

export function getCurrencyName(code: string): string {
  const currency = CURRENCIES.find(c => c.code === code)
  return currency?.name || 'US Dollar'
}

export function getExchangeRate(fromCode: string, toCode: string): number {
  const fromRate = CURRENCIES.find(c => c.code === fromCode)?.rate || 1
  const toRate = CURRENCIES.find(c => c.code === toCode)?.rate || 1
  return toRate / fromRate
}

export function convertCurrency(amount: number, fromCode: string, toCode: string): number {
  const rate = getExchangeRate(fromCode, toCode)
  return amount * rate
}

export function formatCurrency(amount: number, currencyCode: string): string {
  const symbol = getCurrencySymbol(currencyCode)
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `${symbol}${formatted}`
}

export function formatCurrencyDisplay(amount: string, currencyCode: string): string {
  const numAmount = Number(amount.replace(/[$€£¥A$C$CHF₹S$HK$,]/g, ''))
  return formatCurrency(numAmount, currencyCode)
}
