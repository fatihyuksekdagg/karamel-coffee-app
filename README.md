# Karamel — Coffee Shop Mobile App

A full-featured coffee shop mobile application built with React Native and Expo. Includes product browsing, cart management, order tracking, a loyalty stamp card system, and store finder.

## Screenshots

> _Coming soon — run locally to preview_

## Features

- **Menu & Products** — browse items with detail pages and quantity selector
- **Cart & Checkout** — add to cart, adjust quantities, complete orders
- **Order Tracking** — real-time order status stepper
- **Loyalty Program** — stamp card system with tier badges (Bronze/Silver/Gold)
- **Store Finder** — map-based nearby store search
- **Auth Flow** — onboarding, splash, and login screens
- **Offline-first state** — Zustand + AsyncStorage persistence

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo SDK |
| Language | TypeScript |
| Navigation | Expo Router (file-based) |
| State | Zustand |
| Styling | NativeWind (Tailwind CSS) |
| Maps | react-native-maps |
| Animations | react-native-reanimated |

## Quick Start

```bash
git clone https://github.com/fatihyuksekdagg/karamel-coffee-app.git
cd karamel-coffee-app

npm install

npx expo start
# Scan QR with Expo Go app (iOS/Android)
```

## Project Structure

```
karamel-app/
├── app/
│   ├── (auth)/         # Login, onboarding, splash
│   ├── (tabs)/         # Main tab screens (menu, cart, loyalty, profile)
│   ├── product/[id]    # Dynamic product detail
│   └── order-tracking/ # Order status screen
├── components/
│   ├── ui/             # Button, Input, EmptyState, SkeletonLoader
│   ├── product/        # ProductCard, QuantityStepper
│   ├── order/          # CartItem, OrderStatusStepper
│   └── loyalty/        # StampCard, TierBadge
├── store/              # Zustand stores (auth, cart, order)
└── data/               # Mock product and store data
```

---

Built by [Fatih Yüksekdağ](https://github.com/fatihyuksekdagg)
