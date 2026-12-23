// Sample content copied from the Figma design. Replace with API data later.
import printingPress from '../assets/home/printing-press.webp'
import boba from '../assets/home/boba.webp'
import kingdomBooks from '../assets/home/kingdom-books.webp'
import burgerDrink from '../assets/home/burger-drink.webp'
import burger from '../assets/home/burger.webp'
import ribs from '../assets/home/ribs.webp'
import table from '../assets/home/table.webp'

export type Store = {
  id: string
  name: string
  location: string
  description?: string
  image?: string
  rating?: string
  reviews?: string
  openStatus?: string
}

export const favourites: Store[] = [
  { id: 'volta', name: 'Volta Printing Press', location: 'Volta hall Annex A', description: 'Campus printing and document services for assignments, notes and presentations.', image: printingPress },
  { id: 'boba', name: 'Boba King', location: 'Legon Poolside', description: 'Bubble tea and refreshing drinks available in a range of flavours.', image: boba },
  { id: 'kingdom', name: 'Kingdom books', location: 'Legon Poolside', description: 'Books and study materials for courses and general reading.', image: kingdomBooks },
]

export const discounts: Store[] = [
  { id: 'chicken', name: 'Chicken Man', location: 'Balme Library', description: 'Quick campus meals and chicken dishes at affordable prices.', image: burger },
  { id: 'delish', name: 'Delish Restaurant', location: 'Legon Poolside', description: 'A campus restaurant serving familiar meals, snacks and drinks.', image: burgerDrink },
  { id: 'wu', name: 'Mr Wu’s', location: 'Pent Block A', description: 'Casual dining and takeaway options for students around campus.', image: table },
]

export const topRated: Store[] = [
  { id: 'top-delish', name: 'Delish Restaurant', location: 'Legon Poolside', description: 'A highly rated spot for popular campus meals and refreshments.', image: burger, rating: '5.0', reviews: '6,91' },
  { id: 'sweet', name: 'Sweet top bites', location: 'Pent Block C', description: 'Tasty bites and snacks for a quick meal or shared treat.', image: ribs, rating: '4.7', reviews: '4591' },
  { id: 'top-delish-2', name: 'Delish Restaurant', location: 'Legon Poolside', description: 'A convenient campus restaurant with meals and takeaway options.', rating: '4.5', reviews: '70' },
]

const legacyExploreStores: Store[] = [burger, table, undefined, undefined, undefined].map((image, i) => ({
  id: `all-${i}`,
  name: 'Delish Restaurant',
  location: 'Legon Poolside',
  description: 'Campus meals and everyday dining options close to Legon.',
  image,
  rating: '5.0',
  reviews: '6,91',
}))

export const allStores = [...topRated, ...favourites, ...discounts, ...legacyExploreStores]
  .reduce<Store[]>((uniqueStores, store) => {
    const key = `${store.name.trim().toLowerCase()}|${store.location.trim().toLowerCase()}`
    const existingIndex = uniqueStores.findIndex((item) =>
      `${item.name.trim().toLowerCase()}|${item.location.trim().toLowerCase()}` === key)

    if (existingIndex < 0) {
      uniqueStores.push(store)
    } else {
      const existing = uniqueStores[existingIndex]
      uniqueStores[existingIndex] = {
        ...existing,
        image: existing.image ?? store.image,
        rating: existing.rating ?? store.rating,
        reviews: existing.reviews ?? store.reviews,
        openStatus: existing.openStatus ?? store.openStatus,
        description: existing.description ?? store.description,
      }
    }

    return uniqueStores
  }, [])

export const promos = [
  {
    id: 'find',
    title: 'Discover campus businesses',
    text: 'Explore nearby places, products and services for everyday campus life.',
    cta: 'Explore campus',
  },
  {
    id: 'add',
    title: 'Save your campus favourites',
    text: 'Tap the heart on places you love and keep them close for next time.',
    cta: 'Browse favourites',
  },
  {
    id: 'own',
    title: 'Run a campus business?',
    text: 'Help students discover your business by adding it to CampusFind.',
    cta: 'Add your business',
  },
]

export const categories = [
  { label: 'Stationery and learning', icon: 'pencil', filled: true },
  { label: 'Stores', icon: 'store', filled: false },
  { label: 'Bakery and confections', icon: 'bakery', filled: true },
  { label: 'Pharmacy', icon: 'pharmacy', filled: true },
  { label: 'Restaurants', icon: 'food', filled: false },
  { label: 'Fashion', icon: 'dress', filled: false },
  { label: 'Printing and designing', icon: 'printer', filled: true },
] as const
