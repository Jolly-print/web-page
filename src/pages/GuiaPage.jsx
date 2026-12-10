import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock, MessageCircle } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ContentSections from '../components/ContentSections';
import { CtaBand } from '../components/Sections';
import NotFound from './NotFound';
import { findGuia, guias } from '../data/guias';
import { findServicePage } from '../data/servicePages';
import { QUOTE_INTRO, whatsappUrl } from '../config';
import './Guias.css';
import { lowerFirst } from '../utils/text';

const GuiaPage = () => {
  const { slug } = useParams();
  const guia = findGuia(slug);
  if (!guia) return <NotFound />;

  const service = guia.linkEnd && findServicePage(guia.linkEnd);
  const others = guias.filter((g) => g.slug !== guia.slug);

  return (
    <div className="guia">
      <header className="guias-hero guia-hero">
        <div className="container guia-container">
          <Breadcrumbs items={[{ label: 'Inicio', to: '/' }, { label: 'Guías', to: '/guias' }, { label: guia.h1 }]} />
          <h1>{guia.h1}</h1>
          <p>{guia.summary}</p>
          <span className="guia-time"><Clock size={14} /> {guia.readMinutes} min de lectura · Jolly Print</span>
        </div>
      </header>

      <article className="section guia-body">
        <div className="container guia-container">
          <ContentSections sections={guia.sections} />

          <div className="guia-cta">
            <div>
              <strong>¿Tienes dudas sobre tu diseño?</strong>
              <span>Mándanoslo por WhatsApp y te asesoramos sin costo.</span>
            </div>
            <a href={whatsappUrl(`${QUOTE_INTRO}. Tengo una duda sobre mi diseño.`)} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
              <MessageCircle size={18} /> Escríbenos
            </a>
          </div>

          {service && (
            <Link to={`/${service.slug}`} className="prose-link">
              Ver servicio de {lowerFirst(service.nav)} <ArrowRight size={16} />
            </Link>
          )}

          <div className="guia-others">
            <h2>Más guías</h2>
            {others.map((g) => (
              <Link key={g.slug} to={`/guias/${g.slug}`}>{g.h1} <ArrowRight size={16} /></Link>
            ))}
          </div>
        </div>
      </article>

      <CtaBand title="Personaliza tus prendas con Jolly Print" text="DTF, bordado y sublimación con envíos a todo México." />
    </div>
  );
};

export default GuiaPage;
