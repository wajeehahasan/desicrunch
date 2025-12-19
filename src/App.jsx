import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'
import About from './components/About'
import Contact from './components/Contact'
import CartModal from './components/CartModal'
import Notification from './components/Notification'
import { useCart } from './hooks/useCart'

function App() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartCount, getCartTotal } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [notification, setNotification] = useState(null)

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 2000)
  }

  const handleAddToCart = (product) => {
    addToCart(product)
    showNotification(`${product.name} added to cart!`)
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }
    
    const total = getCartTotal()
    const orderSummary = cart.map(item => 
      `${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n')
    
    alert(`Order Summary:\n\n${orderSummary}\n\nTotal: $${total.toFixed(2)}\n\nThank you for your order! We'll contact you soon.`)
    
    clearCart()
    setIsCartOpen(false)
  }

  const handleClearCart = () => {
    if (cart.length === 0) {
      alert('Your cart is already empty!')
      return
    }
    if (confirm('Are you sure you want to clear your cart?')) {
      clearCart()
    }
  }

  return (
    <>
      <Header cartCount={getCartCount()} onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <Products onAddToCart={handleAddToCart} />
        <About />
        <Contact />
      </main>
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
        total={getCartTotal()}
      />
      {notification && <Notification message={notification} />}
      <footer>
        <div className="container">
          <p>&copy; 2024 Desi Crunch. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default App

