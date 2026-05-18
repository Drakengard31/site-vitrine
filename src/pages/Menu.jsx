import { useState } from 'react'
import { products, categories } from '../data/products'
import './Menu.css'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('tous')

  const filtered = activeCategory === 'tous'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="menu-page">
      <div className="menu-inner">
        <h1>Nos produits</h1>
        <p className="menu-subtitle">Fabriqués chaque matin, disponibles dès 7h</p>

        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat.value}
              className={`cat-btn ${activeCategory === cat.value ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filtered.map(product => (
            <div key={product.id} className="product-card">
              <span className="product-emoji">{product.emoji}</span>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
