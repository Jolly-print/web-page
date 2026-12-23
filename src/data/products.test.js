import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { coloresDe, productsData, tintaDe } from './products.js';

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

test('la gorra trucker siempre lleva el frente blanco', () => {
  const nombres = coloresDe(productsData.find((p) => p.id === 9)).map((c) => c.name);
  assert.equal(nombres.length, 9);
  assert.ok(nombres.every((n) => n.startsWith('Blanco con ') && n !== 'Blanco con blanco'), nombres.join());
});

test('cada prenda tiene su logo de muestra dentro de la foto', () => {
  for (const { name, logo } of productsData) {
    const [x, y, ancho] = logo;
    assert.ok(ancho > 0 && [x, y].every((c) => c - ancho / 2 > 0 && c + ancho / 2 < 100), name);
  }
});

test('todas las fotos del catálogo están en el proyecto', () => {
  for (const p of productsData) assert.ok(existsSync(new URL(`../../public${p.img}`, import.meta.url)), p.img);
});

test('cada prenda tiene su capa para cambiarle el color', () => {
  for (const p of productsData) assert.ok(existsSync(new URL(`../../public${tintaDe(p.img)}`, import.meta.url)), tintaDe(p.img));
});
