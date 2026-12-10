import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { estados, REGIONES } from '../data/estados';
import { CtaBand } from '../components/Sections';
import { usePageMeta } from '../hooks/usePageMeta';
import './Estados.css';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const Estados = () => {
  const [query, setQuery] = useState('');

  usePageMeta(
    'Playeras personalizadas en los 32 estados de México | Jolly Print',
    'Personalizamos playeras, sudaderas, gorras y uniformes con envío a los 32 estados de México. Encuentra tu estado y cotiza por WhatsApp.'
  );

  const q = normalize(query.trim());
  const matches = (e) => !q || normalize(`${e.name} ${e.capital} ${e.cities.join(' ')}`).includes(q);
  const visible = estados.filter(matches);

  return (
    <div className="estados">
      <header className="estados-hero">
        <div className="container">
          <span className="eyebrow"><MapPin size={14} /> Envíos nacionales</span>
          <h1>Playeras personalizadas en <span className="text-gradient">todo México</span></h1>
          <p>Desde Monterrey a los 32 estados. Elige tu estado para ver cómo personalizamos y enviamos hasta tu ciudad.</p>
          <div className="estados-search">
            <Search size={20} />
            <input
              type="search"
              placeholder="Busca tu estado o ciudad (ej. Guadalajara)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar estado o ciudad"
            />
          </div>
        </div>
      </header>

      <section className="section estados-list">
        <div className="container">
          {visible.length === 0 && (
            <p className="estados-empty">No encontramos "{query}". Igual enviamos a toda la República: <Link to="/catalogo">arma tu cotización</Link>.</p>
          )}
          {REGIONES.map((region) => {
            const list = visible.filter((e) => e.region === region);
            if (list.length === 0) return null;
            return (
              <div key={region} className="region">
                <h2>{region}</h2>
                <div className="region-grid">
                  {list.map((e) => (
                    <Link key={e.slug} to={`/estados/${e.slug}`} className="estado-card">
                      <div>
                        <strong>{e.name}</strong>
                        <span>{e.cities.slice(0, 3).join(' · ')}</span>
                      </div>
                      <ArrowRight size={18} />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="¿No ves tu ciudad? También llegamos."
        text="Enviamos por paquetería a cualquier código postal de la República Mexicana."
      />
    </div>
  );
};

export default Estados;
