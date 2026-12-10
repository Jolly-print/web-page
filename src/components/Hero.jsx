import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../config';
import './Hero.css';

const Hero = ({ badge, title, subtitle, bullets, waMessage }) => (
  <section className="hero">
    <div className="hero-bg" aria-hidden="true">
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
    </div>

    <div className="container hero-grid">
      <div className="hero-copy">
        {typeof badge === 'string' ? (
          <span className="hero-badge">
            <Sparkles size={15} />
            {badge}
          </span>
        ) : badge}
        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>

        <div className="hero-ctas">
          <Link to="/catalogo" className="btn btn-primary btn-lg">
            Empezar a personalizar <ArrowRight size={18} />
          </Link>
          <a href={whatsappUrl(waMessage)} target="_blank" rel="noreferrer" className="btn btn-outline btn-lg">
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
        <div className="tile tile-main">
          <img src="/playera_basica.png" alt="" />
          <span className="print-mark">TU LOGO</span>
        </div>
        <div className="tile tile-a"><img src="/sudadera_capucha.png" alt="" /></div>
        <div className="tile tile-b"><img src="/gorra_trucker.png" alt="" /></div>

        <div className="float-card float-1">
          <span className="dot dot-cyan" /> DTF full color
        </div>
        <div className="float-card float-2">
          <span className="dot dot-pink" /> Bordado premium
        </div>
        <div className="float-card float-3">
          <span className="float-wa"><MessageCircle size={16} /></span>
          <div>
            <strong>Cotización enviada</strong>
            <small>Respuesta personalizada</small>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
