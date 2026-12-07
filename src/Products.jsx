import { useState, useMemo, useEffect } from 'react'

const PINK = {
  bg: '#FFF0F3',
  baby: '#F8C8D4',
  rose: '#E989A8',
  dark: '#C94F72',
}

function makeSlug(name){
  return name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
}

function getCatFolder(cat){
  if(cat==='Cakes') return 'cakes'
  if(cat==='Cupcakes') return 'cupcakes'
  if(cat==='Cookies') return 'cookies'
  if(cat==='Brownies') return 'brownies'
  if(cat==='Donuts') return 'donuts'
  if(cat==='Chocolates') return 'chocolates'
  if(cat==='Special Occasion Desserts') return 'special'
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
  'Best Sellers': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600',
}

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
  { name: 'Chocolate Cake', realCat: 'Cakes' },
  { name: 'Ultimate Chocolate Cupcake', realCat: 'Cupcakes' },
  { name: 'Chocolate Chip Cookies', realCat: 'Cookies' },
  { name: 'Fudgy Caramel Brownie', realCat: 'Brownies' },
  { name: 'Chocolate Glazed Donut', realCat: 'Donuts' },
  { name: 'Dark Chocolate', realCat: 'Chocolates' },
  { name: 'Chocolate Peanut Butter Cheesecake', realCat: 'Special Occasion Desserts' },
  { name: 'Vanilla Cupcake', realCat: 'Cupcakes' },
  { name: 'Oreo Brownie', realCat: 'Brownies' },
  { name: 'Strawberry Cheesecake Cookies', realCat: 'Cookies' },
  { name: 'Black Forest Cake', realCat: 'Cakes' },
  { name: 'Assorted Chocolate', realCat: 'Chocolates' },
  { name: 'Vanilla Cake', realCat: 'Cakes' },
  { name: 'Strawberry Cupcake', realCat: 'Cupcakes' },
  { name: 'Peanut Butter Cookies', realCat: 'Cookies' },
  { name: 'White Chocolate Brownie', realCat: 'Brownies' },
  { name: 'Red Velvet Donut', realCat: 'Donuts' },
  { name: 'Salted Chocolate', realCat: 'Chocolates' },
  { name: 'Wedding Day Dessert', realCat: 'Special Occasion Desserts' },
  { name: 'Chocolate Cupcake', realCat: 'Cupcakes' },
]

function getAllProducts(){
  let all = []
  Object.keys(NAMES).forEach(cat=>{
    NAMES[cat].forEach((name,i)=>{
      const price = 400 + ((i*137 + cat.length*53) % 20)*100
      const img = '/images/' + getCatFolder(cat) + '/' + makeSlug(name) + '.jpg'
      all.push({
        id: cat+'-'+i,
        name, cat,
        price,
        old: price + 250,
        oldPrice: price + 250,
        rating: (3.8 + (i%3)*0.4).toFixed(1),
        tag: i===0 ? 'Bestseller' : i===1 ? 'New' : '',
        myImg: img,
        img: img,
        fallbackImg: FALLBACK[cat],
        fallback: FALLBACK[cat],
      })
    })
  })
  BEST_SELLERS.forEach((b,i)=>{
    const price = 400 + ((i*137 + 53) % 20)*100
    const img = '/images/' + getCatFolder(b.realCat) + '/' + makeSlug(b.name) + '.jpg'
    all.push({
      id: 'Best Sellers-'+i,
      name: b.name,
      cat: 'Best Sellers',
      price,
      old: price + 250,
      oldPrice: price + 250,
      rating: (4.2 + (i%3)*0.2).toFixed(1),
      tag: 'Bestseller',
      myImg: img,
      img: img,
      fallbackImg: FALLBACK[b.realCat],
      fallback: FALLBACK[b.realCat],
    })
  })
  return all
}
const ALL = getAllProducts()

const sideCats = [
  { label: 'All Desserts', icon: '✨', value: 'All Categories' },
  { label: 'Cakes', icon: '🎂', value: 'Cakes' },
  { label: 'Cupcakes', icon: '🧁', value: 'Cupcakes' },
  { label: 'Cookies', icon: '🍪', value: 'Cookies' },
  { label: 'Brownies', icon: '🍫', value: 'Brownies' },
  { label: 'Donuts', icon: '🍩', value: 'Donuts' },
  { label: 'Chocolates', icon: '🍬', value: 'Chocolates' },
  { label: 'Special Occasion Desserts', icon: '🎉', value: 'Special Occasion Desserts' },
  { label: 'Best Sellers', icon: '🔥', value: 'Best Sellers' },
]

function ProductImage({ p }){
  const [err, setErr] = useState(false)
  const src = p.img || p.myImg
  const fb = p.fallback || p.fallbackImg
  return <img src={err ? fb : src} onError={()=>setErr(true)} style={{width:'100%',height:'185px',objectFit:'cover',display:'block'}} alt={p.name}/>
}

function WishlistProductImage({ p }){
  const [err, setErr] = useState(false)
  const src = p.img || p.myImg
  const fb = p.fallback || p.fallbackImg
  return <img src={err ? fb : src} onError={()=>setErr(true)} style={{width:'44px',height:'44px',objectFit:'cover',borderRadius:'8px'}} alt={p.name}/>
}

export default function Products({ onBack, onHome, onAbout, onContact, onCart, onCategories, cart, setCart, initialCat, initialSearch, databaseProducts = [], onLoginRequest, onSearchChange, wishlist: wishlistProp, setWishlist: setWishlistProp, toggleWishlist: toggleWishlistProp, isWished: isWishedProp, onProductClick }){
  const allProducts = [...databaseProducts, ...ALL.filter(localProduct => !databaseProducts.some(dbProduct => dbProduct.name.toLowerCase() === localProduct.name.toLowerCase()))]
  const [cat, setCat] = useState(initialCat || 'All Categories')
  const [price, setPrice] = useState('any')
  const [rating, setRating] = useState(0)
  const [sort, setSort] = useState('Popular')
  const [pageNum, setPageNum] = useState(1)
  const [search, setSearch] = useState(initialSearch || '')
  const [showWishlistPopup, setShowWishlistPopup] = useState(false)

  const [localWishlist, setLocalWishlist] = useState([])
  const wishlist = wishlistProp || localWishlist
  const setWishlist = setWishlistProp || setLocalWishlist

  const toggleWishlist = toggleWishlistProp || ((p) => {
    if (wishlist.find(w => w.id === p.id)) setWishlist(wishlist.filter(w => w.id !== p.id))
    else setWishlist([...wishlist, p])
  })
  const isWished = isWishedProp || ((id) => wishlist.some(w => w.id === id))

  // Add to Cart - just add to cart. Button text is decided by cart, not by timer.
  const handleAddToCart = (p) => {
    setCart(prev => [...prev, p])
  }

  const goHome = () => { if (onHome) onHome(); else if (onBack) onBack() }
  const goAbout = () => { if (onAbout) onAbout() }
  const goContact = () => { if (onContact) onContact() }
  const goCart = () => { if (onCart) onCart() }
  const goCategories = () => { if (onCategories) onCategories(); else { setCat('All Categories'); setPageNum(1) } }

  const handleProductClick = (p) => {
    if (onProductClick) onProductClick(p)
  }

  const updateSearch = (v) => {
    setSearch(v)
    setPageNum(1)
    if (onSearchChange) onSearchChange(v)
  }

  useEffect(() => {
    if (initialCat) {
      setCat(initialCat)
      setPageNum(1)
    }
  }, [initialCat])

  useEffect(() => {
    if (initialSearch !== undefined) {
      setSearch(initialSearch)
      setPageNum(1)
    }
  }, [initialSearch])

  const filtered = useMemo(()=>{
    let f = allProducts.filter(p => (cat==='All Categories' || p.cat===cat))
    if(search.trim()) {
      const q = search.toLowerCase().trim()
      f = f.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q))
    }
    if(price==='0-500') f = f.filter(p=>p.price<=500)
    if(price==='501-1000') f = f.filter(p=>p.price>500 && p.price<=1000)
    if(price==='1001+') f = f.filter(p=>p.price>1000)
    if(rating>0) f = f.filter(p=>parseFloat(p.rating)>=rating)
    if(sort==='Low to High') f = [...f].sort((a,b)=>a.price-b.price)
    if(sort==='High to Low') f = [...f].sort((a,b)=>b.price-a.price)
    return f
  },[cat,price,rating,sort,search,databaseProducts])

  const perPage = 8
  const totalPages = Math.max(1, Math.ceil(filtered.length/perPage))
  const safePage = Math.min(pageNum, totalPages)
  const show = filtered.slice((safePage-1)*perPage, safePage*perPage)
  const changeCat = (c)=>{ setCat(c); setPageNum(1) }
  const getCount = (v) => v==='All Categories' ? 160 : 20

  return (
    <div style={{background:PINK.bg,minHeight:'100vh',fontFamily:'Poppins,sans-serif'}}>
      <div style={{background:'#fff',padding:'14px 28px',display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 2px 10px rgba(0,0,0,0.04)',position:'sticky',top:0,zIndex:100}}>
        <div style={{fontWeight:'800',fontSize:'21px',color:PINK.dark,cursor:'pointer',letterSpacing:'0.5px'}} onClick={goHome}>🧁 DESERTO</div>
        <div style={{display:'flex',gap:'24px',fontSize:'13px',alignItems:'center',fontWeight:'500'}}>
          <span onClick={goHome} style={{cursor:'pointer'}}>Home</span>
          <span onClick={goCategories} style={{background:PINK.dark,color:'#fff',padding:'7px 16px',borderRadius:'20px',cursor:'pointer'}}>Categories ⌄</span>
          <span onClick={goAbout} style={{cursor:'pointer'}}>About</span>
          <span onClick={goContact} style={{cursor:'pointer'}}>Contact</span>
        </div>
        <div style={{display:'flex',gap:'16px',alignItems:'center'}}>
          <div style={{background:PINK.bg,borderRadius:'20px',padding:'8px 14px',display:'flex',gap:'6px',alignItems:'center',width:'220px'}}><span>🔍</span><input value={search} onChange={e=>updateSearch(e.target.value)} placeholder="Search desserts..." style={{border:'none',background:'transparent',outline:'none',fontSize:'12px',width:'100%'}} />{search && <span onClick={()=>updateSearch('')} style={{cursor:'pointer',fontSize:'12px',color:'#999'}}>✕</span>}</div>
          <button onClick={()=>setShowWishlistPopup(!showWishlistPopup)} style={{position:'relative',fontSize:'19px',cursor:'pointer',background:'none',border:'none'}}>
            {wishlist.length>0 ? '❤️' : '♡'}
            {wishlist.length>0 && <b style={{position:'absolute',top:'-8px',right:'-10px',background:PINK.dark,color:'#fff',fontSize:'10px',width:'18px',height:'18px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'}}>{wishlist.length}</b>}
          </button>
          <button onClick={goCart} style={{position:'relative',fontSize:'19px',cursor:'pointer',background:'none',border:'none'}}>🛒{cart.length>0 && <b style={{position:'absolute',top:'-8px',right:'-10px',background:PINK.dark,color:'#fff',fontSize:'10px',width:'18px',height:'18px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'}}>{cart.length}</b>}</button>
          <button onClick={()=>onLoginRequest?.()} style={{background:PINK.dark,color:'#fff',padding:'9px 16px',borderRadius:'20px',border:'none',fontSize:'12px',fontWeight:'600',cursor:'pointer'}}>Login / Sign Up</button>
        </div>
      </div>

      {showWishlistPopup && (
        <div style={{position:'fixed',top:'70px',right:'20px',background:'#fff',width:'320px',borderRadius:'16px',boxShadow:'0 10px 30px rgba(0,0,0,0.15)',padding:'20px',zIndex:200}}>
          <h3 style={{margin:'0 0 12px 0'}}>Your Wishlist ❤️ ({wishlist.length})</h3>
          {wishlist.length===0 ? (
            <p style={{fontSize:'13px',color:'#888'}}>No favourites yet! Tap the heart on any dessert to save it here.</p>
          ) : (
            <>
              {wishlist.map((item)=>(
                <div key={item.id} onClick={()=>{ setShowWishlistPopup(false); handleProductClick(item) }} style={{display:'flex',gap:'10px',alignItems:'center',padding:'8px 0',borderBottom:'1px solid #eee',cursor:'pointer'}}>
                  <WishlistProductImage p={item} />
                  <div style={{flex:1}}>
                    <div style={{fontSize:'13px',fontWeight:'700',height:'18px',overflow:'hidden'}}>{item.name}</div>
                    <div style={{fontSize:'12px',fontWeight:'700',color:PINK.dark}}>LKR {item.price}</div>
                  </div>
                  <button onClick={(e)=>{ e.stopPropagation(); handleAddToCart(item); setShowWishlistPopup(false); goCart() }} style={{background:PINK.dark,color:'#fff',border:'none',padding:'6px 10px',borderRadius:'10px',fontSize:'11px',fontWeight:'700',cursor:'pointer'}}>Add</button>
                  <button onClick={(e)=>{ e.stopPropagation(); toggleWishlist(item) }} style={{background:'#FFE3EC',color:PINK.dark,border:'none',padding:'5px 8px',borderRadius:'10px',cursor:'pointer'}}>✕</button>
                </div>
              ))}
            </>
          )}
          <button onClick={()=>setShowWishlistPopup(false)} style={{marginTop:'12px',width:'100%',background:'#eee',border:'none',padding:'8px',borderRadius:'10px',cursor:'pointer'}}>Close</button>
        </div>
      )}

      <div style={{display:'flex',gap:'20px',padding:'22px 28px',alignItems:'flex-start',maxWidth:'1350px',margin:'0 auto'}}>
        <div style={{width:'248px',flexShrink:0,display:'flex',flexDirection:'column',gap:'16px'}}>
          <div style={{background:'#fff',padding:'18px',borderRadius:'20px',boxShadow:'0 4px 20px rgba(201,79,114,0.07)'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <b style={{fontSize:'16px'}}>🧁 Categories</b>
              <span style={{fontSize:'11px',background:PINK.bg,color:PINK.dark,padding:'4px 9px',borderRadius:'20px',fontWeight:'700'}}>{filtered.length} items</span>
            </div>
            <div style={{marginTop:'14px',display:'flex',flexDirection:'column',gap:'2px'}}>
              {sideCats.map(c=>{
                const active = cat===c.value
                return (
                  <div key={c.value} onClick={()=>changeCat(c.value)} style={{display:'flex',alignItems:'center',gap:'11px',padding:'10px 10px',borderRadius:'14px',cursor:'pointer',background:active?PINK.bg:'transparent',borderLeft: active? '3px solid '+PINK.dark : '3px solid transparent'}}>
                    <span style={{width:'34px',height:'34px',background: active? '#fff' : PINK.bg,borderRadius:'12px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px'}}>{c.icon}</span>
                    <span style={{flex:1,fontSize:'13.5px',fontWeight:active?'700':'500',color:active?PINK.dark:'#333'}}>{c.label}</span>
                    <span style={{fontSize:'11px',background: active? PINK.dark : PINK.bg,color: active? '#fff':PINK.dark,padding:'3px 8px',borderRadius:'20px',fontWeight:'700'}}>{getCount(c.value)}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{background:'#fff',padding:'18px',borderRadius:'20px',boxShadow:'0 4px 20px rgba(201,79,114,0.07)'}}>
            <b style={{fontSize:'14px'}}>Price Range</b>
            <div style={{display:'flex',flexDirection:'column',gap:'8px',marginTop:'12px'}}>
              {[
                {l:'Any Price',v:'any'},
                {l:'LKR 0 - 500',v:'0-500'},
                {l:'LKR 501 - 1000',v:'501-1000'},
                {l:'LKR 1001+',v:'1001+'},
              ].map(p=>(
                <div key={p.v} onClick={()=>{setPrice(p.v); setPageNum(1)}} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 12px',borderRadius:'12px',cursor:'pointer',fontSize:'13px',background:price===p.v?PINK.dark:PINK.bg,color:price===p.v?'#fff':'#333',fontWeight:price===p.v?'600':'400'}}>
                  {p.l} {price===p.v && <span>✓</span>}
                </div>
              ))}
            </div>
            <b style={{fontSize:'14px',display:'block',marginTop:'18px'}}>Ratings</b>
            <div style={{display:'flex',gap:'6px',marginTop:'10px'}}>
              {[4,3,2].map(r=>(
                <div key={r} onClick={()=>setRating(rating===r?0:r)} style={{flex:1,textAlign:'center',padding:'9px 0',borderRadius:'12px',cursor:'pointer',fontSize:'12px',background:rating===r?PINK.dark:PINK.bg,color:rating===r?'#fff':'#333',fontWeight:rating===r?'700':'500'}}>⭐ {r}+</div>
              ))}
            </div>
            <div onClick={()=>{setRating(0); setPrice('any'); setCat('All Categories'); setPageNum(1); updateSearch('')}} style={{textAlign:'center',fontSize:'12px',color:PINK.dark,marginTop:'16px',cursor:'pointer',fontWeight:'600',background:PINK.bg,padding:'10px',borderRadius:'12px'}}>✕ Clear All Filters</div>
          </div>
        </div>

        <div style={{flex:1}}>
          <div style={{background:'#fff',padding:'18px 20px',borderRadius:'20px',display:'flex',justifyContent:'space-between',alignItems:'center',boxShadow:'0 4px 20px rgba(201,79,114,0.07)'}}>
            <div>
              <h2 style={{fontSize:'23px',fontWeight:'800',lineHeight:1}}>{search.trim() ? `Search: "${search}"` : cat==='All Categories'?'All Desserts':cat} <span style={{fontSize:'13px',fontWeight:'400',color:'#999'}}>• {filtered.length} items</span></h2>
              <p style={{fontSize:'12px',color:'#888',marginTop:'6px'}}>Discover our delicious collection</p>
            </div>
            <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:'10px 16px',borderRadius:'20px',border:'1px solid #eee',background:PINK.bg,fontSize:'12px',fontWeight:'600',outline:'none'}}>
              <option>Popular</option><option>Low to High</option><option>High to Low</option>
            </select>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'16px',marginTop:'16px'}}>
            {show.map(p=>{
              // If product is in cart, show Added. If removed, show Add to Cart again.
              const added = cart.some(c => c.id === p.id)
              return (
              <div key={p.id} style={{background:'#fff',borderRadius:'20px',overflow:'hidden',paddingBottom:'14px',boxShadow:'0 4px 18px rgba(0,0,0,0.05)',border:'1px solid #fff'}}>
                <div onClick={()=>handleProductClick(p)} style={{position:'relative',cursor:'pointer'}}>
                  <ProductImage p={p} />
                  {p.tag && <span style={{position:'absolute',top:'10px',left:'10px',background:PINK.dark,color:'#fff',fontSize:'10px',padding:'4px 9px',borderRadius:'20px',fontWeight:'700'}}>{p.tag}</span>}
                  <span onClick={(e)=>{ e.stopPropagation(); toggleWishlist(p) }} style={{position:'absolute',top:'10px',right:'10px',cursor:'pointer',fontSize:'16px',background:'#fff',width:'30px',height:'30px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 8px rgba(0,0,0,0.1)'}}>{isWished(p.id)?'❤️':'🤍'}</span>
                  <span style={{position:'absolute',bottom:'10px',left:'10px',background:'rgba(255,255,255,0.95)',fontSize:'11px',padding:'4px 8px',borderRadius:'20px',fontWeight:'700'}}>⭐ {p.rating || "New"}</span>
                </div>
                <div style={{padding:'13px 14px 0'}}>
                  <div style={{fontSize:'11px',color:PINK.dark,fontWeight:'700',textTransform:'uppercase',letterSpacing:'0.5px'}}>{p.cat}</div>
                  <div onClick={()=>handleProductClick(p)} style={{fontSize:'14.5px',fontWeight:'700',marginTop:'3px',cursor:'pointer'}}>{p.name}</div>
                  <div style={{fontSize:'13px',margin:'6px 0 10px'}}><b>LKR {p.price}</b> <s style={{color:'#bbb',fontSize:'11px',marginLeft:'4px'}}>LKR {p.old}</s></div>
                  <button onClick={(e)=>{ e.stopPropagation(); handleAddToCart(p) }} style={{background:added?PINK.dark:PINK.rose,color:'#fff',width:'100%',padding:'10px',borderRadius:'14px',border:'none',cursor:'pointer',fontSize:'12.5px',fontWeight:'700'}}>{added?'✓ Added to Cart':'Add to Cart  →'}</button>
                </div>
              </div>
              )
            })}
          </div>

          {show.length===0 && <div style={{background:'#fff',padding:'30px',borderRadius:'20px',textAlign:'center',marginTop:'16px'}}>No desserts found for "{search}". Try another word or clear filters.</div>}

          <div style={{display:'flex',justifyContent:'center',gap:'8px',marginTop:'22px',alignItems:'center'}}>
            <button onClick={()=>setPageNum(Math.max(1,safePage-1))} style={{padding:'8px 12px',borderRadius:'50%',border:'none',background:'#fff',cursor:'pointer',color:PINK.dark,fontWeight:'700'}}>‹</button>
            {Array.from({length:Math.min(totalPages,5)},(_,i)=>i+1).map(n=>(
              <button key={n} onClick={()=>setPageNum(n)} style={{padding:'9px 15px',borderRadius:'50%',border:'none',background:safePage===n?PINK.dark:'#fff',color:safePage===n?'#fff':PINK.dark,cursor:'pointer',fontWeight:'700',fontSize:'13px',boxShadow:'0 2px 8px rgba(0,0,0,0.06)'}}>{n}</button>
            ))}
            <button onClick={()=>setPageNum(Math.min(totalPages,safePage+1))} style={{padding:'8px 12px',borderRadius:'50%',border:'none',background:'#fff',cursor:'pointer',color:PINK.dark,fontWeight:'700'}}>›</button>
          </div>
        </div>
      </div>

      <footer style={{background:PINK.dark,color:'#fff',marginTop:'28px',padding:'14px 20px',textAlign:'center',fontSize:'12px',fontWeight:'700'}}>© 2026 DESERTO. All rights reserved. Made with ♡ in Sri Lanka.</footer>
    </div>
  )
}