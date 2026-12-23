import { estados, findEstado } from './data/estados';
import { ciudades, findCiudad } from './data/ciudades';
import { tituloCiudad, descripcionCiudad } from './data/ciudadPages';
import { servicePages, findServicePage } from './data/servicePages';
import { guias, findGuia, GUIAS_PUBLISHED } from './data/guias';
import { INDEXABLES } from './data/indexables';
import { BUSINESS, ESCALONES_METRO } from './config';

// Change this single value when the custom domain is connected.
export const SITE_URL = 'https://jollyprint.com.mx';

const DEFAULT = {
  title: 'Bordados, DTF, DTF UV y sublimación en Monterrey | Jolly Print',
  description:
    'Bordados, impresión DTF, DTF UV y sublimación en playeras, gorras, sudaderas y uniformes. DTF por metro de 58 cm en Monterrey. Cotiza gratis por WhatsApp. Envíos a todo México.',
};

const STATIC = {
  '/': DEFAULT,
  '/catalogo': {
    title: 'Catálogo de prendas personalizables | Jolly Print',
    description: 'Playeras, sudaderas, gorras, camisas y uniformes listos para personalizar con DTF, bordado o sublimación. Arma tu carrito y envíalo por WhatsApp.',
  },
  '/servicios': {
    title: 'DTF por metro, estampado y bordado en tu prenda | Jolly Print',
    description: 'Venta de DTF por metro de 58 cm de ancho y personalización de tus propias prendas con estampado DTF o bordado. Cotiza por WhatsApp, envíos a todo México.',
  },
  '/estados': {
    title: 'Envíos a los 32 Estados: DTF, Playeras y Uniformes | Jolly Print',
    description: 'Imprimimos en Monterrey y enviamos por paquetería a los 32 estados. Busca tu ciudad, conoce cómo funciona el envío y cotízalo por WhatsApp con tu código postal.',
  },
  '/carrito': {
    title: 'Carrito | Jolly Print',
    description: 'Revisa tus prendas y servicios y envía tu carrito por WhatsApp.',
    noindex: true,
  },
  '/guias': {
    title: 'Guías de personalización textil: DTF, bordado y sublimación | Jolly Print',
    description: 'Aprende a elegir entre DTF, sublimación, serigrafía y bordado, a preparar tus archivos para impresión y a cuidar tus prendas personalizadas.',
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
    description: `Playeras, sudaderas, gorras y uniformes personalizados con DTF, bordado y sublimación en ${estado.name}. DTF por metro de 58 cm. ${near} y todo el estado. Cotiza gratis por WhatsApp.`,
  };
};

const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: SITE_URL + path,
  })),
});

const MEXICO = { '@type': 'Country', name: 'México' };
// Servicios enfocados en Monterrey; los demás se anuncian para todo el país.
const LOCALES = ['bordado-computarizado', 'uniformes-empresariales', 'impresion-dtf'];

const provider = { '@type': 'LocalBusiness', name: BUSINESS.name, url: SITE_URL };

const estadosJsonLd = () => [
  breadcrumbs([['Inicio', '/'], ['Envíos por estado', '/estados']]),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Envío de DTF por metro y ropa personalizada',
    serviceType: 'Impresión DTF y personalización textil con envío por paquetería',
    description: STATIC['/estados'].description,
    provider,
    areaServed: estados.map((e) => ({ '@type': 'State', name: e.name, containedInPlace: MEXICO })),
    url: `${SITE_URL}/estados`,
  },
];

const ofertasMetro = ESCALONES_METRO.map(({ desde, precio }) => ({
  '@type': 'Offer',
  price: precio,
  priceCurrency: 'MXN',
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    price: precio,
    priceCurrency: 'MXN',
    unitCode: 'MTR',
    valueAddedTaxIncluded: false,
    eligibleQuantity: { '@type': 'QuantitativeValue', minValue: desde, unitCode: 'MTR' },
  },
}));

export const routeMeta = (pathname) => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === '/') return { ...STATIC['/'], path, jsonLd: [localBusinessJsonLd()] };
  if (path === '/estados') return { ...STATIC[path], path, jsonLd: estadosJsonLd() };
  if (STATIC[path]) return { ...STATIC[path], path };

  const service = findServicePage(path.slice(1));
  if (service) {
    return {
      title: service.title,
      description: service.description,
      path,
      jsonLd: [
        breadcrumbs([['Inicio', '/'], ['Servicios', '/servicios'], [service.nav, path]]),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.nav,
          serviceType: service.nav,
          description: service.description,
          provider,
          areaServed: LOCALES.includes(service.slug) ? [{ '@type': 'City', name: 'Monterrey' }, MEXICO] : MEXICO,
          url: SITE_URL + path,
          ...(service.slug === 'dtf-por-metro' && { offers: ofertasMetro }),
        },
      ],
    };
  }

  const guiaMatch = path.match(/^\/guias\/([^/]+)$/);
  const guia = guiaMatch && findGuia(guiaMatch[1]);
  if (guia) {
    return {
      title: guia.title,
      description: guia.description,
      path,
      ogType: 'article',
      jsonLd: [
        breadcrumbs([['Inicio', '/'], ['Guías', '/guias'], [guia.h1, path]]),
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guia.h1,
          description: guia.description,
          datePublished: GUIAS_PUBLISHED,
          dateModified: GUIAS_PUBLISHED,
          author: { '@type': 'Organization', name: BUSINESS.name, url: SITE_URL },
          publisher: { '@type': 'Organization', name: BUSINESS.name, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
          image: `${SITE_URL}/og-image.jpg`,
          mainEntityOfPage: SITE_URL + path,
        },
      ],
    };
  }

  const match = path.match(/^\/estados\/([^/]+)$/);
  const estado = match && findEstado(match[1]);
  if (estado) {
    return {
      ...estadoMeta(estado),
      path,
      noindex: !(path in INDEXABLES),
      jsonLd: [breadcrumbs([['Inicio', '/'], ['Envíos por estado', '/estados'], [estado.name, path]])],
    };
  }

  const ciudadMatch = path.match(/^\/estados\/([^/]+)\/([^/]+)$/);
  const ciudad = ciudadMatch && findCiudad(ciudadMatch[1], ciudadMatch[2]);
  if (ciudad) {
    const description = descripcionCiudad(ciudad);
    return {
      title: tituloCiudad(ciudad),
      noindex: !ciudad.indexar,
      description,
      path,
      jsonLd: [
        breadcrumbs([['Inicio', '/'], ['Envíos por estado', '/estados'], [ciudad.estado.name, `/estados/${ciudad.estado.slug}`], [ciudad.name, path]]),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `Uniformes con impresión DTF en ${ciudad.lugar}`,
          serviceType: 'Uniformes con impresión DTF',
          description,
          provider,
          areaServed: { '@type': 'City', name: ciudad.name },
          url: SITE_URL + path,
        },
      ],
    };
  }
  return { ...NOT_FOUND, path, notFound: true };
};

export const PRERENDER_PATHS = [
  ...Object.keys(STATIC),
  ...servicePages.map((p) => `/${p.slug}`),
  ...guias.map((g) => `/guias/${g.slug}`),
  ...estados.map((e) => `/estados/${e.slug}`),
  ...ciudades.map((c) => c.path),
];


const localBusinessJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/logo.png`,
  telephone: `+${BUSINESS.telefono}`,
  contactPoint: { '@type': 'ContactPoint', name: 'WhatsApp', contactType: 'customer service', telephone: `+${BUSINESS.whatsapp}`, url: `https://wa.me/${BUSINESS.whatsapp}` },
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

// Last: routeMeta relies on helpers defined above.
export const SITEMAP_PATHS = PRERENDER_PATHS.filter((p) => !routeMeta(p).noindex);
