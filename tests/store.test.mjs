import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { randomInt } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

test('catalog, isolated orders and protected admin workflow', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'novacart-test-'))
  const port = randomInt(20000, 50000), origin = `http://127.0.0.1:${port}`
  const password = 'temporary-test-password-12345'
  const child = spawn(process.execPath, ['--import', 'tsx', 'server/index.ts'], { env: { ...process.env, PORT: String(port), DATABASE_PATH: join(dir, 'test.sqlite'), ADMIN_PASSWORD: password, COOKIE_SECURE: 'false' }, stdio: 'ignore' })
  const call = (path, options = {}) => fetch(`${origin}/api/v1${path}`, options)
  try {
    let available = false
    for (let attempt = 0; attempt < 80; attempt++) {
      try { if ((await call('/health')).ok) { available = true; break } } catch { /* server is starting */ }
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
    assert.ok(available, 'server started')
    const products = await (await call('/products')).json()
    assert.equal(products.data.length, 25)
    const originalStock = (await (await call('/products/p-123')).json()).data.inventory
    const initial = await call('/cart'), cookie = initial.headers.get('set-cookie').split(';')[0]
    const added = await call('/cart/items', { method: 'POST', headers: { cookie, 'content-type': 'application/json' }, body: JSON.stringify({ productId: 'p-123', quantity: 1 }) })
    assert.equal((await added.json()).data.total, 998)
    const other = await (await call('/cart')).json()
    assert.equal(other.data.items.length, 0)
    const placed = await call('/orders', { method: 'POST', headers: { cookie, 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Test customer', email: 'test@example.com', phone: '9876543210', address: '123 Test Street', city: 'Delhi', postalCode: '110001' }) })
    assert.equal(placed.status, 201)
    const order = (await placed.json()).data
    assert.equal((await (await call('/products/p-123')).json()).data.inventory, originalStock - 1)
    assert.equal((await call('/admin/orders')).status, 401)
    const loginOptions = (pass, withOrigin = true) => ({ method: 'POST', headers: { 'content-type': 'application/json', ...(withOrigin ? { origin } : {}) }, body: JSON.stringify({ password: pass }) })
    assert.equal((await call('/admin/login', loginOptions(password, false))).status, 403)
    assert.equal((await call('/admin/login', loginOptions('wrong'))).status, 401)
    const login = await call('/admin/login', loginOptions(password))
    assert.equal(login.status, 200)
    const adminCookie = login.headers.get('set-cookie').split(';')[0]
    const orders = await (await call('/admin/orders', { headers: { cookie: adminCookie } })).json()
    assert.equal(orders.data[0].id, order.id)
    assert.equal(orders.data[0].currency, 'INR')
    const update = await call(`/admin/orders/${order.id}`, { method: 'PATCH', headers: { cookie: adminCookie, origin, 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Confirmed' }) })
    assert.equal(update.status, 200)
    assert.equal((await (await call('/orders', { headers: { cookie } })).json()).data[0].status, 'Confirmed')
    const cancel = await call(`/admin/orders/${order.id}`, { method: 'PATCH', headers: { cookie: adminCookie, origin, 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Cancelled' }) })
    assert.equal(cancel.status, 200)
    assert.equal((await (await call('/products/p-123')).json()).data.inventory, originalStock)
    const invalidTransition = await call(`/admin/orders/${order.id}`, { method: 'PATCH', headers: { cookie: adminCookie, origin, 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Confirmed' }) })
    assert.equal(invalidTransition.status, 409)
    assert.equal((await call('/admin/logout', { method: 'POST', headers: { cookie: adminCookie, origin } })).status, 204)
    assert.equal((await call('/admin/orders', { headers: { cookie: adminCookie } })).status, 401)
  } finally {
    if (child.exitCode === null && child.signalCode === null) { child.kill(); await new Promise((resolve) => child.once('exit', resolve)) }
    rmSync(dir, { recursive: true, force: true })
  }
})
