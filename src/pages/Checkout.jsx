import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) return
    setSubmitted(true)
    clearCart()
  }

  if (cart.length === 0 && !submitted) {
    navigate('/cart')
    return null
  }

  if (submitted) {
    return (
      <main style={{ maxWidth: 500, margin: '0 auto', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <div
          style={{
            background: 'var(--color-surface)',
            padding: '2rem',
            borderRadius: 16,
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              background: 'var(--color-primary)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '2rem',
            }}
          >
            ✓
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            Order Confirmed!
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            Thank you, {form.name}. We'll contact you at {form.phone} for delivery.
          </p>
          <button
            onClick={() => navigate('/products')}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'var(--color-primary)',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            Continue Shopping
          </button>
        </div>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 600, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        Checkout
      </h1>

      <div
        style={{
          background: 'var(--color-surface)',
          padding: '1rem',
          borderRadius: 12,
          marginBottom: '1.5rem',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem' }}>
          Order Summary
        </h2>
        <p style={{ color: 'var(--color-text-muted)' }}>
          {cart.length} {cart.length === 1 ? 'item' : 'items'} · Br{totalPrice}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          background: 'var(--color-surface)',
          padding: '1.5rem',
          borderRadius: 12,
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ marginBottom: '1rem' }}>
          <label
            htmlFor="name"
            style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid var(--color-border)',
              borderRadius: 8,
            }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label
            htmlFor="phone"
            style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="01XXXXXXXXX"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid var(--color-border)',
              borderRadius: 8,
            }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label
            htmlFor="address"
            style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}
          >
            Delivery Address *
          </label>
          <textarea
            id="address"
            name="address"
            required
            value={form.address}
            onChange={handleChange}
            placeholder="Kebele, Woreda, City"
            rows={3}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid var(--color-border)',
              borderRadius: 8,
              resize: 'vertical',
            }}
          />
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <label
            htmlFor="notes"
            style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}
          >
            Notes (optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Delivery instructions..."
            rows={2}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid var(--color-border)',
              borderRadius: 8,
              resize: 'vertical',
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            background: 'var(--color-primary)',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '1rem',
          }}
        >
          Place Order · Br{totalPrice}
        </button>
      </form>
    </main>
  )
}
