import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const API = '/api';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${API}/products`)
      .then(res => (res.ok ? res.json() : []))
      .then(data => setProducts(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  const featured = useMemo(() => {
    const women = products.filter(p => p.category === 'women').slice(0, 2);
    const men = products.filter(p => p.category === 'men').slice(0, 2);
    return [...women, ...men].slice(0, 4);
  }, [products]);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Curated Fashion for the Discerning</h1>
          <p>Timeless pieces for men and women. Quality craftsmanship meets modern elegance.</p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">
              Explore the Collection
            </Link>
            <Link to="/shop/women" className="btn btn-ghost">
              Women’s Edit
            </Link>
          </div>
          <div className="hero-sub">
            <span>Free delivery over $150</span>
            <span className="dot" />
            <span>New arrivals weekly</span>
            <span className="dot" />
            <span>Premium materials</span>
          </div>
        </div>
      </section>

      <section className="categories">
        <Link to="/shop/women" className="category-card women">
          <div className="category-overlay" />
          <span className="category-label">Women</span>
          <span className="category-cta">Shop Now →</span>
        </Link>
        <Link to="/shop/men" className="category-card men">
          <div className="category-overlay" />
          <span className="category-label">Men</span>
          <span className="category-cta">Shop Now →</span>
        </Link>
      </section>

      <section className="home-section">
        <div className="section-head">
          <h2>Featured Picks</h2>
          <p>Hand-selected pieces we think you’ll love right now.</p>
          <Link to="/shop" className="section-link">
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="home-loading">Loading suggestions…</div>
        ) : (
          <div className="featured-grid">
            {featured.map(p => (
              <article key={p.id} className="featured-card">
                <Link to={`/product/${p.id}`} className="featured-image">
                  <img src={p.image} alt={p.name} />
                </Link>
                <div className="featured-meta">
                  <div className="featured-top">
                    <span className="featured-category">
                      {p.category === 'women' ? 'Women' : 'Men'}
                    </span>
                    <span className="featured-price">${p.price}</span>
                  </div>
                  <h3 className="featured-name">
                    <Link to={`/product/${p.id}`}>{p.name}</Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="home-section split">
        <div className="editorial-card">
          <div className="editorial-badge">Atelier Suggests</div>
          <h2>Build a capsule wardrobe</h2>
          <p>
            Start with three essentials: a sharp shirt, a refined coat, and a
            versatile trouser. Then add one statement piece.
          </p>
          <div className="editorial-actions">
            <Link to="/shop/men" className="btn btn-secondary">
              Men’s Capsule
            </Link>
            <Link to="/shop/women" className="btn btn-secondary">
              Women’s Capsule
            </Link>
          </div>
        </div>

        <div className="newsletter-card">
          <h2>Private previews</h2>
          <p>Get early access to new drops and styling notes.</p>
          <form
            className="newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              required
            />
            <button className="btn btn-primary" type="submit">
              Subscribe
            </button>
          </form>
          <div className="newsletter-fine">
            No spam—only curated updates.
          </div>
        </div>
      </section>
    </div>
  );
}
