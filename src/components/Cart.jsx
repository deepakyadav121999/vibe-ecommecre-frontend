import { useState } from 'react'
import './Cart.css'

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const [quantity, setQuantity] = useState(item.quantity)

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return
    setQuantity(newQuantity)
    onUpdateQuantity(item._id, newQuantity)
  }

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</p>
      </div>

      <div className="cart-item-actions">
        <div className="quantity-controls">
          <button 
            onClick={() => handleQuantityChange(quantity - 1)}
            className="qty-btn"
          >
            −
          </button>
          <span className="quantity">{quantity}</span>
          <button 
            onClick={() => handleQuantityChange(quantity + 1)}
            className="qty-btn"
          >
            +
          </button>
        </div>

        <p className="cart-item-total">
          ₹{(item.price * quantity).toLocaleString('en-IN')}
        </p>

        <button 
          onClick={() => onRemove(item._id)}
          className="remove-btn"
          title="Remove item"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

function Cart({ cart, onClose, onUpdateQuantity, onRemoveItem, onCheckout }) {
  const isEmpty = !cart?.items || cart.items.length === 0

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button onClick={onClose} className="close-btn">✕</button>
        </div>

        <div className="cart-body">
          {isEmpty ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started!</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.items.map(item => (
                  <CartItem
                    key={item._id}
                    item={item}
                    onUpdateQuantity={onUpdateQuantity}
                    onRemove={onRemoveItem}
                  />
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>₹{cart.total.toLocaleString('en-IN')}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>FREE</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>₹{cart.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button 
                className="btn btn-primary checkout-btn"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cart

