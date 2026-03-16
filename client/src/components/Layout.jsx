import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

export default function Layout({ children }) {
  const { cartCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            Atelier
          </Link>
          <nav className="nav">
            <Link to="/shop">Shop</Link>
            <Link to="/shop/women">Women</Link>
            <Link to="/shop/men">Men</Link>
            {isAuthenticated ? (
              <>
                <span className="nav-user">Hi, {user.name}</span>
                <button className="nav-link-button" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup">Sign Up</Link>
              </>
            )}
            <Link to="/cart" className="cart-link">
              Cart
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>
          </nav>
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>© 2025 Atelier. Curated fashion for the discerning.</p>
      </footer>
    </div>
  );
}
