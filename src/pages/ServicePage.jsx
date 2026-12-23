import { Link } from 'react-router-dom';
import { Check, MessageCircle, BookOpen } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ContentSections from '../components/ContentSections';
import ServiceConfigurator from '../components/ServiceConfigurator';
import { Faq, CtaBand, Llamar } from '../components/Sections';
import { findServicePage } from '../data/servicePages';
import { SERVICES } from '../data/services';
import { guias } from '../data/guias';
import { QUOTE_INTRO, whatsappUrl } from '../config';
import './ServicePage.css';
import { lowerFirst } from '../utils/text';

const ServicePage = ({ page, children }) => {
  const message = `${QUOTE_INTRO} ${page.waTopic}.`;
  const configurator = page.configurator && SERVICES.find((s) => s.id === page.configurator);
  const related = page.related.map(findServicePage).filter(Boolean);

  const configuratorBlock = configurator && (
    <section id="cotizar" className="service-config">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Cotiza en línea</span>
          <h2 className="section-title">Arma tu pedido de {lowerFirst(configurator.name)}</h2>
        </div>
        <ServiceConfigurator service={configurator} />
      </div>
    </section>
  );

  return (
    <div className="service-page">
      <header className="service-hero">
        <div className="container">
          <Breadcrumbs items={page.breadcrumbs || [{ label: 'Inicio', to: '/' }, { label: 'Servicios', to: '/servicios' }, { label: page.nav }]} />
          <div className="service-hero-grid">
            <div>
              <span className="eyebrow">{page.eyebrow}</span>
              <h1>
                {[page.h1].flat().join(' ')}
              </h1>
              <p className="service-intro">{page.intro}</p>
              <div className="service-ctas">
                <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
                  <MessageCircle size={18} /> Cotizar por WhatsApp
                </a>
                {configurator ? (
                  <a href="#cotizar" className="btn btn-outline btn-lg">Cotizar en línea</a>
                ) : (
                  <Link to="/catalogo" className="btn btn-outline btn-lg">Ver prendas</Link>
                )}
                {/* Solo servicios: las páginas de ciudad traen children y ya muestran el número aparte. */}
                {!children && <Llamar />}
              </div>
              <ul className="service-bullets">
                {page.bullets.map((b) => <li key={b}><Check size={16} strokeWidth={3} /> {b}</li>)}
              </ul>
            </div>
            <div className="service-hero-img">
              <img src={page.img} alt={page.imgAlt} width="640" height="640" />
            </div>
          </div>
        </div>
      </header>

      {page.configuratorFirst && configuratorBlock}

      <section className="section">
        <div className="container service-body">
          <ContentSections sections={page.sections} />
          <aside className="service-aside">
            <div className="aside-card">
              <h3>¿Listo para cotizar?</h3>
              <p>Mándanos tu diseño, la prenda y la cantidad. Te respondemos con precio y fecha de entrega.</p>
              <a href={whatsappUrl(message)} target="_blank" rel="noreferrer" className="btn btn-primary btn-block">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
            <div className="aside-card aside-links">
              <h3>Otros servicios</h3>
              {related.map((r) => (
                <Link key={r.slug} to={`/${r.slug}`}>{r.nav}</Link>
              ))}
            </div>
            <div className="aside-card aside-links">
              <h3>Guías</h3>
              {guias.slice(0, 3).map((g) => (
                <Link key={g.slug} to={`/guias/${g.slug}`}><BookOpen size={15} /> {g.h1}</Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {!page.configuratorFirst && configuratorBlock}

      <Faq items={page.faq} title={page.faqTitulo || `Preguntas sobre ${lowerFirst(page.nav)}`} />

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">También hacemos</span>
            <h2 className="section-title">Más formas de personalizar</h2>
          </div>
          <div className="grid-3">
            {related.map((r) => (
              <Link key={r.slug} to={`/${r.slug}`} className="related-card">
                <div className="related-img"><img src={r.img} alt={r.imgAlt} loading="lazy" /></div>
                <div className="related-body">
                  <h3>{r.nav}</h3>
                  <p>{r.resumen || r.intro}</p>
                  <span>Ver más</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {children}

      <CtaBand title={`Cotiza ${lowerFirst(page.nav)} hoy`} text="Te respondemos por WhatsApp con precio y fecha de entrega." message={message} />
    </div>
  );
};

export default ServicePage;
