import { Link } from 'react-router-dom';
import { MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, QUOTE_INTRO, whatsappUrl } from '../config';
import { estados } from '../data/estados';
import { servicePages } from '../data/servicePages';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/logo-sm.png" alt="Jolly Print" className="footer-logo" loading="lazy" />
          <p>
            Personalización textil con impresión DTF, bordado computarizado y sublimación.
            Hecho en Monterrey, enviado a todo México.
          </p>
          <div className="footer-social">
            <a href={BUSINESS.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
            </a>
            <a href={whatsappUrl(`${QUOTE_INTRO}.`)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4>Servicios</h4>
          <ul>
            {servicePages.map((p) => (
              <li key={p.slug}><Link to={`/${p.slug}`}>{p.nav}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Tienda</h4>
          <ul>
            <li><Link to="/catalogo">Prendas personalizadas</Link></li>
            <li><Link to="/servicios">Cotizar servicios en línea</Link></li>
            <li><Link to="/carrito">Carrito</Link></li>
            <li><Link to="/guias">Guías</Link></li>
            <li><Link to="/#preguntas">Preguntas frecuentes</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contacto</h4>
          <ul>
            <li>
              <a href={whatsappUrl(`${QUOTE_INTRO}.`)} target="_blank" rel="noreferrer">
                WhatsApp {BUSINESS.whatsappDisplay}
              </a>
            </li>
            <li><a href={`tel:+${BUSINESS.telefono}`}>Llamadas: {BUSINESS.telefonoDisplay}</a></li>
            <li className="footer-address">
              <MapPin size={16} />
              <span>Punto de recolección:<br />{BUSINESS.address[0]}<br />{BUSINESS.address[1]}</span>
            </li>
            <li><a href={BUSINESS.fichaGoogle} target="_blank" rel="noreferrer">Ver Jolly Print en Google Maps</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-states">
        <h4><Link to="/estados">Envíos a los 32 estados</Link></h4>
        <div className="footer-states-list">
          {estados.map((e) => (
            <Link key={e.slug} to={`/estados/${e.slug}`}>{e.name}</Link>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Jolly Print. Todos los derechos reservados. ·{' '}
        <Link to="/aviso-de-privacidad">Aviso de privacidad</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
