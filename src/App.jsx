import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import Cart from './components/Cart'
import CheckoutModal from './components/CheckoutModal'
import ReceiptModal from './components/ReceiptModal'
import { fetchProducts, fetchCart, addToCart, updateCartItem, removeFromCart, checkout } from './services/api'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [showReceipt, setShowReceipt] = useState(false)

  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    try {
      setLoading(true)
      const [productsData, cartData] = await Promise.all([
        fetchProducts(),
        fetchCart()
      ])
      setProducts(productsData)
      setCart(cartData)
      setError(null)
    } catch (err) {
      setError('Failed to load data. Please make sure the backend is running.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async (productId, quantity = 1) => {
    try {
      const updatedCart = await addToCart(productId, quantity)
      setCart(updatedCart)
      
      // Show notification
      const product = products.find(p => p._id === productId)
      showNotification(`${product.name} added to cart!`)
    } catch (err) {
      setError('Failed to add item to cart')
      console.error(err)
    }
  }

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      const updatedCart = await updateCartItem(itemId, quantity)
      setCart(updatedCart)
    } catch (err) {
      setError('Failed to update cart')
      console.error(err)
    }
  }

  const handleRemoveFromCart = async (itemId) => {
    try {
      const updatedCart = await removeFromCart(itemId)
      setCart(updatedCart)
      showNotification('Item removed from cart')
    } catch (err) {
      setError('Failed to remove item')
      console.error(err)
    }
  }

  const handleCheckout = async (customerData) => {
    try {
      const receiptData = await checkout({
        ...customerData,
        cartItems: cart.items
      })
      
      setReceipt(receiptData)
      setShowCheckout(false)
      setShowCart(false)
      setShowReceipt(true)
      
      // Refresh cart
      const updatedCart = await fetchCart()
      setCart(updatedCart)
    } catch (err) {
      setError('Checkout failed. Please try again.')
      console.error(err)
      throw err
    }
  }

  const showNotification = (message) => {
    // Simple notification (could be enhanced with a toast library)
    const notification = document.createElement('div')
    notification.className = 'notification'
    notification.textContent = message
    document.body.appendChild(notification)
    
    setTimeout(() => {
      notification.remove()
    }, 3000)
  }

  const cartItemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading Vibe Commerce...</p>
      </div>
    )
  }

  return (
    <div className="app">
      <Header 
        cartItemCount={cartItemCount}
        onCartClick={() => setShowCart(true)}
      />
      
      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      <main className="main-content">
        <div className="container">
          <section className="hero">
            <h1>Welcome to Vibe Commerce</h1>
            <p>Discover amazing products at unbeatable prices</p>
          </section>

          <ProductGrid 
            products={products}
            onAddToCart={handleAddToCart}
          />
        </div>
      </main>

      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onCheckout={() => {
            setShowCart(false)
            setShowCheckout(true)
          }}
        />
      )}

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
        />
      )}

      {showReceipt && receipt && (
        <ReceiptModal
          receipt={receipt}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  )
}

export default App


