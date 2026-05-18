import { useState } from 'react'
import { products, categories } from '../data/products'
import './Products.css'

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('Tous')

  const filtered = activeCategory === 'Tous'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="products">
      <h2 className="section-title">Nos spécialités</h2>
      <p className="section-sub">Fabriqués chaque matin, disponibles dès 7h</p>

      <div className="category-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filtered.map(product => (
          <div key={product.id} className="product-card">
            <span className="product-emoji">{product.emoji}</span>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">{product.price}</p>
            <span className="product-category">{product.category}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
