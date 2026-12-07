import { useEffect, useState } from 'react'
import CustomerApp from './CustomerApp'
import VendorApp from './vendor/VendorApp'
import { authenticate, getCurrentAccount } from './api'

function VendorAccess({ onEnter, onStorefront }) {
  const [mode, setMode] = useState('signin')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const submit = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const password = form.get('password')
    if (mode === 'signup' && password !== form.get('confirmPassword')) return setError('Passwords do not match.')
    try {
      const result = await authenticate('vendor', mode === 'signin' ? 'login' : 'register', { fullName: form.get('fullName'), email: form.get('email'), password })
      localStorage.setItem('desserto-vendor-token', result.token)
      setMessage(mode === 'signup' ? 'Vendor account created. Welcome to DESERTO!' : 'Welcome back!')
      setError('')
      window.setTimeout(onEnter, 450)
    } catch (requestError) { setError(requestError.message) }
  }
  return <div className="vendor-access"><form className="vendor-access-card" onSubmit={submit}>
    <div className="vendor-access-mark">🧁</div><h1>DESERTO Vendor</h1>
    <p>{mode === 'signin' ? 'Sign in to manage your store.' : 'Create your vendor access.'}</p>
    {mode === 'signup' && <input required name="fullName" placeholder="Full name" />}
    <input required name="email" type="email" placeholder="Email address" /><input required name="password" type="password" minLength={8} placeholder="Password (at least 8 characters)" />
    {mode === 'signup' && <input required name="confirmPassword" type="password" placeholder="Confirm password" />}
    {message && <div className="vendor-access-message">{message}</div>}
    {error && <div className="vendor-access-error">{error}</div>}
    <button type="submit">{mode === 'signin' ? 'Sign In' : 'Sign Up'}</button>
    <p className="vendor-switch">{mode === 'signin' ? 'New vendor?' : 'Already a vendor?'} <button type="button" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setMessage('') }}>{mode === 'signin' ? 'Sign up' : 'Sign in'}</button></p>
    <button type="button" className="vendor-store-link" onClick={onStorefront}>Return to storefront</button>
  </form></div>
}

function NavigationControls({ onHome }) {
  return <div className="navigation-controls" aria-label="Application navigation">
    <button title="Back" aria-label="Back" onClick={() => window.history.back()}>‹</button>
    <button title="Home" aria-label="Home" onClick={onHome}>⌂</button>
    <button title="Forward" aria-label="Forward" onClick={() => window.history.forward()}>›</button>
  </div>
}

export default function App() {
  const [view, setView] = useState(() => window.location.pathname === '/vendor' ? 'vendor' : 'storefront')
  const [vendorAccess, setVendorAccess] = useState(false)
  useEffect(() => {
    const token = localStorage.getItem('desserto-vendor-token')
    if (window.location.pathname === '/vendor' && token) {
      getCurrentAccount(token).then(({ account }) => {
        if (account.role === 'vendor') setVendorAccess(true)
        else localStorage.removeItem('desserto-vendor-token')
      }).catch(() => localStorage.removeItem('desserto-vendor-token'))
    }
    const handlePopState = () => setView(window.location.pathname === '/vendor' ? 'vendor' : 'storefront')
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])
  const navigate = (nextView) => {
    window.history.pushState({}, '', nextView === 'vendor' ? '/vendor' : '/')
    setView(nextView)
    if (nextView === 'vendor') {
      const token = localStorage.getItem('desserto-vendor-token')
      if (token) getCurrentAccount(token).then(({ account }) => {
        if (account.role === 'vendor') setVendorAccess(true)
        else setVendorAccess(false)
      }).catch(() => { localStorage.removeItem('desserto-vendor-token'); setVendorAccess(false) })
      else setVendorAccess(false)
    } else setVendorAccess(false)
    window.scrollTo(0, 0)
  }
  return <>{view === 'vendor' ? vendorAccess ? <VendorApp onStorefront={() => navigate('storefront')} /> : <VendorAccess onEnter={() => setVendorAccess(true)} onStorefront={() => navigate('storefront')} /> : <CustomerApp onVendorPortal={() => navigate('vendor')} />}<NavigationControls onHome={() => navigate('storefront')} /></>
}
