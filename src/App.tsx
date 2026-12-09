import { createContext, useContext, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Dumbbell, Heart, LampDesk, Minus, Package, Plus, Puzzle, Search, Shirt, ShoppingBag, Smartphone, Sparkles, Star, Truck, X } from 'lucide-react'
import { api } from './api'
import { Checkout } from './pages/Checkout'
import { Admin } from './pages/Admin'
import { ThemeControl } from './components/ThemeControl'
import { SortMenu } from './components/SortMenu'
import { HeroVideo } from './components/HeroVideo'
import type { Cart, Category, Order, Product } from './types'
import './styles.css'
import headphones from './assets/Premium Wireless Headphones.jpg'
import watch from './assets/Smart Watch.jpg'
import keyboard from './assets/Mechanical Gaming Keyboard.jpg'
import camera from './assets/Professional Camera Kit.jpg'
import tee from './assets/Premium Cotton T-Shirt.webp'
import tote from './assets/Designer Leather Handbag.jpg'
import mat from './assets/Yoga Mat.jpg'
import purifier from './assets/Air Purifier.jpg'
import coffee from './assets/Automatic Coffee Machine.jpg'
import bulb from './assets/Smart LED Bulb.jpg'
import fashion from './assets/Premium Fashion Collection.jpg'
import smartHome from './assets/Smart Home Starter Pack.webp'
import backpack from './assets/Laptop Backpack.jpg'
import sunglasses from './assets/Premium Sunglasses.webp'
import analogWatch from './assets/Designer Watch.jpg'
import fitnessBand from './assets/Smart Fitness Band.jpg'
import gardenTools from './assets/Garden Tool Set.jpeg'
import vacuum from './assets/Robot Vacuum Cleaner.jpg'
import blender from './assets/Smart Blender.jpg'
import plantPot from './assets/Smart Plant Pot.jpg'
import gamingMouse from './assets/Wireless Gaming Mouse.webp'
import smartTv from './assets/4k hd smart tv.jpeg'
import securityCamera from './assets/Smart Home Security Camera.jpg'
import doorLock from './assets/Smart Door Lock.jpg'
import blocks from './assets/Educational Building Blocks.jpeg'
import toyCar from './assets/Remote Control Car.jpg'
import skateboard from './assets/Electric Skateboard.jpg'

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })
const images: Record<string, string> = { 'Premium Wireless Headphones.jpg': headphones, 'Smart Watch.jpg': watch, 'Mechanical Gaming Keyboard.jpg': keyboard, 'Professional Camera Kit.jpg': camera, 'Premium Cotton T-Shirt.webp': tee, 'Designer Leather Handbag.jpg': tote, 'Yoga Mat.jpg': mat, 'Air Purifier.jpg': purifier, 'Automatic Coffee Machine.jpg': coffee, 'Smart LED Bulb.jpg': bulb, 'Premium Fashion Collection.jpg': fashion, 'Smart Home Starter Pack.webp': smartHome, 'Laptop Backpack.jpg': backpack, 'Premium Sunglasses.webp': sunglasses, 'Designer Watch.jpg': analogWatch, 'Smart Fitness Band.jpg': fitnessBand, 'Garden Tool Set.jpeg': gardenTools, 'Robot Vacuum Cleaner.jpg': vacuum, 'Smart Blender.jpg': blender, 'Smart Plant Pot.jpg': plantPot, 'Wireless Gaming Mouse.webp': gamingMouse, '4k hd smart tv.jpeg': smartTv, 'Smart Home Security Camera.jpg': securityCamera, 'Smart Door Lock.jpg': doorLock, 'Educational Building Blocks.jpeg': blocks, 'Remote Control Car.jpg': toyCar, 'Electric Skateboard.jpg': skateboard }
const imageUrl = (name: string) => images[name] ?? ''
const emptyCart: Cart = { items: [], subtotal: 0, shipping: 0, total: 0 }
const WishlistContext = createContext<{ saved: string[]; toggle: (id: string) => void }>({ saved: [], toggle: () => {} })
const categoryIcons: Record<string, typeof Smartphone> = { electronics: Smartphone, fashion: Shirt, home: LampDesk, fitness: Dumbbell, toys: Puzzle }

export default function App() {
  const [cart, setCart] = useState<Cart>(emptyCart), [cartOpen, setCartOpen] = useState(false), [query, setQuery] = useState(''), [toast, setToast] = useState(''), [ready, setReady] = useState(false)
  const [saved, setSaved] = useState<string[]>([])
  useEffect(() => { api.cart().then((initialCart) => { setCart(initialCart); return api.wishlist() }).then(setSaved).catch(() => setToast('API is unavailable. Start the API with npm run dev.')).finally(() => setReady(true)) }, [])
  const toggle = async (id: string) => { try { if (saved.includes(id)) await api.removeSavedProduct(id); else await api.saveProduct(id); setSaved(await api.wishlist()) } catch { setToast('Unable to update wishlist. Please try again.') } }
  const addItem = async (id: string) => { try { setCart(await api.addToCart(id)); setToast('Added to your bag'); setCartOpen(true) } catch (error) { setToast(error instanceof Error ? error.message : 'Unable to add item') } }
  const updateItem = async (id: string, quantity: number) => { try { setCart(await api.updateCart(id, quantity)) } catch { setToast('Unable to update your bag') } }
  const removeItem = async (id: string) => { try { await api.removeCart(id); setCart(await api.cart()) } catch { setToast('Unable to remove item') } }
  return <WishlistContext.Provider value={{ saved, toggle }}><Header count={cart.items.reduce((sum, item) => sum + item.quantity, 0)} query={query} setQuery={setQuery} onBag={() => setCartOpen(true)}/>{ready && <Routes><Route path="/" element={<Home onAdd={addItem}/>}/><Route path="/shop" element={<Shop onAdd={addItem} search={query}/>}/><Route path="/products/:id" element={<ProductDetails onAdd={addItem}/>}/><Route path="/wishlist" element={<Wishlist onAdd={addItem}/>}/><Route path="/account" element={<Account/>}/><Route path="/checkout" element={<Checkout cart={cart} onComplete={() => setCart(emptyCart)}/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Home onAdd={addItem}/>}/></Routes>}<Footer/><CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={updateItem} onRemove={removeItem}/>{toast && <div className="toast" role="status"><Check size={16}/>{toast}<button onClick={() => setToast('')} aria-label="Dismiss"><X size={16}/></button></div>}</WishlistContext.Provider>
}

function Header({ count, query, setQuery, onBag }: { count: number; query: string; setQuery: (value: string) => void; onBag: () => void }) {
  const navigate = useNavigate()
  const { saved } = useContext(WishlistContext)
  return <header className="site-header"><div className="announcement"><Sparkles size={14}/> Free delivery on orders of ₹999 or more <span>·</span> Demo store</div><nav className="nav shell"><Link className="brand" to="/">NOVA<span>CART</span></Link><div className="nav-links"><NavLink to="/shop">Shop</NavLink><a href="/#new">New arrivals</a><a href="/#about">About us</a><a href="/#contact">Contact</a></div><form className="search" onSubmit={(event) => { event.preventDefault(); navigate('/shop') }}><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search collection" aria-label="Search products"/></form><div className="nav-actions"><ThemeControl/><Link to="/wishlist" aria-label={`Wishlist, ${saved.length} items`} className="wishlist-nav"><Heart size={18}/>{saved.length > 0 && <span>{saved.length}</span>}</Link><Link className="account-btn" to="/account">Orders</Link><button className="bag-btn" onClick={onBag}><ShoppingBag size={19}/><span>Bag</span>{count > 0 && <b>{count}</b>}</button></div></nav></header>
}

function Home({ onAdd }: { onAdd: (id: string) => void }) {
  const [products, setProducts] = useState<Product[]>([]), [categories, setCategories] = useState<Category[]>([])
  const [catalogError, setCatalogError] = useState(false)
  useEffect(() => { Promise.all([api.products(), api.categories()]).then(([items, groups]) => { setProducts(items); setCategories(groups) }).catch(() => setCatalogError(true)) }, [])
  return <main className="home-page">
    <section className="hero shell"><div className="hero-copy"><div className="hero-atmosphere" aria-hidden="true"><span className="hero-orb hero-orb-one"/><span className="hero-orb hero-orb-two"/><span className="hero-orbit"><i/><i/><i/></span><span className="hero-spark hero-spark-one">✳</span><span className="hero-spark hero-spark-two">✦</span></div><p className="eyebrow">A more considered everyday</p><h1>Made for the<br/><em>everyday,</em> elevated.</h1><p className="hero-description">Intentional pieces for your space, your style, and your next chapter.</p><Link className="button button-dark" to="/shop">Explore the collection <ArrowRight size={18}/></Link><div className="hero-meta"><span><b>Considered</b> collections</span><span><b>Everyday</b> essentials</span><span><b>Made for</b> your moments</span></div></div><div className="hero-image"><HeroVideo poster={fashion}/><div className="hero-seal" aria-hidden="true"><span>THE EVERYDAY EDIT</span><Sparkles size={20}/><small>NOVACART · INDIA</small></div><div className="image-note"><span>Curated, not crowded.</span><ArrowRight size={16}/></div></div></section>
    {catalogError && <p className="catalog-notice shell" role="status">The product selection is unavailable right now. Please try again later.</p>}
    {products.length > 0 && <DiscoveryPanels products={products}/>}
    <div className="discovery-ticker" aria-hidden="true"><div className="discovery-track">{[0, 1].map((copy) => <div className="discovery-group" key={copy}><span>Curated for you</span><i>✳</i><span>Find your everyday</span><i>✳</i><span>Made for discovery</span><i>✳</i><span>Thoughtful by design</span><i>✳</i></div>)}</div></div>
    <section className="categories shell"><div className="section-head"><div><p className="eyebrow">Browse with intention</p><h2>Find your next favorite</h2><p className="category-subtitle">Discover something made for your everyday.</p></div><Link to="/shop">View all <ArrowRight size={17}/></Link></div><div className="category-grid">{categories.map((category, index) => { const Icon = categoryIcons[category.id] || Sparkles; return <Link to={`/shop?category=${category.id}`} className={`category-card category-${index}`} key={category.id}><div className="category-top"><span className="category-icon"><Icon size={21} strokeWidth={1.6} aria-hidden="true"/></span><span className="category-number">{String(index + 1).padStart(2, '0')}</span></div><div className="category-bottom"><h3>{category.name}</h3><div className="category-meta"><span>{category.count} {category.count === 1 ? 'product' : 'products'}</span><span className="category-arrow" aria-hidden="true"><ArrowRight size={16}/></span></div></div></Link> })}</div></section>
    <ProductShelf id="new" eyebrow="A little inspiration" title="Featured finds" items={products.slice(0, 8)} onAdd={onAdd} href="/shop"/>
    <ProductShelf id="offers" eyebrow="Explore the offers" title="More to love for less" items={products.filter((product) => product.originalPrice && product.originalPrice > product.price)} onAdd={onAdd} href="/shop"/>
    <ProductShelf id="electronics" eyebrow="Your everyday upgrade" title="Tech worth discovering" items={products.filter((product) => product.category === 'electronics')} onAdd={onAdd} href="/shop?category=electronics"/>
    <ProductShelf id="home-picks" eyebrow="Make space for better" title="For the place you call home" items={products.filter((product) => product.category === 'home')} onAdd={onAdd} href="/shop?category=home"/>
    <ProductShelf id="lifestyle" eyebrow="Made for your moments" title="Style, movement & play" items={products.filter((product) => ['fashion', 'fitness', 'toys'].includes(product.category))} onAdd={onAdd} href="/shop"/>
    <section className="editorial shell" id="about"><div className="editorial-image"><img src={imageUrl('Smart Home Starter Pack.webp')} alt="Smart home collection"/></div><div className="editorial-copy"><p className="eyebrow">About us · The NovaCart story</p><h2>Thoughtful finds for a life well lived.</h2><p>NovaCart is a curated shopping destination for the things that make everyday life a little better. From useful technology to pieces for your home and personal style, we bring together ideas worth discovering.</p><p>Our approach is simple: make it easier to find products that feel right for your routines, your space and your own way of living.</p><Link to="/shop" className="text-link">Explore our collection <ArrowRight size={17}/></Link></div></section>
    <section className="values-section shell"><div className="values-intro"><p className="eyebrow">The NovaCart approach</p><h2>Little details.<br/><em>Lasting impressions.</em></h2><p>Discover a collection made for all the moments that make up your day.</p></div><div className="values-list"><div><span>01</span><div><h3>Curated with intention</h3><p>A considered mix of everyday essentials and exciting finds.</p></div></div><div><span>02</span><div><h3>Designed around you</h3><p>Explore at your pace, save favourites and find your next favourite.</p></div></div><div><span>03</span><div><h3>Made for discovery</h3><p>From your desk to your home, inspiration is always close by.</p></div></div></div></section>
    <section className="promise"><div className="shell promise-grid"><div><Truck size={23}/><h3>Thoughtful shopping</h3><p>Explore pieces for the everyday.</p></div><div><Heart size={23}/><h3>Save what you love</h3><p>Keep your favourites close at hand.</p></div><div><Package size={23}/><h3>Easy to discover</h3><p>Browse collections made for you.</p></div></div></section>
    <ContactSection />
  </main>
}

function ContactSection() {
  const [preview, setPreview] = useState(false)
  const handlePreview = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setPreview(true) }
  return <section className="contact-section shell" id="contact"><div className="contact-copy"><p className="eyebrow">Contact us</p><h2>Let’s start a<br/><em>conversation.</em></h2><p>Have a question, an idea, or just want to say hello? We would love to hear from you.</p><div className="contact-note"><Sparkles size={18}/><span>We believe good conversations make for better experiences.</span></div></div><div className="contact-card"><p className="eyebrow">Get in touch</p><h3>Send us a note</h3><p className="contact-disclaimer">Demo form: messages are not sent or stored yet.</p><form onSubmit={handlePreview}><div className="contact-fields"><label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" placeholder="Enter your name" required maxLength={100} onChange={() => setPreview(false)}/></label><label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} onChange={() => setPreview(false)}/></label></div><label htmlFor="contact-message">Your message<textarea id="contact-message" name="message" rows={4} placeholder="How can we help?" required maxLength={2000} onChange={() => setPreview(false)}/></label><button className="button button-dark" type="submit">Preview message <ArrowRight size={17}/></button>{preview && <p className="contact-feedback" role="status">This is a demo. Your message has not been sent or stored.</p>}</form></div></section>
}

function DiscoveryPanels({ products }: { products: Product[] }) {
  const groups = [
    { title: 'Upgrade your tech', description: 'Smart finds for work & play', categories: ['electronics'], href: '/shop?category=electronics' },
    { title: 'Refresh your space', description: 'Considered pieces for home', categories: ['home'], href: '/shop?category=home' },
    { title: 'Your everyday style', description: 'The pieces you reach for', categories: ['fashion'], href: '/shop?category=fashion' },
    { title: 'Move, play, discover', description: 'For every kind of day', categories: ['fitness', 'toys'], href: '/shop' },
  ]
  return <section className="discovery-panels shell" aria-label="Explore product collections">{groups.map((group) => {
    const items = products.filter((product) => group.categories.includes(product.category)).slice(0, 4)
    if (!items.length) return null
    return <article className="discovery-panel" key={group.title}><div className="panel-heading"><h2>{group.title}</h2><p>{group.description}</p></div><div className="panel-products">{items.map((product) => <Link className="panel-product" key={product.id} to={`/products/${product.id}`}><span className="panel-image"><img src={imageUrl(product.image)} alt="" loading="lazy"/></span><span>{product.name}</span></Link>)}</div><Link className="panel-link" to={group.href}>Explore collection <ArrowRight size={15}/></Link></article>
  })}</section>
}

function ProductShelf({ id, eyebrow, title, items, onAdd, href }: { id: string; eyebrow: string; title: string; items: Product[]; onAdd: (id: string) => void; href: string }) {
  const track = useRef<HTMLDivElement>(null)
  if (!items.length) return null
  const scroll = (direction: number) => { const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; track.current?.scrollBy({ left: direction * (track.current.clientWidth * .8), behavior: reduced ? 'instant' : 'smooth' }) }
  return <section className="home-shelf shell" id={id}><div className="shelf-head"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><div className="shelf-actions"><Link to={href} className="shelf-view">View all <ArrowRight size={16}/></Link>{items.length > 4 && <div className="shelf-controls"><button type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${title} left`}><ArrowLeft size={17}/></button><button type="button" onClick={() => scroll(1)} aria-label={`Scroll ${title} right`}><ArrowRight size={17}/></button></div>}</div></div><div className="shelf-track" ref={track} role="region" aria-label={`${title} products`} tabIndex={0}>{items.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd}/>)}</div></section>
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (id: string) => void }) { const { saved, toggle } = useContext(WishlistContext); const isSaved = saved.includes(product.id); return <article className="product-card"><div className="product-image"><Link to={`/products/${product.id}`}><img src={imageUrl(product.image)} alt={product.name} loading="lazy"/></Link>{product.badge && <span className="badge">{product.badge}</span>}<button className="heart" aria-label={`${isSaved ? 'Remove from' : 'Add to'} wishlist: ${product.name}`} aria-pressed={isSaved} onClick={() => toggle(product.id)}><Heart size={18} fill={isSaved ? 'currentColor' : 'none'}/></button><button className="quick-add" onClick={() => onAdd(product.id)}>Quick add <Plus size={16}/></button></div><div className="product-info"><div><p>{product.category}</p><h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3></div><div className="price">{money.format(product.price)}{product.originalPrice && <del>{money.format(product.originalPrice)}</del>}</div><div className="rating"><Star size={14} fill="currentColor"/> {product.rating} <span>({product.reviews})</span></div></div></article> }

function ProductDetails({ onAdd }: { onAdd: (id: string) => void }) {
  const { id = '' } = useParams(), { saved, toggle } = useContext(WishlistContext)
  const [product, setProduct] = useState<Product | null>(null), [loading, setLoading] = useState(true), [error, setError] = useState('')
  useEffect(() => { let active = true; setLoading(true); setError(''); api.product(id).then((item) => { if (active) setProduct(item) }).catch(() => { if (active) setError('Product not found or unavailable.') }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [id])
  if (loading) return <main className="shell detail-loading">Loading product...</main>
  if (error || !product) return <main className="shell detail-loading"><h1>{error}</h1><Link className="text-link" to="/shop">Back to shop <ArrowRight size={16}/></Link></main>
  const isSaved = saved.includes(product.id)
  return <main className="shell detail"><Link className="text-link detail-back" to="/shop">← Back to shop</Link><div className="detail-grid"><div className="detail-image"><img src={imageUrl(product.image)} alt={product.name}/></div><div className="detail-copy"><p className="eyebrow">{product.category} / {product.badge || 'The collection'}</p><h1>{product.name}</h1><div className="rating"><Star size={15} fill="currentColor"/> {product.rating} <span>({product.reviews} demo reviews)</span></div><p className="detail-price">{money.format(product.price)} {product.originalPrice && <del>{money.format(product.originalPrice)}</del>}</p><p className="detail-description">{product.description}</p><p className="detail-label">Available colours</p><p className="detail-colours">{product.colors.join(' · ')}</p><p className="detail-stock">{product.inventory > 0 ? `${product.inventory} in stock` : 'Out of stock'} · Demo inventory</p><button className="button button-dark full" disabled={!product.inventory} onClick={() => onAdd(product.id)}>Add to bag <ShoppingBag size={17}/></button><button className="detail-save" onClick={() => toggle(product.id)} aria-pressed={isSaved}><Heart size={17} fill={isSaved ? 'currentColor' : 'none'}/> {isSaved ? 'Saved to wishlist' : 'Save to wishlist'}</button><p className="detail-note">Demo product. Colours shown are illustrative and cannot be selected at checkout.</p></div></div></main>
}

function Wishlist({ onAdd }: { onAdd: (id: string) => void }) {
  const { saved } = useContext(WishlistContext), [products, setProducts] = useState<Product[]>([]), [error, setError] = useState(''), [loading, setLoading] = useState(true)
  useEffect(() => { api.products().then(setProducts).catch(() => setError('Unable to load saved products.')).finally(() => setLoading(false)) }, [])
  const selected = products.filter((product) => saved.includes(product.id))
  return <main className="shop shell"><div className="shop-title"><p className="eyebrow">Your favourites</p><h1>Saved for later.</h1><p>{saved.length} saved {saved.length === 1 ? 'piece' : 'pieces'} in this browser.</p></div>{loading ? <p>Loading...</p> : error ? <p role="alert">{error}</p> : selected.length ? <div className="product-grid">{selected.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd}/>)}</div> : <div className="empty-state"><Heart size={28}/><h2>Your wishlist is empty.</h2><p>Save your favourite pieces to find them here.</p><Link className="button button-dark" to="/shop">Explore products <ArrowRight size={16}/></Link></div>}</main>
}

function Shop({ onAdd, search }: { onAdd: (id: string) => void; search: string }) {
  const location = useLocation()
  const [products, setProducts] = useState<Product[]>([]), [category, setCategory] = useState(() => new URLSearchParams(window.location.search).get('category') || 'all'), [sort, setSort] = useState('featured'), [loading, setLoading] = useState(true), [error, setError] = useState('')
  useEffect(() => { setCategory(new URLSearchParams(location.search).get('category') || 'all') }, [location.search])
  useEffect(() => { let active = true; setLoading(true); const params = new URLSearchParams(); if (category !== 'all') params.set('category', category); if (search) params.set('search', search); params.set('sort', sort); api.products(`?${params}`).then((items) => { if (active) { setProducts(items); setError('') } }).catch(() => { if (active) setError('Unable to load products. Please try again.') }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [category, search, sort])
  const options = [['all', 'All pieces'], ['electronics', 'Tech'], ['fashion', 'Fashion'], ['home', 'Home'], ['fitness', 'Fitness'], ['toys', 'Toys & play']]
  return <main className="shop shell">
    <section className="collection-hero" aria-labelledby="collection-heading">
      <div className="collection-glow" aria-hidden="true"><span/><span/><i>✦</i></div>
      <div className="collection-copy"><p className="collection-kicker"><Sparkles size={14}/> The collection <span/> Made for your everyday</p><h1 id="collection-heading">Find your<br/><em>kind of wonderful.</em></h1><p>Thoughtful finds for your home, your style and everything in between.</p><a className="collection-cta" href="#catalog">Explore the collection <ArrowRight size={17}/></a><div className="collection-caption"><span className="caption-line"/><span>{loading ? 'Finding your selection' : `${products.length} ${products.length === 1 ? 'piece' : 'pieces'} to explore`}</span></div></div>
      <div className="collection-visual"><div className="collection-orbit" aria-hidden="true"/><span className="collection-visual-label" aria-hidden="true">THE EVERYDAY EDIT <span>✳</span></span>{products.slice(0, 2).map((product, index) => <Link className={`collection-feature collection-feature-${index + 1}`} key={product.id} to={`/products/${product.id}`} aria-label={`View ${product.name}, ${money.format(product.price)}`}><img src={imageUrl(product.image)} alt=""/><span className="feature-info"><span>{product.category}</span><strong>{product.name}</strong><span>{money.format(product.price)}</span></span></Link>)}{!loading && !products.length && <div className="collection-visual-empty" aria-hidden="true"><Sparkles size={30}/></div>}</div>
    </section>
    <div className="catalog-bar" id="catalog"><div className="pills" role="group" aria-label="Filter products by category">{options.map(([id, label]) => <button key={id} className={category === id ? 'active' : ''} aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>)}</div><SortMenu value={sort} onChange={setSort}/></div><div className="results-row"><p className="results" aria-live="polite">{loading ? 'Finding the good stuff...' : `${products.length} ${products.length === 1 ? 'piece' : 'pieces'} selected for you`}</p>{(category !== 'all' || sort !== 'featured') && <button className="clear-filters" onClick={() => { setCategory('all'); setSort('featured') }}>Reset category & sort <X size={13}/></button>}</div><div className="product-grid shop-grid">{products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd}/>)}</div>{!loading && (error || !products.length) && <div className="empty-state"><Search size={28}/><h2>{error || 'No pieces found'}</h2><p>Try another search or category.</p></div>}</main>
}

function CartDrawer({ cart, open, onClose, onUpdate, onRemove }: { cart: Cart; open: boolean; onClose: () => void; onUpdate: (id: string, quantity: number) => void; onRemove: (id: string) => void }) { return <><div className={`backdrop ${open ? 'show' : ''}`} onClick={onClose}/><aside className={`cart-drawer ${open ? 'open' : ''}`} aria-hidden={!open} {...(!open ? { inert: '' } : {})}><div className="drawer-head"><div><p className="eyebrow">Your selection</p><h2>Your bag</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close bag"><X/></button></div>{cart.items.length ? <><div className="cart-items">{cart.items.map(({ product, quantity }) => <div className="cart-line" key={product.id}><img src={imageUrl(product.image)} alt=""/><div><p>{product.category}</p><h3>{product.name}</h3><b>{money.format(product.price)}</b><div className="quantity"><button aria-label="Decrease quantity" onClick={() => quantity === 1 ? onRemove(product.id) : onUpdate(product.id, quantity - 1)}><Minus size={14}/></button><span>{quantity}</span><button aria-label="Increase quantity" disabled={quantity >= 10} onClick={() => onUpdate(product.id, quantity + 1)}><Plus size={14}/></button></div></div><button className="remove" onClick={() => onRemove(product.id)}>Remove</button></div>)}</div><div className="cart-total"><div><span>Subtotal</span><b>{money.format(cart.subtotal)}</b></div><div><span>Delivery</span><b>{cart.shipping === 0 ? 'Free' : money.format(cart.shipping)}</b></div><div className="grand"><span>Total</span><b>{money.format(cart.total)}</b></div><Link className="button button-dark full" to="/checkout" onClick={onClose}>Continue to checkout <ArrowRight size={17}/></Link><p>Demo checkout · no real payment or delivery.</p></div></> : <div className="empty-bag"><ShoppingBag size={34}/><h3>Your bag is waiting.</h3><p>Add something beautifully useful.</p><button className="button button-dark" onClick={onClose}>Keep exploring</button></div>}</aside></> }

function Account() { const [orders, setOrders] = useState<Order[]>([]), [error, setError] = useState(''); useEffect(() => { api.orders().then(setOrders).catch(() => setError('Unable to load orders.')) }, []); return <main className="account shell"><div className="account-title"><p className="eyebrow">Your NovaCart</p><h1>Your orders.</h1><p>Demo orders are available in this browser only.</p></div><section className="orders-card"><div className="section-head"><div><p className="eyebrow">Order history</p><h2>Recent orders</h2></div></div>{error && <p role="alert">{error}</p>}{!error && !orders.length && <p>No orders yet. <Link className="text-link" to="/shop">Explore the collection <ArrowRight size={16}/></Link></p>}{orders.map((order) => <div className="order" key={order.id}><div><b>{order.id}</b><p>{order.date} · {order.items} item{order.items > 1 ? 's' : ''}</p></div><span className="status">{order.status}</span><b>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: order.currency }).format(order.total)}</b><ChevronDown size={18}/></div>)}</section></main> }

function Footer() { return <footer><div className="shell footer-grid"><div><Link className="brand" to="/">NOVA<span>CART</span></Link><p>Considered commerce for the way you live now.</p></div><div><p className="eyebrow">Explore</p><h3>Good things, thoughtfully chosen.</h3><div className="footer-links"><Link className="text-link" to="/shop">Shop <ArrowRight size={16}/></Link><a className="text-link" href="/#about">About us</a><a className="text-link" href="/#contact">Contact us</a></div></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} NovaCart, Inc.</span><span>Made for everyday living.</span></div></footer> }

