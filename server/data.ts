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
  { id: 'toys', name: 'Toys & play', icon: 'Puzzle', count: 0 },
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
  { id: 'p-111', name: 'City Laptop Backpack', category: 'fashion', price: 1499, originalPrice: 1899, rating: 4.4, reviews: 86, image: 'Laptop Backpack.jpg', description: 'A practical everyday backpack with space for your laptop and essentials.', colors: ['Black'], inventory: 35 },
  { id: 'p-112', name: 'Classic Sunglasses', category: 'fashion', price: 999, rating: 4.3, reviews: 47, image: 'Premium Sunglasses.webp', description: 'A versatile pair for bright days and easy outings.', colors: ['Black'], inventory: 42 },
  { id: 'p-113', name: 'Signature Analog Watch', category: 'fashion', price: 2499, rating: 4.6, reviews: 73, image: 'Designer Watch.jpg', description: 'A classic watch designed to complement your everyday look.', colors: ['Silver'], inventory: 20 },
  { id: 'p-114', name: 'Smart Fitness Band', category: 'fitness', price: 1999, rating: 4.3, reviews: 102, image: 'Smart Fitness Band.jpg', description: 'Track your daily movement with a lightweight fitness companion.', colors: ['Black'], inventory: 30 },
  { id: 'p-115', name: 'Garden Tool Set', category: 'home', price: 1499, rating: 4.7, reviews: 55, image: 'Garden Tool Set.jpeg', description: 'A handy set of essential tools for tending your garden.', colors: ['Green'], inventory: 25 },
  { id: 'p-116', name: 'Robot Vacuum Cleaner', category: 'home', price: 15999, originalPrice: 18999, rating: 4.5, reviews: 64, image: 'Robot Vacuum Cleaner.jpg', description: 'A compact robot vacuum for everyday home cleaning.', colors: ['White'], inventory: 12 },
  { id: 'p-117', name: 'Smart Blender', category: 'home', price: 3299, rating: 4.4, reviews: 39, image: 'Smart Blender.jpg', description: 'A countertop blender for smoothies and everyday recipes.', colors: ['Black'], inventory: 22 },
  { id: 'p-118', name: 'Smart Plant Pot', category: 'home', price: 1799, rating: 4.5, reviews: 31, image: 'Smart Plant Pot.jpg', description: 'A modern planter for your favourite indoor greenery.', colors: ['White'], inventory: 18 },
  { id: 'p-119', name: 'Wireless Gaming Mouse', category: 'electronics', price: 1299, originalPrice: 1699, rating: 4.6, reviews: 149, image: 'Wireless Gaming Mouse.webp', description: 'A wireless mouse made for work and play.', colors: ['Black'], inventory: 48 },
  { id: 'p-120', name: '4K Smart TV', category: 'electronics', price: 34999, rating: 4.7, reviews: 68, image: '4k hd smart tv.jpeg', description: 'A 4K display for streaming, entertainment and more.', colors: ['Black'], inventory: 10 },
  { id: 'p-121', name: 'Home Security Camera', category: 'electronics', price: 2499, rating: 4.4, reviews: 92, image: 'Smart Home Security Camera.jpg', description: 'Keep an eye on your space with a compact smart camera.', colors: ['White'], inventory: 27 },
  { id: 'p-122', name: 'Smart Door Lock', category: 'home', price: 6999, rating: 4.5, reviews: 44, image: 'Smart Door Lock.jpg', description: 'A modern smart lock for convenient home access.', colors: ['Black'], inventory: 14 },
  { id: 'p-123', name: 'Creative Building Blocks', category: 'toys', price: 899, rating: 4.8, reviews: 76, image: 'Educational Building Blocks.jpeg', description: 'A colourful building set for imaginative play.', colors: ['Multicolour'], inventory: 50 },
  { id: 'p-124', name: 'Remote Control Car', category: 'toys', price: 1799, rating: 4.5, reviews: 58, image: 'Remote Control Car.jpg', description: 'A rechargeable remote control car for hours of play.', colors: ['Red'], inventory: 29 },
  { id: 'p-125', name: 'Electric Skateboard', category: 'fitness', price: 18999, rating: 4.5, reviews: 28, image: 'Electric Skateboard.jpg', description: 'A powered board for outdoor adventures.', colors: ['Black'], inventory: 8 },
]

