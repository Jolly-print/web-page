import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/estados', label: 'Envíos por estado' },
  { to: '/#como-funciona', label: 'Cómo funciona', hash: true },
];

const Navbar = () => {
  const { cartCount } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="announce">
        <Truck size={15} />
        <span>Enviamos a los 32 estados de México<span className="announce-extra"> · Cotiza gratis por WhatsApp</span></span>
      </div>
      <nav className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="navbar-logo" aria-label="Jolly Print, inicio">
            <img src="/logo.png" alt="Jolly Print" width="59" height="52" />
          </Link>

          <div className={`navbar-links ${open ? 'is-open' : ''}`} onClick={(e) => e.target.closest('a') && setOpen(false)}>
            {links.map((l) =>
              l.hash ? (
                <Link key={l.to} to={l.to} className="nav-link">{l.label}</Link>
              ) : (
                <NavLink key={l.to} to={l.to} end={l.end} className="nav-link">{l.label}</NavLink>
              )
            )}
            <Link to="/catalogo" className="btn btn-primary nav-cta">Personalizar ahora</Link>
          </div>

          <div className="navbar-actions">
            <Link to="/carrito" className="cart-link" aria-label={`Carrito, ${cartCount} piezas`}>
              <ShoppingBag size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
            <button
              className="menu-btn"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
