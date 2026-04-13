import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

const products = {
  1: { id: 1, name: "Wireless Headphone", price: 520, oldPrice: 650, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", rating: 4.5, description: "Premium wireless headphones with active noise cancellation, 30hr battery life, and crystal clear sound quality. Perfect for music lovers and professionals." },
  2: { id: 2, name: "Smart Watch", price: 55, oldPrice: 89, category: "electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", rating: 4.7, description: "Fitness tracker with heart rate monitor, GPS, and 7-day battery life. Track your workouts and stay connected." },
}

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  
  const product = products[id]

  if (!product) {
    return <div className="not-found">Product not found</div>
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-detail-grid">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <div className="product-detail-rating">⭐ {product.rating} / 5</div>
            <div className="product-detail-price">
              ${product.price}
              {product.oldPrice && <span className="old-price">${product.oldPrice}</span>}
            </div>
            <p className="product-detail-description">{product.description}</p>
            
            <div className="product-detail-quantity">
              <label>Quantity:</label>
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
            
            <button onClick={handleAddToCart} className="add-to-cart-detail">
              🛒 Add to Cart - ${(product.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}