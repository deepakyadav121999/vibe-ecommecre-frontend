import { useState } from 'react'
import './ProductGrid.css'

function ProductCard({ product, onAddToCart }) {
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = async () => {
    setIsAdding(true)
    try {
      await onAddToCart(product._id, 1)
    } finally {
      setTimeout(() => setIsAdding(false), 1000)
    }
  }

  return (
    <div className="product-card fade-in">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <span className="product-category">{product.category}</span>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-footer">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          <button 
            className="btn btn-primary"
            onClick={handleAddToCart}
            disabled={isAdding || product.stock === 0}
          >
            {isAdding ? '✓ Added' : product.stock === 0 ? 'Out of Stock' : '+ Add to Cart'}
          </button>
        </div>
        
        {product.stock < 10 && product.stock > 0 && (
          <p className="stock-warning">Only {product.stock} left!</p>
        )}
      </div>
    </div>
  )
}

function ProductGrid({ products, onAddToCart }) {
  const [filter, setFilter] = useState('all')
  
  const categories = ['all', ...new Set(products.map(p => p.category))]
  
  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter)

  return (
    <div className="product-section">
      <div className="section-header">
        <h2>Our Products</h2>
        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product._id} 
            product={product} 
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="empty-state">
          <p>No products found in this category.</p>
        </div>
      )}
    </div>
  )
}

export default ProductGrid

