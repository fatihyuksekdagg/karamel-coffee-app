import { create } from 'zustand';
import { CartItem } from './cartStore';

export type OrderStatus = 'received' | 'preparing' | 'ready' | 'delivered';

export interface Order {
  id: string;
  orderNo: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedMinutes: number;
  deliveryMethod: 'pickup' | 'table';
  tableNumber?: string;
  branchId?: string;
  paymentMethod: string;
}

interface OrderStore {
  activeOrder: Order | null;
  orderHistory: Order[];
  createOrder: (
    items: CartItem[],
    total: number,
    deliveryMethod: 'pickup' | 'table',
    options: { tableNumber?: string; branchId?: string; paymentMethod: string }
  ) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  clearActiveOrder: () => void;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  activeOrder: null,
  orderHistory: [
    {
      id: 'hist1',
      orderNo: 'KRM-2801',
      items: [],
      total: 175,
      status: 'delivered',
      createdAt: '2026-04-15T10:30:00Z',
      estimatedMinutes: 0,
      deliveryMethod: 'pickup',
      paymentMethod: '•••• 4242',
    },
    {
      id: 'hist2',
      orderNo: 'KRM-2756',
      items: [],
      total: 90,
      status: 'delivered',
      createdAt: '2026-04-10T14:15:00Z',
      estimatedMinutes: 0,
      deliveryMethod: 'table',
      tableNumber: '7',
      paymentMethod: '•••• 8833',
    },
  ],

  createOrder: (items, total, deliveryMethod, options) => {
    const order: Order = {
      id: `order-${Date.now()}`,
      orderNo: `KRM-${Math.floor(2800 + Math.random() * 100)}`,
      items,
      total,
      status: 'received',
      createdAt: new Date().toISOString(),
      estimatedMinutes: 10,
      deliveryMethod,
      ...options,
    };
    set(state => ({
      activeOrder: order,
      orderHistory: [order, ...state.orderHistory],
    }));
    return order;
  },

  updateOrderStatus: (orderId, status) => {
    set(state => ({
      activeOrder: state.activeOrder?.id === orderId
        ? { ...state.activeOrder, status }
        : state.activeOrder,
      orderHistory: state.orderHistory.map(o =>
        o.id === orderId ? { ...o, status } : o
      ),
    }));
  },

  clearActiveOrder: () => set({ activeOrder: null }),
}));
