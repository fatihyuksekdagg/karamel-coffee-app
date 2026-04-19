export interface ProductSize {
  label: string;
  priceAdd: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'kahve' | 'soguk' | 'cay' | 'yiyecek' | 'ozel';
  price: number;
  emoji: string;
  description: string;
  customizable: boolean;
  sizes: ProductSize[];
  milkOptions: string[];
  syrups: string[];
  bgColor: string;
}

export const products: Product[] = [
  {
    id: '1', name: 'Signature Latte', category: 'kahve', price: 90,
    emoji: '☕', description: 'Özenle seçilmiş espresso, kadifemsi süt köpüğü ile buluşuyor.',
    customizable: true,
    sizes: [{ label: 'S', priceAdd: 0 }, { label: 'M', priceAdd: 10 }, { label: 'L', priceAdd: 20 }],
    milkOptions: ['Normal', 'Yulaf', 'Badem', 'Soya'],
    syrups: ['Vanilla', 'Karamel', 'Fındık', 'Lavanta'],
    bgColor: '#D4A96A',
  },
  {
    id: '2', name: 'Americano', category: 'kahve', price: 75,
    emoji: '☕', description: 'Saf espresso ve sıcak su, sade ama güçlü.',
    customizable: true,
    sizes: [{ label: 'S', priceAdd: 0 }, { label: 'M', priceAdd: 10 }, { label: 'L', priceAdd: 20 }],
    milkOptions: [], syrups: ['Vanilla', 'Karamel'],
    bgColor: '#8B5E3C',
  },
  {
    id: '3', name: 'Cappuccino', category: 'kahve', price: 85,
    emoji: '☕', description: 'Espresso, buharda ısıtılmış süt ve bol köpük.',
    customizable: true,
    sizes: [{ label: 'S', priceAdd: 0 }, { label: 'M', priceAdd: 10 }],
    milkOptions: ['Normal', 'Yulaf', 'Badem'],
    syrups: ['Vanilla', 'Karamel'],
    bgColor: '#C4622D',
  },
  {
    id: '4', name: 'Flat White', category: 'kahve', price: 95,
    emoji: '☕', description: 'Yoğun espresso, ince köpüklü mikro-buhar sütü.',
    customizable: true,
    sizes: [{ label: 'S', priceAdd: 0 }, { label: 'M', priceAdd: 10 }],
    milkOptions: ['Normal', 'Yulaf'],
    syrups: ['Vanilla'],
    bgColor: '#2C1810',
  },
  {
    id: '5', name: 'Cortado', category: 'kahve', price: 80,
    emoji: '☕', description: 'İspanya\'dan ilham, eşit oranda espresso ve süt.',
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#8B5E3C',
  },
  {
    id: '6', name: 'Cold Brew', category: 'soguk', price: 100,
    emoji: '🧊', description: '24 saat soğuk demleme, yoğun aromalı ve serinletici.',
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#2C1810',
  },
  {
    id: '7', name: 'Matcha Latte', category: 'soguk', price: 95,
    emoji: '🍵', description: 'Japon seremoni matcha\'sı, kremalı sütün yumuşaklığıyla.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 15 }],
    milkOptions: ['Normal', 'Yulaf', 'Badem', 'Soya'],
    syrups: ['Vanilla', 'Lavanta'],
    bgColor: '#7A8C6E',
  },
  {
    id: '8', name: 'Fıstık Ezmeli Latte', category: 'ozel', price: 110,
    emoji: '🥜', description: 'Karamel\'in yeni favori: espresso, fıstık ezmesi, süt.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 15 }],
    milkOptions: ['Normal', 'Yulaf'],
    syrups: ['Karamel', 'Vanilla'],
    bgColor: '#D4A96A',
  },
  {
    id: '9', name: 'Türk Kahvesi', category: 'kahve', price: 70,
    emoji: '🫖', description: 'Geleneksel yöntemle pişirilmiş, Türk kahvesi geleneği.',
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#2C1810',
  },
  {
    id: '10', name: 'Chai Latte', category: 'cay', price: 85,
    emoji: '🌿', description: 'Baharatlı chai karışımı, buharda ısıtılmış sütla buluşuyor.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 10 }],
    milkOptions: ['Normal', 'Yulaf', 'Badem'],
    syrups: ['Vanilla', 'Karamel'],
    bgColor: '#C4622D',
  },
  {
    id: '11', name: 'Earl Grey Latte', category: 'cay', price: 80,
    emoji: '🍃', description: 'Bergamot aromalı Earl Grey, kremalı sütle.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 10 }],
    milkOptions: ['Normal', 'Yulaf'],
    syrups: ['Lavanta', 'Vanilla'],
    bgColor: '#7A8C6E',
  },
  {
    id: '12', name: 'Waffle', category: 'yiyecek', price: 110,
    emoji: '🧇', description: 'Çıtır waffle, taze meyve ve çikolata sosuyla.',
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#D4A96A',
  },
  {
    id: '13', name: 'Kruvasan', category: 'yiyecek', price: 65,
    emoji: '🥐', description: 'Tereyağlı, katmanlı, fırından taze çıkmış.',
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#F5ECD7',
  },
  {
    id: '14', name: 'Cheesecake', category: 'yiyecek', price: 120,
    emoji: '🍰', description: 'New York usulü cheesecake, orman meyveleriyle.',
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#FAF6EE',
  },
  {
    id: '15', name: 'Avokado Toast', category: 'yiyecek', price: 130,
    emoji: '🥑', description: 'Ekşi maya ekmek, taze avokado, kırmızı pul biber.',
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#7A8C6E',
  },
  {
    id: '16', name: 'Karamel Macchiato', category: 'ozel', price: 105,
    emoji: '🍮', description: 'Vanilyalı süt, espresso ve ev yapımı karamel sos.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 15 }],
    milkOptions: ['Normal', 'Yulaf', 'Badem'],
    syrups: ['Karamel', 'Vanilla'],
    bgColor: '#C4622D',
  },
  {
    id: '17', name: 'Lavanta Latte', category: 'ozel', price: 100,
    emoji: '💜', description: 'Provence\'dan ilham, lavanta ve vanilya espresso.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 15 }],
    milkOptions: ['Normal', 'Yulaf'],
    syrups: ['Lavanta', 'Vanilla'],
    bgColor: '#8B5E3C',
  },
  {
    id: '18', name: 'Iced Coffee', category: 'soguk', price: 85,
    emoji: '🥤', description: 'Soğuk demlenmiş kahve, bol buz ve bir tutam süt.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 10 }],
    milkOptions: ['Normal', 'Yulaf'],
    syrups: ['Vanilla', 'Karamel'],
    bgColor: '#2C1810',
  },
  {
    id: '19', name: 'Limonata', category: 'soguk', price: 70,
    emoji: '🍋', description: 'Taze sıkılmış limon, nane ve gaz.'  ,
    customizable: false, sizes: [], milkOptions: [], syrups: [],
    bgColor: '#D4A96A',
  },
  {
    id: '20', name: 'Sıcak Çikolata', category: 'cay', price: 90,
    emoji: '🍫', description: 'Belçika çikolatası, kremalı ve kadifemsi.',
    customizable: true,
    sizes: [{ label: 'M', priceAdd: 0 }, { label: 'L', priceAdd: 10 }],
    milkOptions: ['Normal', 'Yulaf'],
    syrups: ['Karamel'],
    bgColor: '#2C1810',
  },
];

export const categories = [
  { id: 'all', label: 'Tümü' },
  { id: 'kahve', label: 'Kahveler' },
  { id: 'soguk', label: 'Soğuk İçecekler' },
  { id: 'cay', label: 'Çaylar' },
  { id: 'yiyecek', label: 'Yiyecekler' },
  { id: 'ozel', label: 'Özel Seri' },
];
