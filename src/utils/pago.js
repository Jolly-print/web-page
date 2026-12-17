import { PRECIO_METRO } from '../config.js';

export const PAGABLE_ID = 'dtf-por-metro';
export const ARCHIVO_LISTO = 'Ya tengo mi archivo listo';
export const METROS_MAX = 500;
const IVA = 0.16;

export const PRECIO_METRO_CON_IVA = Math.round(PRECIO_METRO * (1 + IVA) * 100) / 100;

export const metrosValidos = (metros) => Number.isInteger(metros) && metros >= 1 && metros <= METROS_MAX;

// Solo se cobra en línea lo que ya tiene precio final: DTF por metro, con archivo listo y recogido en el taller.
export const sePuedePagar = (cart, estado) =>
  !estado &&
  cart.length > 0 &&
  cart.every((i) => i.id === PAGABLE_ID && i.options.Archivo === ARCHIVO_LISTO) &&
  metrosValidos(cart.reduce((suma, i) => suma + i.quantity, 0));

export const desglose = (metros) => {
  const subtotal = metros * PRECIO_METRO;
  const total = metros * PRECIO_METRO_CON_IVA;
  return { subtotal, iva: total - subtotal, total };
};

const ESTADOS_PENDIENTES = ['pending', 'in_process', 'in_mediation', 'authorized'];

// Lee los datos con los que Mercado Pago regresa al cliente a /pedido.
export const leerRegreso = (search) => {
  const datos = new URLSearchParams(search);
  const estado = datos.get('status') || datos.get('collection_status');
  return {
    resultado: estado === 'approved' ? 'aprobado' : ESTADOS_PENDIENTES.includes(estado) ? 'pendiente' : 'sin-pago',
    folio: datos.get('external_reference') || '',
    operacion: datos.get('payment_id') || datos.get('collection_id') || '',
  };
};
