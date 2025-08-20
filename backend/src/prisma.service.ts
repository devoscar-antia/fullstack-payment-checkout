import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
    async onModuleInit() {
        await this.$connect()
    }

    async enableShutdownHooks(app: INestApplication) {
        // Tipado laxo para evitar error de tipos en $on
        (this.$on as any)('beforeExit', async () => {
            await app.close()
        })
    }
}


