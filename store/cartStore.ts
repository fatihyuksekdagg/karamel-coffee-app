import { create } from 'zustand';
import { Product } from '../data/products';

export interface CartCustomization {
  size: string;
  temperature: string;
  milk: string;
  syrups: string[];
  sugarLevel: string;
}

export interface CartItem {
  id: string;
  product: Product;
  customization: CartCustomization;
  quantity: number;
  unitPrice: number;
}

interface CartStore {
  items: CartItem[];
  usePoints: boolean;
  orderNote: string;
  addItem: (product: Product, customization: CartCustomization) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, qty: number) => void;
  toggleUsePoints: () => void;
  setOrderNote: (note: string) => void;
  clearCart: () => void;
  readonly total: number;
  readonly itemCount: number;
  readonly pointsDiscount: number;
}

const calcUnitPrice = (product: Product, customization: CartCustomization): number => {
  let price = product.price;
  const sizeObj = product.sizes.find(s => s.label === customization.size);
  if (sizeObj) price += sizeObj.priceAdd;
  if (['Yulaf', 'Badem', 'Soya'].includes(customization.milk)) price += 10;
  return price;
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  usePoints: false,
  orderNote: '',

  addItem: (product, customization) => {
    const unitPrice = calcUnitPrice(product, customization);
    const id = `${product.id}-${Date.now()}`;
    set(state => ({
      items: [...state.items, { id, product, customization, quantity: 1, unitPrice }],
    }));
  },

  removeItem: (itemId) => {
    set(state => ({ items: state.items.filter(i => i.id !== itemId) }));
  },

  updateQuantity: (itemId, qty) => {
    if (qty <= 0) {
      get().removeItem(itemId);
      return;
    }
    set(state => ({
      items: state.items.map(i => i.id === itemId ? { ...i, quantity: qty } : i),
    }));
  },

  toggleUsePoints: () => set(state => ({ usePoints: !state.usePoints })),
  setOrderNote: (note) => set({ orderNote: note }),
  clearCart: () => set({ items: [], usePoints: false, orderNote: '' }),

  get total() {
    const subtotal = get().items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    return subtotal - (get().usePoints ? get().pointsDiscount : 0) + 5;
  },

  get itemCount() {
    return get().items.reduce((sum, i) => sum + i.quantity, 0);
  },

  get pointsDiscount() {
    return 8.5;
  },
}));
