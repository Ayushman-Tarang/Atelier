import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const API = '/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`${API}/products/${id}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => setProduct(data));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
    navigate('/cart');
  };

  if (!product) {
    return <div className="product-detail loading">Loading...</div>;
  }

  return (
    <div className="product-detail">
      <div className="product-detail-grid">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <span className="product-detail-category">
            {product.category === 'women' ? 'Women' : 'Men'}
          </span>
          <h1>{product.name}</h1>
          <p className="product-detail-price">${product.price}</p>
          <p className="product-detail-desc">{product.description}</p>
          <div className="product-detail-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
            <button className="btn btn-primary btn-full" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
          <Link to="/shop" className="back-link">← Back to Shop</Link>
        </div>
      </div>
    </div>
  );
}
