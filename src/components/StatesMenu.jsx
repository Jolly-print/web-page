import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Search, MapPin, ArrowRight } from 'lucide-react';
import { estados, REGIONES } from '../data/estados';
import { useCart } from '../context/CartContext';
import './StatesMenu.css';

const normalize = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const canHover = () => window.matchMedia('(hover: hover) and (min-width: 961px)').matches;

const StatesMenu = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const closeTimer = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { estado: savedEstado } = useCart();
  const saved = estados.find((e) => e.name === savedEstado);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    if (canHover()) inputRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const q = normalize(query.trim());
  const visible = estados.filter((e) => !q || normalize(`${e.name} ${e.capital} ${e.cities.join(' ')}`).includes(q));

  const close = () => { setOpen(false); setQuery(''); };

  const onSubmit = (e) => {
    e.preventDefault();
    if (visible[0]) {
      navigate(`/estados/${visible[0].slug}`);
      close();
    }
  };

  const hoverOpen = () => { if (canHover()) { clearTimeout(closeTimer.current); setOpen(true); } };
  const hoverClose = () => { if (canHover()) closeTimer.current = setTimeout(() => setOpen(false), 180); };

  return (
    <div className="states-menu" ref={wrapRef} onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
      <button
        type="button"
        className={`nav-link states-trigger ${pathname.startsWith('/estados') ? 'active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        Envíos por estado <ChevronDown size={16} className={open ? 'rot' : ''} />
      </button>

      {open && (
        <div className="mega" onClick={(e) => e.target.closest('a') && close()}>
          <div className="container mega-inner">
            <div className="mega-top">
              <form className="mega-search" onSubmit={onSubmit} role="search">
                <Search size={18} />
                <input
                  ref={inputRef}
                  type="search"
                  placeholder="Busca tu estado o ciudad"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Buscar estado o ciudad"
                />
              </form>
              <div className="mega-links">
                {saved && (
                  <Link to={`/estados/${saved.slug}`} className="mega-saved">
                    <MapPin size={15} /> Tu estado: <strong>{saved.name}</strong>
                  </Link>
                )}
                <Link to="/estados" className="mega-all">Ver los 32 estados <ArrowRight size={15} /></Link>
              </div>
            </div>

            {visible.length === 0 ? (
              <p className="mega-empty">No encontramos "{query}", pero enviamos a toda la República.</p>
            ) : (
              <div className="mega-grid">
                {REGIONES.map((region) => {
                  const list = visible.filter((e) => e.region === region);
                  if (list.length === 0) return null;
                  return (
                    <div key={region} className="mega-col">
                      <h4>{region}</h4>
                      <ul>
                        {list.map((e) => (
                          <li key={e.slug}>
                            <Link to={`/estados/${e.slug}`} className={pathname === `/estados/${e.slug}` ? 'is-current' : ''}>
                              {e.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatesMenu;
