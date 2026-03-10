import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import products from '../data/products.json'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem', textAlign: 'center' }}>
        <p style={{ marginBottom: '1rem' }}>Product not found.</p>
        <button
          onClick={() => navigate('/products')}
          style={{
            padding: '0.5rem 1rem',
            background: 'var(--color-primary)',
            color: 'white',
            border: 'none',
            borderRadius: 8,
          }}
        >
          Back to Products
        </button>
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1.5rem',
          background: 'none',
          border: 'none',
          color: 'var(--color-text-muted)',
          fontWeight: 500,
        }}
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div
        className="product-detail-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2rem',
          background: 'var(--color-surface)',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div style={{ aspectRatio: '1', background: 'var(--color-bg)' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {product.name}
          </h1>
          <p
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--color-primary)',
              marginBottom: '1rem',
            }}
          >
            Br{product.price}
            <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--color-text-muted)' }}>
              /{product.unit}
            </span>
          </p>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            {product.description}
          </p>
          <button
            onClick={() => {
              addToCart(product)
              navigate('/cart')
            }}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'var(--color-primary)',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>

    </main>
  )
}
