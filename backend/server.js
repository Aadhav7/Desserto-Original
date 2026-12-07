import 'dotenv/config'
import bcrypt from 'bcryptjs'
import cors from 'cors'
import express from 'express'
import jwt from 'jsonwebtoken'
import { MongoClient, ObjectId } from 'mongodb'

const app = express()
// Express 4 does not automatically forward rejected async route handlers.
for (const method of ['get', 'post', 'patch', 'delete']) {
  const register = app[method].bind(app)
  app[method] = (...args) => register(...args.map(handler => {
    if (typeof handler !== 'function' || handler.constructor.name !== 'AsyncFunction') return handler
    return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
  }))
}
const port = Number(process.env.PORT || 5000)
const allowedOrigins = process.env.CLIENT_ORIGIN?.split(',').map(value => value.trim()).filter(Boolean)

app.use(cors({ origin: allowedOrigins?.length ? allowedOrigins : true }))
app.use(express.json({ limit: '1mb' }))

// Vercel catch-all functions may expose the request path with or without the
// /api prefix depending on the function routing context. Normalize both forms
// because the existing Express routes are intentionally registered under /api.
if (process.env.VERCEL) {
  app.use((req, _res, next) => {
    const requestUrl = req.url || '/'
    if (requestUrl === '/api' || requestUrl.startsWith('/api/')) return next()
    req.url = `/api${requestUrl.startsWith('/') ? '' : '/'}${requestUrl}`
    next()
  })
}

let clientPromise
let readyPromise

const starterProducts = [
  { name: 'Chocolate Cake', category: 'Cakes', price: 2500, stock: 12, image: '/images/cakes/chocolate-cake.jpg' },
  { name: 'Vanilla Cupcake', category: 'Cupcakes', price: 400, stock: 36, image: '/images/cupcakes/vanilla-cupcake.jpg' },
  { name: 'Fudgy Caramel Brownie', category: 'Brownies', price: 750, stock: 18, image: '/images/brownies/fudgy-caramel-brownie.jpg' },
  { name: 'Chocolate Glazed Donut', category: 'Donuts', price: 600, stock: 24, image: '/images/donuts/chocolate-glazed-donut.jpg' },
]

async function database() {
  const uri = process.env.MONGODB_URI?.trim()
  if (!uri) throw new Error('MONGODB_URI is not configured. Run configure-atlas.ps1 from the project root to create backend/.env.')
  if (uri.includes('REPLACE_WITH_NEW_URL_ENCODED_PASSWORD') || uri.includes('<password>')) throw new Error('MongoDB password is not configured. Reset the Atlas database-user password, then run configure-atlas.ps1 from the project root.')
  if (!uri.startsWith('mongodb+srv://') && !uri.startsWith('mongodb://')) throw new Error('MONGODB_URI must start with mongodb+srv:// or mongodb://.')

  if (!clientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10,
    })
    const pendingConnection = client.connect().catch(async error => {
      if (clientPromise === pendingConnection) clientPromise = null
      readyPromise = null
      await client.close().catch(() => {})
      throw error
    })
    clientPromise = pendingConnection
  }

  const db = (await clientPromise).db(process.env.MONGODB_DB?.trim() || 'desserto')
  if (!readyPromise) {
    const pendingInitialisation = initialise(db).catch(error => {
      if (readyPromise === pendingInitialisation) readyPromise = null
      throw error
    })
    readyPromise = pendingInitialisation
  }
  await readyPromise
  return db
}

async function initialise(db) {
  await Promise.all([
    db.collection('users').createIndex({ email: 1 }, { unique: true }),
    db.collection('vendors').createIndex({ email: 1 }, { unique: true }),
    db.collection('orders').createIndex({ customerId: 1, createdAt: -1 }),
  ])
  const products = db.collection('products')
  if (await products.countDocuments() === 0) {
    const now = new Date()
    await products.insertMany(starterProducts.map(product => ({ ...product, active: true, createdAt: now, updatedAt: now })))
  }
}

function collectionFor(role) { return role === 'vendor' ? 'vendors' : 'users' }
function mongoErrorMessage(error) {
  const message = String(error?.message || '')
  if (error?.code === 18 || /authentication failed|bad auth/i.test(message)) {
    return 'MongoDB authentication failed. In Atlas > Database Access, reset the password for visbike098_db_user, then run configure-atlas.ps1 again.'
  }
  if (/ENOTFOUND|getaddrinfo/i.test(message)) {
    return 'MongoDB cluster hostname could not be found. Confirm the Atlas cluster hostname is cluster0.8yablrw.mongodb.net and that the cluster is running.'
  }
  if (/IP.*not|not.*whitelist|ECONNREFUSED|ETIMEDOUT|server selection|timed out|MongoServerSelectionError/i.test(message)) {
    return 'Cannot reach MongoDB Atlas. In Atlas > Network Access, add your current public IP address, confirm the cluster is running, and retry.'
  }
  if (/not authorized|permission/i.test(message)) {
    return 'MongoDB connected, but the database user needs readWrite access to the desserto database.'
  }
  return 'MongoDB is unavailable. Check the backend terminal for the diagnostic details.'
}
function sendMongoError(res, error, context) {
  console.error(`${context}:`, { name: error?.name, code: error?.code, message: error?.message })
  return res.status(503).json({ error: mongoErrorMessage(error) })
}
function validRole(role) { return role === 'user' || role === 'vendor' }
function cleanAccount(account) { return { id: account._id.toString(), fullName: account.fullName, email: account.email, role: account.role, createdAt: account.createdAt } }
function requireJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim()
  if (!secret || Buffer.byteLength(secret, 'utf8') < 32 || /^(change-me|replace-with|your-secret)/i.test(secret)) {
    throw new Error('JWT_SECRET must be set to a private random value of at least 32 characters. Generate a secret using the command in backend/README.md.')
  }
  return secret
}
function issueToken(account) {
  return jwt.sign({ sub: account._id.toString(), role: account.role }, requireJwtSecret(), { expiresIn: '7d' })
}
function cleanProduct(input) {
  const name = String(input.name || '').trim()
  const category = String(input.category || '').trim()
  const price = Number(input.price)
  const stock = Number(input.stock)
  if (!name || !category || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) throw new Error('Product name, category, positive price, and stock quantity are required.')
  return { name, category, price, stock, image: String(input.image || '').trim(), active: input.active !== false, updatedAt: new Date() }
}
function id(value) { return ObjectId.isValid(value) ? new ObjectId(value) : null }

async function requireAuth(req, res, next) {
  const raw = req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!raw) return res.status(401).json({ error: 'Authentication is required.' })

  let payload
  try { payload = jwt.verify(raw, requireJwtSecret()) } catch (error) {
    if (error.message?.includes('JWT_SECRET')) return res.status(503).json({ error: 'Authentication is not configured.' })
    return res.status(401).json({ error: 'Your session has expired. Please sign in again.' })
  }
  if (!validRole(payload.role) || !id(payload.sub)) return res.status(401).json({ error: 'Invalid session.' })

  try {
    const account = await (await database()).collection(collectionFor(payload.role)).findOne({ _id: id(payload.sub) })
    if (!account) return res.status(401).json({ error: 'Account no longer exists.' })
    req.account = account
    return next()
  } catch (error) {
    console.error('Authenticated database lookup failed:', error.name || 'Error', error.message || 'Unknown error')
    return res.status(503).json({ error: 'Database unavailable. Check the backend configuration and deployment logs.' })
  }
}
function requireVendor(req, res, next) { return req.account?.role === 'vendor' ? next() : res.status(403).json({ error: 'Vendor access is required.' }) }

app.get('/api/health', async (_req, res) => {
  try {
    const db = await database()
    await db.command({ ping: 1 })
    res.json({ ok: true, database: db.databaseName })
  } catch (error) {
    console.error('MongoDB health check failed:', { name: error?.name, code: error?.code, message: error?.message })
    res.status(503).json({ ok: false, error: mongoErrorMessage(error) })
  }
})

app.post('/api/auth/:role/register', async (req, res) => {
  try {
    requireJwtSecret()
    const role = req.params.role
    const fullName = String(req.body.fullName || '').trim()
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')
    if (!validRole(role)) return res.status(404).json({ error: 'Account type not found.' })
    if (!fullName || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return res.status(400).json({ error: 'Enter a name, valid email, and password of at least 8 characters.' })
    const db = await database()
    const existing = await Promise.all(['users', 'vendors'].map(collection => db.collection(collection).findOne({ email })))
    if (existing.some(Boolean)) return res.status(409).json({ error: 'An account already exists with this email.' })
    const account = { fullName, email, passwordHash: await bcrypt.hash(password, 12), role, createdAt: new Date() }
    const result = await db.collection(collectionFor(role)).insertOne(account)
    account._id = result.insertedId
    res.status(201).json({ account: cleanAccount(account), token: issueToken(account) })
  } catch (error) {
    // Keep the real cause in the backend terminal so database/configuration
    // failures can be diagnosed instead of appearing as a generic signup error.
    console.error('Account registration failed:', {
      name: error?.name,
      code: error?.code,
      message: error?.message,
    })

    if (error?.code === 11000) {
      return res.status(409).json({ error: 'An account already exists with this email.' })
    }

    const message = String(error?.message || '')
    if (message.includes('JWT_SECRET') || message.includes('MONGODB_URI')) {
      return res.status(503).json({ error: message })
    }
    if (error?.name?.includes('Mongo') || error?.code === 18 || /ENOTFOUND|ECONN|server selection|timed out|not authorized|permission|authentication failed/i.test(message)) {
      return sendMongoError(res, error, 'MongoDB account registration failed')
    }

    res.status(500).json({ error: 'Account registration failed. Check the backend terminal for the detailed error.' })
  }
})

app.post('/api/auth/:role/login', async (req, res) => {
  try {
    requireJwtSecret()
    const role = req.params.role
    if (!validRole(role)) return res.status(404).json({ error: 'Account type not found.' })
    const email = String(req.body.email || '').trim().toLowerCase()
    const account = await (await database()).collection(collectionFor(role)).findOne({ email })
    if (!account || !(await bcrypt.compare(String(req.body.password || ''), account.passwordHash))) return res.status(401).json({ error: 'Invalid email or password.' })
    res.json({ account: cleanAccount(account), token: issueToken(account) })
  } catch (error) {
    if (error?.message?.includes('JWT_SECRET') || error?.message?.includes('MONGODB_URI')) return res.status(503).json({ error: error.message })
    return sendMongoError(res, error, 'Account login failed')
  }
})

app.get('/api/auth/me', requireAuth, (req, res) => res.json({ account: cleanAccount(req.account) }))

// Vendors can see registered customer names for order and customer management.
app.get('/api/vendor/customers', requireAuth, requireVendor, async (_req, res) => {
  const customers = await (await database()).collection('users')
    .find({}, { projection: { fullName: 1, email: 1, role: 1, createdAt: 1 } })
    .sort({ createdAt: -1 }).toArray()
  res.json(customers.map(cleanAccount))
})

app.get('/api/products', async (req, res) => {
  try {
    const search = String(req.query.search || '').trim()
    const category = String(req.query.category || '').trim()
    const filter = { active: true }
    if (category) filter.category = category
    if (search) filter.name = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' }
    res.json(await (await database()).collection('products').find(filter).sort({ category: 1, name: 1 }).toArray())
  } catch (error) { res.status(500).json({ error: 'Unable to load products.' }) }
})

app.get('/api/vendor/products', requireAuth, requireVendor, async (_req, res) => {
  res.json(await (await database()).collection('products').find({}).sort({ updatedAt: -1 }).toArray())
})

app.post('/api/vendor/products', requireAuth, requireVendor, async (req, res) => {
  try {
    const product = cleanProduct(req.body); product.createdAt = new Date()
    const result = await (await database()).collection('products').insertOne(product)
    res.status(201).json({ ...product, _id: result.insertedId })
  } catch (error) { res.status(400).json({ error: error.message }) }
})

app.patch('/api/vendor/products/:productId', requireAuth, requireVendor, async (req, res) => {
  try {
    const productId = id(req.params.productId)
    if (!productId) return res.status(400).json({ error: 'Invalid product id.' })
    const product = await (await database()).collection('products').findOneAndUpdate({ _id: productId }, { $set: cleanProduct(req.body) }, { returnDocument: 'after' })
    product ? res.json(product) : res.status(404).json({ error: 'Product not found.' })
  } catch (error) { res.status(400).json({ error: error.message }) }
})

app.delete('/api/vendor/products/:productId', requireAuth, requireVendor, async (req, res) => {
  const productId = id(req.params.productId)
  if (!productId) return res.status(400).json({ error: 'Invalid product id.' })
  await (await database()).collection('products').deleteOne({ _id: productId })
  res.status(204).end()
})

app.post('/api/orders', requireAuth, async (req, res) => {
  try {
    if (req.account.role !== 'user') return res.status(403).json({ error: 'Customer accounts can create orders.' })
    const items = Array.isArray(req.body.items) ? req.body.items : []
    const address = String(req.body.address || '').trim()
    if (!items.length || !address) return res.status(400).json({ error: 'An address and at least one item are required.' })
    const products = (await database()).collection('products')
    const orderItems = []; let total = 0
    for (const item of items) {
      const productId = id(item.productId)
      const quantity = Number(item.quantity)
      if (!productId || !Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ error: 'Invalid order item.' })
      const product = await products.findOneAndUpdate({ _id: productId, active: true, stock: { $gte: quantity } }, { $inc: { stock: -quantity }, $set: { updatedAt: new Date() } }, { returnDocument: 'before' })
      if (!product) return res.status(409).json({ error: 'A product is unavailable. Refresh and try again.' })
      orderItems.push({ productId, name: product.name, price: product.price, quantity, image: product.image }); total += product.price * quantity
    }
    const order = { orderNo: `DS-${Date.now().toString().slice(-8)}`, customerId: req.account._id, customerName: req.account.fullName, customerEmail: req.account.email, address, items: orderItems, total, status: 'Pending', createdAt: new Date(), updatedAt: new Date() }
    const result = await (await database()).collection('orders').insertOne(order)
    res.status(201).json({ ...order, _id: result.insertedId })
  } catch (error) { res.status(500).json({ error: 'Unable to create the order.' }) }
})

app.get('/api/orders', requireAuth, async (req, res) => {
  const filter = req.account.role === 'vendor' ? {} : { customerId: req.account._id }
  res.json(await (await database()).collection('orders').find(filter).sort({ createdAt: -1 }).toArray())
})

app.patch('/api/vendor/orders/:orderId', requireAuth, requireVendor, async (req, res) => {
  const orderId = id(req.params.orderId)
  const status = String(req.body.status || '')
  if (!orderId || !['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].includes(status)) return res.status(400).json({ error: 'Invalid order update.' })
  const order = await (await database()).collection('orders').findOneAndUpdate({ _id: orderId }, { $set: { status, updatedAt: new Date() } }, { returnDocument: 'after' })
  order ? res.json(order) : res.status(404).json({ error: 'Order not found.' })
})

app.use((error, _req, res, _next) => {
  if (error?.name?.includes('Mongo') || error?.code === 18 || /ENOTFOUND|ECONN|server selection|timed out|not authorized|permission|authentication failed/i.test(String(error?.message || ''))) {
    return sendMongoError(res, error, 'Unhandled MongoDB API error')
  }
  console.error('Unhandled API error:', error?.message || error)
  res.status(500).json({ error: 'An unexpected server error occurred.' })
})
app.use((_req, res) => res.status(404).json({ error: 'Route not found.' }))

// Vercel imports the Express app; local development starts its own HTTP listener.
if (!process.env.VERCEL) app.listen(port, () => console.log(`Desserto API listening on http://localhost:${port}`))

export default app

