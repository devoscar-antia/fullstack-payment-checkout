import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma.service'
import { TransactionRepositoryPort } from '../../domain/ports'

@Injectable()
export class PrismaTransactionRepository implements TransactionRepositoryPort {
    constructor(private readonly prisma: PrismaService) {}

    async createPending(productId: string, amountCents: number) {
        const created = await this.prisma.transaction.create({ data: { productId, amountCents, status: 'PENDING' } })
        return { id: created.id, productId, amountCents, status: 'PENDING' as const }
    }

    async updateStatus(id: string, status: any, externalId?: string) {
        await this.prisma.transaction.update({ where: { id }, data: { status, externalId } })
    }

    async getById(id: string) {
        const tx = await this.prisma.transaction.findUnique({ where: { id } })
        if (!tx) return null
        return { id: tx.id, productId: tx.productId, amountCents: tx.amountCents, status: tx.status as any, externalId: tx.externalId ?? undefined }
    }
}


