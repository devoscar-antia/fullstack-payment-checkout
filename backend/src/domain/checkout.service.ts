import { Inject, Injectable } from '@nestjs/common'
import type { PaymentGatewayPort, ProductRepositoryPort, TransactionRepositoryPort } from './ports'

@Injectable()
export class CheckoutService {
    constructor(
        @Inject('ProductRepositoryPort') private readonly products: ProductRepositoryPort,
        @Inject('TransactionRepositoryPort') private readonly transactions: TransactionRepositoryPort,
        @Inject('PaymentGatewayPort') private readonly gateway: PaymentGatewayPort,
    ) { }

    async startTransaction(productId: string, amountCents: number) {
        const product = await this.products.getById(productId)
        if (!product) throw new Error('PRODUCT_NOT_FOUND')
        if (product.stock <= 0) throw new Error('OUT_OF_STOCK')
        if (product.priceCents > amountCents) throw new Error('AMOUNT_TOO_LOW')
        const tx = await this.transactions.createPending(product.id, amountCents)
        return tx
    }

    async completePayment(transactionId: string, cardToken: string) {
        const tx = await this.transactions.getById(transactionId)
        if (!tx) throw new Error('TX_NOT_FOUND')
        if (tx.status !== 'PENDING') return tx
        const payment = await this.gateway.charge({ amountCents: tx.amountCents, cardToken })
        await this.transactions.updateStatus(tx.id, payment.status, payment.externalId)
        if (payment.status === 'APPROVED') {
            await this.products.decreaseStock(tx.productId, 1)
        }
        return { ...tx, status: payment.status, externalId: payment.externalId }
    }
}


