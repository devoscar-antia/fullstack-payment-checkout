"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WompiGateway = void 0;
const common_1 = require("@nestjs/common");
let WompiGateway = class WompiGateway {
    baseUrl = process.env.UAT_SANDBOX_URL || 'https://api-sandbox.co.uat.wompi.dev/v1';
    publicKey = process.env.WOMPI_PUBLIC_KEY || '';
    privateKey = process.env.WOMPI_PRIVATE_KEY || '';
    async charge(params) {
        await new Promise(r => setTimeout(r, 300));
        return { externalId: 'wompi_tx_mock_' + Math.random().toString(36).slice(2), status: 'APPROVED' };
    }
};
exports.WompiGateway = WompiGateway;
exports.WompiGateway = WompiGateway = __decorate([
    (0, common_1.Injectable)()
], WompiGateway);
//# sourceMappingURL=wompi.gateway.js.map