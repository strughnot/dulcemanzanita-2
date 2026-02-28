import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { CartItem, Catalog, CakeConfig } from '@/types';

function calcSubtotal(cfg: CakeConfig, catalog: Catalog): number {
  const size   = catalog.sizes.find((s) => s.id === cfg.size);
  const flavor = catalog.flavors.find((f) => f.id === cfg.flavor);
  const frost  = catalog.frostings.find((f) => f.id === cfg.frosting);
  const tops   = cfg.toppings.reduce(
    (a, tid) => a + (catalog.toppings.find((t) => t.id === tid)?.extraPrice ?? 0), 0,
  );
  const msg    = catalog.messages.find((m) => m.id === cfg.message);
  return (
    (size?.price        ?? 0) +
    (flavor?.extraPrice ?? 0) +
    (frost?.extraPrice  ?? 0) +
    tops +
    (msg?.extraPrice    ?? 0)
  );
}

interface CartState {
  items:       CartItem[];
  isOpen:      boolean;

  addItem:     (cfg: CakeConfig, catalog: Catalog) => void;
  removeItem:  (id: string) => void;
  clearCart:   () => void;
  openCart:    () => void;
  closeCart:   () => void;
  toggleCart:  () => void;
  totalPrice:  () => number;
  totalItems:  () => number;
}

export const useCartStore = create<CartState>()(
  devtools(
    persist(
      (set, get) => ({
        items:  [],
        isOpen: false,

        addItem: (cfg, catalog) => {
          const subtotal = calcSubtotal(cfg, catalog);
          set((s) => ({ items: [...s.items, { ...cfg, subtotal }] }));
        },
        removeItem: (id) =>
          set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
        clearCart:   () => set({ items: [] }),
        openCart:    () => set({ isOpen: true }),
        closeCart:   () => set({ isOpen: false }),
        toggleCart:  () => set((s) => ({ isOpen: !s.isOpen })),
        totalPrice:  () => get().items.reduce((a, i) => a + i.subtotal, 0),
        totalItems:  () => get().items.length,
      }),
      { name: 'dulcemanzanita-cart' },
    ),
    { name: 'CartStore' },
  ),
);
