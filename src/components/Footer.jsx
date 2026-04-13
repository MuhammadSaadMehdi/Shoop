import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>✨ ShopHub</h3>
          <p>Premium e-commerce platform for fashion, beauty & electronics. Best quality products at best prices.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/login">Account</Link>
        </div>
        
        <div className="footer-section">
          <h4>Categories</h4>
          <Link to="/?category=beauty">💄 Beauty</Link>
          <Link to="/?category=electronics">📱 Electronics</Link>
          <Link to="/?category=fashion">👗 Fashion</Link>
        </div>
        
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📧 support@shophub.com</p>
          <p>📞 +1 234 567 890</p>
          <p>📍 New York, USA</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 ShopHub. All rights reserved. | Made with ❤️ for developers</p>
      </div>
    </footer>
  )
}