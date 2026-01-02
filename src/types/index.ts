export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  sku: string;
  image?: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type SaleStatus = 'completed' | 'parked' | 'refunded';

export interface Sale {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  discount: number;
  paymentMethod?: 'cash' | 'card' | 'other';
  status: SaleStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SystemSettings {
  storeName: string;
  currency: string;
  taxRate: number;
  address: string;
  phone: string;
}

export interface POSState {
  products: Product[];
  cart: CartItem[];
  parkedSales: Sale[];
  salesHistory: Sale[];
  currentUser: string | null;
  settings: SystemSettings;
}
