import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coloresDe, productsData } from './products.js';

test('cada prenda empieza en el color de su foto y no repite colores', () => {
  for (const p of productsData) {
    const nombres = coloresDe(p).map((c) => c.name);
    assert.equal(nombres[0], p.color.name);
    assert.equal(new Set(nombres).size, nombres.length, p.name);
  }
});

test('la sudadera negra y el polo azul marino ya no empiezan en blanco', () => {
  const color = (id) => productsData.find((p) => p.id === id).color.name;
  assert.equal(color(8), 'Negro');
  assert.equal(color(5), 'Azul marino');
});
