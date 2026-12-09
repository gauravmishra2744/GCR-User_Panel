import { randomBytes, randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import express from 'express'
import { z } from 'zod'
import { categories, products } from './data.js'
import { db } from './database.js'

const app = express()
const port = Number(process.env.PORT ?? 4000)
const secureCookie = process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === 'true' : process.env.NODE_ENV === 'production'
app.disable('x-powered-by')
app.use(express.json({ limit: '16kb' }))
app.use((_req, res, next) => { res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin'); next() })

// A random, HttpOnly browser token keeps demo carts and orders separate.
app.use(['/api/v1/cart', '/api/v1/orders', '/api/v1/wishlist'], (req, res, next) => {
  const cookie = req.headers.cookie?.split(';').map((value) => value.trim()).find((value) => value.startsWith('nc_session='))?.slice(11)
  const sessionId = cookie && /^[a-f0-9]{64}$/.test(cookie) ? cookie : randomBytes(32).toString('hex')
  if (sessionId !== cookie) res.setHeader('Set-Cookie', `nc_session=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${secureCookie ? '; Secure' : ''}`)
  res.locals.sessionId = sessionId
  next()
})

type CartLine = { product_id: string; quantity: number }
function cartView(sessionId: string) {
  const lines = db.prepare('SELECT product_id, quantity FROM cart_items WHERE session_id = ?').all(sessionId) as CartLine[]
  const items = lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.product_id)
    return product ? [{ product, quantity: line.quantity, lineTotal: Math.round(product.price * 100) * line.quantity / 100 }] : []
  })
  const subtotalCents = items.reduce((total, item) => total + Math.round(item.product.price * 100) * item.quantity, 0)
  const shippingCents = subtotalCents === 0 || subtotalCents >= 99900 ? 0 : 9900
  return { items, subtotal: subtotalCents / 100, shipping: shippingCents / 100, total: (subtotalCents + shippingCents) / 100 }
}

app.get('/api/v1/health', (_req, res) => res.json({ status: 'ok', service: 'novacart-api' }))
app.get('/api/v1/categories', (_req, res) => res.json({ data: categories.map((category) => ({ ...category, count: products.filter((product) => product.category === category.id).length })) }))
app.get('/api/v1/products', (req, res) => {
  const query = z.object({ category: z.string().max(50).optional(), search: z.string().max(120).optional(), sort: z.enum(['featured', 'price-asc', 'price-desc', 'rating']).optional() }).parse(req.query)
  let result = [...products]
  if (query.category && query.category !== 'all') result = result.filter((product) => product.category === query.category)
  if (query.search) { const term = query.search.toLowerCase(); result = result.filter((product) => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term)) }
  if (query.sort === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (query.sort === 'price-desc') result.sort((a, b) => b.price - a.price)
  if (query.sort === 'rating') result.sort((a, b) => b.rating - a.rating)
  res.json({ data: result, meta: { total: result.length } })
})
app.get('/api/v1/products/:id', (req, res) => {
  const product = products.find((item) => item.id === req.params.id)
  if (!product) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Product not found.' } })
  return res.json({ data: product })
})
app.get('/api/v1/cart', (_req, res) => res.json({ data: cartView(res.locals.sessionId) }))
app.post('/api/v1/cart/items', (req, res) => {
  const body = z.object({ productId: z.string().max(50), quantity: z.number().int().min(1).max(10).default(1) }).parse(req.body)
  const product = products.find((item) => item.id === body.productId)
  if (!product) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Product not found.' } })
  const line = db.prepare('SELECT quantity FROM cart_items WHERE session_id = ? AND product_id = ?').get(res.locals.sessionId, body.productId) as { quantity: number } | undefined
  const quantity = (line?.quantity ?? 0) + body.quantity
  if (quantity > Math.min(10, product.inventory)) return res.status(400).json({ error: { code: 'QUANTITY_LIMIT', message: 'Requested quantity is unavailable.' } })
  db.prepare('INSERT INTO cart_items (session_id, product_id, quantity) VALUES (?, ?, ?) ON CONFLICT(session_id, product_id) DO UPDATE SET quantity = excluded.quantity').run(res.locals.sessionId, body.productId, quantity)
  return res.status(201).json({ data: cartView(res.locals.sessionId) })
})
app.patch('/api/v1/cart/items/:productId', (req, res) => {
  const body = z.object({ quantity: z.number().int().min(1).max(10) }).parse(req.body)
  const product = products.find((item) => item.id === req.params.productId)
  if (!product || body.quantity > product.inventory) return res.status(400).json({ error: { code: 'QUANTITY_LIMIT', message: 'Requested quantity is unavailable.' } })
  const updated = db.prepare('UPDATE cart_items SET quantity = ? WHERE session_id = ? AND product_id = ?').run(body.quantity, res.locals.sessionId, product.id)
  if (!updated.changes) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Cart item not found.' } })
  return res.json({ data: cartView(res.locals.sessionId) })
})
app.delete('/api/v1/cart/items/:productId', (req, res) => { db.prepare('DELETE FROM cart_items WHERE session_id = ? AND product_id = ?').run(res.locals.sessionId, req.params.productId); res.status(204).send() })

app.get('/api/v1/wishlist', (_req, res) => {
  const rows = db.prepare('SELECT product_id FROM wishlist_items WHERE session_id = ?').all(res.locals.sessionId) as { product_id: string }[]
  res.json({ data: rows.map((row) => row.product_id) })
})
app.put('/api/v1/wishlist/:productId', (req, res) => {
  if (!products.some((product) => product.id === req.params.productId)) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Product not found.' } })
  db.prepare('INSERT OR IGNORE INTO wishlist_items (session_id, product_id) VALUES (?, ?)').run(res.locals.sessionId, req.params.productId)
  return res.status(204).send()
})
app.delete('/api/v1/wishlist/:productId', (req, res) => { db.prepare('DELETE FROM wishlist_items WHERE session_id = ? AND product_id = ?').run(res.locals.sessionId, req.params.productId); res.status(204).send() })

const checkoutSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.email().max(254), phone: z.string().trim().min(7).max(25), address: z.string().trim().min(5).max(250), city: z.string().trim().min(2).max(100), postalCode: z.string().trim().min(3).max(20) })
app.post('/api/v1/orders', (req, res) => {
  const customer = checkoutSchema.parse(req.body)
  const sessionId = res.locals.sessionId as string
  const cart = cartView(sessionId)
  if (!cart.items.length) return res.status(400).json({ error: { code: 'EMPTY_CART', message: 'Your bag is empty.' } })
  const id = `NC-${randomUUID().replaceAll('-', '').slice(0, 16).toUpperCase()}`
  db.exec('BEGIN IMMEDIATE')
  try {
    db.prepare('INSERT INTO orders (id, session_id, created_at, customer_name, email, phone, address, city, postal_code, items_json, total_cents, status, currency) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(id, sessionId, new Date().toISOString(), customer.name, customer.email, customer.phone, customer.address, customer.city, customer.postalCode, JSON.stringify(cart.items), Math.round(cart.total * 100), 'Placed', 'INR')
    db.prepare('DELETE FROM cart_items WHERE session_id = ?').run(sessionId)
    db.exec('COMMIT')
  } catch (error) { db.exec('ROLLBACK'); throw error }
  return res.status(201).json({ data: { id, total: cart.total, payment: 'Cash on delivery (demo)', status: 'Placed' } })
})
app.get('/api/v1/orders', (_req, res) => {
  const rows = db.prepare('SELECT id, created_at, status, total_cents, items_json, currency FROM orders WHERE session_id = ? ORDER BY created_at DESC LIMIT 100').all(res.locals.sessionId) as { id: string; created_at: string; status: string; total_cents: number; items_json: string; currency: string }[]
  res.json({ data: rows.map((row) => ({ id: row.id, date: new Date(row.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }), status: row.status, total: row.total_cents / 100, currency: row.currency, items: (JSON.parse(row.items_json) as { quantity: number }[]).reduce((sum, item) => sum + item.quantity, 0) })) })
})
app.use('/api', (_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Endpoint not found.' } }))

const dist = resolve('dist')
if (existsSync(resolve(dist, 'index.html'))) { app.use(express.static(dist)); app.get('*', (_req, res) => res.sendFile(resolve(dist, 'index.html'))) }
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof z.ZodError) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Check the submitted fields.', details: z.flattenError(error) } })
  if (error instanceof SyntaxError) return res.status(400).json({ error: { code: 'INVALID_JSON', message: 'Invalid JSON body.' } })
  console.error(error)
  return res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Unexpected server error.' } })
})
app.listen(port, () => console.log(`NovaCart listening on http://localhost:${port}`))
