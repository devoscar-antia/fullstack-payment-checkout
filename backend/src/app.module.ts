import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CheckoutService } from './domain/checkout.service';
import { PrismaService } from './prisma.service';
import { PrismaProductRepository } from './infrastructure/repositories/prisma.product.repository';
import { PrismaTransactionRepository } from './infrastructure/repositories/prisma.transaction.repository';
import { WompiGateway } from './infrastructure/gateways/wompi.gateway';
import { TransactionsController } from './transactions/transactions.controller';

@Module({
  imports: [],
  controllers: [AppController, TransactionsController],
  providers: [
    AppService,
    CheckoutService,
    PrismaService,
    PrismaProductRepository,
    PrismaTransactionRepository,
    WompiGateway,
    { provide: 'ProductRepositoryPort', useExisting: PrismaProductRepository },
    { provide: 'TransactionRepositoryPort', useExisting: PrismaTransactionRepository },
    { provide: 'PaymentGatewayPort', useExisting: WompiGateway },
  ],
})
export class AppModule { }
