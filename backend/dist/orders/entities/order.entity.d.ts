export declare enum OrderStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    PREPARING = "preparing",
    READY = "ready",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}
export declare class Order {
    id: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    items: string;
    totalPrice: number;
    status: OrderStatus;
    notes: string;
    whatsappLink: string;
    createdAt: Date;
    updatedAt: Date;
}
