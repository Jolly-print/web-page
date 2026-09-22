import { Link } from 'react-router-dom';
import { ShoppingCart, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();
  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => window.scrollTo(0, 0)}>
          <img src="/logo.png" alt="Jolly Print" className="navbar-logo-img" />
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link" onClick={() => window.scrollTo(0, 0)}>Inicio</Link>
          <Link to="/catalog" className="nav-link" onClick={() => window.scrollTo(0, 0)}>Catálogo</Link>
          <Link to="/cart" className="nav-icon-link" onClick={() => window.scrollTo(0, 0)}>
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <button className="mobile-menu-btn">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
