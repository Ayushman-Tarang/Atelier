import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Shop.css';

const API = '/api';

export default function Shop() {
  const { category } = useParams();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const url = category ? `${API}/products?category=${category}` : `${API}/products`;

    fetch(url)
      .then(res => (res.ok ? res.json() : []))
      .then(data => setProducts(data || []))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="shop">
      <header className="shop-header">
        <h1>{category === 'women' ? 'Women' : category === 'men' ? 'Men' : 'The Collection'}</h1>
        <p>
          {category
            ? 'Finely curated pieces selected for you.'
            : 'Discover our curated selection of timeless menswear and womenswear.'}
        </p>
      </header>

      {loading ? (
        <div className="shop-loading">Loading products…</div>
      ) : products.length === 0 ? (
        <div className="shop-loading">No products found.</div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <article key={product.id} className="product-card">
              <Link to={`/product/${product.id}`} className="product-image-link">
                <img src={product.image} alt={product.name} />
              </Link>
              <div className="product-info">
                <span className="product-category">
                  {product.category === 'women' ? 'Women' : 'Men'}
                </span>
                <h2 className="product-name">
                  <Link to={`/product/${product.id}`}>{product.name}</Link>
                </h2>
                <p className="product-price">${product.price}</p>
                <button
                  className="btn btn-secondary btn-full"
                  onClick={() => addToCart(product, 1)}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

