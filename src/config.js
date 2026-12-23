import { formatMetros } from './utils/film.js';

export const BUSINESS = {
  name: 'Jolly Print',
  whatsapp: '528123955473',
  whatsappDisplay: '81 2395 5473',
  facebook: 'https://www.facebook.com/JollyPrintDTF',
  instagram: 'https://www.instagram.com/jolly_print/',
  address: ['Julián Villagrán 469, Col. Centro', 'Monterrey, N.L., México. C.P. 64000'],
};

export const QUOTE_INTRO = 'Vi tu página en internet y quiero cotizar';

export const PRECIO_METRO = 250;
export const formatPesos = (n) => `$${n.toLocaleString('es-MX')} MXN`;
export const PRECIO_METRO_TEXTO = `${formatPesos(PRECIO_METRO)} por metro, más IVA`;
export const ENTREGA_TEXTO =
  'La entrega normal es en 1 semana. Si te urge, también lo hacemos, pero lleva otro precio: dinos para qué día lo necesitas y te lo cotizamos aparte.';

export const whatsappUrl = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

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
