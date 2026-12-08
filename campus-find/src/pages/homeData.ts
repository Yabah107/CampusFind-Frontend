export type ListingCategory = 'Products' | 'Services' | 'Food & Drinks'

export type Listing = {
  id: number
  name: string
  price: number
  location: string
  rating: number
  category: ListingCategory
  image: string
  imageAlt: string
}

export const sampleListings: Listing[] = [
  {
    id: 1,
    name: 'Everyday Laptop',
    price: 5200,
    location: 'North Campus',
    rating: 4.8,
    category: 'Products',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Open laptop on a desk',
  },
  {
    id: 2,
    name: 'Classic Low-Top Sneakers',
    price: 1200,
    location: 'Main Campus',
    rating: 4.7,
    category: 'Products',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Red and white sneaker',
  },
  {
    id: 3,
    name: 'Fresh Lunch Bowl',
    price: 65,
    location: 'Student Centre',
    rating: 4.9,
    category: 'Food & Drinks',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Fresh salad bowl',
  },
  {
    id: 4,
    name: 'Study Session',
    price: 100,
    location: 'Library',
    rating: 4.6,
    category: 'Services',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Notebook and study materials on a desk',
  },
  {
    id: 5,
    name: 'Wireless Earbuds',
    price: 350,
    location: 'Main Campus',
    rating: 4.7,
    category: 'Products',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Wireless earbuds and charging case',
  },
  {
    id: 6,
    name: 'Everyday Backpack',
    price: 280,
    location: 'North Campus',
    rating: 4.6,
    category: 'Products',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Backpack ready for a day out',
  },
  {
    id: 7,
    name: 'Reusable Water Bottle',
    price: 75,
    location: 'Student Centre',
    rating: 4.8,
    category: 'Products',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Reusable water bottle',
  },
  {
    id: 8,
    name: 'Desk Lamp',
    price: 190,
    location: 'Main Campus',
    rating: 4.5,
    category: 'Products',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Modern desk lamp on a table',
  },
]
