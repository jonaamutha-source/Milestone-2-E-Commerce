
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import loading from '../assets/Load.gif'

export const ProductListing = ({
  addToCart,
  wishlist,
  toggleWishlist,
  showWishlist = false
}) => {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const [maxPrice, setMaxPrice] = useState(1000)
  const [load, setLoad] = useState(true)
  const [error, setError] = useState(false)

  const params = useParams()

  useEffect(() => {
    let active = true
    setLoad(true)
    setError(false)
    setProducts([])

    const url = params.category
      ? `https://fakestoreapi.com/products/category/${encodeURIComponent(params.category)}`
      : 'https://fakestoreapi.com/products'

    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Loading failed')
        return response.json()
      })
      .then(data => {
        if (active) setProducts(data)
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoad(false)
      })

    return () => { active = false }
  }, [params.category])

  let displayedProducts = showWishlist
    ? products.filter(product =>
        wishlist.some(item => item.id === product.id)
      )
    : products

  displayedProducts = displayedProducts.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase()) &&
    product.price <= maxPrice
  )

  if (sort === 'low') {
    displayedProducts.sort((a, b) => a.price - b.price)
  } else if (sort === 'high') {
    displayedProducts.sort((a, b) => b.price - a.price)
  } else if (sort === 'name') {
    displayedProducts.sort((a, b) => a.title.localeCompare(b.title))
  }

  return (
    <>
      <h2>
        {showWishlist
          ? '♡ My Wishlist'
          : params.category
            ? `${params.category} Products`
            : 'Discover Something Lovely'}
      </h2>

      <p className="section-subtitle">
        Find your favourites at Lavender Store.
      </p>

      {!load && !error && (
        <section className="filter-section">
          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            className="filter-select"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="default">Sort Products</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

          <div className="price-filter">
            <label>Maximum Price: ₹{maxPrice}</label>
            <input
              type="range"
              min="0"
              max="1000"
              step="50"
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
            />
          </div>
        </section>
      )}

      {load && (
        <div className="middle">
          <img src={loading} alt="Loading" />
        </div>
      )}

      {error && (
        <p className="error-message">
          Unable to load products. Please try again.
        </p>
      )}

      {!load && !error && displayedProducts.length === 0 && (
        <div className="empty-message">
          <h3>No products found!</h3>
          <p>Try another search or change your filters.</p>
          <button onClick={() => {
            setSearch('')
            setMaxPrice(1000)
            setSort('default')
          }}>
            Clear Filters
          </button>
        </div>
      )}

      {!load && !error && (
        <section id="gallary">
          {displayedProducts.map(product => {
            const isFavourite = wishlist.some(
              item => item.id === product.id
            )

            return (
              <article className="product-card" key={product.id}>
                <button
                  className={`wishlist-button ${isFavourite ? 'active' : ''}`}
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                >
                  {isFavourite ? '♥' : '♡'}
                </button>

                <div className="product-image-wrap">
                  <img src={product.image} alt={product.title} />
                </div>

                <div className="product-info">
                  <p className="product-name">{product.title}</p>
                  <p className="product-price">
                    ₹{product.price.toFixed(2)}
                  </p>
                  <p className="product-rating">
                    ⭐ {product.rating?.rate}
                    <span> ({product.rating?.count} reviews)</span>
                  </p>

                  <Link
                    className="details-link"
                    to={`/product/${product.id}`}
                  >
                    View Details →
                  </Link>

                  <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                  >
                    + Add to Cart
                  </button>
                </div>
              </article>
            )
          })}
        </section>
      )}
    </>
  )
}
