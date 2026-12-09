
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import loading from '../assets/Load.gif'

export const ProductDetails = ({ addToCart, cartItems }) => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [load, setLoad] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(response => {
        if (!response.ok) throw new Error('Product not found')
        return response.json()
      })
      .then(data => setProduct(data))
      .catch(() => setError(true))
      .finally(() => setLoad(false))
  }, [id])

  const alreadyAdded = cartItems.some(
    item => item.id === Number(id)
  )

  if (load) {
    return (
      <div className="middle">
        <img src={loading} alt="Loading" />
      </div>
    )
  }

  if (error || !product) {
    return <h2 className="error-message">Product not found!</h2>
  }

  return (
    <section className="pdetails">
      <div className="details-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="details-content">
        <p className="detail-category">{product.category}</p>
        <h2 className="title">{product.title}</h2>

        <p className="detail-rating">
          ⭐ {product.rating?.rate} / 5
          ({product.rating?.count} reviews)
        </p>

        <h3 className="detail-price">₹{product.price.toFixed(2)}</h3>

        <p className="description">{product.description}</p>

        <button
          className="primary-button"
          onClick={() => addToCart(product)}
        >
          {alreadyAdded ? 'Add Another' : 'Add to Cart'}
        </button>

        <Link className="details-link" to="/">
          ← Continue Shopping
        </Link>
      </div>
    </section>
  )
}
