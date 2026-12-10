import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shirt, Palette, MessageCircle, PackageCheck, Image as ImageIcon, Scissors, Layers, ChevronDown, ArrowRight } from 'lucide-react';
import { QUOTE_INTRO, whatsappUrl } from '../config';
import './Sections.css';

const steps = [
  { icon: Shirt, title: 'Elige tus prendas', text: 'Playeras, sudaderas, gorras, polos o uniformes. Selecciona talla y color.' },
  { icon: Palette, title: 'Escoge la técnica', text: 'DTF a todo color, bordado computarizado o sublimación según tu diseño.' },
  { icon: MessageCircle, title: 'Cotiza por WhatsApp', text: 'Enviamos tu carrito a WhatsApp y te respondemos con precio final.' },
  { icon: PackageCheck, title: 'Recibe tu pedido', text: 'Recoge en Monterrey o recíbelo por paquetería en cualquier estado.' },
];

export const HowItWorks = ({ title = 'Personalizar es así de fácil' }) => (
  <section id="como-funciona" className="section">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Cómo funciona</span>
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">Sin complicaciones ni pagos en línea: arma tu cotización y te atendemos personalmente.</p>
      </div>
      <ol className="steps">
        {steps.map(({ icon: Icon, title: t, text }, i) => (
          <li key={t} className="step">
            <span className="step-num">{i + 1}</span>
            <div className="step-icon"><Icon size={26} /></div>
            <h3>{t}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const services = [
  {
    icon: ImageIcon,
    tone: 'cyan',
    to: '/impresion-dtf',
    title: 'Impresión DTF',
    text: 'Colores vibrantes, degradados y detalle fino sobre algodón y poliéster, sin fondo ni bordes.',
    best: ['Logos a todo color', 'Diseños con foto', 'Pedidos chicos y grandes'],
  },
  {
    icon: Scissors,
    tone: 'pink',
    to: '/bordado-computarizado',
    title: 'Bordado computarizado',
    text: 'Acabado premium con textura que dura años. La opción favorita para uniformes y gorras.',
    best: ['Uniformes empresariales', 'Gorras y polos', 'Imagen corporativa'],
  },
  {
    icon: Layers,
    tone: 'orange',
    to: '/sublimacion',
    title: 'Sublimación',
    text: 'La tinta se funde con la tela: no se siente, no se cuartea y la prenda sigue respirando.',
    best: ['Playeras deportivas', 'Equipos y ligas', 'Prendas claras de poliéster'],
  },
];

export const Services = () => (
  <section id="servicios" className="section section-soft">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Técnicas</span>
        <h2 className="section-title">La técnica ideal para cada diseño</h2>
        <p className="section-subtitle">Te asesoramos para que tu prenda se vea increíble y dure.</p>
      </div>
      <div className="grid-3">
        {services.map(({ icon: Icon, tone, to, title, text, best }) => (
          <Link key={title} to={to} className={`service-card tone-${tone}`}>
            <div className="service-icon"><Icon size={28} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
            <ul>
              {best.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <span className="service-more">Conocer más <ArrowRight size={16} /></span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export const Faq = ({ items, title = 'Preguntas frecuentes' }) => {
  const [open, setOpen] = useState(0);
  return (
    <section id="preguntas" className="section">
      <div className="container faq-wrap">
        <div className="section-head">
          <span className="eyebrow">Dudas</span>
          <h2 className="section-title">{title}</h2>
        </div>
        <div className="faq-list">
          {items.map(({ q, a }, i) => (
            <div key={q} className={`faq-item ${open === i ? 'is-open' : ''}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{q}</span>
                <ChevronDown size={20} />
              </button>
              <div className="faq-a"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CtaBand = ({ title, text, message }) => (
  <section className="section cta-section">
    <div className="container">
      <div className="cta-band">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/catalogo" className="btn btn-lg cta-light">
            Armar mi cotización <ArrowRight size={18} />
          </Link>
          <a href={whatsappUrl(message || `${QUOTE_INTRO}.`)} target="_blank" rel="noreferrer" className="btn btn-lg btn-whatsapp">
            <MessageCircle size={18} /> Escríbenos
          </a>
        </div>
      </div>
    </div>
  </section>
);

export const WhatsAppFloat = () => (
  <a
    href={whatsappUrl(`${QUOTE_INTRO}.`)}
    target="_blank"
    rel="noreferrer"
    className="wa-float"
    aria-label="Cotizar por WhatsApp"
  >
    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36A9.4 9.4 0 0 1 2.6 12.06C2.6 6.86 6.84 2.62 12.06 2.62c2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.28 11.28 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.32 11.32 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.08 11.35-11.34 0-3.03-1.18-5.88-3.32-8.02" /></svg>
  </a>
);
