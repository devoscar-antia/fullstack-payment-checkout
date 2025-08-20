import { Product, Transaction, TransactionStatus } from './models';
export interface ProductRepositoryPort {
    getById(id: string): Promise<Product | null>;
    decreaseStock(id: string, units: number): Promise<void>;
}
export interface TransactionRepositoryPort {
    createPending(productId: string, amountCents: number): Promise<Transaction>;
    updateStatus(id: string, status: TransactionStatus, externalId?: string): Promise<void>;
    getById(id: string): Promise<Transaction | null>;
}
export interface PaymentGatewayPort {
    charge(params: {
        amountCents: number;
        cardToken: string;
    }): Promise<{
        externalId: string;
        status: Exclude<TransactionStatus, 'PENDING'>;
    }>;
}
