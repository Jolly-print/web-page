import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { CtaBand } from '../components/Sections';
import { guias } from '../data/guias';
import './Guias.css';

const Guias = () => (
  <div className="guias">
    <header className="guias-hero">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Inicio', to: '/' }, { label: 'Guías' }]} />
        <span className="eyebrow">Aprende</span>
        <h1>Guías de <span className="text-gradient">personalización textil</span></h1>
        <p>Todo lo que necesitas saber antes de mandar a estampar o bordar tus prendas.</p>
      </div>
    </header>

    <section className="section guias-list">
      <div className="container">
        <div className="guias-grid">
          {guias.map((g) => (
            <Link key={g.slug} to={`/guias/${g.slug}`} className="guia-card">
              <span className="guia-time"><Clock size={14} /> {g.readMinutes} min de lectura</span>
              <h2>{g.h1}</h2>
              <p>{g.summary}</p>
              <span className="guia-more">Leer guía <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <CtaBand title="¿Ya sabes qué necesitas?" text="Arma tu pedido y recibe tu cotización personalizada por WhatsApp." />
  </div>
);

export default Guias;
