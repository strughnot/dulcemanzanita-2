export declare class CakeItemDto {
    size: string;
    flavor: string;
    frosting: string;
    toppings: string[];
    message: string;
    customMessage?: string;
    notes?: string;
    subtotal: number;
}
export declare class CreateOrderDto {
    customerName?: string;
    customerPhone?: string;
    customerEmail?: string;
    items: CakeItemDto[];
    totalPrice: number;
    notes?: string;
}
export declare class UpdateOrderStatusDto {
    status: string;
}
