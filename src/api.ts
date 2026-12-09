import type { Cart, Category, Order, Product } from './types'

export type AdminOrder = { id: string; created_at: string; customer_name: string; email: string; phone: string; address: string; city: string; postal_code: string; total_cents: number; status: string; currency: string; items: { product: Product; quantity: number; lineTotal: number }[] }

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`/api/v1${path}`, { headers: { 'Content-Type': 'application/json' }, ...options })
  if (!response.ok && response.status !== 204) {
    const payload = await response.json().catch(() => null)
    throw new Error(payload?.error?.message || 'We could not complete that request. Please try again.')
  }
  if (response.status === 204) return undefined as T
  return (await response.json()).data as T
}
export const api = {
  products: (params = '') => request<Product[]>(`/products${params}`), categories: () => request<Category[]>('/categories'), cart: () => request<Cart>('/cart'),
  product: (id: string) => request<Product>(`/products/${encodeURIComponent(id)}`),
  wishlist: () => request<string[]>('/wishlist'),
  saveProduct: (id: string) => request<void>(`/wishlist/${encodeURIComponent(id)}`, { method: 'PUT' }),
  removeSavedProduct: (id: string) => request<void>(`/wishlist/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  addToCart: (productId: string) => request<Cart>('/cart/items', { method: 'POST', body: JSON.stringify({ productId, quantity: 1 }) }),
  updateCart: (productId: string, quantity: number) => request<Cart>(`/cart/items/${productId}`, { method: 'PATCH', body: JSON.stringify({ quantity }) }),
  removeCart: (productId: string) => request<void>(`/cart/items/${productId}`, { method: 'DELETE' }),
  orders: () => request<Order[]>('/orders'),
  checkout: (customer: { name: string; email: string; phone: string; address: string; city: string; postalCode: string }) => request<{ id: string; total: number; status: string }>('/orders', { method: 'POST', body: JSON.stringify(customer) }),
  adminSession: () => request<{ authenticated: boolean }>('/admin/session'),
  adminLogin: (password: string) => request<{ authenticated: boolean }>('/admin/login', { method: 'POST', body: JSON.stringify({ password }) }),
  adminLogout: () => request<void>('/admin/logout', { method: 'POST' }),
  adminOrders: () => request<AdminOrder[]>('/admin/orders'),
  updateOrderStatus: (id: string, status: string) => request<{ id: string; status: string }>(`/admin/orders/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
}
