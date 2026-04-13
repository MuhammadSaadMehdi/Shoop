import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

const allProducts = [
  { id: 1, name: "Wireless Headphone", price: 520, oldPrice: 650, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", rating: 4.5, description: "Premium wireless headphones with noise cancellation" },
  { id: 2, name: "Smart Watch", price: 55, oldPrice: 89, category: "electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300", rating: 4.7, description: "Fitness tracker with heart rate monitor" },
  { id: 3, name: "Woman Sweater", price: 70, oldPrice: 99, category: "fashion", image: "https://images.unsplash.com/photo-1434389674359-2a712e790fa5?w=300", rating: 4.2, description: "Cozy winter sweater for women" },
  { id: 4, name: "Gaming Mouse", price: 32, category: "electronics", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300", rating: 4.1, description: "RGB gaming mouse with 6 buttons" },
  { id: 5, name: "Black Bag", price: 129, oldPrice: 199, category: "fashion", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300", rating: 4.4, description: "Stylish leather handbag" },
  { id: 6, name: "Hoodie", price: 19, oldPrice: 29, category: "fashion", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300", rating: 4.0, description: "Comfortable cotton hoodie" },
  { id: 7, name: "Lipstick Set", price: 45, oldPrice: 65, category: "beauty", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300", rating: 4.8, description: "Set of 5 premium lipsticks" },
  { id: 8, name: "Foundation Cream", price: 35, oldPrice: 50, category: "beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", rating: 4.6, description: "Matte finish foundation" },
  { id: 9, name: "Perfume Bottle", price: 89, oldPrice: 120, category: "beauty", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=300", rating: 4.9, description: "Long lasting premium perfume" },
]

export default function Home() {
  const { addToCart } = useCart()
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedPrice, setSelectedPrice] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    if (category) setActiveCategory(category)
    if (search) setSearchQuery(search)
  }, [searchParams])

  const categories = [
    { id: 'all', name: 'All Products', icon: '🛍️' },
    { id: 'beauty', name: 'Beauty', icon: '💄' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'fashion', name: 'Fashion', icon: '👗' }
  ]

  const priceRanges = [
    { label: '$0 - $50', min: 0, max: 50 },
    { label: '$50 - $75', min: 50, max: 75 },
    { label: '$75 - $150', min: 75, max: 150 },
    { label: 'Over $150', min: 150, max: Infinity }
  ]

  const filteredProducts = allProducts.filter(product => {
    if (activeCategory !== 'all' && product.category !== activeCategory) return false
    if (selectedPrice) {
      const range = priceRanges.find(r => r.label === selectedPrice)
      if (range && (product.price < range.min || product.price > range.max)) return false
    }
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const clearFilters = () => {
    setActiveCategory('all')
    setSelectedPrice('')
    setSearchQuery('')
  }

  return (
    <>
      {/* Beauty Banner */}
      <div className="beauty-banner">
        <div className="beauty-banner-overlay">
          <div className="beauty-banner-content">
            <span className="beauty-badge">✨ Premium Collection ✨</span>
            <h1 className="beauty-title">Beauty & Cosmetics</h1>
            <p className="beauty-subtitle">Discover the latest trends in makeup, skincare & fragrances</p>
            <div className="beauty-features">
              <span>💄 100% Authentic</span>
              <span>✨ Free Shipping</span>
              <span>🎁 Gift Wrapping</span>
            </div>
            <button className="beauty-cta" onClick={() => setActiveCategory('beauty')}>Shop Now →</button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        <div className="category-tabs-container">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="category-icon">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-layout">
        {/* Filters Sidebar */}
        <div className="filters-sidebar">
          <div className="filters-header">
            <h3>Filters</h3>
            <button className="clear-filters" onClick={clearFilters}>Clear all</button>
          </div>
          
          <div className="filter-group">
            <div className="filter-title">💰 Price Range</div>
            <div className="filter-options">
              {priceRanges.map(range => (
                <label key={range.label} className="filter-option">
                  <input
                    type="radio"
                    name="price"
                    checked={selectedPrice === range.label}
                    onChange={() => setSelectedPrice(range.label)}
                  />
                  {range.label}
                </label>
              ))}
            </div>
          </div>
          
          <button className="apply-filters-btn">
            {filteredProducts.length} Products Found
          </button>
        </div>

        {/* Products Grid */}
        <div className="products-section">
          <div className="products-header">
            <h2>✨ Featured Products</h2>
            <span className="items-count">{filteredProducts.length} items found</span>
          </div>
          
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <Link to={`/product/${product.id}`}>
                  <div className="product-image-container">
                    <img src={product.image} alt={product.name} className="product-image" />
                    {product.oldPrice && (
                      <span className="sale-badge">-{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%</span>
                    )}
                    <div className="product-rating">
                      <span>⭐</span> {product.rating}
                    </div>
                  </div>
                  <div className="product-info">
                    <div className="product-title">{product.name}</div>
                    <div className="product-category">{product.category}</div>
                    <div className="product-price">
                      ${product.price}
                      {product.oldPrice && <span className="product-old-price">${product.oldPrice}</span>}
                    </div>
                  </div>
                </Link>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  🛒 Add to Cart
                </button>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <p>No products found. Try changing your filters!</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}