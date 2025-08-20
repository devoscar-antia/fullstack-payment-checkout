"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckoutService = void 0;
const common_1 = require("@nestjs/common");
let CheckoutService = class CheckoutService {
    products;
    transactions;
    gateway;
    constructor(products, transactions, gateway) {
        this.products = products;
        this.transactions = transactions;
        this.gateway = gateway;
    }
    async startTransaction(productId, amountCents) {
        const product = await this.products.getById(productId);
        if (!product)
            throw new Error('PRODUCT_NOT_FOUND');
        if (product.stock <= 0)
            throw new Error('OUT_OF_STOCK');
        if (product.priceCents > amountCents)
            throw new Error('AMOUNT_TOO_LOW');
        const tx = await this.transactions.createPending(product.id, amountCents);
        return tx;
    }
    async completePayment(transactionId, cardToken) {
        const tx = await this.transactions.getById(transactionId);
        if (!tx)
            throw new Error('TX_NOT_FOUND');
        if (tx.status !== 'PENDING')
            return tx;
        const payment = await this.gateway.charge({ amountCents: tx.amountCents, cardToken });
        await this.transactions.updateStatus(tx.id, payment.status, payment.externalId);
        if (payment.status === 'APPROVED') {
            await this.products.decreaseStock(tx.productId, 1);
        }
        return { ...tx, status: payment.status, externalId: payment.externalId };
    }
};
exports.CheckoutService = CheckoutService;
exports.CheckoutService = CheckoutService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ProductRepositoryPort')),
    __param(1, (0, common_1.Inject)('TransactionRepositoryPort')),
    __param(2, (0, common_1.Inject)('PaymentGatewayPort')),
    __metadata("design:paramtypes", [Object, Object, Object])
], CheckoutService);
//# sourceMappingURL=checkout.service.js.map