import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/create-order.dto';
import { WhatsappService } from '../whatsapp/whatsapp.service';
import { CatalogService } from '../catalog/catalog.service';
export declare class OrdersService {
    private readonly orderRepo;
    private readonly whatsappService;
    private readonly catalogService;
    private readonly logger;
    constructor(orderRepo: Repository<Order>, whatsappService: WhatsappService, catalogService: CatalogService);
    createOrder(dto: CreateOrderDto): Promise<{
        order: Order;
        whatsappLink: string;
    }>;
    findAll(): Promise<Order[]>;
    findOne(id: string): Promise<Order>;
    updateStatus(id: string, dto: UpdateOrderStatusDto): Promise<Order>;
    remove(id: string): Promise<void>;
    private recalculateTotal;
}
