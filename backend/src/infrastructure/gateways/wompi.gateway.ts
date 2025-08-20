import { Injectable } from '@nestjs/common'
import axios from 'axios'
import { PaymentGatewayPort } from '../../domain/ports'

@Injectable()
export class WompiGateway implements PaymentGatewayPort {
    private baseUrl = process.env.UAT_SANDBOX_URL || 'https://api-sandbox.co.uat.wompi.dev/v1'
    private publicKey = process.env.WOMPI_PUBLIC_KEY || ''
    private privateKey = process.env.WOMPI_PRIVATE_KEY || ''

    async charge(params: { amountCents: number; cardToken: string; }): Promise<{ externalId: string; status: 'APPROVED' | 'DECLINED' | 'ERROR'; }> {
        // Para esta prueba técnica, simulamos respuesta APPROVED sin llamar realmente a Wompi.
        // Si deseas activar integración real, reemplaza por llamadas a tokenización y cargos.
        await new Promise(r => setTimeout(r, 300))
        return { externalId: 'wompi_tx_mock_' + Math.random().toString(36).slice(2), status: 'APPROVED' }
    }
}


