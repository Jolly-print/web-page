import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productsData } from '../data/products.js';
import { ESCALONES, avisoMetros, cotizarCarrito, precioMetro, precioPieza, siguienteEscalon } from './precios.js';

const prenda = (id) => productsData.find((p) => p.id === id);
const linea = (id, quantity, Técnica = 'DTF') => ({ id, quantity, options: { Técnica } });

test('precios y mínimos que dio el taller', () => {
  for (const [id, precio, minimo] of [[7, 250, 120], [8, 450, 320], [3, 450, 320], [9, 210, 120], [13, 350, 350]]) {
    assert.equal(precioPieza(prenda(id), 1), precio);
    assert.equal(precioPieza(prenda(id), 100), minimo);
    assert.equal(precioPieza(prenda(id), 100000), minimo);
  }
});

test('en cada escalón baja el precio de todas las prendas, sin pasar del mínimo', () => {
  for (const p of productsData) {
    const precios = ESCALONES.map((e) => precioPieza(p, e.desde));
    precios.forEach((n, i) => assert.ok(n >= p.minimo && (i === 0 || n < precios[i - 1] || p.minimo === p.precio), `${p.name} ${precios}`));
  }
});

test('el escalón cambia justo en la pieza que toca', () => {
  assert.equal(precioPieza(prenda(7), 5), 250);
  assert.equal(precioPieza(prenda(7), 6), 225);
  assert.equal(siguienteEscalon(0).desde, 6);
  assert.equal(siguienteEscalon(6).desde, 12);
  assert.equal(siguienteEscalon(100), undefined);
});

test('el carrito junta prendas distintas; metros y servicios no cuentan como prendas', () => {
  const c = cotizarCarrito([linea(7, 4), linea(9, 2), { id: 'dtf-por-metro', quantity: 3, options: {} }]);
  assert.equal(c.piezas, 6);
  assert.deepEqual(c.unitarios, [225, 195, 200]);
  assert.equal(c.total, 4 * 225 + 2 * 195 + 600);
  assert.equal(c.ahorro, 4 * 25 + 2 * 15);
  assert.equal(c.porCotizar, false);
});

test('bordado, lisa y servicios se cotizan, no salen gratis', () => {
  const c = cotizarCarrito([linea(5, 6, 'Bordado'), linea(7, 1), { id: 'bordado-tu-prenda', quantity: 9, options: {} }]);
  assert.deepEqual(c.unitarios, [null, 225, null]);
  assert.equal(c.piezas, 7);
  assert.equal(c.porCotizar, true);
});

// Precios de prueba, no los del taller: solo comprueban los cortes.
const DE_PRUEBA = [{ desde: 1, precio: 100 }, { desde: 5, precio: 90 }, { desde: 10, precio: 80 }, { desde: 50, precio: 70 }];

test('el DTF cambia de precio justo en 5, 10 y 50 metros y avisa cuánto falta', () => {
  assert.deepEqual([1, 4, 5, 9, 10, 49, 50, 500].map((m) => precioMetro(m, DE_PRUEBA)), [100, 100, 90, 90, 80, 80, 70, 70]);
  assert.equal(avisoMetros(1, DE_PRUEBA), 'Agrega 4 metros más y cada metro te sale en $90 MXN.');
  assert.equal(avisoMetros(4, DE_PRUEBA), 'Agrega 1 metro más y cada metro te sale en $90 MXN.');
  assert.equal(avisoMetros(5, DE_PRUEBA), 'Agrega 5 metros más y cada metro te sale en $80 MXN.');
  assert.equal(avisoMetros(10, DE_PRUEBA), 'Agrega 40 metros más y cada metro te sale en $70 MXN.');
  assert.equal(avisoMetros(50, DE_PRUEBA), '');
});

test('el carrito suma los metros de todas las líneas de DTF para el escalón', () => {
  const metros = (quantity) => ({ id: 'dtf-por-metro', unit: 'm', quantity, options: {} });
  const c = cotizarCarrito([metros(4), metros(6), linea(7, 1)], DE_PRUEBA);
  assert.deepEqual(c.unitarios, [80, 80, 250]);
  assert.equal(c.total, 10 * 80 + 250);
  assert.equal(c.ahorro, 10 * 20);
});

test('con el precio publicado: 1, 4, 5, 10 y 50 metros', () => {
  assert.deepEqual([1, 4, 5, 10, 50].map((m) => m * precioMetro(m)), [200, 800, 900, 1500, 7500]);
});
