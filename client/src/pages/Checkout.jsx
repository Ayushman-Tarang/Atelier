import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

export default function Checkout() {
  const { cart, cartTotal } = useCart();
  const [placed, setPlaced] = useState(false);

  const handlePlaceOrder = () => {
    setPlaced(true);
  };

  if (cart.length === 0 && !placed) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add items to your cart before checkout.</p>
        <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="checkout-success">
        <h2>Order Placed</h2>
        <p>Thank you for your order. We'll notify you when it ships.</p>
        <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>
      <div className="checkout-content">
        <section className="checkout-items">
          <h3>Order Summary</h3>
          <ul>
            {cart.map(item => (
              <li key={item.id} className="checkout-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <span>Qty: {item.quantity} × ${item.price}</span>
                </div>
                <span className="checkout-item-total">${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
        </section>
        <aside className="checkout-summary">
          <h3>Total</h3>
          <p className="checkout-total">${cartTotal.toFixed(2)}</p>
          <button className="btn btn-primary btn-full" onClick={handlePlaceOrder}>
            Place Order
          </button>
          <Link to="/cart" className="back-to-cart">← Back to Cart</Link>
        </aside>
      </div>
    </div>
  );
}
