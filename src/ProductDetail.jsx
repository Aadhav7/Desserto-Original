import { useState, useEffect } from 'react'

const PINK = {
  soft: '#FFF0F3',
  baby: '#F8C8D4',
  rose: '#E989A8',
  deep: '#C94F72',
  darkPink: '#D6336C',
  bg: '#FFF0F3',
}

function DetailImage({ src, fallback }) {
  const [err, setErr] = useState(false)
  return <img src={err ? fallback : src} onError={() => setErr(true)} alt="Product" style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '20px', display: 'block' }} />
}

function SmallImage({ src, fallback }) {
  const [err, setErr] = useState(false)
  return <img src={err ? fallback : src} onError={() => setErr(true)} alt="Product" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '10px', display: 'block' }} />
}

const DESCRIPTIONS = {
  Cakes: 'Soft, moist and freshly baked every morning. Perfect for birthdays, celebrations and sweet cravings. Made with premium ingredients and lots of love!',
  Cupcakes: 'Light, fluffy and topped with creamy frosting. A perfect single-serve treat for any time of the day!',
  Cookies: 'Crispy outside, soft inside. Baked fresh daily with real butter and chocolate chunks. Best with a glass of milk!',
  Brownies: 'Rich, fudgy and chocolatey! Dense brownie with a gooey centre. A chocolate lover\'s dream!',
  Donuts: 'Soft, fluffy and freshly glazed. Sweet, pillowy donut that melts in your mouth!',
  Chocolates: 'Premium handcrafted chocolate. Smooth, rich and luxurious. Perfect gift for someone special!',
  'Special Occasion Desserts': 'Specially crafted for your special day! Beautiful, delicious and unforgettable dessert for birthdays, weddings and celebrations!',
  'Best Sellers': 'Our most loved dessert! Ordered again and again by thousands of happy customers. You have to try this!',
}

export default function ProductDetail({ product, related, onAddToCart, onToggleWishlist, isWished, onProductClick, onCart, onHome, onAbout, onContact, onCategories, wishlist, cart, onWishlistClick, onSearchSubmit, onBack }) {
  const [qty, setQty] = useState(1)
  const [searchText, setSearchText] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const [loginMode, setLoginMode] = useState('login')

  // Reset quantity when a different product is opened
  useEffect(() => {
    setQty(1)
    setSearchText('')
    window.scrollTo(0, 0)
  }, [product?.id])

  if (!product) return null
  const img = product.img || product.myImg
  const fb = product.fallback || product.fallbackImg
  const oldPrice = product.oldPrice || product.old
  const desc = DESCRIPTIONS[product.cat] || DESCRIPTIONS['Cakes']
  const discount = oldPrice ? Math.round(((oldPrice - product.price) / oldPrice) * 100) : 0
  const wishCount = wishlist ? wishlist.length : 0
  const cartCount = cart ? cart.length : 0

  // If this product is already in cart, show Added. If removed, show Add to Cart again.
  const added = cart ? cart.some(c => c.id === product.id) : false

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) onAddToCart(product)
  }

  const handleBuyNow = () => {
    for (let i = 0; i < qty; i++) onAddToCart(product)
    if (onCart) onCart()
  }

  const doSearch = () => {
    if (!searchText.trim()) return
    if (onSearchSubmit) onSearchSubmit(searchText.trim())
    else if (onCategories) onCategories()
    setSearchText('')
  }
  const handleSearchKey = (e) => {
    if (e.key === 'Enter') doSearch()
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#FFF5F7', minHeight: '100vh' }}>
      <header style={{ background: '#fff', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div onClick={onHome} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <span style={{ fontSize: '28px' }}>🧁</span>
          <div>
            <div style={{ fontSize: '20px', fontWeight: '800', color: '#333', lineHeight: 1 }}>DESERTO</div>
            <div style={{ fontSize: '8px', color: '#999' }}>Sweetness in Every Bite</div>
          </div>
        </div>
        <nav style={{ display: 'flex', gap: '18px', fontSize: '13px', fontWeight: '600', alignItems: 'center' }}>
          <span onClick={onHome} style={{ cursor: 'pointer' }}>Home</span>
          <span onClick={onCategories} style={{ cursor: 'pointer' }}>Categories ⌄</span>
          <span onClick={onAbout} style={{ cursor: 'pointer' }}>About</span>
          <span onClick={onContact} style={{ cursor: 'pointer' }}>Contact</span>
        </nav>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ background: '#FFF0F3', padding: '7px 12px', borderRadius: '20px', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span onClick={doSearch} style={{ fontSize: '13px', cursor: 'pointer' }}>🔍</span>
            <input value={searchText} onChange={e => setSearchText(e.target.value)} onKeyDown={handleSearchKey} placeholder="Search desserts..." style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '12px', width: '110px' }} />
            {searchText && <span onClick={() => setSearchText('')} style={{ cursor: 'pointer', fontSize: '12px', color: '#999' }}>✕</span>}
          </div>
          <div onClick={onWishlistClick} style={{ position: 'relative', cursor: 'pointer', fontSize: '20px' }}>
            {wishCount > 0 ? '❤️' : '♡'}
            {wishCount > 0 && <span style={{ position: 'absolute', top: '-8px', right: '-10px', background: PINK.deep, color: '#fff', fontSize: '10px', fontWeight: '800', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{wishCount}</span>}
          </div>
          <div onClick={onCart} style={{ position: 'relative', cursor: 'pointer', fontSize: '20px' }}>
            🛒
            {cartCount > 0 && <span style={{ position: 'absolute', top: '-8px', right: '-10px', background: PINK.deep, color: '#fff', fontSize: '10px', fontWeight: '800', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>}
          </div>
          <button onClick={() => setShowLogin(true)} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '7px 14px', borderRadius: '20px', fontWeight: '700', cursor: 'pointer', fontSize: '12px' }}>Login / Sign Up</button>
        </div>
      </header>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '16px' }}>
        <button onClick={onBack} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700', fontSize: '12px' }}>← Back</button>
        <div style={{ background: '#fff', borderRadius: '22px', padding: '20px', marginTop: '14px', display: 'flex', gap: '24px', flexWrap: 'wrap', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
            <DetailImage src={img} fallback={fb} />
            {discount > 0 && <span style={{ position: 'absolute', top: '14px', left: '14px', background: PINK.deep, color: '#fff', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800' }}>{discount}% OFF</span>}
            <span onClick={() => onToggleWishlist(product)} style={{ position: 'absolute', top: '14px', right: '14px', background: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.15)' }}>{isWished(product.id) ? '❤️' : '♡'}</span>
          </div>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ fontSize: '11px', color: PINK.deep, fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase' }}>{product.cat}</div>
            <h1 style={{ fontSize: '26px', margin: '6px 0', lineHeight: 1.2 }}>{product.name}</h1>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ background: PINK.bg, padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: '700' }}>⭐ {product.rating || '4.5'}</span>
              <span style={{ fontSize: '12px', color: '#999' }}>500+ Happy Customers</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', margin: '14px 0' }}>
              <span style={{ fontSize: '26px', fontWeight: '800', color: PINK.deep }}>LKR {product.price}</span>
              {oldPrice && <s style={{ color: '#bbb', fontSize: '16px' }}>LKR {oldPrice}</s>}
            </div>
            <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.7 }}>{desc}</p>
            <div style={{ display: 'flex', gap: '8px', margin: '14px 0', flexWrap: 'wrap' }}>
              <span style={{ background: PINK.bg, padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>🚚 Same Day Delivery</span>
              <span style={{ background: PINK.bg, padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>🎂 Freshly Baked</span>
              <span style={{ background: PINK.bg, padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>💗 Made with Love</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '16px 0' }}>
              <span style={{ fontWeight: '700', fontSize: '14px' }}>Quantity:</span>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #FFE3EC', borderRadius: '20px', overflow: 'hidden' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: '36px', height: '36px', border: 'none', background: PINK.bg, cursor: 'pointer', fontSize: '18px', fontWeight: '800' }}>-</button>
                <span style={{ width: '40px', textAlign: 'center', fontWeight: '800' }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ width: '36px', height: '36px', border: 'none', background: PINK.bg, cursor: 'pointer', fontSize: '18px', fontWeight: '800' }}>+</button>
              </div>
              <span style={{ fontSize: '13px', color: '#888' }}>Total: <b style={{ color: PINK.deep }}>LKR {product.price * qty}</b></span>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleAdd} style={{ flex: 1, background: PINK.deep, color: '#fff', border: 'none', padding: '13px', borderRadius: '14px', fontWeight: '800', cursor: 'pointer', fontSize: '14px' }}>{added ? '✓ Added to Cart!' : `Add to Cart • LKR ${product.price * qty}`}</button>
              <button onClick={handleBuyNow} style={{ flex: 1, background: '#fff', color: PINK.deep, border: `2px solid ${PINK.deep}`, padding: '11px', borderRadius: '14px', fontWeight: '800', cursor: 'pointer', fontSize: '14px' }}>Buy Now →</button>
            </div>
            <div style={{ marginTop: '14px', background: PINK.bg, padding: '12px', borderRadius: '12px', fontSize: '12px', color: '#666', lineHeight: 1.6 }}>
              📍 Delivery: Colombo - Same Day<br />📞 Order on WhatsApp: +94 77 123 4567<br />🕐 Open Daily: 9 AM - 9 PM
            </div>
          </div>
        </div>
        {related && related.length > 0 && (
          <div style={{ marginTop: '22px' }}>
            <h2 style={{ fontSize: '18px' }}>You May Also Like 💗</h2>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
              {related.map(p => (
                <div key={p.id} onClick={() => onProductClick(p)} style={{ minWidth: '170px', flex: 1, background: '#fff', borderRadius: '14px', overflow: 'hidden', cursor: 'pointer', border: '1px solid #FFE3EC' }}>
                  <SmallImage src={p.img || p.myImg} fallback={p.fallback || p.fallbackImg} />
                  <div style={{ padding: '10px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', height: '18px', overflow: 'hidden' }}>{p.name}</div>
                    <div style={{ fontSize: '12px', fontWeight: '800', color: PINK.deep, marginTop: '4px' }}>LKR {p.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <footer style={{ background: PINK.deep, color: '#fff', marginTop: '28px', padding: '14px 20px', textAlign: 'center', fontSize: '12px', fontWeight: '700' }}>© 2026 DESERTO. All rights reserved. Made with ♡ in Sri Lanka.</footer>

      {showLogin && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }}>
          <div style={{ background: '#fff', width: '340px', borderRadius: '18px', padding: '24px', position: 'relative' }}>
            <button onClick={() => setShowLogin(false)} style={{ position: 'absolute', top: '12px', right: '14px', border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer' }}>✕</button>
            <div style={{ textAlign: 'center', fontSize: '28px' }}>🧁</div>
            <h2 style={{ textAlign: 'center', margin: '6px 0', color: PINK.deep }}>{loginMode === 'login' ? 'Welcome Back!' : 'Join DESERTO!'}</h2>
            <p style={{ textAlign: 'center', fontSize: '12px', color: '#999', margin: '0 0 16px 0' }}>{loginMode === 'login' ? 'Login to order your favourite desserts' : 'Create account to order faster'}</p>
            {loginMode === 'signup' && <input placeholder="Full Name" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '10px', boxSizing: 'border-box' }} />}
            <input placeholder="Email / Phone" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '10px', boxSizing: 'border-box' }} />
            <input type="password" placeholder="Password" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '14px', boxSizing: 'border-box' }} />
            <button onClick={() => { alert(loginMode === 'login' ? 'Login - Backend member will connect!' : 'Sign Up - Backend member will connect!'); setShowLogin(false) }} style={{ width: '100%', background: PINK.deep, color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>{loginMode === 'login' ? 'Login' : 'Sign Up'}</button>
            <p style={{ textAlign: 'center', fontSize: '12px', marginTop: '12px' }}>
              {loginMode === 'login' ? <>No account? <span onClick={() => setLoginMode('signup')} style={{ color: PINK.deep, fontWeight: '700', cursor: 'pointer' }}>Sign Up</span></> : <>Already have account? <span onClick={() => setLoginMode('login')} style={{ color: PINK.deep, fontWeight: '700', cursor: 'pointer' }}>Login</span></>}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}