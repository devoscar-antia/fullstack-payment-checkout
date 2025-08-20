import { CheckoutService } from '../domain/checkout.service';
declare class CreateTxDto {
    productId: string;
    amount: number;
    delivery: any;
}
declare class CompleteDto {
    cardToken: string;
}
export declare class TransactionsController {
    private readonly checkout;
    constructor(checkout: CheckoutService);
    createPending(body: CreateTxDto): Promise<{
        id: string;
        status: import("../domain/models").TransactionStatus;
    }>;
    complete(id: string, body: CompleteDto): Promise<{
        id: string;
        status: import("../domain/models").TransactionStatus;
        externalId: string | undefined;
    }>;
    get(id: string): Promise<{
        id: string;
        status: string;
    }>;
}
export {};
