import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Truck, BadgeCheck, MessagesSquare, Shirt, BookOpen } from 'lucide-react';
import { guias } from '../data/guias';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ServiceCards from '../components/ServiceCards';
import { HowItWorks, Services, Faq, CtaBand } from '../components/Sections';
import { productsData } from '../data/products';
import { estados } from '../data/estados';
import { QUOTE_INTRO } from '../config';
import { faqGeneral } from '../data/faq';
import './Landing.css';

const perks = [
  { icon: Truck, title: 'Envíos a todo México', text: 'Los 32 estados por paquetería' },
  { icon: BadgeCheck, title: 'Acabado premium', text: 'DTF, bordado y sublimación' },
  { icon: MessagesSquare, title: 'Atención directa', text: 'Cotiza y resuelve dudas por WhatsApp' },
  { icon: MapPin, title: 'Recolección en Monterrey', text: 'Punto físico en el Centro' },
];

const categories = [
  { name: 'Playeras', img: '/playera_basica.png', tone: '#ffe9d6' },
  { name: 'Sudaderas', img: '/sudadera_capucha.png', tone: '#dff4fb' },
  { name: 'Gorras', img: '/gorra_snapback.png', tone: '#fde2ec' },
  { name: 'Camisas', img: '/polo_pique.png', tone: '#e9e7ff' },
  { name: 'Uniformes', img: '/chaleco_seguridad.png', tone: '#fff4c7' },
];

const useCases = ['Empresas y uniformes', 'Eventos y despedidas', 'Escuelas y graduaciones', 'Equipos deportivos', 'Marcas y emprendedores', 'Regalos personalizados'];

const Landing = () => {
  return (
    <div className="landing">
      <Hero
        badge="Personalización textil · Hecho en Monterrey"
        title={<>Bordados, DTF, DTF UV y <span className="text-gradient">sublimación</span> en Monterrey</>}
        subtitle="Tu diseño, en prendas que sí se notan. Playeras, sudaderas, gorras y uniformes personalizados con impresión DTF, bordado computarizado y sublimación. También vendemos DTF por metro y personalizamos tus propias prendas."
        bullets={['Cotización gratis', 'Envíos a todo México', 'Asesoría personalizada']}
        waMessage={`${QUOTE_INTRO} playeras personalizadas.`}
      />

      <section className="perks">
        <div className="container perks-grid">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="perk">
              <div className="perk-icon"><Icon size={22} /></div>
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Catálogo</span>
            <h2 className="section-title">¿Qué quieres personalizar?</h2>
            <p className="section-subtitle">Prendas de calidad listas para llevar tu logo, frase o diseño.</p>
          </div>
          <div className="categories">
            {categories.map((c) => (
              <Link key={c.name} to={`/catalogo?categoria=${c.name}`} className="category" style={{ '--tone': c.tone }}>
                <div className="category-img"><img src={c.img} alt={c.name} loading="lazy" /></div>
                <span>{c.name} <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceCards />

      <Services />

      <HowItWorks />

      <section className="section section-warm">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Más pedidos</span>
            <h2 className="section-title">Los favoritos de nuestros clientes</h2>
            <p className="section-subtitle">Elige color, talla y técnica, y agrégalos a tu cotización.</p>
          </div>
          <div className="products-grid">
            {productsData.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="center-cta">
            <Link to="/catalogo" className="btn btn-dark btn-lg">Ver catálogo completo <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container usecases">
          <div>
            <span className="eyebrow">Para todos</span>
            <h2 className="section-title">Ideal para tu negocio, evento o equipo</h2>
            <p className="section-subtitle">Desde una pieza para regalo hasta uniformes para toda tu empresa.</p>
            <div className="usecase-chips">
              {useCases.map((u) => <span key={u} className="chip"><Shirt size={15} /> {u}</span>)}
            </div>
          </div>
          <div className="usecase-visual">
            <img src="/polo_pique.png" alt="Polo corporativo personalizado" loading="lazy" />
            <img src="/gorra_snapback.png" alt="Gorra bordada" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Envíos nacionales</span>
            <h2 className="section-title">Llegamos a los 32 estados</h2>
            <p className="section-subtitle">Encuentra tu estado y conoce cómo personalizamos y enviamos hasta tu ciudad.</p>
          </div>
          <div className="state-pills">
            {estados.map((e) => (
              <Link key={e.slug} to={`/estados/${e.slug}`} className="state-pill">
                <MapPin size={14} /> {e.name}
              </Link>
            ))}
          </div>
          <div className="center-cta">
            <Link to="/estados" className="btn btn-outline">Ver todos los estados <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Aprende</span>
            <h2 className="section-title">Guías para personalizar tu ropa</h2>
            <p className="section-subtitle">Resolvemos las dudas más comunes antes de que hagas tu pedido.</p>
          </div>
          <div className="home-guides">
            {guias.map((g) => (
              <Link key={g.slug} to={`/guias/${g.slug}`} className="home-guide">
                <BookOpen size={20} />
                <span>{g.h1}</span>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqGeneral} />

      <CtaBand
        title="¿Listo para crear algo increíble?"
        text="Arma tu pedido en minutos y recibe tu cotización personalizada por WhatsApp."
        message={`${QUOTE_INTRO} playeras personalizadas.`}
      />
    </div>
  );
};

export default Landing;
