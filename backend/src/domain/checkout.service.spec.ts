import { CheckoutService } from './checkout.service'

const productRepo = {
  getById: jest.fn(),
  decreaseStock: jest.fn(),
}

const txRepo = {
  createPending: jest.fn(),
  getById: jest.fn(),
  updateStatus: jest.fn(),
}

const gateway = {
  charge: jest.fn(),
}

const service = new CheckoutService(productRepo as any, txRepo as any, gateway as any)

beforeEach(() => {
  jest.resetAllMocks()
})

test('startTransaction validates product and stock', async () => {
  productRepo.getById.mockResolvedValueOnce(null)
  await expect(service.startTransaction('x', 100)).rejects.toThrow('PRODUCT_NOT_FOUND')

  productRepo.getById.mockResolvedValueOnce({ id: 'p1', priceCents: 1000, stock: 0 })
  await expect(service.startTransaction('p1', 1000)).rejects.toThrow('OUT_OF_STOCK')

  productRepo.getById.mockResolvedValueOnce({ id: 'p1', priceCents: 1000, stock: 2 })
  txRepo.createPending.mockResolvedValueOnce({ id: 't1', productId: 'p1', amountCents: 1000, status: 'PENDING' })
  const tx = await service.startTransaction('p1', 1000)
  expect(tx.id).toBe('t1')
})

test('completePayment updates tx and decreases stock on APPROVED', async () => {
  txRepo.getById.mockResolvedValueOnce({ id: 't1', productId: 'p1', amountCents: 1000, status: 'PENDING' })
  gateway.charge.mockResolvedValueOnce({ externalId: 'w1', status: 'APPROVED' })
  await service.completePayment('t1', 'cardTok')
  expect(txRepo.updateStatus).toHaveBeenCalledWith('t1', 'APPROVED', 'w1')
  expect(productRepo.decreaseStock).toHaveBeenCalledWith('p1', 1)
})


