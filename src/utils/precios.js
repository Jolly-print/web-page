import { PRECIO_METRO, formatPesos } from '../config.js';
import { productsData } from '../data/products.js';

// Piezas en el carrito (sumando todas las prendas) y qué parte del descuento máximo dan.
export const ESCALONES = [
  { desde: 1, parte: 0 },
  { desde: 6, parte: 0.2 },
  { desde: 12, parte: 0.4 },
  { desde: 25, parte: 0.6 },
  { desde: 50, parte: 0.8 },
  { desde: 100, parte: 1 },
];

// Los precios publicados son con impresión; lisa y bordado se cotizan.
export const CON_PRECIO = ['DTF', 'Sublimación'];

export const escalonDe = (piezas) => ESCALONES.findLast((e) => piezas >= e.desde) || ESCALONES[0];
export const siguienteEscalon = (piezas) => ESCALONES.find((e) => e.desde > Math.max(piezas, 1));

// Redondea hacia arriba a $5: nunca queda por debajo del mínimo.
export const precioPieza = ({ precio, minimo }, piezas) =>
  Math.ceil((precio - (precio - minimo) * escalonDe(piezas).parte) / 5) * 5;

const prendaDe = (item) => productsData.find((p) => p.id === item.id);

export const piezasMayoreo = (cart) => cart.filter(prendaDe).reduce((sum, i) => sum + i.quantity, 0);

export const cotizarCarrito = (cart) => {
  const piezas = piezasMayoreo(cart);
  const unitarios = cart.map((item) => {
    if (item.id === 'dtf-por-metro') return PRECIO_METRO;
    const prenda = prendaDe(item);
    return prenda && CON_PRECIO.includes(item.options.Técnica) ? precioPieza(prenda, piezas) : null;
  });
  const suma = (precios) => cart.reduce((sum, item, i) => sum + (precios[i] || 0) * item.quantity, 0);
  const total = suma(unitarios);
  const normal = suma(cart.map((item, i) => unitarios[i] && (prendaDe(item)?.precio ?? unitarios[i])));
  return { piezas, unitarios, total, ahorro: normal - total, porCotizar: unitarios.includes(null) };
};

const pesos = (n) => `$${n.toLocaleString('es-MX')}`;

export const seccionPrecios = (lugar) => ({
  h2: `Precios por producto en ${lugar}`,
  p: [
    `Mientras más prendas agregas al carrito, menos pagas por cada una. Cuentan todas juntas, aunque sean distintas. El DTF por metro cuesta ${formatPesos(PRECIO_METRO)} por metro.`,
  ],
  table: {
    head: ['Prenda con impresión', ...ESCALONES.map((e) => (e.desde === 1 ? '1 pieza' : `${e.desde}+`))],
    rows: productsData.map((p) => [p.name, ...ESCALONES.map((e) => pesos(precioPieza(p, e.desde)))]),
  },
  nota: 'Precio por pieza en MXN, más IVA, con impresión. El bordado, las prendas lisas y el envío se cotizan aparte.',
  catalog: true,
});
