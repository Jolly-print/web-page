import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Building2, PartyPopper, GraduationCap, Trophy, Store, Briefcase, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import StateSwitcher from '../components/StateSwitcher';
import ServiceCards from '../components/ServiceCards';
import ProductCard from '../components/ProductCard';
import { HowItWorks, Services, Faq, CtaBand } from '../components/Sections';
import NotFound from './NotFound';
import { findEstado, estados } from '../data/estados';
import { productsData } from '../data/products';
import { useCart } from '../context/CartContext';
import { QUOTE_INTRO } from '../config';
import { usePageMeta } from '../hooks/usePageMeta';
import './EstadoLanding.css';

const useCaseIcons = [Briefcase, PartyPopper, GraduationCap, Trophy, Store, Building2];

const buildContent = (estado) => {
  const { name, capital, cities } = estado;
  const isLocal = estado.slug === 'nuevo-leon';
  const mainCity = cities[0];
  const cityList = cities.slice(0, -1).join(', ') + ' y ' + cities[cities.length - 1];

  return {
    isLocal,
    title: `Playeras personalizadas en ${name} | Jolly Print`,
    description: `Playeras, sudaderas, gorras y uniformes personalizados con DTF, bordado y sublimación en ${name}. DTF por metro de 59 cm. ${isLocal ? 'Recolección en Monterrey' : `Envíos a ${cities.slice(0, 3).join(', ')}`} y todo el estado. Cotiza gratis por WhatsApp.`,
    subtitle: isLocal
      ? `Personalizamos desde el Centro de Monterrey para todo ${name}: ${cityList}. Recoge en nuestro punto o recíbelo en tu domicilio.`
      : `Personalizamos tus prendas en Monterrey y las enviamos por paquetería a ${cityList} y cualquier municipio de ${name}.`,
    bullets: isLocal
      ? ['Recolección en Monterrey', 'Cotización gratis', 'DTF · Bordado · Sublimación']
      : [`Envíos a todo ${name}`, 'Cotización gratis', 'DTF · Bordado · Sublimación'],
    waMessage: `${QUOTE_INTRO} playeras personalizadas para ${name}.`,
    useCases: [
      { title: 'Uniformes para empresas', text: `Polos, camisas y chalecos bordados para negocios de ${mainCity} y todo ${name}.` },
      { title: 'Eventos y celebraciones', text: 'Bodas, XV años, despedidas, reuniones familiares y aniversarios.' },
      { title: 'Escuelas y graduaciones', text: 'Playeras de generación, sudaderas de egresados y uniformes escolares.' },
      { title: 'Equipos deportivos', text: `Jerseys sublimados para ligas y torneos en ${name}.` },
      { title: 'Marcas y emprendedores', text: 'Lanza tu propia línea de ropa con tu logo y diseños.' },
      { title: 'Gobierno y asociaciones', text: 'Campañas, brigadas, voluntariado y eventos institucionales.' },
    ],
    faq: [
      {
        q: `¿Hacen envíos a ${name}?`,
        a: isLocal
          ? `Sí. Puedes recoger tu pedido en nuestro punto en el Centro de Monterrey o pedir envío a cualquier municipio de ${name}.`
          : `Sí. Enviamos por paquetería a ${capital} y a cualquier municipio de ${name}. El costo y tiempo de envío se incluyen en tu cotización.`,
      },
      {
        q: `¿Cómo cotizo desde ${mainCity}?`,
        a: 'Agrega las prendas al carrito con su talla, color y técnica, selecciona tu estado y da clic en "Enviar cotización por WhatsApp". Te respondemos con el precio final.',
      },
      {
        q: '¿Puedo pedir pocas piezas?',
        a: 'Cotizamos pedidos de todos los tamaños. Mientras más piezas, mejor precio por unidad. Escríbenos y te asesoramos según tu presupuesto.',
      },
      {
        q: '¿Qué necesito para mandar mi diseño?',
        a: 'Envíanos tu logo o diseño por WhatsApp, de preferencia en buena resolución (PNG, PDF o vectorial). Si no lo tienes, te orientamos.',
      },
      {
        q: '¿Hay cobros adicionales?',
        a: 'La personalización lleva un cobro único de digitalización o ponchado de tu diseño. Se incluye desde la cotización, sin sorpresas.',
      },
    ],
  };
};

const EstadoLanding = () => {
  const { slug } = useParams();
  const estado = findEstado(slug);
  const { estado: cartEstado, setEstado } = useCart();
  const content = estado ? buildContent(estado) : null;

  usePageMeta(content?.title || 'Página no encontrada | Jolly Print', content?.description);

  useEffect(() => {
    if (estado && !cartEstado) setEstado(estado.name);
  }, [estado, cartEstado, setEstado]);

  if (!estado) return <NotFound />;

  const nearby = estados.filter((e) => e.region === estado.region && e.slug !== estado.slug);

  return (
    <div className="estado-page">
      <Hero
        badge={<StateSwitcher current={estado} />}
        title={<>Playeras personalizadas en <span className="text-gradient">{estado.name}</span></>}
        subtitle={content.subtitle}
        bullets={content.bullets}
        waMessage={content.waMessage}
      />

      <section className="section estado-intro">
        <div className="container estado-intro-grid">
          <div>
            <span className="eyebrow">Cobertura en {estado.name}</span>
            <h2 className="section-title">Llegamos a tu ciudad</h2>
            <p className="section-subtitle">
              {content.isLocal
                ? `Somos de Monterrey: atendemos a empresas, escuelas y emprendedores de toda el área metropolitana y del resto de ${estado.name}.`
                : `No necesitas estar en Monterrey. Armas tu pedido en línea, lo cotizamos por WhatsApp y lo enviamos a la puerta de tu negocio o casa en ${estado.name}.`}
            </p>
          </div>
          <div className="city-card">
            <h3><MapPin size={18} /> Principales ciudades</h3>
            <ul>
              {estado.cities.map((c) => <li key={c}>{c}</li>)}
              <li className="city-more">y todo {estado.name}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Catálogo</span>
            <h2 className="section-title">Lo más pedido en {estado.name}</h2>
            <p className="section-subtitle">Elige color, talla y técnica y agrégalo a tu cotización.</p>
          </div>
          <div className="products-grid">
            {productsData.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="center-cta">
            <Link to="/catalogo" className="btn btn-dark btn-lg">Ver catálogo completo <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Para quién</span>
            <h2 className="section-title">Ropa personalizada para todo {estado.name}</h2>
          </div>
          <div className="usecase-grid">
            {content.useCases.map((u, i) => {
              const Icon = useCaseIcons[i];
              return (
                <article key={u.title} className="usecase-card">
                  <div className="usecase-icon"><Icon size={22} /></div>
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceCards
        title={`DTF por metro y personalización en ${estado.name}`}
        subtitle={`Te enviamos DTF por metro de 59 cm a ${estado.name}, y personalizamos con estampado DTF o bordado las prendas que ya tienes.`}
      />

      <Services />

      <HowItWorks title={`Cómo pedir desde ${estado.name}`} />

      <Faq items={content.faq} title={`Preguntas frecuentes en ${estado.name}`} />

      {nearby.length > 0 && (
        <section className="section section-soft nearby">
          <div className="container">
            <h2 className="nearby-title">También enviamos a la región {estado.region}</h2>
            <div className="nearby-list">
              {nearby.map((e) => (
                <Link key={e.slug} to={`/estados/${e.slug}`} className="chip"><MapPin size={14} /> {e.name}</Link>
              ))}
              <Link to="/estados" className="chip chip-dark">Ver los 32 estados <ArrowRight size={14} /></Link>
            </div>
          </div>
        </section>
      )}

      <div className="section-spacer" />

      <CtaBand
        title={`Personaliza tus prendas en ${estado.name}`}
        text="Arma tu pedido en minutos y recibe tu cotización personalizada por WhatsApp."
        message={content.waMessage}
      />
    </div>
  );
};

export default EstadoLanding;
