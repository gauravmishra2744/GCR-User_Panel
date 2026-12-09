export type Product = { id: string; name: string; category: string; price: number; originalPrice?: number; rating: number; reviews: number; image: string; badge?: string; description: string; colors: string[]; inventory: number }
export type CartItem = { product: Product; quantity: number; lineTotal: number }
export type Cart = { items: CartItem[]; subtotal: number; shipping: number; total: number }
export type Category = { id: string; name: string; icon: string; count: number }
export type Order = { id: string; date: string; status: string; total: number; items: number; currency: string }
