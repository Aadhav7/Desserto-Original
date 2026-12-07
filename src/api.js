// Local development uses the separate Express dev server.
// On Vercel, the frontend and Express API are deployed together, so /api
// automatically targets the same domain (no production VITE_API_URL needed).
const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()
const localApiUrl = import.meta.env.DEV ? 'http://localhost:5000/api' : '/api'
const API_URL = (configuredApiUrl || localApiUrl).replace(/\/+$/, '')

async function request(path, { token, method = 'GET', body } = {}) {
  if (!API_URL) {
    throw new Error('The backend URL is not configured. Set VITE_API_URL in the frontend Vercel project and redeploy.')
  }

  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    })
  } catch {
    throw new Error('Could not reach the backend. Check VITE_API_URL and the backend deployment.')
  }

  const data = response.status === 204 ? null : await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data?.error || `Request failed (${response.status}).`)
  return data
}

export function authenticate(role, mode, payload) {
  return request(`/auth/${role}/${mode}`, { method: 'POST', body: payload })
}

export function getVendorProducts(token) {
  return request('/vendor/products', { token })
}

export function createVendorProduct(token, product) {
  return request('/vendor/products', { token, method: 'POST', body: product })
}

export function updateVendorProduct(token, id, product) {
  return request(`/vendor/products/${encodeURIComponent(id)}`, { token, method: 'PATCH', body: product })
}

export function deleteVendorProduct(token, id) {
  return request(`/vendor/products/${encodeURIComponent(id)}`, { token, method: 'DELETE' })
}

export function getOrders(token) {
  return request('/orders', { token })
}

export function updateOrderStatus(token, id, status) {
  return request(`/vendor/orders/${encodeURIComponent(id)}`, { token, method: 'PATCH', body: { status } })
}

export function getCurrentAccount(token) {
  return request('/auth/me', { token })
}

export function getVendorCustomers(token) {
  return request('/vendor/customers', { token })
}

export function createOrder(token, order) {
  return request('/orders', { token, method: 'POST', body: order })
}

export function getProducts(params = {}) {
  const query = new URLSearchParams(params).toString()
  return request(`/products${query ? `?${query}` : ''}`)
}
