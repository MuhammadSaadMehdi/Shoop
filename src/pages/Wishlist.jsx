import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useCart()

  if (wishlist.length === 0) {
    return (
      <div className="empty-wishlist">
        <div className="empty-wishlist-content">
          <div className="empty-icon">❤️</div>
          <h2>Your wishlist is empty</h2>
          <p>Save your favorite items here</p>
          <Link to="/" className="continue-shopping-btn">Continue Shopping →</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <h1>My Wishlist</h1>
        <div className="wishlist-grid">
          {wishlist.map(product => (
            <div key={product.id} className="wishlist-card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p className="wishlist-price">${product.price}</p>
              </Link>
              <div className="wishlist-buttons">
                <button onClick={() => addToCart(product)} className="add-to-cart-wishlist">Add to Cart</button>
                <button onClick={() => removeFromWishlist(product.id)} className="remove-wishlist">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}