import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight, BookOpen } from 'lucide-react';
import { servicePages } from '../data/servicePages';
import { guias } from '../data/guias';
import { useDropdown } from '../hooks/useDropdown';
import './StatesMenu.css';

const ServicesMenu = () => {
  const { open, setOpen, wrapProps } = useDropdown();
  const { pathname } = useLocation();
  const active = pathname === '/servicios' || servicePages.some((p) => pathname === `/${p.slug}`) || pathname.startsWith('/guias');

  return (
    <div className="states-menu" {...wrapProps}>
      <button
        type="button"
        className={`nav-link states-trigger ${active ? 'active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        Servicios <ChevronDown size={16} className={open ? 'rot' : ''} />
      </button>

      {open && (
        <div className="mega" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          <div className="container mega-inner services-mega">
            <div className="mega-col">
              <h4>Servicios</h4>
              <ul>
                {servicePages.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/${p.slug}`} className={pathname === `/${p.slug}` ? 'is-current' : ''}>{p.nav}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mega-col">
              <h4>Guías</h4>
              <ul>
                {guias.map((g) => (
                  <li key={g.slug}>
                    <Link to={`/guias/${g.slug}`}>{g.h1}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="services-mega-cta">
              <strong>Cotiza en línea</strong>
              <span>DTF por metro, estampado o bordado en tus propias prendas.</span>
              <Link to="/servicios" className="btn btn-dark">Armar mi pedido <ArrowRight size={16} /></Link>
              <Link to="/guias" className="services-mega-guides"><BookOpen size={15} /> Todas las guías</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesMenu;
