import { PrismaService } from '../../prisma.service';
import { ProductRepositoryPort } from '../../domain/ports';
export declare class PrismaProductRepository implements ProductRepositoryPort {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getById(id: string): Promise<{
        id: string;
        priceCents: number;
        stock: number;
    } | null>;
    decreaseStock(id: string, units: number): Promise<void>;
}
