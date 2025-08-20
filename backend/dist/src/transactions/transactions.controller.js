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
exports.TransactionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const checkout_service_1 = require("../domain/checkout.service");
class CreateTxDto {
    productId;
    amount;
    delivery;
}
class CompleteDto {
    cardToken;
}
let TransactionsController = class TransactionsController {
    checkout;
    constructor(checkout) {
        this.checkout = checkout;
    }
    async createPending(body) {
        const tx = await this.checkout.startTransaction(body.productId, body.amount);
        return { id: tx.id, status: tx.status };
    }
    async complete(id, body) {
        const finalTx = await this.checkout.completePayment(id, body.cardToken);
        return { id: finalTx.id, status: finalTx.status, externalId: finalTx.externalId };
    }
    async get(id) {
        const tx = await this.checkout['transactions'].getById(id);
        if (!tx)
            return { id, status: 'ERROR' };
        return { id: tx.id, status: tx.status };
    }
};
exports.TransactionsController = TransactionsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateTxDto]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "createPending", null);
__decorate([
    (0, common_1.Post)(':id/complete'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CompleteDto]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "complete", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TransactionsController.prototype, "get", null);
exports.TransactionsController = TransactionsController = __decorate([
    (0, swagger_1.ApiTags)('transactions'),
    (0, common_1.Controller)('transactions'),
    __metadata("design:paramtypes", [checkout_service_1.CheckoutService])
], TransactionsController);
//# sourceMappingURL=transactions.controller.js.map