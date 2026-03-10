import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import products from '../data/products.json'
import categories from '../data/categories.json'

export default function Products() {
  const [searchParams] = useSearchParams()
  const categoryFilter = searchParams.get('category')

  const filteredProducts = categoryFilter
    ? products.filter((p) => p.category === categoryFilter)
    : products

  const currentCategory = categories.find((c) => c.id === categoryFilter)

  return (
    <main style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        {currentCategory ? `${currentCategory.icon} ${currentCategory.name}` : 'All Products'}
      </h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '3rem' }}>
          No products in this category yet.
        </p>
      )}
    </main>
  )
}
