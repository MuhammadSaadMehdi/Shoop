import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

export default function Checkout() {
  const { cart, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  })

  const subtotal = getCartTotal()
  const total = subtotal

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Order placed successfully! 🎉')
    clearCart()
    navigate('/')
  }

  if (cart.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Checkout</h1>
        
        <div className="checkout-layout">
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-section">
              <h3>Shipping Information</h3>
              <div className="form-row">
                <input type="text" name="firstName" placeholder="First Name" required onChange={handleChange} />
                <input type="text" name="lastName" placeholder="Last Name" required onChange={handleChange} />
              </div>
              <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} />
              <input type="text" name="address" placeholder="Street Address" required onChange={handleChange} />
              <div className="form-row">
                <input type="text" name="city" placeholder="City" required onChange={handleChange} />
                <input type="text" name="zipCode" placeholder="ZIP Code" required onChange={handleChange} />
              </div>
            </div>
            
            <div className="form-section">
              <h3>Payment Information</h3>
              <input type="text" name="cardNumber" placeholder="Card Number" required onChange={handleChange} />
              <div className="form-row">
                <input type="text" name="expiryDate" placeholder="MM/YY" required onChange={handleChange} />
                <input type="text" name="cvv" placeholder="CVV" required onChange={handleChange} />
              </div>
            </div>
            
            <button type="submit" className="place-order-btn">Place Order</button>
          </form>
          
          <div className="order-summary">
            <h3>Order Summary</h3>
            {cart.map(item => (
              <div key={item.id} className="order-item">
                <span>{item.name} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="order-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}