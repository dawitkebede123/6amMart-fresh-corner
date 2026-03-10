import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart()

  if (cart.length === 0) {
    return (
      <main style={{ maxWidth: 600, margin: '0 auto', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Your cart is empty.
        </p>
        <Link
          to="/products"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: 'var(--color-primary)',
            color: 'white',
            borderRadius: 8,
            fontWeight: 600,
          }}
        >
          Start Shopping
        </Link>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        Shopping Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              gap: '1rem',
              background: 'var(--color-surface)',
              padding: '1rem',
              borderRadius: 12,
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: 80,
                height: 80,
                objectFit: 'cover',
                borderRadius: 8,
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.name}</h3>
              <p style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                Br{item.price}/{item.unit}
              </p>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                style={{
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: 6,
                  background: 'white',
                }}
              >
                <Minus size={16} />
              </button>
              <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 600 }}>
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                style={{
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: 6,
                  background: 'white',
                }}
              >
                <Plus size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontWeight: 700, minWidth: 60, textAlign: 'right' }}>
                Br{item.price * item.quantity}
              </span>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  padding: 8,
                  border: 'none',
                  background: 'none',
                  color: 'var(--color-text-muted)',
                }}
                title="Remove"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'var(--color-surface)',
          borderRadius: 12,
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <span style={{ fontWeight: 600 }}>Subtotal</span>
          <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>Br{totalPrice}</span>
        </div>
        <Link
          to="/checkout"
          style={{
            display: 'block',
            textAlign: 'center',
            padding: '0.75rem',
            background: 'var(--color-primary)',
            color: 'white',
            borderRadius: 8,
            fontWeight: 600,
          }}
        >
          Proceed to Checkout
        </Link>
      </div>
    </main>
  )
}
