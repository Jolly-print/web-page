import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import './ServiceCards.css';

const ServiceCards = ({ title = '¿Ya tienes tus prendas o solo necesitas DTF?', subtitle }) => (
  <section className="section section-dark">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Servicios</span>
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">
          {subtitle || 'Vendemos DTF por metro y personalizamos las prendas que tú nos traes, con estampado DTF o bordado.'}
        </p>
      </div>
      <div className="grid-3">
        {SERVICES.map((s) => (
          <Link key={s.id} to={`/servicios#${s.id}`} className={`svc-card tone-${s.tone}`}>
            <div className="svc-card-img"><img src={s.img} alt={s.name} loading="lazy" /></div>
            <div className="svc-card-body">
              <span className="svc-card-tag">{s.tagline}</span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="svc-card-cta">Cotizar <ArrowRight size={16} /></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ServiceCards;
