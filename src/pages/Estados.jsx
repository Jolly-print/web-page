import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import { estados, REGIONES } from '../data/estados';
import { ciudadesDe } from '../data/ciudades';
import { normalize } from '../utils/text';
import { CtaBand } from '../components/Sections';
import CotizarEnvio from '../components/CotizarEnvio';
import { ENTREGA_TEXTO } from '../config';
import './Estados.css';

// Las ciudades principales, más las que tienen página propia en Google (indexables.js).
const principales = (e) => ciudadesDe(e.slug).filter((c) => c.indexar || e.cities.includes(c.name));

const PASOS = [
  { titulo: 'Arma tu pedido', texto: 'Elige prendas en el catálogo o calcula tus metros de DTF.' },
  { titulo: 'Mándanos tu código postal y tu diseño', texto: 'Por WhatsApp. No pagas en línea.' },
  { titulo: 'Recibe tu precio completo', texto: 'Producto, más IVA, más el envío a tu código postal.' },
  { titulo: 'Imprimimos y enviamos', texto: 'Todo sale de nuestro taller en Monterrey, por paquetería.' },
];

const Estados = () => {
  const [query, setQuery] = useState('');

  const q = normalize(query.trim());
  const matches = (e) => !q || normalize(`${e.name} ${e.capital} ${ciudadesDe(e.slug).map((c) => c.name).join(' ')}`).includes(q);
  const visible = estados.filter(matches);

  return (
    <div className="estados">
      <header className="estados-hero">
        <div className="container estados-hero-grid">
          <div>
            <span className="eyebrow"><MapPin size={14} /> Envíos nacionales</span>
            <h1>Enviamos a los 32 estados de México</h1>
            <p>Imprimimos en Monterrey y mandamos por paquetería <Link to="/dtf-por-metro">DTF por metro</Link>, <Link to="/catalogo">prendas personalizadas</Link> y <Link to="/uniformes-empresariales">uniformes</Link>. El precio es producto, más IVA, más envío.</p>
          </div>
          <CotizarEnvio />
        </div>
      </header>

      <section className="section section-soft">
        <div className="container">
          <h2 className="section-title">Cómo funciona el envío</h2>
          <ol className="envio-pasos">
            {PASOS.map(({ titulo, texto }) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
          <p>{ENTREGA_TEXTO}</p>
        </div>
      </section>

      <section className="section estados-list">
        <div className="container">
          <h2 className="section-title">Estados y ciudades</h2>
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
          {visible.length === 0 && (
            <p className="estados-empty">No encontramos "{query}". Igual enviamos a toda la República: <Link to="/catalogo">arma tu carrito</Link>.</p>
          )}
          {REGIONES.map((region) => {
            const list = visible.filter((e) => e.region === region);
            if (list.length === 0) return null;
            return (
              <div key={region} className="region">
                <h3>{region}</h3>
                <div className="region-grid">
                  {list.map((e) => (
                    <article key={e.slug} className="estado-card">
                      <h4><Link to={`/estados/${e.slug}`}>{e.name}</Link></h4>
                      <p>
                        {principales(e).map((c, i) => (
                          <Fragment key={c.slug}>{i > 0 && ', '}{c.indexar ? <Link to={c.path}>{c.name}</Link> : c.name}</Fragment>
                        ))}
                      </p>
                    </article>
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
