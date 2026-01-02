import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product, Sale, POSState, SystemSettings } from '../types';

const initialState: POSState = {
  products: [],
  cart: [],
  parkedSales: [],
  salesHistory: [],
  currentUser: 'Cashier 1',
  settings: {
    storeName: 'POS System',
    currency: 'JOD',
    taxRate: 15,
    address: 'Jordan, Amman',
    phone: '+962700000000',
  }
};

export const posSlice = createSlice({
  name: 'pos',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      if (state.products.length === 0) {
        state.products = action.payload;
      }
    },
    updateSettings: (state, action: PayloadAction<SystemSettings>) => {
      state.settings = action.payload;
    },
    addToCart: (state, action: PayloadAction<Product>) => {
      const product = state.products.find(p => p.id === action.payload.id);
      if (!product || product.stock <= 0) return;

      const existing = state.cart.find(item => item.id === action.payload.id);
      if (existing) {
        if (existing.quantity < product.stock) {
          existing.quantity += 1;
        }
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    updateCartItemQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const product = state.products.find(p => p.id === action.payload.id);
      const item = state.cart.find(i => i.id === action.payload.id);

      if (item && product) {
        const newQuantity = Math.max(0, action.payload.quantity);
        if (newQuantity <= product.stock) {
          item.quantity = newQuantity;
        } else {
          item.quantity = product.stock;
        }

        if (item.quantity === 0) {
          state.cart = state.cart.filter(i => i.id !== action.payload.id);
        }
      }
    },
    clearCart: (state) => {
      state.cart = [];
    },
    parkSale: (state) => {
      if (state.cart.length === 0) return;
      const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
      const taxRate = state.settings.taxRate / 100;
      const sale: Sale = {
        id: `parked-${Date.now()}`,
        items: [...state.cart],
        subtotal,
        tax: subtotal * taxRate,
        total: subtotal * (1 + taxRate),
        discount: 0,
        status: 'parked',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.parkedSales.push(sale);
      state.cart = [];
    },
    resumeSale: (state, action: PayloadAction<string>) => {
      const sale = state.parkedSales.find(s => s.id === action.payload);
      if (sale) {
        state.cart = [...sale.items];
        state.parkedSales = state.parkedSales.filter(s => s.id !== action.payload);
      }
    },
    completeSale: (state, action: PayloadAction<{ paymentMethod: Sale['paymentMethod'] }>) => {
      if (state.cart.length === 0) return;

      const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
      const taxRate = state.settings.taxRate / 100;
      const sale: Sale = {
        id: `sale-${Date.now()}`,
        items: [...state.cart],
        subtotal,
        tax: subtotal * taxRate,
        total: subtotal * (1 + taxRate),
        discount: 0,
        paymentMethod: action.payload.paymentMethod,
        status: 'completed',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      state.cart.forEach(cartItem => {
        const product = state.products.find(p => p.id === cartItem.id);
        if (product) {
          product.stock = Math.max(0, product.stock - cartItem.quantity);
        }
      });

      state.salesHistory.unshift(sale);
      state.cart = [];
    },
    loadPersistedState: (state, action: PayloadAction<Partial<POSState>>) => {
      return { ...state, ...action.payload };
    },
    resetSystem: (state) => {
      state.salesHistory = [];
      state.parkedSales = [];
      state.cart = [];
      // Keep products but could reset them too if needed
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.products.unshift(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;

        const cartItem = state.cart.find(item => item.id === action.payload.id);
        if (cartItem) {
          cartItem.name = action.payload.name;
          cartItem.price = action.payload.price;
          cartItem.image = action.payload.image;
          cartItem.sku = action.payload.sku;
          if (cartItem.quantity > action.payload.stock) {
            cartItem.quantity = action.payload.stock;
          }
        }
      }
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter(p => p.id !== action.payload);
      state.cart = state.cart.filter(item => item.id !== action.payload);
    }
  },
});

export const {
  setProducts, addToCart, removeFromCart, updateCartItemQuantity,
  clearCart, parkSale, resumeSale, completeSale, loadPersistedState,
  addProduct, updateProduct, deleteProduct, updateSettings, resetSystem
} = posSlice.actions;

export default posSlice.reducer;
