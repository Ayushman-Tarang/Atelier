import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

  if (!cart.length) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <p>Start building your wardrobe with our curated pieces.</p>
        <Link to="/shop" className="btn btn-primary">
          Explore the Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <h1>Your Cart</h1>
      <div className="cart-content">
        <ul className="cart-items">
          {cart.map(item => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <div className="cart-item-category">
                  {item.category === 'women' ? 'Women' : 'Men'}
                </div>
                <div className="cart-item-qty">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="cart-item-right">
                <div className="cart-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h3>Summary</h3>
          <div className="cart-total">
            Total: <strong>${cartTotal.toFixed(2)}</strong>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-full">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}

