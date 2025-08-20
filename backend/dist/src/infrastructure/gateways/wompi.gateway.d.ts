import { PaymentGatewayPort } from '../../domain/ports';
export declare class WompiGateway implements PaymentGatewayPort {
    private baseUrl;
    private publicKey;
    private privateKey;
    charge(params: {
        amountCents: number;
        cardToken: string;
    }): Promise<{
        externalId: string;
        status: 'APPROVED' | 'DECLINED' | 'ERROR';
    }>;
}
