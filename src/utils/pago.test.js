import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ARCHIVO_LISTO, desglose, leerRegreso, METROS_MAX, sePuedePagar } from './pago.js';

const dtf = (quantity, Archivo = ARCHIVO_LISTO) => ({ id: 'dtf-por-metro', quantity, options: { Archivo } });

test('el desglose suma 16% de IVA', () => {
  assert.deepEqual(desglose(1), { subtotal: 250, iva: 40, total: 290 });
  assert.deepEqual(desglose(3), { subtotal: 750, iva: 120, total: 870 });
});

test('solo se paga en línea el DTF con archivo listo que se recoge en el taller', () => {
  assert.equal(sePuedePagar([dtf(2), dtf(1)], ''), true);
  assert.equal(sePuedePagar([], ''), false);
  assert.equal(sePuedePagar([dtf(2)], 'Jalisco'), false);
  assert.equal(sePuedePagar([dtf(2, 'Necesito que acomoden mis diseños')], ''), false);
  assert.equal(sePuedePagar([dtf(2), { id: 7, quantity: 1, options: {} }], ''), false);
  assert.equal(sePuedePagar([dtf(METROS_MAX + 1)], ''), false);
});

test('el regreso de Mercado Pago distingue aprobado, pendiente y sin pago', () => {
  assert.deepEqual(leerRegreso('?status=approved&external_reference=JP-1&payment_id=9'), { resultado: 'aprobado', folio: 'JP-1', operacion: '9' });
  assert.equal(leerRegreso('?status=in_process').resultado, 'pendiente');
  for (const q of ['?status=rejected', '?status=null', '']) assert.equal(leerRegreso(q).resultado, 'sin-pago');
});
