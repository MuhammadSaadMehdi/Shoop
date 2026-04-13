import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faUser, faCartShopping, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

export default function Navbar() {
  const { getCartCount } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const cartCount = getCartCount()

  const wishlistCount = 0 // replace with your wishlist state if available

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-content">

        {/* LOGO */}
        <Link to="/" className="logo">
          ✨ ShopHub
        </Link>

        {/* SEARCH */}
        <form onSubmit={handleSearch} className="search-bar">
          <div className="search-box">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>

        {/* NAV LINKS */}
        <div className="nav-links">

          {/* WISHLIST */}
          <Link to="/wishlist" className="nav-link heart-link position-relative">
            <FontAwesomeIcon icon={faHeart} className="heart-icon" />
            <span className="link-text">Wishlist</span>

            {wishlistCount > 0 && (
              <span className="badge">{wishlistCount}</span>
            )}
          </Link>

          {/* ACCOUNT */}
          <Link to="/login" className="nav-link">
            <FontAwesomeIcon icon={faUser} />
            <span className="link-text">Account</span>
          </Link>

          {/* CART */}
          <Link to="/cart" className="nav-link cart-btn position-relative">
            <FontAwesomeIcon icon={faCartShopping} />
            <span className="link-text">Cart</span>

            {cartCount > 0 && (
              <span className="badge">{cartCount}</span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  )
}