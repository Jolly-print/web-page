import { formatMetros } from './utils/film.js';

export const BUSINESS = {
  name: 'Jolly Print',
  whatsapp: '528123955473',
  whatsappDisplay: '81 2395 5473',
  telefono: '528119901732',
  telefonoDisplay: '81 1990 1732',
  horario: 'lunes a viernes de 9:00 a 18:00 y sábado de 10:00 a 15:00',
  fichaGoogle: 'https://www.google.com/maps/place/?q=place_id:ChIJ33rfRSm_YoYRdwXw4XzZDYg',
  facebook: 'https://www.facebook.com/JollyPrintDTF',
  instagram: 'https://www.instagram.com/jolly_print/',
  address: ['Julián Villagrán 469, Col. Centro', 'Monterrey, N.L., México. C.P. 64000'],
};

export const QUOTE_INTRO = 'Vi tu página en internet y quiero cotizar';

// DTF por metro (58 × 100 cm), en pesos y sin IVA. Cada escalón vale desde esos metros hasta el siguiente.
export const ESCALONES_METRO = [
  { desde: 1, precio: 200 },
  { desde: 5, precio: 180 },
  { desde: 10, precio: 150 },
];
export const PRECIO_METRO = ESCALONES_METRO[0].precio;
export const formatPesos = (n) => `$${n.toLocaleString('es-MX')} MXN`;
export const PRECIO_METRO_TEXTO = `${formatPesos(PRECIO_METRO)} por metro, más IVA`;
export const VOLUMEN_METRO_TEXTO = `Baja a ${ESCALONES_METRO.slice(1).map((e) => `${formatPesos(e.precio)} por metro desde ${e.desde} metros`).join(' y a ')}.`;
export const ENTREGA_TEXTO =
  'La entrega normal de prendas y bordado es en 1 semana. Si te urge, también lo hacemos, pero lleva otro precio: dinos para qué día lo necesitas y te lo cotizamos aparte.';

export const whatsappUrl = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

export const envioMessage = (producto, cp) => `${QUOTE_INTRO} ${producto} con envío al código postal ${cp}.`;

export const formatQty = (quantity, unit) =>
  unit === 'm' ? `${quantity} ${quantity === 1 ? 'metro' : 'metros'}` : `${quantity} ${quantity === 1 ? 'pieza' : 'piezas'}`;

export const cartTotals = (cart) => ({
  piezas: cart.filter((i) => i.unit !== 'm').reduce((sum, i) => sum + i.quantity, 0),
  metros: cart.filter((i) => i.unit === 'm').reduce((sum, i) => sum + i.quantity, 0),
});

// cotizacion: la de cotizarCarrito (utils/precios.js).
export const buildCartMessage = (cart, estado, { unitarios, total, porCotizar }) => {
  const lines = [`${QUOTE_INTRO} lo siguiente:`, ''];
  cart.forEach((item, i) => {
    lines.push(`${i + 1}. *${item.name}* (${formatQty(item.quantity, item.unit)})`);
    const opts = Object.entries(item.options).map(([k, v]) => `${k}: ${v}`).join(' | ');
    if (opts) lines.push(`   ${opts}`);
    lines.push(unitarios[i] ? `   ${formatPesos(unitarios[i])} c/u = ${formatPesos(unitarios[i] * item.quantity)}` : '   Precio por cotizar');
  });
  const { piezas, metros } = cartTotals(cart);
  lines.push('');
  if (piezas) lines.push(`Total de piezas: ${piezas}`);
  if (metros) lines.push(`Total de DTF: ${formatQty(metros, 'm')}`);
  if (total) lines.push(`Total estimado: ${formatPesos(total)} + IVA${porCotizar ? ', más lo que falta cotizar' : ''}`);
  if (estado) lines.push(`Envío a: ${estado}`);
  lines.push(
    '',
    'Entiendo que la personalización lleva un cobro único de digitalización / ponchado del diseño.',
    'Quedo atento(a) al precio final. ¡Gracias!'
  );
  return lines.join('\n');
};

export const filmMessage = ({ ancho, alto, piezas }, metros) =>
  [
    `${QUOTE_INTRO} DTF por metro:`,
    '',
    `Medida: ${ancho} × ${alto} cm`,
    `Cantidad: ${formatQty(piezas, 'pzas')}`,
    `Film de 58 cm: ${formatMetros(metros)} (estimado)`,
    '',
    'Adjunto mi archivo en este chat.',
  ].join('\n');

// Tags to configure: the main tag plus the Ads account behind the conversion, so a GA4 tag still reports Ads conversions.
export const googleTagIds = (tagId, adsConversion) => {
  const adsId = adsConversion?.split('/')[0];
  return [...new Set([tagId, adsId].filter(Boolean))];
};
