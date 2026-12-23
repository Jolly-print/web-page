import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Search, MapPin } from 'lucide-react';
import { estados, REGIONES } from '../data/estados';
import { ciudades, ciudadesDe } from '../data/ciudades';
import { normalize } from '../utils/text';
import { useCart } from '../context/CartContext';
import { useDropdown } from '../hooks/useDropdown';
import './StatesMenu.css';

const Enlaces = ({ lista, pathname }) => (
  <div className="mega-col">
    <ul className="mega-ciudades">
      {lista.map(({ path, texto }) => (
        <li key={path}><Link to={path} className={pathname === path ? 'is-current' : ''}>{texto}</Link></li>
      ))}
    </ul>
  </div>
);

const StatesMenu = () => {
  const [query, setQuery] = useState('');
  const [elegido, setElegido] = useState(null);
  const inputRef = useRef(null);
  const { open, setOpen, wrapProps } = useDropdown({
    onOpen: () => inputRef.current?.focus({ preventScroll: true }),
  });
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { estado: savedEstado } = useCart();
  const saved = estados.find((e) => e.name === savedEstado);

  const q = normalize(query.trim());
  const resultados = q
    ? [
        ...estados.filter((e) => normalize(e.name).includes(q)).map((e) => ({ path: `/estados/${e.slug}`, texto: `${e.name} (estado)` })),
        ...ciudades.filter((c) => normalize(c.name).includes(q)).map((c) => ({ path: c.path, texto: `${c.name}, ${c.estado.name}` })),
      ]
    : [];

  const close = () => { setOpen(false); setQuery(''); setElegido(null); };

  const onSubmit = (e) => {
    e.preventDefault();
    if (resultados[0]) {
      navigate(resultados[0].path);
      close();
    }
  };

  return (
    <div className="states-menu" {...wrapProps}>
      <button
        type="button"
        className={`nav-link states-trigger ${pathname.startsWith('/estados') ? 'active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        Estados de la República <ChevronDown size={16} className={open ? 'rot' : ''} />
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
                <Link to="/estados" className="mega-all">Ver los 32 estados</Link>
              </div>
            </div>

            {q && resultados.length === 0 && (
              <p className="mega-empty">No encontramos "{query}", pero enviamos a toda la República.</p>
            )}
            {q && resultados.length > 0 && <Enlaces lista={resultados} pathname={pathname} />}

            {!q && elegido && (
              <>
                <div className="mega-estado">
                  <button type="button" autoFocus onClick={() => setElegido(null)}><ArrowLeft size={16} /> Todos los estados</button>
                  <h4>Ciudades de {elegido.name}</h4>
                  <Link to={`/estados/${elegido.slug}`}>Ver página de {elegido.name}</Link>
                </div>
                <Enlaces lista={ciudadesDe(elegido.slug).map((c) => ({ path: c.path, texto: c.name }))} pathname={pathname} />
              </>
            )}

            {!q && !elegido && (
              <div className="mega-grid">
                {REGIONES.map((region) => (
                  <div key={region} className="mega-col">
                    <h4>{region}</h4>
                    <ul>
                      {estados.filter((e) => e.region === region).map((e) => (
                        <li key={e.slug}>
                          <button type="button" className={pathname.startsWith(`/estados/${e.slug}`) ? 'is-current' : ''} onClick={() => setElegido(e)}>
                            {e.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatesMenu;
