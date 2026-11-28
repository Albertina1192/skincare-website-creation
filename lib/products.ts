export type Product = {
  id: string
  name: string
  category: string
  description: string
  price: number
  image: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 'oat-cleanser',
    name: 'Oat Milk Cleanser',
    category: 'Cleanse',
    description: 'A creamy, low-foam wash that lifts away the day without stripping.',
    price: 28,
    image: '/images/cleanser.png',
  },
  {
    id: 'rosehip-serum',
    name: 'Rosehip Renewal Serum',
    category: 'Treat',
    description: 'Vitamin C and bakuchiol to brighten and smooth texture overnight.',
    price: 54,
    image: '/images/serum.png',
    badge: 'Bestseller',
  },
  {
    id: 'aloe-cream',
    name: 'Aloe Barrier Cream',
    category: 'Moisturize',
    description: 'Ceramides and aloe lock in hydration for a soft, calm complexion.',
    price: 42,
    image: '/images/moisturizer.png',
  },
  {
    id: 'squalane-oil',
    name: 'Golden Squalane Oil',
    category: 'Nourish',
    description: 'A weightless finishing oil that seals in moisture and adds glow.',
    price: 38,
    image: '/images/oil.png',
    badge: 'New',
  },
]
