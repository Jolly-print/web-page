import { estados, findEstado } from './data/estados';
import { BUSINESS } from './config';

// Change this single value when the custom domain is connected.
export const SITE_URL = 'https://jolly-print.vercel.app';

const DEFAULT = {
  title: 'Jolly Print | Playeras personalizadas en todo México',
  description:
    'Personaliza playeras, sudaderas, gorras y uniformes con DTF, bordado y sublimación. DTF por metro de 59 cm. Cotiza gratis por WhatsApp. Envíos a los 32 estados de México.',
};

const STATIC = {
  '/': DEFAULT,
  '/catalogo': {
    title: 'Catálogo de prendas personalizables | Jolly Print',
    description: 'Playeras, sudaderas, gorras, camisas y uniformes listos para personalizar con DTF, bordado o sublimación. Arma tu cotización y envíala por WhatsApp.',
  },
  '/servicios': {
    title: 'DTF por metro, estampado y bordado en tu prenda | Jolly Print',
    description: 'Venta de DTF por metro de 59 cm de ancho y personalización de tus propias prendas con estampado DTF o bordado. Cotiza por WhatsApp, envíos a todo México.',
  },
  '/estados': {
    title: 'Playeras personalizadas en los 32 estados de México | Jolly Print',
    description: 'Personalizamos playeras, sudaderas, gorras y uniformes con envío a los 32 estados de México. Encuentra tu estado y cotiza por WhatsApp.',
  },
  '/carrito': {
    title: 'Mi cotización | Jolly Print',
    description: 'Revisa tus prendas y servicios y envía tu cotización por WhatsApp.',
    noindex: true,
  },
  '/aviso-de-privacidad': {
    title: 'Aviso de privacidad | Jolly Print',
    description: 'Aviso de privacidad de Jolly Print: qué datos recabamos, para qué los usamos y cómo ejercer tus derechos ARCO.',
  },
};

const NOT_FOUND = { title: 'Página no encontrada | Jolly Print', description: DEFAULT.description, noindex: true };

const estadoMeta = (estado) => {
  const isLocal = estado.slug === 'nuevo-leon';
  const near = isLocal ? 'Recolección en Monterrey' : `Envíos a ${estado.cities.slice(0, 3).join(', ')}`;
  return {
    title: `Playeras personalizadas en ${estado.name} | Jolly Print`,
    description: `Playeras, sudaderas, gorras y uniformes personalizados con DTF, bordado y sublimación en ${estado.name}. DTF por metro de 59 cm. ${near} y todo el estado. Cotiza gratis por WhatsApp.`,
  };
};

export const routeMeta = (pathname) => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (STATIC[path]) return { ...STATIC[path], path };
  const match = path.match(/^\/estados\/([^/]+)$/);
  const estado = match && findEstado(match[1]);
  if (estado) return { ...estadoMeta(estado), path };
  return { ...NOT_FOUND, path, notFound: true };
};

export const PRERENDER_PATHS = [
  ...Object.keys(STATIC),
  ...estados.map((e) => `/estados/${e.slug}`),
];

export const SITEMAP_PATHS = PRERENDER_PATHS.filter((p) => !STATIC[p]?.noindex);

export const localBusinessJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/logo.png`,
  telephone: `+${BUSINESS.whatsapp}`,
  description: DEFAULT.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'C. Julian Villagran #469, Col. Centro',
    addressLocality: 'Monterrey',
    addressRegion: 'Nuevo León',
    postalCode: '64000',
    addressCountry: 'MX',
  },
  areaServed: { '@type': 'Country', name: 'México' },
  sameAs: [BUSINESS.facebook, BUSINESS.instagram],
});
