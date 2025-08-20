import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma.service'
import { ProductRepositoryPort } from '../../domain/ports'

@Injectable()
export class PrismaProductRepository implements ProductRepositoryPort {
    constructor(private readonly prisma: PrismaService) { }

    async getById(id: string) {
        // Permitir buscar por ID o por SKU (para integrarse con el frontend que envía 'sku-001')
        const p = await this.prisma.product.findUnique({ where: { id } })
            ?? await this.prisma.product.findUnique({ where: { sku: id } })
        if (!p) return null
        return { id: p.id, priceCents: p.priceCents, stock: p.stock }
    }

    async decreaseStock(id: string, units: number): Promise<void> {
        await this.prisma.product.update({ where: { id }, data: { stock: { decrement: units } } })
    }
}


