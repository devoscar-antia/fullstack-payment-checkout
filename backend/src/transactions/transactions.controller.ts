import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { CheckoutService } from '../domain/checkout.service'

class CreateTxDto {
    productId!: string
    amount!: number
    delivery!: any
}

class CompleteDto {
    cardToken!: string
}

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
    constructor(private readonly checkout: CheckoutService) {}

    @Post()
    async createPending(@Body() body: CreateTxDto) {
        const tx = await this.checkout.startTransaction(body.productId, body.amount)
        return { id: tx.id, status: tx.status }
    }

    @Post(':id/complete')
    async complete(@Param('id') id: string, @Body() body: CompleteDto) {
        const finalTx = await this.checkout.completePayment(id, body.cardToken)
        return { id: finalTx.id, status: finalTx.status, externalId: finalTx.externalId }
    }

    @Get(':id')
    async get(@Param('id') id: string) {
        // En un caso real, leeríamos del repo. Para simplicidad, reutilizamos completePayment sin side-effects
        const tx = await this.checkout['transactions'].getById(id)
        if (!tx) return { id, status: 'ERROR' }
        return { id: tx.id, status: tx.status }
    }
}


