import { detectBrand, luhnCheck } from './card'

describe('card utils', () => {
  test('detects VISA', () => {
    expect(detectBrand('4111 1111 1111 1111')).toBe('VISA')
  })
  test('detects MASTERCARD', () => {
    expect(detectBrand('5555 5555 5555 4444')).toBe('MASTERCARD')
  })
  test('luhn valid', () => {
    expect(luhnCheck('4111 1111 1111 1111')).toBe(true)
  })
  test('luhn invalid', () => {
    expect(luhnCheck('4111 1111 1111 1112')).toBe(false)
  })
})


