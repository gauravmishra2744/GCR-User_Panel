import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { api } from '../api'
import type { Cart } from '../types'

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })

export function Checkout({ cart, onComplete }: { cart: Cart; onComplete: () => void }) {
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '', address: '', city: '', postalCode: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState<{ id: string; total: number } | null>(null)
  const update = (name: keyof typeof customer, value: string) => setCustomer((current) => ({ ...current, [name]: value }))
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true); setError('')
    try { const created = await api.checkout(customer); setOrder(created); onComplete() }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to place order.') }
    finally { setSubmitting(false) }
  }
  if (order) return <main className="checkout shell"><div className="checkout-success"><Check size={32}/><p className="eyebrow">Demo order placed</p><h1>Thank you for your order.</h1><p>Order <strong>{order.id}</strong> for {money.format(order.total)} was saved. No real payment or delivery will be collected.</p><Link className="button button-dark" to="/account">View orders <ArrowRight size={17}/></Link></div></main>
  if (!cart.items.length) return <main className="checkout shell"><div className="checkout-success"><h1>Your bag is empty.</h1><p>Add a piece before checking out.</p><Link className="button button-dark" to="/shop">Explore products <ArrowRight size={17}/></Link></div></main>
  return <main className="checkout shell"><div className="checkout-heading"><p className="eyebrow">Almost there</p><h1>Checkout</h1><p>Enter delivery details for your demo order.</p></div><div className="checkout-layout"><form onSubmit={submit} className="checkout-form"><h2>Contact & delivery</h2><label>Full name<input required minLength={2} maxLength={100} autoComplete="name" value={customer.name} onChange={(e) => update('name', e.target.value)}/></label><label>Email address<input required type="email" maxLength={254} autoComplete="email" value={customer.email} onChange={(e) => update('email', e.target.value)}/></label><label>Phone number<input required minLength={7} maxLength={25} autoComplete="tel" value={customer.phone} onChange={(e) => update('phone', e.target.value)}/></label><label>Street address<input required minLength={5} maxLength={250} autoComplete="street-address" value={customer.address} onChange={(e) => update('address', e.target.value)}/></label><div className="checkout-fields"><label>City<input required minLength={2} maxLength={100} autoComplete="address-level2" value={customer.city} onChange={(e) => update('city', e.target.value)}/></label><label>Postal code<input required minLength={3} maxLength={20} autoComplete="postal-code" value={customer.postalCode} onChange={(e) => update('postalCode', e.target.value)}/></label></div><div className="payment-note"><strong>Cash on delivery · demo</strong><p>No payment or delivery is processed by this demo.</p></div>{error && <p className="checkout-error" role="alert">{error}</p>}<button className="button button-dark full" disabled={submitting}>{submitting ? 'Placing order…' : 'Place demo order'} <ArrowRight size={17}/></button></form><aside className="checkout-summary"><h2>Order summary</h2>{cart.items.map(({ product, quantity, lineTotal }) => <div key={product.id}><span>{product.name} × {quantity}</span><b>{money.format(lineTotal)}</b></div>)}<div><span>Subtotal</span><b>{money.format(cart.subtotal)}</b></div><div><span>Delivery</span><b>{cart.shipping ? money.format(cart.shipping) : 'Free'}</b></div><div className="summary-total"><span>Total</span><b>{money.format(cart.total)}</b></div></aside></div></main>
}
