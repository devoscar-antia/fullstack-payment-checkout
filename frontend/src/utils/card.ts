export type CardBrand = 'VISA' | 'MASTERCARD' | 'UNKNOWN'

export function luhnCheck(num: string): boolean {
  const sanitized = num.replace(/\D/g, '')
  if (sanitized.length < 12) return false
  let sum = 0
  let shouldDouble = false
  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized.charAt(i), 10)
    if (shouldDouble) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
    shouldDouble = !shouldDouble
  }
  return sum % 10 === 0
}

export function detectBrand(number: string): CardBrand {
  const n = number.replace(/\s+/g, '')
  if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(n)) return 'VISA'
  if (/^(5[1-5][0-9]{14})$/.test(n)) return 'MASTERCARD'
  return 'UNKNOWN'
}


