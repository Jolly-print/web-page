export const BUSINESS = {
  name: 'Jolly Print',
  whatsapp: '528130792643',
  whatsappDisplay: '81 3079 2643',
  facebook: 'https://www.facebook.com/JollyPrintDTF',
  instagram: 'https://www.instagram.com/jolly_print/',
  address: ['C. Julian Villagran #469, Col. Centro', 'Monterrey, N.L., México. C.P. 64000'],
};

export const QUOTE_INTRO = 'Vi tu página en internet y quiero cotizar';

export const whatsappUrl = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

export const buildCartMessage = (cart, estado) => {
  const lines = [`${QUOTE_INTRO} los siguientes productos:`, ''];
  cart.forEach((item, i) => {
    lines.push(`${i + 1}. *${item.quantity}x ${item.name}*`);
    lines.push(`   Talla: ${item.size} | Color: ${item.color} | Técnica: ${item.technique}`);
  });
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  lines.push('', `Total de piezas: ${total}`);
  if (estado) lines.push(`Envío a: ${estado}`);
  lines.push(
    '',
    'Entiendo que la personalización lleva un cobro único de digitalización / ponchado del diseño.',
    'Quedo atento(a) a la cotización. ¡Gracias!'
  );
  return lines.join('\n');
};
