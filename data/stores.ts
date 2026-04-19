export interface Store {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  hours: string;
  isOpen: boolean;
  distance?: string;
  features: ('parking' | 'wifi' | 'seating' | 'accessible')[];
}

export const stores: Store[] = [
  {
    id: '1', name: 'Karamel Kadıköy',
    address: 'Moda Cad. No:42, Kadıköy / İstanbul',
    lat: 40.9833, lng: 29.0167,
    hours: '08:00 - 22:00', isOpen: true, distance: '1.2 km',
    features: ['parking', 'wifi', 'seating', 'accessible'],
  },
  {
    id: '2', name: 'Karamel Beşiktaş',
    address: 'Barbaros Blv. No:15, Beşiktaş / İstanbul',
    lat: 41.0422, lng: 29.0083,
    hours: '07:30 - 23:00', isOpen: true, distance: '3.8 km',
    features: ['wifi', 'seating'],
  },
  {
    id: '3', name: 'Karamel Şişli',
    address: 'Halaskargazi Cad. No:88, Şişli / İstanbul',
    lat: 41.0609, lng: 28.9870,
    hours: '08:00 - 21:00', isOpen: true, distance: '5.1 km',
    features: ['parking', 'wifi', 'seating', 'accessible'],
  },
  {
    id: '4', name: 'Karamel Ümraniye',
    address: 'Alemdağ Cad. No:203, Ümraniye / İstanbul',
    lat: 41.0178, lng: 29.1200,
    hours: '08:00 - 22:00', isOpen: false, distance: '7.4 km',
    features: ['parking', 'wifi', 'seating'],
  },
  {
    id: '5', name: 'Karamel Bağcılar',
    address: 'Fevzi Paşa Cad. No:54, Bağcılar / İstanbul',
    lat: 41.0400, lng: 28.8558,
    hours: '09:00 - 21:00', isOpen: true, distance: '12.3 km',
    features: ['parking', 'seating'],
  },
];
