import { PrismaService } from '../../prisma.service';
import { TransactionRepositoryPort } from '../../domain/ports';
export declare class PrismaTransactionRepository implements TransactionRepositoryPort {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createPending(productId: string, amountCents: number): Promise<{
        id: string;
        productId: string;
        amountCents: number;
        status: "PENDING";
    }>;
    updateStatus(id: string, status: any, externalId?: string): Promise<void>;
    getById(id: string): Promise<{
        id: string;
        productId: string;
        amountCents: number;
        status: any;
        externalId: string | undefined;
    } | null>;
}
