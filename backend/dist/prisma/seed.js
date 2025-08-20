"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const items = [
        { sku: 'sku-001', name: 'Headphones Pro', description: 'Noise-cancelling', priceCents: 19900, stock: 7 },
        { sku: 'sku-002', name: 'Wireless Mouse', description: 'Ergonomic', priceCents: 5900, stock: 12 },
    ];
    for (const p of items) {
        await prisma.product.upsert({
            where: { sku: p.sku },
            create: p,
            update: p,
        });
    }
}
main().finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map