import axios from 'axios';
import type { Catalog, CreateOrderPayload, CreateOrderResponse, Order } from '@/types';

const http = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
});

export const catalogApi = {
  getFullCatalog: (): Promise<Catalog> =>
    http.get<Catalog>('/catalog').then((r) => r.data),
};

export const ordersApi = {
  createOrder: (payload: CreateOrderPayload): Promise<CreateOrderResponse> =>
    http.post<CreateOrderResponse>('/orders', payload).then((r) => r.data),

  getOrders: (): Promise<Order[]> =>
    http.get<Order[]>('/orders').then((r) => r.data),

  getOrder: (id: string): Promise<Order> =>
    http.get<Order>(`/orders/${id}`).then((r) => r.data),
};
