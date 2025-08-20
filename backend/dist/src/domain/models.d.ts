export type TransactionStatus = 'PENDING' | 'APPROVED' | 'DECLINED' | 'ERROR';
export interface Product {
    id: string;
    priceCents: number;
    stock: number;
}
export interface Transaction {
    id: string;
    productId: string;
    amountCents: number;
    status: TransactionStatus;
    externalId?: string;
}
