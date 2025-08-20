import reducer, { setProduct, setCard, setDelivery, setSummary, setBackendTransactionId, setWompiTransactionId, setStatus, resetCheckout } from './checkoutSlice'

test('checkout reducer basic flow', () => {
  const initial = reducer(undefined, { type: 'init' } as any)
  const product = { id: 'p1', name: 'X', description: 'd', price: 1000, stock: 2 }
  const state1 = reducer(initial, setProduct(product as any))
  expect(state1.product?.id).toBe('p1')

  const state2 = reducer(state1, setCard({ cardHolder: 'A', cardNumber: '4111111111111111', expiryMonth: '12', expiryYear: '30', cvv: '123', brand: 'VISA' }))
  expect(state2.card?.brand).toBe('VISA')

  const state3 = reducer(state2, setDelivery({ fullName: 'A', addressLine1: 'B', city: 'C', state: 'D', postalCode: '000', phone: '123' }))
  expect(state3.delivery?.city).toBe('C')

  const reset = reducer(state3, resetCheckout())
  expect(reset.product).toBeNull()
  
  // After reset, set other fields to cover reducers
  const afterReset1 = reducer(reset, setSummary({ productAmount: 1000, baseCharge: 500, shippingCost: 1000, total: 2500 }))
  expect(afterReset1.summary?.total).toBe(2500)

  const afterReset2 = reducer(afterReset1, setBackendTransactionId('tx-back-1'))
  expect(afterReset2.backendTransactionId).toBe('tx-back-1')

  const afterReset3 = reducer(afterReset2, setWompiTransactionId('tx-wompi-1'))
  expect(afterReset3.wompiTransactionId).toBe('tx-wompi-1')

  const afterReset4 = reducer(afterReset3, setStatus('PENDING'))
  expect(afterReset4.status).toBe('PENDING')
})


