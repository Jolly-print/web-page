import { Link } from 'react-router-dom';
import { Ruler, Shirt, Sparkles } from 'lucide-react';
import ServiceConfigurator from '../components/ServiceConfigurator';
import { Faq, CtaBand } from '../components/Sections';
import { SERVICES } from '../data/services';
import { QUOTE_INTRO } from '../config';
import { usePageMeta } from '../hooks/usePageMeta';
import './Servicios.css';

const jumpIcons = [Ruler, Shirt, Sparkles];

const faq = [
  { q: '¿Qué medida tiene el DTF por metro?', a: 'El film mide 59 cm de ancho y lo vendemos por metro lineal. En un metro puedes acomodar varios diseños de distintos tamaños para aprovecharlo al máximo.' },
  { q: '¿En qué formato mando mi archivo?', a: 'De preferencia PNG con fondo transparente en buena resolución, o PDF / vectorial. Si no tienes tu archivo acomodado, te ayudamos a armar la hoja.' },
  { q: '¿Puedo llevar mis propias prendas?', a: 'Sí. Con los servicios "Estampado DTF en tu prenda" y "Bordado en tu prenda" tú pones las prendas y nosotros las personalizamos. Acordamos la entrega por WhatsApp.' },
  { q: '¿Qué es el ponchado o digitalización?', a: 'Es convertir tu logo en un archivo de puntadas para la máquina de bordar. Es un cobro único por diseño: si vuelves a bordar el mismo logo, ya no se cobra.' },
  { q: '¿Hacen envíos del DTF por metro?', a: 'Sí, enviamos a los 32 estados por paquetería o puedes recogerlo en nuestro punto en el Centro de Monterrey.' },
];

const Servicios = () => {
  usePageMeta(
    'DTF por metro, estampado y bordado en tu prenda | Jolly Print',
    'Venta de DTF por metro de 59 cm de ancho y personalización de tus propias prendas con estampado DTF o bordado. Cotiza por WhatsApp, envíos a todo México.'
  );

  return (
    <div className="servicios">
      <header className="servicios-hero">
        <div className="container">
          <span className="eyebrow">Servicios</span>
          <h1>DTF por metro y <span className="text-gradient">personalización de tus prendas</span></h1>
          <p>¿Tienes tu propio taller, o ya compraste tus prendas? Elige el servicio, configura y agrégalo a tu cotización.</p>
          <nav className="servicios-jump" aria-label="Servicios">
            {SERVICES.map((s, i) => {
              const Icon = jumpIcons[i];
              return (
                <a key={s.id} href={`#${s.id}`} className={`jump tone-${s.tone}`}>
                  <Icon size={18} /> {s.name}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <section className="servicios-list">
        <div className="container">
          {SERVICES.map((s, i) => <ServiceConfigurator key={s.id} service={s} reverse={i % 2 === 1} />)}
          <p className="servicios-more">
            ¿Buscas prendas nuevas personalizadas? <Link to="/catalogo">Ve el catálogo de prendas →</Link>
          </p>
        </div>
      </section>

      <Faq items={faq} />

      <CtaBand
        title="¿Tienes un pedido especial?"
        text="Cuéntanos qué necesitas y te armamos una cotización a la medida."
        message={`${QUOTE_INTRO} DTF por metro.`}
      />
    </div>
  );
};

export default Servicios;
