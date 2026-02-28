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
var WhatsappService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhatsappService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("axios");
let WhatsappService = WhatsappService_1 = class WhatsappService {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(WhatsappService_1.name);
        this.phoneNumber = this.config.get('app.whatsapp.phoneNumber');
        this.apiUrl = this.config.get('app.whatsapp.apiUrl');
        this.apiToken = this.config.get('app.whatsapp.apiToken');
    }
    buildOrderMessage(order, catalog, verifiedTotal) {
        const lines = [];
        lines.push('🍰 *Nuevo pedido — DulceManzanita*\n');
        if (order.customerName)
            lines.push(`👤 Cliente: ${order.customerName}`);
        if (order.customerPhone)
            lines.push(`📱 Teléfono: ${order.customerPhone}`);
        if (order.customerName || order.customerPhone)
            lines.push('');
        order.items.forEach((item, i) => {
            const size = catalog.sizes.find((s) => s.id === item.size);
            const flavor = catalog.flavors.find((f) => f.id === item.flavor);
            const frost = catalog.frostings.find((f) => f.id === item.frosting);
            const tops = item.toppings
                .map((tid) => catalog.toppings.find((t) => t.id === tid)?.label)
                .filter(Boolean);
            const msg = catalog.messages.find((m) => m.id === item.message);
            lines.push(`*🎂 Pastel ${i + 1}*`);
            lines.push(`• Tamaño: ${size?.label} (${size?.description})`);
            lines.push(`• Sabor: ${flavor?.label}`);
            lines.push(`• Cobertura: ${frost?.label}`);
            if (tops.length)
                lines.push(`• Decoraciones: ${tops.join(', ')}`);
            if (item.message !== 'none') {
                let msgLine = `• Mensaje: ${msg?.label}`;
                if (item.message === 'custom' && item.customMessage)
                    msgLine += ` — "${item.customMessage}"`;
                lines.push(msgLine);
            }
            if (item.notes)
                lines.push(`• Notas: ${item.notes}`);
            lines.push('');
        });
        lines.push(`💜 *Total: $${verifiedTotal.toLocaleString('es-AR')}*`);
        lines.push('');
        lines.push('¡Hola! Me gustaría confirmar mi pedido 🙏 ¿Cuándo estaría listo?');
        return lines.join('\n');
    }
    generateLink(messageText) {
        return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(messageText)}`;
    }
    async sendViaCloudApi(to, messageText) {
        if (!this.apiUrl || !this.apiToken) {
            this.logger.warn('Cloud API no configurada, usando link wa.me/');
            return false;
        }
        try {
            await axios_1.default.post(this.apiUrl, {
                messaging_product: 'whatsapp',
                to,
                type: 'text',
                text: { body: messageText },
            }, { headers: { Authorization: `Bearer ${this.apiToken}`, 'Content-Type': 'application/json' } });
            this.logger.log(`Mensaje enviado vía Cloud API → ${to}`);
            return true;
        }
        catch (err) {
            this.logger.error('Error al enviar por Cloud API', err?.message);
            return false;
        }
    }
};
exports.WhatsappService = WhatsappService;
exports.WhatsappService = WhatsappService = WhatsappService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], WhatsappService);
//# sourceMappingURL=whatsapp.service.js.map