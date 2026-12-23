import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productsData } from '../data/products.js';
import { ESCALONES, cotizarCarrito, precioPieza, siguienteEscalon } from './precios.js';

const prenda = (id) => productsData.find((p) => p.id === id);
const linea = (id, quantity, Técnica = 'DTF') => ({ id, quantity, options: { Técnica } });

test('precios y mínimos que dio el taller', () => {
  for (const [id, precio, minimo] of [[7, 250, 120], [8, 450, 320], [3, 450, 320], [9, 210, 120]]) {
    assert.equal(precioPieza(prenda(id), 1), precio);
    assert.equal(precioPieza(prenda(id), 100), minimo);
    assert.equal(precioPieza(prenda(id), 100000), minimo);
  }
});

test('en cada escalón baja el precio de todas las prendas, sin pasar del mínimo', () => {
  for (const p of productsData) {
    const precios = ESCALONES.map((e) => precioPieza(p, e.desde));
    precios.forEach((n, i) => assert.ok(n >= p.minimo && (i === 0 || n < precios[i - 1]), `${p.name} ${precios}`));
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
  assert.deepEqual(c.unitarios, [225, 195, 250]);
  assert.equal(c.total, 4 * 225 + 2 * 195 + 750);
  assert.equal(c.ahorro, 4 * 25 + 2 * 15);
  assert.equal(c.porCotizar, false);
});

test('bordado, lisa y servicios se cotizan, no salen gratis', () => {
  const c = cotizarCarrito([linea(5, 6, 'Bordado'), linea(7, 1), { id: 'bordado-tu-prenda', quantity: 9, options: {} }]);
  assert.deepEqual(c.unitarios, [null, 225, null]);
  assert.equal(c.piezas, 7);
  assert.equal(c.porCotizar, true);
});
