// ── Catalog ──────────────────────────────────────────────────────────────────

export interface CatalogSize {
  id: string;
  label: string;
  description: string;
  servings: number;
  price: number;
}

export interface CatalogFlavor {
  id: string;
  label: string;
  extraPrice: number;
  colorHex: string;
  available: boolean;
}

export interface CatalogFrosting {
  id: string;
  label: string;
  extraPrice: number;
  available: boolean;
}

export interface CatalogTopping {
  id: string;
  label: string;
  emoji: string;
  extraPrice: number;
  available: boolean;
}

export interface CatalogMessage {
  id: string;
  label: string;
  extraPrice: number;
}

export interface Catalog {
  sizes:     CatalogSize[];
  flavors:   CatalogFlavor[];
  frostings: CatalogFrosting[];
  toppings:  CatalogTopping[];
  messages:  CatalogMessage[];
}

// ── Builder ───────────────────────────────────────────────────────────────────

export interface CakeConfig {
  id:            string;
  size:          string;
  flavor:        string;
  frosting:      string;
  toppings:      string[];
  message:       string;
  customMessage: string;
  notes:         string;
}

export interface CartItem extends CakeConfig {
  subtotal: number;
}

// ── Orders ────────────────────────────────────────────────────────────────────

export type OrderStatus =
  | 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';

export interface CreateOrderPayload {
  customerName?:  string;
  customerPhone?: string;
  customerEmail?: string;
  items:          CartItem[];
  totalPrice:     number;
  notes?:         string;
}

export interface Order {
  id:             string;
  customerName?:  string;
  customerPhone?: string;
  totalPrice:     number;
  status:         OrderStatus;
  whatsappLink:   string;
  createdAt:      string;
}

export interface CreateOrderResponse {
  order:        Order;
  whatsappLink: string;
}
