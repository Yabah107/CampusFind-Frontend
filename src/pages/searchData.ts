import creamyCorner from "../assets/home/boba.webp"
import sweetTreats from "../assets/home/burger-drink.webp"
import chillSpot from "../assets/home/burger.webp"

export interface Place {
  id: number
  name: string
  category: string
  location: string
  description: string
  price: string
  rating: string
  image?: string
}

export const places: Place[] = [
  {
    id: 1,
    name: "Creamy Corner",
    category: "Ice Cream",
    location: "Legon Campus",
    description: "A campus ice cream spot offering sweet frozen treats and affordable desserts.",
    price: "GH₵ 25",
    rating: "4.8",
    image: creamyCorner,
  },
  {
    id: 2,
    name: "Sweet Treats",
    category: "Desserts",
    location: "Pentagon Hostel",
    description: "Popular desserts and small treats for a quick snack or sharing with friends.",
    price: "GH₵ 20",
    rating: "4.6",
    image: sweetTreats,
  },
  {
    id: 3,
    name: "Chill Spot",
    category: "Ice Cream",
    location: "Commonwealth Hall",
    description: "A nearby dessert stop serving refreshing ice cream and chilled favourites.",
    price: "GH₵ 30",
    rating: "4.9",
    image: chillSpot,
  },
]
