import { useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { ordersApi } from '@/services/api.service';
import { useCartStore } from '@/store/cart.store';
import type { CreateOrderPayload } from '@/types';

interface CustomerInfo {
  name?:  string;
  phone?: string;
  email?: string;
}

export function useOrder() {
  const items      = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const clearCart  = useCartStore((s) => s.clearCart);
  const closeCart  = useCartStore((s) => s.closeCart);
  const pendingWindowRef = useRef<Window | null>(null);

  const mutation = useMutation({
    mutationFn: (payload: CreateOrderPayload) => ordersApi.createOrder(payload),
    onSuccess: (data) => {
      const link = data?.whatsappLink;
      if (link) {
        if (pendingWindowRef.current) {
          pendingWindowRef.current.location.href = link;
          pendingWindowRef.current = null;
        } else {
          const w = window.open(link, '_blank', 'noopener,noreferrer');
          if (!w) window.location.href = link;
        }
      }
      clearCart();
      closeCart();
    },
    onError: () => {
      if (pendingWindowRef.current) {
        pendingWindowRef.current.close();
        pendingWindowRef.current = null;
      }
    },
  });

  const submitOrder = (customer?: CustomerInfo) => {
    pendingWindowRef.current = window.open('about:blank', '_blank', 'noopener,noreferrer');
    const payload: CreateOrderPayload = {
      customerName:  customer?.name,
      customerPhone: customer?.phone,
      customerEmail: customer?.email,
      items,
      totalPrice: totalPrice(),
    };
    mutation.mutate(payload);
  };

  return {
    submitOrder,
    isLoading: mutation.isPending,
    isError:   mutation.isError,
    error:     mutation.error,
  };
}
