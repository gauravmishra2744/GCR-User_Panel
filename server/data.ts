export type Product = {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
  badge?: string
  description: string
  colors: string[]
  inventory: number
}

export const categories = [
  { id: 'electronics', name: 'Electronics', icon: 'Zap', count: 128 },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', count: 94 },
  { id: 'home', name: 'Home & living', icon: 'LampDesk', count: 76 },
  { id: 'fitness', name: 'Fitness', icon: 'Dumbbell', count: 49 },
]

export const products: Product[] = [
  { id: 'p-101', name: 'Aero Wireless Headphones', category: 'electronics', price: 2999, originalPrice: 3999, rating: 4.8, reviews: 284, image: 'Premium Wireless Headphones.jpg', badge: 'Best seller', description: 'Immersive sound with adaptive noise cancelling and 40-hour battery life.', colors: ['Obsidian', 'Cloud'], inventory: 28 },
  { id: 'p-102', name: 'Orbit Smart Watch', category: 'electronics', price: 4999, rating: 4.7, reviews: 163, image: 'Smart Watch.jpg', badge: 'New', description: 'A refined health and fitness companion for every day.', colors: ['Graphite', 'Silver'], inventory: 17 },
  { id: 'p-103', name: 'Arc Mechanical Keyboard', category: 'electronics', price: 3499, originalPrice: 4499, rating: 4.9, reviews: 98, image: 'Mechanical Gaming Keyboard.jpg', description: 'Tactile switches, hot-swappable keys, and understated desk presence.', colors: ['Carbon'], inventory: 36 },
  { id: 'p-104', name: 'Studio Camera Kit', category: 'electronics', price: 34999, rating: 4.6, reviews: 54, image: 'Professional Camera Kit.jpg', description: 'Everything you need to create polished content on the move.', colors: ['Black'], inventory: 9 },
  { id: 'p-105', name: 'Everyday Cotton Tee', category: 'fashion', price: 799, rating: 4.5, reviews: 210, image: 'Premium Cotton T-Shirt.webp', badge: 'Popular', description: 'Premium-weight cotton with a relaxed, clean silhouette.', colors: ['White', 'Navy', 'Sage'], inventory: 67 },
  { id: 'p-106', name: 'Linea Leather Tote', category: 'fashion', price: 2499, rating: 4.8, reviews: 76, image: 'Designer Leather Handbag.jpg', description: 'A structured daily bag crafted for work and weekends.', colors: ['Cognac', 'Black'], inventory: 14 },
  { id: 'p-107', name: 'Motion Yoga Mat', category: 'fitness', price: 1199, rating: 4.7, reviews: 129, image: 'Yoga Mat.jpg', description: 'Supportive, non-slip cushioning for your daily practice.', colors: ['Moss', 'Clay'], inventory: 42 },
  { id: 'p-108', name: 'Calm Air Purifier', category: 'home', price: 9999, originalPrice: 11999, rating: 4.6, reviews: 87, image: 'Air Purifier.jpg', description: 'Quiet, intelligent filtration for bedrooms and shared spaces.', colors: ['White'], inventory: 21 },
  { id: 'p-109', name: 'Atlas Coffee Machine', category: 'home', price: 7999, rating: 4.4, reviews: 41, image: 'Automatic Coffee Machine.jpg', description: 'Barista-style coffee at the touch of a button.', colors: ['Steel'], inventory: 11 },
  { id: 'p-110', name: 'Glow Smart Bulb', category: 'home', price: 599, rating: 4.6, reviews: 320, image: 'Smart LED Bulb.jpg', description: 'Warm-to-cool ambience, scheduling, and energy-aware lighting.', colors: ['White'], inventory: 110 },
]

