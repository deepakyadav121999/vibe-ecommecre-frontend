import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://vibe-commerce-backend.vercel.app/api/'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Products
export const fetchProducts = async () => {
  try {
    const response = await api.get('/products')
    return response.data.data
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export const fetchProduct = async (id) => {
  try {
    const response = await api.get(`/products/${id}`)
    return response.data.data
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}

// Cart
export const fetchCart = async (userId = 'guest-user') => {
  try {
    const response = await api.get('/cart', {
      params: { userId }
    })
    return response.data.data
  } catch (error) {
    console.error('Error fetching cart:', error)
    throw error
  }
}

export const addToCart = async (productId, quantity = 1, userId = 'guest-user') => {
  try {
    const response = await api.post('/cart', {
      productId,
      quantity,
      userId
    })
    return response.data.data
  } catch (error) {
    console.error('Error adding to cart:', error)
    throw error
  }
}

export const updateCartItem = async (itemId, quantity, userId = 'guest-user') => {
  try {
    const response = await api.put(`/cart/${itemId}`, {
      quantity,
      userId
    })
    return response.data.data
  } catch (error) {
    console.error('Error updating cart:', error)
    throw error
  }
}

export const removeFromCart = async (itemId, userId = 'guest-user') => {
  try {
    const response = await api.delete(`/cart/${itemId}`, {
      params: { userId }
    })
    return response.data.data
  } catch (error) {
    console.error('Error removing from cart:', error)
    throw error
  }
}

export const clearCart = async (userId = 'guest-user') => {
  try {
    const response = await api.delete('/cart', {
      params: { userId }
    })
    return response.data.data
  } catch (error) {
    console.error('Error clearing cart:', error)
    throw error
  }
}

// Checkout
export const checkout = async (checkoutData) => {
  try {
    const response = await api.post('/checkout', checkoutData)
    return response.data.data
  } catch (error) {
    console.error('Error during checkout:', error)
    throw error
  }
}

export default api


