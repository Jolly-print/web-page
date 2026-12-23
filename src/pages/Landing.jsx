import { Link } from 'react-router-dom';
import FilmCalculator from '../components/FilmCalculator';
import Mayoreo from '../components/Mayoreo';
import ProductCard from '../components/ProductCard';
import { HowItWorks, Faq, Llamar } from '../components/Sections';
import { productsData } from '../data/products';
import { guias } from '../data/guias';
import { faqGeneral } from '../data/faq';
import { BUSINESS, ENTREGA_TEXTO, PRECIO_METRO_TEXTO, VOLUMEN_METRO_TEXTO, QUOTE_INTRO, whatsappUrl } from '../config';
import './Landing.css';

const PRENDAS_INICIO = [7, 8, 9, 5, 4, 10].map((id) => productsData.find((p) => p.id === id));

const COLUMNAS = ['Para qué sirve', 'En qué telas', 'Cómo se siente', 'Cuándo no conviene'];

const tecnicas = [
  {
    nombre: 'DTF',
    to: '/impresion-dtf',
    datos: [
      'Diseños a todo color, fotos y degradados. Sale bien desde una pieza.',
      'Algodón, poliéster y mezclas, claras u oscuras.',
      'Suave y flexible, encima de la tela.',
      'Si quieres textura de hilo.',
    ],
  },
  {
    nombre: 'Bordado',
    to: '/bordado-computarizado',
    datos: [
      'Logos en polos, camisas, gorras y uniformes.',
      'Casi todas, claras u oscuras.',
      'Con relieve de hilo.',
      'Si tu diseño tiene fotos, degradados o detalle muy fino.',
    ],
  },
  {
    nombre: 'Sublimación',
    to: '/sublimacion',
    datos: [
      'Jerseys, equipos y playeras deportivas.',
      'Solo poliéster, blanco o de color claro.',
      'No se siente: la tinta queda dentro de la fibra.',
      'En algodón o en prendas oscuras.',
    ],
  },
];

const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address.join(', '))}`;

const Landing = () => (
  <div className="landing">
    <FilmCalculator title="Bordados, DTF, DTF UV y sublimación en Monterrey" />

    <section className="section caminos">
      <div className="container">
        <h2 className="section-title">¿Qué necesitas?</h2>
        <div className="camino camino-dtf">
          <h3>DTF por metro</h3>
          <div>
            <p className="camino-precio">{PRECIO_METRO_TEXTO}</p>
            <p>{VOLUMEN_METRO_TEXTO}</p>
            <p>Film impreso de 58 cm de ancho, listo para que lo planches en tu taller. Si no tienes tu hoja armada, te ayudamos a acomodar los diseños.</p>
            <Link to="/dtf-por-metro">Ver DTF por metro</Link>
          </div>
        </div>
        <div className="camino">
          <h3>Estampar o bordar mis prendas</h3>
          <div>
            <p>Tú traes las playeras, gorras o polos. Nosotros ponemos el diseño.</p>
            <Link to="/impresion-dtf">Estampar con DTF</Link>
            <Link to="/bordado-computarizado">Bordar mi logo</Link>
          </div>
        </div>
        <div className="camino">
          <h3>Prendas ya personalizadas</h3>
          <div>
            <p>Nosotros ponemos la prenda y el diseño: playeras, sudaderas, gorras, camisas y chalecos.</p>
            <Link to="/catalogo">Ver prendas</Link>
            <Link to="/uniformes-empresariales">Uniformes para empresa</Link>
            <Link to="/gorras-personalizadas">Gorras con logo</Link>
          </div>
        </div>
      </div>
    </section>

    <section id="servicios" className="section tecnicas">
      <div className="container">
        <h2 className="section-title">DTF, bordado o sublimación</h2>
        {/* Los role conservan la tabla para lectores de pantalla cuando el CSS la apila en celular. */}
        <table role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Técnica</th>
              {COLUMNAS.map((c) => <th key={c} scope="col" role="columnheader">{c}</th>)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {tecnicas.map((t) => (
              <tr key={t.nombre} role="row">
                <th scope="row" role="rowheader"><Link to={t.to}>{t.nombre}</Link></th>
                {t.datos.map((d, i) => (
                  <td key={COLUMNAS[i]} role="cell"><span className="tecnica-dato" aria-hidden="true">{COLUMNAS[i]}</span>{d}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="tecnicas-guia">
          El bordado lleva un ponchado que se paga una sola vez por diseño. <Link to="/guias/dtf-vs-sublimacion-vs-serigrafia-vs-bordado">Lee la comparación completa</Link>
        </p>
        <p>
          También hacemos DTF UV, que va en superficies rígidas como vasos y termos, no en tela.{' '}
          <a href={whatsappUrl(`${QUOTE_INTRO} DTF UV.`)} target="_blank" rel="noreferrer">Preguntar por DTF UV en WhatsApp</a>
        </p>
      </div>
    </section>

    <section className="section prendas">
      <div className="container">
        <h2 className="section-title">Prendas para personalizar</h2>
        <Mayoreo />
        <div className="prendas-grid">
          {PRENDAS_INICIO.map((p) => <ProductCard key={p.id} product={p} plegada />)}
        </div>
        <Link to="/catalogo" className="btn btn-outline btn-lg">Ver las {productsData.length} prendas</Link>
      </div>
    </section>

    <HowItWorks>
      <p className="entrega">{ENTREGA_TEXTO}</p>
      <a href={whatsappUrl(`${QUOTE_INTRO} un pedido urgente. Lo necesito para el día: `)} target="_blank" rel="noreferrer" className="btn btn-outline">Cotizar un urgente por WhatsApp</a>
    </HowItWorks>

    <section className="section taller">
      <div className="container taller-grid">
        <h2 className="section-title">El taller</h2>
        <div>
          <address>
            {BUSINESS.address.map((linea) => <span key={linea}>{linea}</span>)}
          </address>
          <p>Aquí recoges tu pedido. Si estás fuera de Monterrey, te lo mandamos por paquetería.</p>
          <div className="taller-links">
            <a href={mapa} target="_blank" rel="noreferrer" className="btn btn-outline btn-lg">Abrir en Google Maps</a>
            <a href={whatsappUrl(`${QUOTE_INTRO}.`)} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">WhatsApp {BUSINESS.whatsappDisplay}</a>
            <Llamar />
          </div>
        </div>
      </div>
    </section>

    <Faq items={faqGeneral} />

    <section className="section guias-inicio">
      <div className="container">
        <h2 className="section-title">Guías</h2>
        <ul>
          {guias.map((g) => <li key={g.slug}><Link to={`/guias/${g.slug}`}>{g.h1}</Link></li>)}
        </ul>
      </div>
    </section>

    <section className="section tapete cierre">
      <div className="container">
        <h2>Mándanos tu diseño y te decimos cuánto sale</h2>
        <a href={whatsappUrl(`${QUOTE_INTRO} mi diseño. Lo adjunto en este chat.`)} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
          Mandar mi diseño por WhatsApp
        </a>
      </div>
    </section>
  </div>
);

export default Landing;
