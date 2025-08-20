import type { PaymentGatewayPort, ProductRepositoryPort, TransactionRepositoryPort } from './ports';
export declare class CheckoutService {
    private readonly products;
    private readonly transactions;
    private readonly gateway;
    constructor(products: ProductRepositoryPort, transactions: TransactionRepositoryPort, gateway: PaymentGatewayPort);
    startTransaction(productId: string, amountCents: number): Promise<import("./models").Transaction>;
    completePayment(transactionId: string, cardToken: string): Promise<import("./models").Transaction>;
}
