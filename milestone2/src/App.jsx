
import { useEffect, useState } from 'react'
import './App.css'
import './features.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ProductListing } from './components/productListing'
import { ProductDetails } from './components/productDetails'
import { Cart } from './components/cart'

function App() {
  const [categories, setCategories] = useState([])
  const [cartItems, setCartItems] = useState([])
  const [wishlist, setWishlist] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then(response => response.json())
      .then(data => setCategories(data))
      .catch(error => console.log(error))
  }, [])

  const addToCart = product => {
    const existing = cartItems.find(item => item.id === product.id)

    if (existing) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const toggleWishlist = product => {
    if (wishlist.some(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id))
    } else {
      setWishlist([...wishlist, product])
    }
  }

  const listingProps = {
    addToCart,
    wishlist,
    toggleWishlist
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="site-header">
          <Link to="/" className="brand">
            <span className="brand-icon">L</span>
            <span>Lavender <strong>Store</strong></span>
          </Link>

          <p className="tagline">A little joy in every purchase</p>

          <div className="header-actions">
            <Link to="/wishlist" className="header-button">
              ♡ Wishlist ({wishlist.length})
            </Link>

            <Link to="/cart" className="cart-link">
              🛍️ My Cart
              <span className="cart-count">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </Link>
          </div>
        </header>

        <nav className="category-nav">
          <Link to="/">Home</Link>
          {categories.map(category => (
            <Link
              key={category}
              to={`/categories/${encodeURIComponent(category)}`}
            >
              {category}
            </Link>
          ))}
        </nav>

        <main id="main">
          <Routes>
            <Route path="/" element={<ProductListing {...listingProps} />} />

            <Route
              path="/categories/:category"
              element={<ProductListing {...listingProps} />}
            />

            <Route
              path="/wishlist"
              element={
                <ProductListing
                  {...listingProps}
                  showWishlist={true}
                />
              }
            />

            <Route
              path="/product/:id"
              element={
                <ProductDetails
                  addToCart={addToCart}
                  cartItems={cartItems}
                />
              }
            />

            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cartItems}
                  setCartItems={setCartItems}
                />
              }
            />
          </Routes>
        </main>

        <footer className="site-footer">
          <h3>Lavender Store 💜</h3>
          <p>Simple shopping, happy living.</p>
          <small>© 2026 Lavender Store. Student Project.</small>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
