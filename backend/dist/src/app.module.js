"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const checkout_service_1 = require("./domain/checkout.service");
const prisma_service_1 = require("./prisma.service");
const prisma_product_repository_1 = require("./infrastructure/repositories/prisma.product.repository");
const prisma_transaction_repository_1 = require("./infrastructure/repositories/prisma.transaction.repository");
const wompi_gateway_1 = require("./infrastructure/gateways/wompi.gateway");
const transactions_controller_1 = require("./transactions/transactions.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [app_controller_1.AppController, transactions_controller_1.TransactionsController],
        providers: [
            app_service_1.AppService,
            checkout_service_1.CheckoutService,
            prisma_service_1.PrismaService,
            prisma_product_repository_1.PrismaProductRepository,
            prisma_transaction_repository_1.PrismaTransactionRepository,
            wompi_gateway_1.WompiGateway,
            { provide: 'ProductRepositoryPort', useExisting: prisma_product_repository_1.PrismaProductRepository },
            { provide: 'TransactionRepositoryPort', useExisting: prisma_transaction_repository_1.PrismaTransactionRepository },
            { provide: 'PaymentGatewayPort', useExisting: wompi_gateway_1.WompiGateway },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map