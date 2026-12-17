import { Link } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../config';
import './Hero.css';

const Hero = ({ badge, title, subtitle, bullets, waMessage }) => (
  <section className="hero">
    <div className="container hero-grid">
      <div className="hero-copy">
        {badge}
        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>

        <div className="hero-ctas">
          <Link to="/catalogo" className="btn btn-outline btn-lg">
            Elegir prendas
          </Link>
          <a href={whatsappUrl(waMessage)} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
            <MessageCircle size={18} /> Cotizar por WhatsApp
          </a>
        </div>

        <ul className="hero-bullets">
          {bullets.map((b) => (
            <li key={b}><Check size={16} strokeWidth={3} /> {b}</li>
          ))}
        </ul>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <img src="/playera_basica.png" alt="" />
        <img src="/sudadera_capucha.png" alt="" />
        <img src="/gorra_trucker.png" alt="" />
      </div>
    </div>
  </section>
);

export default Hero;
