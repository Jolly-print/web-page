import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COPIAS_MAX, acomodar, calcularFilm, leerNumero, textoResultado } from './film.js';

const calc = (ancho, alto, piezas) => calcularFilm({ ancho, alto, piezas });

test('casos del taller: largo, metros y giro', () => {
  const casos = [
    [10, 10, 24, 54, 1, false],
    [28, 35, 10, 179, 2, false],
    [30, 20, 4, 61, 1, true],
    [58, 10, 1, 10, 1, false],
    [10, 100, 5, 100, 1, false],
  ];
  for (const [ancho, alto, piezas, largo, metros, girado] of casos) {
    const r = calc(ancho, alto, piezas);
    assert.deepEqual([r.largo, r.metros, r.girado], [largo, metros, girado], `${ancho} × ${alto}, ${piezas} piezas`);
  }
});

test('no cabe en ninguna orientación', () => {
  assert.deepEqual(calc(60, 60, 1), { error: 'ancho' });
  assert.equal(calc(60, 20, 1).girado, true);
});

test('cero, negativos, vacíos y piezas partidas son datos inválidos', () => {
  for (const datos of [[0, 10, 1], [10, 0, 1], [10, 10, 0], [-5, 10, 1], [10, 10, -1], [10, 10, 2.5], [NaN, 10, 1], [10, 10, Infinity]]) {
    assert.deepEqual(calc(...datos), { error: 'datos' }, String(datos));
  }
});

test('medidas decimales no pierden columnas por redondeo', () => {
  for (let columnas = 1; columnas <= 40; columnas++) {
    assert.equal(calc(59 / columnas - 1, 500, 1).columnas, columnas);
  }
  assert.equal(calc(4.9, 4.9, 10).columnas, 10);
  assert.equal(calc(8.8, 10, 24).metros, 1);
});

test('leerNumero acepta punto o coma y rechaza lo demás', () => {
  assert.equal(leerNumero('10.5'), 10.5);
  assert.equal(leerNumero(' 10,5 '), 10.5);
  for (const texto of ['', ' ', 'abc', '-3', '1e5', '1.2.3', '0x10']) assert.ok(Number.isNaN(leerNumero(texto)), texto);
});

test('cantidades enormes se calculan completas pero se dibujan con límite', () => {
  const r = calc(5, 5, 1_000_000);
  assert.equal(r.filas, Math.ceil(1_000_000 / 9));
  assert.equal(acomodar(calc(1, 1, 1_000_000), 1_000_000).length, COPIAS_MAX);
});

test('acomodar deja 1 cm entre diseños y no se sale del film', () => {
  const r = calc(10, 10, 24);
  const copias = acomodar(r, 24);
  assert.equal(copias.length, 24);
  assert.deepEqual(copias[1], { x: 11, y: 0 });
  assert.deepEqual(copias[5], { x: 0, y: 11 });
  assert.ok(copias.every((c) => c.x + r.anchoPuesto <= 58));
});

test('solo se dibujan los primeros 2 metros', () => {
  const copias = acomodar(calc(28, 35, 100), 100);
  assert.ok(copias.length < 100 && copias.every((c) => c.y < 200));
});

test('texto del resultado en singular y plural', () => {
  assert.equal(textoResultado({ ancho: 10, alto: 10, piezas: 24 }, calc(10, 10, 24)), '24 logos de 10 × 10 cm caben en 1 metro');
  assert.equal(textoResultado({ ancho: 28, alto: 35, piezas: 10 }, calc(28, 35, 10)), '10 logos de 28 × 35 cm caben en 2 metros');
  assert.equal(textoResultado({ ancho: 5, alto: 5, piezas: 1 }, calc(5, 5, 1)), '1 logo de 5 × 5 cm cabe en 1 metro');
});
