import { ENTREGA_TEXTO, PRECIO_METRO_TEXTO } from '../config';

export const faqGeneral = [
  { q: '¿Cómo hago mi pedido?', a: 'Agrega las prendas al carrito eligiendo talla, color y técnica. Al dar clic en "Enviar carrito por WhatsApp" se abre un mensaje con todo tu pedido y te respondemos con el precio final.' },
  { q: '¿Cuánto cuesta?', a: `El DTF por metro cuesta ${PRECIO_METRO_TEXTO.replace(' por metro', '')}. En prendas personalizadas el precio depende de la técnica, el tamaño del diseño y la cantidad de piezas, así que cotizamos cada pedido. Todos los precios son más IVA.` },
  { q: '¿Puedo pagar en línea?', a: 'Sí, el DTF por metro, si ya tienes tu archivo listo y recoges en el taller. Pagas en Mercado Pago desde el carrito. Para envíos, prendas y bordado te damos el precio por WhatsApp.' },
  { q: '¿En cuánto tiempo entregan? ¿Toman urgentes?', a: ENTREGA_TEXTO },
  { q: '¿Hay algún cargo adicional?', a: 'Toda personalización requiere un cobro único de digitalización o ponchado de tu diseño. Va incluido en el precio que te damos y solo se paga una vez por diseño. Los precios no incluyen IVA.' },
  { q: '¿Hacen envíos fuera de Monterrey?', a: 'Sí, enviamos a los 32 estados de la República por paquetería. También puedes recoger tu pedido en nuestro punto en el Centro de Monterrey.' },
  { q: '¿Qué técnica me conviene?', a: 'DTF para diseños a todo color, bordado para uniformes y gorras, y sublimación para prendas deportivas claras de poliéster. Te asesoramos sin costo.' },
  { q: '¿Venden DTF por metro o personalizan mis propias prendas?', a: 'Sí. Vendemos DTF por metro de 58 cm de ancho, y también estampamos con DTF o bordamos las prendas que tú nos traes. Encuéntralo en el menú Servicios.' },
];
