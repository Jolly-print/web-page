import { BUSINESS, ENTREGA_TEXTO, PRECIO_METRO, PRECIO_METRO_TEXTO, VOLUMEN_METRO_TEXTO, formatPesos } from '../config.js';
import { precioPieza, seccionPrecios } from '../utils/precios.js';
import { productsData } from './products.js';
import { calcularFilm } from '../utils/film.js';

const PLAYERA = productsData.find((p) => p.id === 7);

export const tituloCiudad = ({ lugar }) => `Venta De Uniformes Con Impresión DTF En ${lugar} Precio`;

const esLocal = (c) => c.estado.slug === 'nuevo-leon';
// Las indexadas de Nuevo León solo ofrecen recolección: todavía no hay datos de entrega a domicilio.
const soloRecoge = (c) => c.indexar && esLocal(c);
const oEnvio = (c, texto) => (soloRecoge(c) ? '' : texto);
const conEstado = ({ name, estado }) => (name === estado.name ? name : `${name}, ${estado.name}`);

export const descripcionCiudad = (c) =>
  `Uniformes con impresión DTF en ${conEstado(c)}: DTF por metro a ${formatPesos(PRECIO_METRO)} más IVA, tabla de precios por diseño y tela, bordado y sublimación. ${esLocal(c) ? `Recoge en Monterrey${oEnvio(c, ' o pide envío')}` : 'Envío por paquetería'}.`;

export const piezasPorMetro = (ancho, alto) => {
  let piezas = 0;
  while (calcularFilm({ ancho, alto, piezas: piezas + 1 }).metros === 1) piezas += 1;
  return piezas;
};

const filaDtf = (nombre, ancho, alto) => {
  const piezas = piezasPorMetro(ancho, alto);
  return [
    `${nombre} (${ancho} × ${alto} cm)`,
    `${formatPesos(PRECIO_METRO)} + IVA`,
    `$${(PRECIO_METRO / piezas).toFixed(2)} + IVA (caben ${piezas})`,
    'Impresión DTF',
    'Algodón, poliéster y mezclas',
  ];
};

const TABLA = {
  head: ['Diseño', 'Precio por metro', 'Costo aprox. por diseño', 'Tipo de grabado', 'Tela'],
  rows: [
    filaDtf('Logo chico', 10, 10),
    filaDtf('Diseño carta', 21.5, 28),
    filaDtf('Diseño tabloide', 28, 43),
    ['Varios diseños en un metro', `${formatPesos(PRECIO_METRO)} + IVA`, 'Según cuántos quepan', 'Impresión DTF', 'Algodón, poliéster y mezclas'],
    ['Logo bordado', 'No se vende por metro', 'Se cotiza por pieza', 'Bordado computarizado', 'Polos, camisas, gorras y sudaderas'],
    ['Diseño sublimado', 'Se cotiza', 'Se cotiza por pieza', 'Sublimación', 'Poliéster blanco o claro'],
    ['Logo en vasos o termos', 'Se cotiza', 'Se cotiza por pieza', 'DTF UV', 'No va en tela: superficies rígidas'],
  ],
};

const IMAGENES = [
  ['/polo_pique.png', 'Polo azul marino para uniforme con impresión DTF'],
  ['/chaleco_seguridad.png', 'Chaleco de seguridad para uniforme con logo en DTF'],
  ['/camisa_oxford.png', 'Camisa Oxford celeste para uniforme de oficina con logo'],
  ['/playera_basica.png', 'Playera blanca para uniforme con impresión DTF'],
];

// Una respuesta por cada tema de busquedas.js.
const RESPUESTAS = {
  escolares: (c) => ({
    q: `¿Hacen uniformes escolares en ${c.lugar}?`,
    a: 'Sí, personalizamos playeras, polos y sudaderas con el escudo de la escuela, en DTF o bordado, y también playeras de generación. Mándanos el escudo y la lista de tallas para cotizar.',
  }),
  medicos: (c) => ({
    q: `¿Personalizan uniformes médicos y quirúrgicos en ${c.lugar}?`,
    a: 'Sí, bordamos o estampamos el logo y el nombre en filipinas y batas. No las tenemos en el catálogo, así que nos puedes mandar las tuyas.',
  }),
  deportivos: (c) => ({
    q: `¿Dónde hacer uniformes deportivos y de futbol en ${c.lugar}?`,
    a: 'Los hacemos con sublimación sobre playera dry-fit clara de poliéster, o con DTF si la tela es oscura. Mándanos el diseño, los nombres, los números y las tallas de tu equipo.',
  }),
  industriales: (c) => ({
    q: `¿Tienen uniformes industriales para empresas de ${c.lugar}?`,
    a: 'Sí: chalecos de seguridad, camisas, polos, playeras y gorras con el logo de tu empresa. El bordado es lo más usado en polos y camisas, y el DTF conviene en logos con muchos colores.',
  }),
  urgentes: (c) => ({ q: `¿Hacen uniformes express o urgentes para ${c.lugar}?`, a: `${ENTREGA_TEXTO}${oEnvio(c, ' El tiempo de envío es aparte.')}` }),
  uv: (c) => ({
    q: `¿Tienen DTF UV en ${c.lugar}?`,
    a: 'Sí. El DTF UV es para superficies rígidas, como vasos y termos, no para tela. Para uniformes se usa DTF textil. El DTF UV se cotiza por WhatsApp.',
  }),
  centro: (c) => ({
    q: `¿Tienen tienda en el centro de ${c.lugar}?`,
    a:
      c.name === 'Monterrey'
        ? 'Sí, nuestro punto de recolección está en Julián Villagrán 469, Col. Centro, Monterrey.'
        : `No tenemos local en ${c.lugar}. Nuestro taller está en el Centro de Monterrey: cotizas por WhatsApp y ${esLocal(c) ? `recoges ahí${oEnvio(c, ' o te lo enviamos')}` : 'te enviamos el pedido por paquetería'}.`,
  }),
  playeras: (c) => ({
    q: `¿Dónde hacer playeras personalizadas en ${c.lugar}?`,
    a: 'Con nosotros, desde una pieza en DTF. Elige la playera en el catálogo o mándanos la tuya, comparte tu diseño por WhatsApp y te damos el precio.',
  }),
  bordados: (c) => ({
    q: `¿Cuánto cuestan los bordados en ${c.lugar}?`,
    a: 'El bordado se cotiza por pieza según el tamaño del logo y la cantidad, no por metro. El ponchado de tu logo se paga una sola vez por diseño.',
  }),
  dtf: (c) => ({
    q: `¿Cuánto cuesta la impresión DTF por metro en ${c.lugar}?`,
    a: `${PRECIO_METRO_TEXTO}. ${VOLUMEN_METRO_TEXTO} El film mide 58 cm de ancho y puedes acomodar varios diseños en el mismo metro. ${esLocal(c) ? 'Puedes recogerlo en Monterrey.' : 'El envío se cotiza aparte.'}`,
  }),
};

const faqCiudad = (c) => {
  // dtf y bordados van siempre: son los precios que promete el título.
  const temas = [...new Set([...c.busquedas, 'dtf', 'bordados'])];
  return [
    {
      q: `¿Qué precio tienen los uniformes con impresión DTF en ${c.lugar}?`,
      a: `Con impresión, la playera de cuello redondo cuesta ${formatPesos(precioPieza(PLAYERA, 1))} más IVA por una pieza y baja hasta ${formatPesos(PLAYERA.minimo)} en 100 o más. La tabla de esta página trae todas las prendas. Si solo necesitas el film para plancharlo tú, cuesta ${PRECIO_METRO_TEXTO}. ${VOLUMEN_METRO_TEXTO}`,
    },
    ...temas.map((t) => RESPUESTAS[t](c)),
    {
      q: `¿Cómo recibo mi pedido en ${c.lugar}?`,
      a: esLocal(c)
        ? `Lo recoges en nuestro punto en el Centro de Monterrey${oEnvio(c, ' o te lo enviamos a domicilio')}.`
        : 'Por paquetería, en tu negocio o casa. Junto con el precio te decimos el costo y el tiempo de envío.',
    },
  ];
};

const RECOLECCION = {
  h2: 'Recoge tu pedido en el taller',
  list: [`Dirección: ${BUSINESS.address.join(', ')}`, `Horario: ${BUSINESS.horario}`],
  contacto: true,
};

// Página con la forma que espera ServicePage.
export const ciudadPage = (c, indice) => {
  const [img, alt] = IMAGENES[indice % IMAGENES.length];
  const entrega = esLocal(c) ? `Recoge en Monterrey${oEnvio(c, ' o pide envío')}` : `Envío a ${c.name}`;
  return {
    nav: `Uniformes con impresión DTF en ${c.lugar}`,
    breadcrumbs: [
      { label: 'Inicio', to: '/' },
      { label: 'Estados', to: '/estados' },
      { label: c.estado.name, to: `/estados/${c.estado.slug}` },
      { label: c.name },
    ],
    eyebrow: conEstado(c),
    h1: tituloCiudad(c),
    intro: `Uniformes para empresas, escuelas y equipos de ${c.name} con tu logo en DTF, bordado o sublimación. ${
      esLocal(c)
        ? 'Los hacemos en nuestro taller en el Centro de Monterrey.'
        : 'Los hacemos en nuestro taller en Monterrey y te los enviamos por paquetería.'
    }`,
    bullets: [`DTF a ${formatPesos(PRECIO_METRO)} por metro + IVA`, entrega, 'Entrega normal en 1 semana'],
    img,
    imgAlt: `${alt} en ${c.lugar}`,
    waTopic: `uniformes con impresión DTF en ${conEstado(c)}`,
    sections: [
      seccionPrecios(c.lugar),
      ...(soloRecoge(c) ? [RECOLECCION] : []),
      {
        h2: `Precio de la impresión DTF por metro en ${c.lugar}`,
        p: [`El metro de film DTF cuesta lo mismo sin importar cuántos colores lleve tu diseño o la tela. ${VOLUMEN_METRO_TEXTO} También cuenta cuántos diseños caben: mientras más chicos, menos cuesta cada uno.`],
        table: TABLA,
        nota: 'Tabla calculada con el precio de 1 metro. El costo por diseño es aproximado, con 1 cm de separación, y corresponde solo al film impreso: no incluye la prenda, el planchado ni el envío.',
      },
      {
        h2: `Uniformes que personalizamos para ${c.lugar}`,
        items: [
          { h3: 'Uniformes para empresas', p: 'Polos, camisas, gorras y chalecos con el logo de tu negocio.' },
          { h3: 'Uniformes escolares', p: 'Playeras, polos y sudaderas con el escudo de la escuela o para tu generación.' },
          { h3: 'Uniformes deportivos', p: 'Playeras dry-fit para equipos, ligas y torneos.' },
        ],
        catalog: true,
      },
      {
        h2: '¿DTF, bordado o sublimación?',
        items: [
          { h3: 'Impresión DTF', p: 'Para logos a todo color, en algodón, poliéster y mezclas, sobre prendas claras u oscuras.' },
          { h3: 'Bordado computarizado', p: 'Para polos, camisas y gorras. Da textura y dura años.' },
          { h3: 'Sublimación', p: 'Para ropa deportiva de poliéster blanca o clara. No se siente al tacto.' },
        ],
        guide: 'dtf-vs-sublimacion-vs-serigrafia-vs-bordado',
      },
    ],
    faq: faqCiudad(c),
    faqTitulo: `Lo que más se pregunta en ${c.lugar}`,
    related: ['uniformes-empresariales', 'impresion-dtf', 'bordado-computarizado'],
  };
};
