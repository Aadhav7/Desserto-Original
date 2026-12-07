import { useState, useEffect } from 'react'
import Products from './Products'
import ProductDetail from './ProductDetail'
import { authenticate, getCurrentAccount, getProducts } from './api'

const PINK = {
  soft: '#FFF0F3',
  baby: '#F8C8D4',
  rose: '#E989A8',
  deep: '#C94F72',
  darkPink: '#D6336C',
  bg: '#FFF0F3',
}

const BANNERS = [
  { img: '/images/banners/banner1.jpg', fallback: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200' },
  { img: '/images/banners/banner2.jpg', fallback: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200' },
  { img: '/images/banners/banner3.jpg', fallback: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1200' },
]

function makeSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
function getCatFolder(cat) {
  if (cat === 'Cakes') return 'cakes'
  if (cat === 'Cupcakes') return 'cupcakes'
  if (cat === 'Cookies') return 'cookies'
  if (cat === 'Brownies') return 'brownies'
  if (cat === 'Donuts') return 'donuts'
  if (cat === 'Chocolates') return 'chocolates'
  if (cat === 'Special Occasion Desserts') return 'special'
  return 'cakes'
}

const FALLBACK = {
  Cakes: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
  Cupcakes: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600',
  Cookies: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600',
  Brownies: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600',
  Donuts: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600',
  Chocolates: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600',
  'Special Occasion Desserts': 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600',
}

const CATEGORY_IMAGES = {
  'Cakes': '/images/cakes/chocolate-cake.jpg',
  'Cupcakes': '/images/cupcakes/vanilla-cupcake.jpg',
  'Cookies': '/images/cookies/chocolate-chip-cookies.jpg',
  'Brownies': '/images/brownies/fudgy-caramel-brownie.jpg',
  'Donuts': '/images/donuts/chocolate-glazed-donut.jpg',
  'Chocolates': '/images/chocolates/dark-chocolate.jpg',
  'Special Occasion Desserts': '/images/special/chocolate-peanut-butter-cheesecake.jpg',
  'Best Sellers': '/images/cakes/chocolate-cake.jpg',
}

const CATEGORIES = [
  { name: 'Cakes', icon: '🎂' },
  { name: 'Cupcakes', icon: '🧁' },
  { name: 'Cookies', icon: '🍪' },
  { name: 'Brownies', icon: '🍫' },
  { name: 'Donuts', icon: '🍩' },
  { name: 'Chocolates', icon: '🍬' },
  { name: 'Special Occasion Desserts', icon: '✨' },
  { name: 'Best Sellers', icon: '🔥' },
]

const NAMES = {
  Cakes: ['Banana Cake','Banana Pudding Cake','Berry Chantilly Cake','Black Forest Cake','Blueberry Cake','Chiffon Cake','Chocolate Cake','Chocolate Lava Cake','Fruit Cake','Heavenly Halva Cake','Honeycomb Cherry Cake','Hot Chocolate Fudge Cake','Lemon Roseberry Cake','Milk And Cookies Icebox Cake','Pudding Ice Cream Cake','Strawberry Charlotte Cake','Vanilla Cake','Vegan Carrot Cake','White Chocolate Mousse Cake','Wildberry Cheese Cake'],
  Cupcakes: ['Angel Food Cupcake','Apple Pie Cupcake','Berries And Cream Cupcake','Black Forest Dessert Cupcake','Brownie Cupcake','Caramel Apple Dessert Cupcake','Carrot Cupcake','Chocolate Cupcake','Funfetti Birthday Cupcake','Gourmet Cupcake','Ice Cream Cone Cupcake','Lemon Cheesecake Chocalate Cupcake','Raspberry Cupcakes','Small Batch Vannila Cupcake','Sponch Cupcake','Strawberry Crunch Cupcakes','Strawberry Cupcake','Ube Cupcake','Ultimate Chocolate Cupcake','Vanilla Cupcake'],
  Cookies: ['Brown Butter Biscoff Stuffed Cookies','Brown Butter Chewy Maple Sugar Cookies','Butter Cookies','Chewy Chocolate Chip Cookies','Chocolate Chip Cookies','Chocolate Chip Peanut Butter Chip Cookies','Chocolate Peanut Butter Cookies','Cookies and Cream Cookies','Crisp Sugar Cookies','Lemon Cookies','Maple Brown Sugar Cookies','Mint Chocolate Chip Cookies','Peanut Butter Cookies','Soft Chocolate Chip Cookies','Soft Sugar Cookies','Strawberry Cheesecake Cookies','Strawberry Cookies','Sugar Cookies','Thumbprint Cookies','White Chocolate Chip Cookies'],
  Brownies: ['Beer Brownie','Brown Butter Brownie','Cheesecake Brownie','Cherry Chocolate Brownie','Chocolate Chip Brownie','Cookie Dough Brownie','Copycat Ghirardelli Brownie','Cream Cheese Brownie','Daisy Sour Cream Brownie','Fudgy Cake Mix Brownie','Fudgy Caramel Brownie','Fudgy Strawberry Chocolate Peanut Brownie','Oreo Brownie','Peanut Butter Brownie','Pecan Caramel Brownie','Slutty Brownie','Sweet Potato Brownie','Turtle Chocolate Brownies','Walnut Brownie','White Chocolate Brownie'],
  Donuts: ['Baileys Coffee Donut','Baked Banana Donut','Baked Chocolate Donut','Baked Double Chocolate Donut','Baked Mini Donut','Chocolate Chip Cookie Donut','Chocolate Glazed Donut','Cookies and Cream Chocolate Donut','Cream Filled Baked Donut','Creme Brulee Donut','Grilled Donut','Long John Donut','Loukoumades Honey Donut','Maple Bacon Donut','Puff Pastry Donuts','Red Velvet Donut','Smores Donut','Sourdough Donut','Vanilla Baked Buttermilk Donut','Vegan Caramel Pumpkin Spice Donut'],
  Chocolates: ['Assorted Chocolate','Belgian Dark Chocolate','Chocolate Burfi','Chocolate Curls','Coffee Hazelnut Chocolate','Crispy Peanut Butter Protein Chocolate','Dark Chocolate','Dark Coffee Chocolate','Dipped Vegan Protein Chocolate','Generic Round Chocolate','Hazelnut Sugar Free Dark Chocolate','Hilliard Chocolate','Luxury Chocolate','Raspberry Ruffle Bar','Salted Chocolate','Strawberry Chocolate Bar','Strawberry Coconut Bounty Bar','Toasted Coconut Chocolate','Vegan Milk Chocolate','White Chocolate Bar'],
  'Special Occasion Desserts': ['Blackberry Crepe Cake','Brownie Pie','Chocolate Delight','Chocolate Peanut Butter Cheesecake','Graham Cracker Dessert','Ice Cream Sandwich Cake','Layered Chocolate Pudding Dessert','Mille Feuille','Molten Chocolate Lava Cake','Mother S Day Dessert','New Orleans Bread Pudding With Bourbon Sauce','Pumpkin Delight Lush Dessert','Sour Cream Coffee Cake','Strawberry Delight','Strawberry Pretzel Dessert','Summer Dessert Recipes','Sweet Potato Cheesecake','Valentine S Day Dessert','Vegan Peppermint Brownies','Wedding Day Dessert'],
}

const BEST_SELLERS = [
  { name: 'Chocolate Cake', cat: 'Cakes' },
  { name: 'Ultimate Chocolate Cupcake', cat: 'Cupcakes' },
  { name: 'Chocolate Chip Cookies', cat: 'Cookies' },
  { name: 'Fudgy Caramel Brownie', cat: 'Brownies' },
  { name: 'Chocolate Glazed Donut', cat: 'Donuts' },
  { name: 'Dark Chocolate', cat: 'Chocolates' },
  { name: 'Chocolate Peanut Butter Cheesecake', cat: 'Special Occasion Desserts' },
  { name: 'Vanilla Cupcake', cat: 'Cupcakes' },
]

function buildProduct(name, cat, i) {
  return {
    id: cat + '-' + i,
    name, cat,
    price: 400 + ((i * 137 + cat.length * 53) % 20) * 100,
    oldPrice: 400 + ((i * 137 + cat.length * 53) % 20) * 100 + 250,
    img: '/images/' + getCatFolder(cat) + '/' + makeSlug(name) + '.jpg',
    fallback: FALLBACK[cat],
  }
}
function getAllProducts() {
  let all = []
  Object.keys(NAMES).forEach(cat => {
    NAMES[cat].forEach((name, i) => all.push(buildProduct(name, cat, i)))
  })
  return all
}
const ALL_PRODUCTS = getAllProducts()
const BEST_SELLER_PRODUCTS = BEST_SELLERS.map((b, i) => ({ ...buildProduct(b.name, b.cat, i), id: 'best-' + i }))

function ProductImage({ src, fallback, style }) {
  const [err, setErr] = useState(false)
  return <img src={err ? fallback : src} onError={() => setErr(true)} alt="Product" style={style} />
}

function BannerImage({ src, fallback, style }) {
  const [err, setErr] = useState(false)
  return <img src={err ? fallback : src} onError={() => setErr(true)} alt="Banner" style={style} />
}

export default function CustomerApp({ onVendorPortal }) {
  // Cart and Wishlist are loaded from localStorage - so they stay even after closing browser
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('deserto-cart')
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('deserto-wishlist')
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })
  const [activeCat, setActiveCat] = useState('All Categories')
  const [page, setPage] = useState('home')
  const [showCartPopup, setShowCartPopup] = useState(false)
  const [showWishlistPopup, setShowWishlistPopup] = useState(false)
  const [homeCat, setHomeCat] = useState('Cakes')
  const [banner, setBanner] = useState(0)
  const [showLogin, setShowLogin] = useState(false)
  const [loginMode, setLoginMode] = useState('login')
  const [searchQuery, setSearchQuery] = useState('')
  const [homeSearch, setHomeSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [prevPage, setPrevPage] = useState('home')
  const [authMessage, setAuthMessage] = useState('')
  const [currentAccount, setCurrentAccount] = useState(null)
  const [databaseProducts, setDatabaseProducts] = useState([])
  const allProducts = [...databaseProducts, ...ALL_PRODUCTS.filter(localProduct => !databaseProducts.some(dbProduct => dbProduct.name.toLowerCase() === localProduct.name.toLowerCase()))]

  useEffect(() => {
    getProducts().then(records => {
      const mapped = records.map(product => ({
        id: product._id,
        name: product.name,
        cat: product.category,
        price: Number(product.price),
        old: Number(product.price),
        oldPrice: Number(product.price),
        rating: "New",
        img: product.image || CATEGORY_IMAGES[product.category] || CATEGORY_IMAGES.Cakes,
        fallback: FALLBACK[product.category] || FALLBACK.Cakes,
      }))
      setDatabaseProducts(mapped)
    }).catch(error => console.error('Could not load database products:', error.message))
  }, [])

  useEffect(() => {
    const token = localStorage.getItem('deserto-user-token')
    if (!token) return
    getCurrentAccount(token).then(({ account }) => setCurrentAccount(account)).catch(() => {
      localStorage.removeItem('deserto-user-token')
      setCurrentAccount(null)
    })
  }, [])

  // Save cart / wishlist to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('deserto-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('deserto-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const openDetail = (p, from) => {
    setSelectedProduct(p)
    setPrevPage(from || page)
    setPage('detail')
    window.scrollTo(0, 0)
  }

  const submitCustomerAuth = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    try {
      const result = await authenticate('user', loginMode === 'login' ? 'login' : 'register', {
        fullName: form.get('fullName'),
        email: form.get('email'),
        password: form.get('password'),
      })
      localStorage.setItem('deserto-user-token', result.token)
      setCurrentAccount(result.account)
      setAuthMessage(loginMode === 'login' ? 'Welcome back!' : 'Your account has been created.')
      window.setTimeout(() => { setShowLogin(false); setAuthMessage('') }, 500)
    } catch (error) { setAuthMessage(error.message) }
  }

  const toggleWishlist = (p) => {
    setWishlist(prev => {
      if (prev.find(w => w.id === p.id)) return prev.filter(w => w.id !== p.id)
      return [...prev, p]
    })
  }
  const isWished = (id) => wishlist.some(w => w.id === id)

  // Check if product is already in cart - this decides Added / Add to Cart
  const isInCart = (id) => cart.some(c => c.id === id)

  useEffect(() => {
    const t = setInterval(() => setBanner(p => (p + 1) % 3), 4000)
    return () => clearInterval(t)
  }, [])

  // Add to Cart - just add to cart. No timer. Added will stay until removed.
  const addToCart = (p) => {
    setCart(prev => [...prev, p])
  }

  const handleHomeCategoryClick = (cat) => {
    setHomeCat(cat)
    setActiveCat(cat)
    setTimeout(() => {
      document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const goToProducts = (cat) => {
    if (cat) setActiveCat(cat)
    else setActiveCat('All Categories')
    setPage('products')
    window.scrollTo(0, 0)
  }

  const handleHomeSearch = (e) => {
    if (e.key === 'Enter' && homeSearch.trim()) {
      setSearchQuery(homeSearch.trim())
      setActiveCat('All Categories')
      setPage('products')
      window.scrollTo(0, 0)
    }
  }

  const handleHomeSearchClick = () => {
    if (homeSearch.trim()) {
      setSearchQuery(homeSearch.trim())
      setActiveCat('All Categories')
      setPage('products')
      window.scrollTo(0, 0)
    }
  }

  const homeFilteredFeatured = homeSearch.trim()
    ? allProducts.filter(p => p.name.toLowerCase().includes(homeSearch.toLowerCase())).slice(0, 5)
    : (homeCat === 'Best Sellers' ? BEST_SELLER_PRODUCTS.slice(0, 5) : allProducts.filter(p => p.cat === homeCat).slice(0, 5))

  const total = cart.reduce((s, i) => s + i.price, 0)
  const featured = homeFilteredFeatured

  if (page === 'detail' && selectedProduct) {
    const related = allProducts.filter(p => p.cat === selectedProduct.cat && p.id !== selectedProduct.id).slice(0, 5)
    return (
      <ProductDetail
        product={selectedProduct}
        related={related}
        onBack={() => setPage(prevPage)}
        onHome={() => setPage('home')}
        onAbout={() => setPage('about')}
        onContact={() => setPage('contact')}
        onCategories={() => goToProducts()}
        onCart={() => setPage('cart')}
        wishlist={wishlist}
        cart={cart}
        onWishlistClick={() => { setPage('home'); setTimeout(() => setShowWishlistPopup(true), 50) }}
        onAddToCart={(p) => addToCart(p)}
        onToggleWishlist={toggleWishlist}
        isWished={isWished}
        onProductClick={(p) => { setSelectedProduct(p); window.scrollTo(0, 0) }}
        onSearchSubmit={(q) => {
          setSearchQuery(q)
          setActiveCat('All Categories')
          setPage('products')
          window.scrollTo(0, 0)
        }}
      />
    )
  }

  if (page === 'products') {
    return (
      <Products
        onBack={() => setPage('home')}
        onHome={() => setPage('home')}
        onAbout={() => setPage('about')}
        onContact={() => setPage('contact')}
        onCart={() => setPage('cart')}
        onCategories={() => setPage('products')}
        cart={cart}
        setCart={setCart}
        initialCat={activeCat}
        initialSearch={searchQuery}
        databaseProducts={databaseProducts}
        onLoginRequest={() => { setPage('home'); setShowLogin(true) }}
        onSearchChange={(v) => setSearchQuery(v)}
        wishlist={wishlist}
        setWishlist={setWishlist}
        toggleWishlist={toggleWishlist}
        isWished={isWished}
        onProductClick={(p) => openDetail(p, 'products')}
      />
    )
  }

  if (page === 'about') {
    return (
      <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#FFF5F7', minHeight: '100vh' }}>
        <div style={{ background: '#fff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <div onClick={() => setPage('home')} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}><span style={{ fontSize: '26px' }}>🧁</span><b style={{ fontSize: '18px' }}>DESERTO</b></div>
          <button onClick={() => setPage('home')} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700', fontSize: '12px' }}>← Back to Home</button>
        </div>
        <div style={{ maxWidth: '900px', margin: '20px auto', padding: '0 16px' }}>
          <div style={{ background: `linear-gradient(135deg, ${PINK.baby}, ${PINK.soft})`, borderRadius: '22px', padding: '30px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <span style={{ position: 'absolute', top: '10px', left: '16px', fontSize: '22px' }}>💗</span>
            <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '22px' }}>💗</span>
            <span style={{ position: 'absolute', bottom: '10px', left: '30px', fontSize: '18px' }}>🍰</span>
            <span style={{ position: 'absolute', bottom: '10px', right: '30px', fontSize: '18px' }}>🧁</span>
            <div style={{ fontSize: '50px' }}>🧁</div>
            <h1 style={{ color: PINK.deep, margin: '8px 0', fontSize: '32px' }}>About DESERTO</h1>
            <p style={{ color: '#666', fontSize: '15px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>Sweetness in Every Bite! Fresh cakes, cupcakes, cookies, brownies, donuts and chocolates - made with love in Colombo, delivered to your home!</p>
            <button onClick={() => goToProducts()} style={{ marginTop: '16px', background: PINK.deep, color: '#fff', border: 'none', padding: '10px 22px', borderRadius: '20px', fontWeight: '700', cursor: 'pointer' }}>Shop Desserts →</button>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '220px', background: '#fff', padding: '20px', borderRadius: '16px', textAlign: 'center', border: '1px solid #FFE3EC' }}>
              <div style={{ fontSize: '32px' }}>🚚</div><b style={{ fontSize: '15px' }}>Fast Delivery</b><p style={{ fontSize: '12px', color: '#888', lineHeight: 1.6, margin: '6px 0 0 0' }}>Same-day delivery across Colombo. Fresh and hot, delivered to your doorstep.</p>
            </div>
            <div style={{ flex: 1, minWidth: '220px', background: '#fff', padding: '20px', borderRadius: '16px', textAlign: 'center', border: '1px solid #FFE3EC' }}>
              <div style={{ fontSize: '32px' }}>🎂</div><b style={{ fontSize: '15px' }}>Freshly Baked Daily</b><p style={{ fontSize: '12px', color: '#888', lineHeight: 1.6, margin: '6px 0 0 0' }}>We bake fresh every morning. No old stock, only fresh taste.</p>
            </div>
            <div style={{ flex: 1, minWidth: '220px', background: '#fff', padding: '20px', borderRadius: '16px', textAlign: 'center', border: '1px solid #FFE3EC' }}>
              <div style={{ fontSize: '32px' }}>💗</div><b style={{ fontSize: '15px' }}>Made with Love</b><p style={{ fontSize: '12px', color: '#888', lineHeight: 1.6, margin: '6px 0 0 0' }}>Over 140 varieties. Special desserts for birthdays, weddings and every special day.</p>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: '16px', padding: '16px 20px', marginTop: '16px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', textAlign: 'center', border: '1px solid #FFE3EC' }}>
            <div><b style={{ fontSize: '20px', color: PINK.deep }}>140+</b><div style={{ fontSize: '11px', color: '#888' }}>Desserts</div></div>
            <div><b style={{ fontSize: '20px', color: PINK.deep }}>5000+</b><div style={{ fontSize: '11px', color: '#888' }}>Happy Customers</div></div>
            <div><b style={{ fontSize: '20px', color: PINK.deep }}>4.9 ⭐</b><div style={{ fontSize: '11px', color: '#888' }}>Rating</div></div>
            <div><b style={{ fontSize: '20px', color: PINK.deep }}>Same Day</b><div style={{ fontSize: '11px', color: '#888' }}>Delivery</div></div>
          </div>
        </div>
        <footer style={{ background: PINK.deep, color: '#fff', marginTop: '28px', padding: '14px 20px', textAlign: 'center', fontSize: '12px', fontWeight: '700' }}>© 2026 DESERTO. All rights reserved. Made with ♡ in Sri Lanka.</footer>
      </div>
    )
  }

  if (page === 'contact') {
    return (
      <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#FFF5F7', minHeight: '100vh' }}>
        <div style={{ background: '#fff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <div onClick={() => setPage('home')} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}><span style={{ fontSize: '26px' }}>🧁</span><b style={{ fontSize: '18px' }}>DESERTO</b></div>
          <button onClick={() => setPage('home')} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700', fontSize: '12px' }}>← Back to Home</button>
        </div>
        <div style={{ maxWidth: '900px', margin: '20px auto', padding: '0 16px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '44px' }}>📞</div>
            <h1 style={{ color: PINK.deep, margin: '6px 0', fontSize: '30px' }}>Contact Us</h1>
            <p style={{ color: '#888', fontSize: '13px', margin: '0 0 16px 0' }}>Have a question? Want to place an order? Contact us!</p>
          </div>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '260px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ background: '#fff', padding: '16px', borderRadius: '16px', display: 'flex', gap: '12px', alignItems: 'center', border: '1px solid #FFE3EC' }}>
                <span style={{ background: '#FFE3EC', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>📍</span>
                <div><b style={{ fontSize: '14px' }}>Visit Us</b><div style={{ fontSize: '12px', color: '#888' }}>Colombo, Sri Lanka</div></div>
              </div>
              <div style={{ background: '#fff', padding: '16px', borderRadius: '16px', display: 'flex', gap: '12px', alignItems: 'center', border: '1px solid #FFE3EC' }}>
                <span style={{ background: '#FFE3EC', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>📞</span>
                <div><b style={{ fontSize: '14px' }}>Call Us</b><div style={{ fontSize: '12px', color: '#888' }}>+94 77 123 4567</div></div>
              </div>
              <div style={{ background: '#fff', padding: '16px', borderRadius: '16px', display: 'flex', gap: '12px', alignItems: 'center', border: '1px solid #FFE3EC' }}>
                <span style={{ background: '#FFE3EC', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>✉️</span>
                <div><b style={{ fontSize: '14px' }}>Email Us</b><div style={{ fontSize: '12px', color: '#888' }}>hello@deserto.lk</div></div>
              </div>
              <div style={{ background: '#fff', padding: '16px', borderRadius: '16px', display: 'flex', gap: '12px', alignItems: 'center', border: '1px solid #FFE3EC' }}>
                <span style={{ background: '#FFE3EC', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>🕐</span>
                <div><b style={{ fontSize: '14px' }}>Open Hours</b><div style={{ fontSize: '12px', color: '#888' }}>Daily: 9 AM - 9 PM</div></div>
              </div>
              <a href="https://wa.me/94771234567" target="_blank" rel="noreferrer" style={{ background: PINK.deep, color: '#fff', padding: '12px', borderRadius: '14px', textAlign: 'center', textDecoration: 'none', fontWeight: '700', fontSize: '14px' }}>💬 Chat on WhatsApp</a>
            </div>
            <div style={{ flex: 1.2, minWidth: '280px', background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #FFE3EC' }}>
              <b style={{ fontSize: '16px' }}>Send us a Message 💌</b>
              <p style={{ fontSize: '12px', color: '#888', margin: '4px 0 14px 0' }}>We will reply within 1 hour!</p>
              <input placeholder="Your Name" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '10px', boxSizing: 'border-box' }} />
              <input placeholder="Phone / Email" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '10px', boxSizing: 'border-box' }} />
              <textarea placeholder="Your Message..." rows={4} style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '12px', boxSizing: 'border-box', resize: 'none', fontFamily: 'inherit' }} />
              <button onClick={() => alert('Message sent! We will reply soon 💗')} style={{ width: '100%', background: PINK.deep, color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>Send Message →</button>
            </div>
          </div>
        </div>
        <footer style={{ background: PINK.deep, color: '#fff', marginTop: '28px', padding: '14px 20px', textAlign: 'center', fontSize: '12px', fontWeight: '700' }}>© 2026 DESERTO. All rights reserved. Made with ♡ in Sri Lanka.</footer>
      </div>
    )
  }

  if (page === 'cart') {
    return (
      <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#FFF5F7', minHeight: '100vh', padding: '20px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <button onClick={() => setPage('home')} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700' }}>← Back to Home</button>
          <h1 style={{ color: PINK.deep, textAlign: 'center' }}>Your Cart 🛒 ({cart.length})</h1>
          {cart.length === 0 ? (
            <div style={{ background: '#fff', padding: '30px', borderRadius: '16px', textAlign: 'center' }}>
              <p style={{ fontSize: '40px', margin: '0' }}>🛒</p>
              <p>Your cart is empty! Go and pick something sweet!</p>
              <button onClick={() => setPage('home')} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700' }}>Shop Now →</button>
            </div>
          ) : (
            <div style={{ background: '#fff', padding: '20px', borderRadius: '16px' }}>
              {cart.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee' }}>
                  <ProductImage src={item.img || item.myImg} fallback={item.fallback || item.fallbackImg} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '10px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '700', fontSize: '14px' }}>{item.name}</div>
                    <div style={{ fontSize: '12px', color: '#999' }}>{item.cat}</div>
                  </div>
                  <b>LKR {item.price}</b>
                  {/* Remove from cart - after this, button will go back to Add to Cart */}
                  <button onClick={() => setCart(prev => prev.filter((_, idx) => idx !== i))} style={{ background: '#FFE3EC', color: PINK.deep, border: 'none', padding: '5px 10px', borderRadius: '10px', cursor: 'pointer' }}>✕</button>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', fontSize: '18px', fontWeight: '800' }}>
                <span>Total</span><span style={{ color: PINK.deep }}>LKR {total}</span>
              </div>
              <button style={{ width: '100%', marginTop: '14px', background: PINK.deep, color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>Checkout on WhatsApp</button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#FFF5F7', minHeight: '100vh', color: '#4A2C2A' }}>
      <header style={{ background: '#fff', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div onClick={() => setPage('home')} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <span style={{ fontSize: '28px' }}>🧁</span>
          <div>
            <div style={{ fontSize: '20px', fontWeight: '800', color: '#333', lineHeight: 1 }}>DESERTO</div>
            <div style={{ fontSize: '8px', color: '#999' }}>Sweetness in Every Bite</div>
          </div>
        </div>
        <nav style={{ display: 'flex', gap: '18px', fontSize: '13px', fontWeight: '600', alignItems: 'center' }}>
          <span onClick={() => setPage('home')} style={{ background: PINK.deep, color: '#fff', padding: '6px 14px', borderRadius: '20px', cursor: 'pointer' }}>Home</span>
          <span onClick={() => goToProducts()} style={{ cursor: 'pointer' }}>Categories ⌄</span>
          <span onClick={() => setPage('about')} style={{ cursor: 'pointer' }}>About</span>
          <span onClick={() => setPage('contact')} style={{ cursor: 'pointer' }}>Contact</span>
          <span onClick={onVendorPortal} style={{ cursor: 'pointer' }}>Vendor Portal</span>
        </nav>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', position: 'relative' }}>
          <div style={{ background: '#FFF0F3', padding: '7px 12px', borderRadius: '20px', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span onClick={handleHomeSearchClick} style={{ fontSize: '13px', cursor: 'pointer' }}>🔍</span>
            <input value={homeSearch} onChange={e => setHomeSearch(e.target.value)} onKeyDown={handleHomeSearch} placeholder="Search desserts..." style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '12px', width: '110px' }} />
            {homeSearch && <span onClick={() => setHomeSearch('')} style={{ cursor: 'pointer', fontSize: '12px', color: '#999' }}>✕</span>}
          </div>
          {homeSearch.trim() && (
            <div style={{ position: 'absolute', top: '42px', left: '0', background: '#fff', width: '280px', borderRadius: '14px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', padding: '10px', zIndex: 200, maxHeight: '320px', overflowY: 'auto' }}>
              <div style={{ fontSize: '11px', color: '#999', padding: '2px 6px 8px' }}>Search results - Press Enter for all results</div>
              {allProducts.filter(p => p.name.toLowerCase().includes(homeSearch.toLowerCase())).slice(0, 5).map(p => (
                <div key={p.id} onClick={() => { setHomeSearch(''); openDetail(p, 'home') }} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '6px', cursor: 'pointer', borderRadius: '10px' }}>
                  <ProductImage src={p.img} fallback={p.fallback} style={{ width: '36px', height: '36px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div style={{ flex: 1 }}><div style={{ fontSize: '12px', fontWeight: '700' }}>{p.name}</div><div style={{ fontSize: '11px', color: '#999' }}>{p.cat} • LKR {p.price}</div></div>
                </div>
              ))}
              {allProducts.filter(p => p.name.toLowerCase().includes(homeSearch.toLowerCase())).length === 0 && <div style={{ padding: '10px', fontSize: '12px', color: '#888' }}>No desserts found for "{homeSearch}"</div>}
            </div>
          )}
          <div onClick={() => setShowWishlistPopup(!showWishlistPopup)} style={{ position: 'relative', cursor: 'pointer', fontSize: '20px' }}>
            {wishlist.length > 0 ? '❤️' : '♡'}
            {wishlist.length > 0 && <span style={{ position: 'absolute', top: '-8px', right: '-10px', background: PINK.deep, color: '#fff', fontSize: '10px', fontWeight: '800', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{wishlist.length}</span>}
          </div>
          <div onClick={() => setPage('cart')} style={{ position: 'relative', cursor: 'pointer', fontSize: '20px' }}>
            🛒
            {cart.length > 0 && <span style={{ position: 'absolute', top: '-8px', right: '-10px', background: PINK.deep, color: '#fff', fontSize: '10px', fontWeight: '800', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cart.length}</span>}
          </div>
          <button onClick={() => setShowLogin(true)} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '7px 14px', borderRadius: '20px', fontWeight: '700', cursor: 'pointer', fontSize: '12px' }}>{currentAccount ? `Hi, ${currentAccount.fullName}` : 'Login / Sign Up'}</button>
        </div>
      </header>

      {showWishlistPopup && (
        <div style={{ position: 'fixed', top: '70px', right: '20px', background: '#fff', width: '320px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', padding: '20px', zIndex: 200 }}>
          <h3 style={{ margin: '0 0 12px 0' }}>Your Wishlist ❤️ ({wishlist.length})</h3>
          {wishlist.length === 0 ? (
            <p>No favourites yet! Tap the heart on any dessert to save it here.</p>
          ) : (
            <>
              {wishlist.map((item) => (
                <div key={item.id} onClick={() => { setShowWishlistPopup(false); openDetail(item, 'home') }} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
                  <ProductImage src={item.img || item.myImg} fallback={item.fallback || item.fallbackImg} style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', height: '18px', overflow: 'hidden' }}>{item.name}</div>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: PINK.deep }}>LKR {item.price}</div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); addToCart(item); setShowWishlistPopup(false); setPage('cart') }} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '10px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>Add</button>
                  <button onClick={(e) => { e.stopPropagation(); toggleWishlist(item) }} style={{ background: '#FFE3EC', color: PINK.deep, border: 'none', padding: '5px 8px', borderRadius: '10px', cursor: 'pointer' }}>✕</button>
                </div>
              ))}
            </>
          )}
          <button onClick={() => setShowWishlistPopup(false)} style={{ marginTop: '12px', width: '100%', background: '#eee', border: 'none', padding: '8px', borderRadius: '10px', cursor: 'pointer' }}>Close</button>
        </div>
      )}

      {showCartPopup && (
        <div style={{ position: 'fixed', top: '70px', right: '20px', background: '#fff', width: '320px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', padding: '20px', zIndex: 200 }}>
          <h3 style={{ margin: '0 0 12px 0' }}>Your Cart ({cart.length})</h3>
          {cart.length === 0 ? <p>No items yet!</p> : (
            <>
              {cart.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee', fontSize: '14px' }}>
                  <span>{item.name}</span><b>LKR {item.price}</b>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '14px', fontSize: '18px', fontWeight: '800' }}>
                <span>Total</span><span style={{ color: PINK.deep }}>LKR {total}</span>
              </div>
              <button onClick={() => { setShowCartPopup(false); setPage('cart') }} style={{ width: '100%', marginTop: '14px', background: PINK.deep, color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>View Cart Page →</button>
            </>
          )}
          <button onClick={() => setShowCartPopup(false)} style={{ marginTop: '10px', width: '100%', background: '#eee', border: 'none', padding: '8px', borderRadius: '10px', cursor: 'pointer' }}>Close</button>
        </div>
      )}

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '14px 16px 0px 16px' }}>
        <div style={{ position: 'relative', borderRadius: '22px', overflow: 'hidden', width: '100%', boxShadow: '0 4px 20px rgba(233,137,168,0.25)', background: '#FFF0F3' }}>
          <BannerImage src={BANNERS[banner].img} fallback={BANNERS[banner].fallback} style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
          <button onClick={() => setBanner((banner + 2) % 3)} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', background: '#fff', border: 'none', width: '38px', height: '38px', borderRadius: '50%', cursor: 'pointer', fontSize: '22px', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>‹</button>
          <button onClick={() => setBanner((banner + 1) % 3)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: '#fff', border: 'none', width: '38px', height: '38px', borderRadius: '50%', cursor: 'pointer', fontSize: '22px', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>›</button>
          <div style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
            {[0, 1, 2].map(i => (
              <span key={i} onClick={() => setBanner(i)} style={{ width: banner === i ? '24px' : '10px', height: '10px', borderRadius: '20px', background: banner === i ? PINK.deep : '#fff', cursor: 'pointer', display: 'block', boxShadow: '0 1px 5px rgba(0,0,0,0.2)' }}></span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '14px 16px' }}>
        <div style={{ background: '#fff', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', padding: '12px 18px', boxShadow: '0 2px 10px rgba(0,0,0,0.04)', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '700' }}><span style={{ fontSize: '20px' }}>🚚</span> Fast Delivery</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '700' }}><span style={{ fontSize: '20px' }}>🛡️</span> Secure Payment</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '700' }}><span style={{ fontSize: '20px' }}>🎁</span> Special Offers</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '700' }}><span style={{ fontSize: '20px' }}>🎧</span> 24/7 Support</div>
        </div>

        <div style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ background: PINK.deep, color: '#fff', width: '26px', height: '26px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>🧁</span> <b style={{ fontSize: '16px' }}>Shop by Category</b></div>
            <span onClick={() => goToProducts()} style={{ background: '#FFE3EC', color: PINK.deep, fontSize: '12px', fontWeight: '700', padding: '5px 12px', borderRadius: '20px', cursor: 'pointer' }}>View All →</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px', alignItems: 'center' }}>
            <span style={{ fontSize: '20px', color: PINK.deep, cursor: 'pointer', flexShrink: 0 }}>‹</span>
            {CATEGORIES.slice(0, 6).map(c => (
              <div key={c.name} onClick={() => handleHomeCategoryClick(c.name)} style={{ minWidth: '150px', flex: 1, background: '#fff', borderRadius: '14px', overflow: 'hidden', cursor: 'pointer', border: homeCat === c.name ? `2px solid ${PINK.deep}` : '1px solid #FFE3EC', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ position: 'relative', background: '#FFF0F3', padding: '6px' }}>
                  <ProductImage src={CATEGORY_IMAGES[c.name]} fallback={FALLBACK[c.name] || FALLBACK.Cakes} style={{ width: '100%', height: '78px', objectFit: 'cover', borderRadius: '10px', display: 'block' }} />
                  <span style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '11px' }}>💗</span>
                  <span style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '11px' }}>💗</span>
                </div>
                <div style={{ textAlign: 'center', padding: '7px 0 9px 0', fontSize: '12px', fontWeight: '700' }}>{c.name === 'Special Occasion Desserts' ? 'Special' : c.name}</div>
              </div>
            ))}
            <span style={{ fontSize: '20px', color: PINK.deep, cursor: 'pointer', flexShrink: 0 }}>›</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
            {CATEGORIES.slice(6).map(c => (
              <div key={c.name} onClick={() => handleHomeCategoryClick(c.name)} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: homeCat === c.name ? PINK.deep : '#fff', color: homeCat === c.name ? '#fff' : '#333', padding: '7px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', border: '1px solid #FFE3EC' }}>
                {c.icon} {c.name}
              </div>
            ))}
          </div>
        </div>

        <div id="featured" style={{ marginTop: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ fontSize: '18px' }}>⭐</span> <b style={{ fontSize: '16px' }}>{homeSearch.trim() ? `Search: "${homeSearch}"` : 'Featured Desserts'}</b> <span style={{ fontSize: '12px', color: '#999', fontWeight: '500' }}>• {homeSearch.trim() ? `${featured.length} found` : homeCat}</span></div>
            <span onClick={() => goToProducts(homeCat)} style={{ background: '#FFE3EC', color: PINK.deep, fontSize: '12px', fontWeight: '700', padding: '5px 12px', borderRadius: '20px', cursor: 'pointer' }}>View All →</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
            {featured.map(p => (
              <div key={p.id} style={{ minWidth: '180px', flex: 1, background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', border: '1px solid #FFE3EC' }}>
                <div onClick={() => openDetail(p, 'home')} style={{ position: 'relative', background: '#FFF0F3', padding: '6px', cursor: 'pointer' }}>
                  <ProductImage src={p.img} fallback={p.fallback} style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '10px', display: 'block' }} />
                  <span onClick={(e) => { e.stopPropagation(); toggleWishlist(p) }} style={{ position: 'absolute', top: '10px', right: '10px', background: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', cursor: 'pointer' }}>{isWished(p.id) ? '❤️' : '♡'}</span>
                  <span onClick={(e) => { e.stopPropagation(); addToCart(p); setPage('cart') }} style={{ position: 'absolute', bottom: '10px', right: '10px', background: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', cursor: 'pointer' }}>🛒</span>
                </div>
                <div style={{ padding: '10px' }}>
                  <div onClick={() => openDetail(p, 'home')} style={{ fontSize: '13px', fontWeight: '700', height: '18px', overflow: 'hidden', cursor: 'pointer' }}>{p.name}</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', margin: '4px 0 8px 0' }}>LKR {p.price}</div>
                  <button onClick={() => addToCart(p)} style={{ width: '100%', background: isInCart(p.id) ? PINK.deep : PINK.rose, color: '#fff', border: 'none', padding: '7px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
                    {isInCart(p.id) ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
          {homeSearch.trim() && featured.length === 0 && <div style={{ background: '#fff', padding: '20px', borderRadius: '14px', textAlign: 'center', fontSize: '13px', color: '#888' }}>No desserts found for "{homeSearch}" - Try another word</div>}
        </div>

        <div style={{ marginTop: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ fontSize: '18px' }}>🔥</span> <b style={{ fontSize: '16px' }}>Best Sellers</b></div>
            <span onClick={() => goToProducts('Best Sellers')} style={{ background: '#FFE3EC', color: PINK.deep, fontSize: '12px', fontWeight: '700', padding: '5px 12px', borderRadius: '20px', cursor: 'pointer' }}>View All →</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
            {BEST_SELLER_PRODUCTS.slice(0, 5).map(p => (
              <div key={p.id} style={{ minWidth: '180px', flex: 1, background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', border: '1px solid #FFE3EC' }}>
                <div onClick={() => openDetail(p, 'home')} style={{ position: 'relative', background: '#FFF0F3', padding: '6px', cursor: 'pointer' }}>
                  <ProductImage src={p.img} fallback={p.fallback} style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '10px', display: 'block' }} />
                  <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#FFC107', color: '#000', fontSize: '10px', fontWeight: '800', padding: '3px 7px', borderRadius: '20px' }}>⭐ BEST</span>
                  <span onClick={(e) => { e.stopPropagation(); toggleWishlist(p) }} style={{ position: 'absolute', top: '10px', right: '10px', background: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', cursor: 'pointer' }}>{isWished(p.id) ? '❤️' : '♡'}</span>
                </div>
                <div style={{ padding: '10px' }}>
                  <div onClick={() => openDetail(p, 'home')} style={{ fontSize: '13px', fontWeight: '700', height: '18px', overflow: 'hidden', cursor: 'pointer' }}>{p.name}</div>
                  <div style={{ fontSize: '13px', fontWeight: '700', margin: '4px 0 8px 0' }}>LKR {p.price}</div>
                  <button onClick={() => addToCart(p)} style={{ width: '100%', background: isInCart(p.id) ? PINK.deep : PINK.rose, color: '#fff', border: 'none', padding: '7px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
                    {isInCart(p.id) ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '18px', marginTop: '18px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1.6, minWidth: '300px', background: PINK.baby, borderRadius: '18px', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflow: 'hidden' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '26px', fontWeight: '800', color: PINK.deep, fontStyle: 'italic' }}>Special Offers</div>
              <div style={{ fontSize: '13px', color: '#666' }}>Sweet Deals Just for You!</div>
              <button onClick={() => goToProducts()} style={{ marginTop: '12px', background: PINK.deep, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '20px', fontWeight: '700', cursor: 'pointer', fontSize: '13px' }}>Grab Offer →</button>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                {[
                  { name: 'Chocolate Cake', cat: 'Cakes', price: 900 },
                  { name: 'Fudgy Caramel Brownie', cat: 'Brownies', price: 600 },
                  { name: 'Strawberry Cheesecake Cookies', cat: 'Cookies', price: 550 },
                ].map((p) => (
                  <div key={p.name} onClick={() => goToProducts(p.cat)} style={{ cursor: 'pointer', textAlign: 'center', background: '#fff', borderRadius: '12px', padding: '6px', width: '72px' }}>
                    <ProductImage src={'/images/' + getCatFolder(p.cat) + '/' + makeSlug(p.name) + '.jpg'} fallback={FALLBACK[p.cat]} style={{ width: '100%', height: '52px', objectFit: 'cover', borderRadius: '8px', display: 'block' }} />
                    <div style={{ fontSize: '9px', fontWeight: '700', marginTop: '4px', height: '22px', overflow: 'hidden', lineHeight: '11px' }}>{p.name}</div>
                    <div style={{ fontSize: '10px', fontWeight: '800', color: PINK.deep }}>LKR {p.price}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', marginLeft: '10px' }}>
              <div style={{ background: PINK.deep, color: '#fff', width: '78px', height: '78px', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: '800', textAlign: 'center', transform: 'rotate(10deg)', flexShrink: 0 }}>
                <span style={{ fontSize: '10px' }}>UP TO</span><span style={{ fontSize: '20px', lineHeight: 1 }}>30%</span><span style={{ fontSize: '10px' }}>OFF</span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <ProductImage src="/images/cupcakes/vanilla-cupcake.jpg" fallback={FALLBACK.Cupcakes} style={{ width: '52px', height: '52px', objectFit: 'cover', borderRadius: '50%', border: '2px solid #fff', display: 'block' }} />
                <ProductImage src="/images/cupcakes/ultimate-chocolate-cupcake.jpg" fallback={FALLBACK.Cupcakes} style={{ width: '52px', height: '52px', objectFit: 'cover', borderRadius: '50%', border: '2px solid #fff', display: 'block' }} />
              </div>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '260px', background: PINK.soft, border: `1px solid ${PINK.baby}`, borderRadius: '18px', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '800', fontSize: '16px' }}>⭐ Explore More</div>
              <div style={{ fontSize: '12px', color: '#666', margin: '4px 0 10px 0' }}>Discover more delightful treats.</div>
              <button onClick={() => goToProducts()} style={{ background: PINK.deep, color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>Explore Now →</button>
              <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                {[
                  { name: 'Assorted Chocolate', price: 1200 },
                  { name: 'Dark Chocolate', price: 950 },
                  { name: 'Salted Chocolate', price: 900 },
                ].map((p) => (
                  <div key={p.name} onClick={() => goToProducts('Chocolates')} style={{ cursor: 'pointer', textAlign: 'center' }}>
                    <ProductImage src={'/images/chocolates/' + makeSlug(p.name) + '.jpg'} fallback={FALLBACK.Chocolates} style={{ width: '56px', height: '44px', objectFit: 'cover', borderRadius: '8px', display: 'block' }} />
                    <div style={{ fontSize: '9px', fontWeight: '600', marginTop: '3px' }}>LKR {p.price}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginLeft: '10px' }}>
              <ProductImage src="/images/chocolates/assorted-chocolate.jpg" fallback={FALLBACK.Chocolates} style={{ width: '78px', height: '62px', objectFit: 'cover', borderRadius: '12px', display: 'block' }} />
              <ProductImage src="/images/chocolates/strawberry-chocolate-bar.jpg" fallback={FALLBACK.Chocolates} style={{ width: '78px', height: '62px', objectFit: 'cover', borderRadius: '12px', display: 'block' }} />
            </div>
          </div>
        </div>
      </div>

      <footer style={{ background: PINK.deep, color: '#fff', marginTop: '28px', padding: '14px 20px', textAlign: 'center', fontSize: '12px', fontWeight: '700' }}>
        © 2026 DESERTO. All rights reserved. Made with ♡ in Sri Lanka.
      </footer>

      {showLogin && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300 }}>
          <form onSubmit={submitCustomerAuth} style={{ background: '#fff', width: '340px', borderRadius: '18px', padding: '24px', position: 'relative' }}>
            <button type="button" onClick={() => setShowLogin(false)} style={{ position: 'absolute', top: '12px', right: '14px', border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer' }}>✕</button>
            <div style={{ textAlign: 'center', fontSize: '28px' }}>🧁</div>
            <h2 style={{ textAlign: 'center', margin: '6px 0', color: PINK.deep }}>{loginMode === 'login' ? 'Welcome Back!' : 'Join DESERTO!'}</h2>
            <p style={{ textAlign: 'center', fontSize: '12px', color: '#999', margin: '0 0 16px 0' }}>{loginMode === 'login' ? 'Login to order your favourite desserts' : 'Create account to order faster'}</p>
            {loginMode === 'signup' && <input required name="fullName" placeholder="Full Name" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '10px', boxSizing: 'border-box' }} />}
            <input required name="email" type="email" placeholder="Email" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '10px', boxSizing: 'border-box' }} />
            <input required name="password" type="password" minLength={8} placeholder="Password (at least 8 characters)" style={{ width: '100%', padding: '11px', borderRadius: '10px', border: '1px solid #FFE3EC', outline: 'none', marginBottom: '14px', boxSizing: 'border-box' }} />
            {authMessage && <p style={{ margin: '0 0 10px', color: PINK.deep, fontSize: '12px', textAlign: 'center' }}>{authMessage}</p>}
            <button type="submit" style={{ width: '100%', background: PINK.deep, color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>{loginMode === 'login' ? 'Login' : 'Sign Up'}</button>
            <p style={{ textAlign: 'center', fontSize: '12px', marginTop: '12px' }}>
              {loginMode === 'login' ? <>No account? <span onClick={() => setLoginMode('signup')} style={{ color: PINK.deep, fontWeight: '700', cursor: 'pointer' }}>Sign Up</span></> : <>Already have account? <span onClick={() => setLoginMode('login')} style={{ color: PINK.deep, fontWeight: '700', cursor: 'pointer' }}>Login</span></>}
            </p>
          </form>
        </div>
      )}
    </div>
  )
}
