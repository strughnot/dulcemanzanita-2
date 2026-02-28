import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/create-order.dto';
import { WhatsappService } from '../whatsapp/whatsapp.service';
import { CatalogService } from '../catalog/catalog.service';
import { FullCatalog } from '../catalog/catalog.data';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    private readonly whatsappService: WhatsappService,
    private readonly catalogService: CatalogService,
  ) {}

  async createOrder(dto: CreateOrderDto): Promise<{ order: Order; whatsappLink: string }> {
    const catalog = this.catalogService.getFullCatalog();

    // ⚡ Recalculo server-side — nunca confiar en totales del cliente
    const verifiedTotal = this.recalculateTotal(dto, catalog);

    const messageText  = this.whatsappService.buildOrderMessage(dto, catalog, verifiedTotal);
    const whatsappLink = this.whatsappService.generateLink(messageText);

    const order = this.orderRepo.create({
      customerName:  dto.customerName,
      customerPhone: dto.customerPhone,
      customerEmail: dto.customerEmail,
      items:         JSON.stringify(dto.items),
      totalPrice:    verifiedTotal,
      notes:         dto.notes,
      status:        OrderStatus.PENDING,
      whatsappLink,
    });

    const saved = await this.orderRepo.save(order);
    this.logger.log(`Order created → ${saved.id} | total: $${verifiedTotal}`);

    return { order: saved, whatsappLink };
  }

  async findAll(): Promise<Order[]> {
    return this.orderRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) throw new NotFoundException(`Pedido ${id} no encontrado`);
    return order;
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto): Promise<Order> {
    const order  = await this.findOne(id);
    order.status = dto.status as OrderStatus;
    return this.orderRepo.save(order);
  }

  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);
    await this.orderRepo.remove(order);
  }

  // ── Helpers ────────────────────────────────────────────────────────────────

  private recalculateTotal(dto: CreateOrderDto, catalog: FullCatalog): number {
    return dto.items.reduce((total, item) => {
      const size   = catalog.sizes.find((s) => s.id === item.size);
      const flavor = catalog.flavors.find((f) => f.id === item.flavor);
      const frost  = catalog.frostings.find((f) => f.id === item.frosting);
      const tops   = item.toppings.reduce((acc, tid) => {
        return acc + (catalog.toppings.find((t) => t.id === tid)?.extraPrice ?? 0);
      }, 0);
      const msg = catalog.messages.find((m) => m.id === item.message);

      return (
        total +
        (size?.price       ?? 0) +
        (flavor?.extraPrice ?? 0) +
        (frost?.extraPrice  ?? 0) +
        tops +
        (msg?.extraPrice    ?? 0)
      );
    }, 0);
  }
}
