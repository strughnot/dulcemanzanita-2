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
var OrdersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const whatsapp_service_1 = require("../whatsapp/whatsapp.service");
const catalog_service_1 = require("../catalog/catalog.service");
let OrdersService = OrdersService_1 = class OrdersService {
    constructor(orderRepo, whatsappService, catalogService) {
        this.orderRepo = orderRepo;
        this.whatsappService = whatsappService;
        this.catalogService = catalogService;
        this.logger = new common_1.Logger(OrdersService_1.name);
    }
    async createOrder(dto) {
        const catalog = this.catalogService.getFullCatalog();
        const verifiedTotal = this.recalculateTotal(dto, catalog);
        const messageText = this.whatsappService.buildOrderMessage(dto, catalog, verifiedTotal);
        const whatsappLink = this.whatsappService.generateLink(messageText);
        const order = this.orderRepo.create({
            customerName: dto.customerName,
            customerPhone: dto.customerPhone,
            customerEmail: dto.customerEmail,
            items: JSON.stringify(dto.items),
            totalPrice: verifiedTotal,
            notes: dto.notes,
            status: order_entity_1.OrderStatus.PENDING,
            whatsappLink,
        });
        const saved = await this.orderRepo.save(order);
        this.logger.log(`Order created → ${saved.id} | total: $${verifiedTotal}`);
        return { order: saved, whatsappLink };
    }
    async findAll() {
        return this.orderRepo.find({ order: { createdAt: 'DESC' } });
    }
    async findOne(id) {
        const order = await this.orderRepo.findOne({ where: { id } });
        if (!order)
            throw new common_1.NotFoundException(`Pedido ${id} no encontrado`);
        return order;
    }
    async updateStatus(id, dto) {
        const order = await this.findOne(id);
        order.status = dto.status;
        return this.orderRepo.save(order);
    }
    async remove(id) {
        const order = await this.findOne(id);
        await this.orderRepo.remove(order);
    }
    recalculateTotal(dto, catalog) {
        return dto.items.reduce((total, item) => {
            const size = catalog.sizes.find((s) => s.id === item.size);
            const flavor = catalog.flavors.find((f) => f.id === item.flavor);
            const frost = catalog.frostings.find((f) => f.id === item.frosting);
            const tops = item.toppings.reduce((acc, tid) => {
                return acc + (catalog.toppings.find((t) => t.id === tid)?.extraPrice ?? 0);
            }, 0);
            const msg = catalog.messages.find((m) => m.id === item.message);
            return (total +
                (size?.price ?? 0) +
                (flavor?.extraPrice ?? 0) +
                (frost?.extraPrice ?? 0) +
                tops +
                (msg?.extraPrice ?? 0));
        }, 0);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = OrdersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        whatsapp_service_1.WhatsappService,
        catalog_service_1.CatalogService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map