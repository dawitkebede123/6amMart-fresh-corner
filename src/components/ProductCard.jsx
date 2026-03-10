import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article
      style={{
        background: 'var(--color-surface)',
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
        transition: 'box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-md)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
      }}
    >
      <Link to={`/products/${product.id}`}>
        <div
          style={{
            aspectRatio: '1',
            overflow: 'hidden',
            background: 'var(--color-bg)',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
        <div style={{ padding: '1rem' }}>
          <h3
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '0.25rem',
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--color-primary)',
            }}
          >
            Br{product.price}
            <span style={{ fontSize: '0.875rem', fontWeight: 400, color: 'var(--color-text-muted)' }}>
              /{product.unit}
            </span>
          </p>
        </div>
      </Link>
      <div style={{ padding: '0 1rem 1rem' }}>
        <button
          onClick={(e) => {
            e.preventDefault()
            addToCart(product)
          }}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: 'var(--color-primary)',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '0.875rem',
          }}
        >
          <Plus size={18} />
          Add to Cart
        </button>
      </div>
    </article>
  )
}
