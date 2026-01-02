import type { Product } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Espresso',
    price: 3.5,
    category: 'Beverages',
    sku: 'BV-001',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=200&h=200',
    stock: 100
  },
  {
    id: '2',
    name: 'Cappuccino',
    price: 4.5,
    category: 'Beverages',
    sku: 'BV-002',
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737049?auto=format&fit=crop&w=200&h=200',
    stock: 80
  },
  {
    id: '3',
    name: 'Croissant',
    price: 2.8,
    category: 'Bakery',
    sku: 'BK-001',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=200&h=200',
    stock: 30
  },
  {
    id: '4',
    name: 'Blueberry Muffin',
    price: 3.2,
    category: 'Bakery',
    sku: 'BK-002',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7ca3a5d?auto=format&fit=crop&w=200&h=200',
    stock: 25
  },
  {
    id: '5',
    name: 'Avocado Toast',
    price: 8.5,
    category: 'Food',
    sku: 'FD-001',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=200&h=200',
    stock: 15
  },
  {
    id: '6',
    name: 'Caesar Salad',
    price: 10.0,
    category: 'Food',
    sku: 'FD-002',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=200&h=200',
    stock: 12
  },
  {
    id: '7',
    name: 'Iced Latte',
    price: 4.8,
    category: 'Beverages',
    sku: 'BV-003',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=200&h=200',
    stock: 50
  },
  {
    id: '8',
    name: 'Orange Juice',
    price: 3.9,
    category: 'Beverages',
    sku: 'BV-004',
    image: 'https://images.unsplash.com/photo-1621506289937-4c72179d4890?auto=format&fit=crop&w=200&h=200',
    stock: 40
  }
];

export const fetchProducts = async (): Promise<Product[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_PRODUCTS;
};
