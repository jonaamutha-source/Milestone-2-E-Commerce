
import { Link } from 'react-router-dom'

export const Cart = ({ cartItems, setCartItems }) => {
  const removeItem = id => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const changeQuantity = (id, amount) => {
    setCartItems(cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    ))
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <>
      <h2 className="cart-heading">Your Shopping Bag 🛍️</h2>
      <p className="cart-note">
        Your lovely finds are waiting for you.
      </p>

      {cartItems.length === 0 ? (
        <div className="empty-message">
          <h3>🛒 Your cart is empty!</h3>
          <p>Find something you love and add it here.</p>
          <Link className="details-link" to="/">
            Start Shopping →
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>₹{item.price.toFixed(2)}</td>
                    <td>
                      <div className="quantity-control">
                        <button
                          onClick={() => changeQuantity(item.id, -1)}
                          disabled={item.quantity === 1}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => changeQuantity(item.id, 1)}>
                          +
                        </button>
                      </div>
                    </td>

                    <td>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </td>

                    <td>
                      <button
                        className="remove-button"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-summary">
            <span>Total Amount</span>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

          <p className="cart-note">
            Thank you for shopping with Lavender Store 💜
          </p>
        </>
      )}
    </>
  )
}
