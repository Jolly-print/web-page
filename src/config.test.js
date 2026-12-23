import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCartMessage, envioMessage, filmMessage, googleTagIds, whatsappUrl } from './config.js';

test('nothing configured: no tags, analytics stays off', () => {
  assert.deepEqual(googleTagIds(undefined, undefined), []);
});

test('GA4 tag plus Ads conversion configures both', () => {
  assert.deepEqual(googleTagIds('G-ABC123', 'AW-111/xyz'), ['G-ABC123', 'AW-111']);
});

test('Ads tag matching the conversion is configured once', () => {
  assert.deepEqual(googleTagIds('AW-111', 'AW-111/xyz'), ['AW-111']);
});

test('only a conversion still loads the Ads tag', () => {
  assert.deepEqual(googleTagIds('', 'AW-111/xyz'), ['AW-111']);
});

test('el mensaje de la calculadora lleva medida, cantidad, metros y pide el archivo', () => {
  const mensaje = filmMessage({ ancho: 10, alto: 8.8, piezas: 24 }, 1);
  for (const parte of ['Medida: 10 × 8.8 cm', 'Cantidad: 24 piezas', '1 metro (estimado)', 'Adjunto mi archivo']) assert.ok(mensaje.includes(parte), parte);
  assert.ok(whatsappUrl(mensaje).startsWith('https://wa.me/528123955473?text='));
});

test('el mensaje del carrito conserva prendas, metros y estado', () => {
  const cart = [
    { name: 'Polo', unit: 'pzas', quantity: 2, options: { Talla: 'M', Color: 'Azul marino' } },
    { name: 'DTF por metro', unit: 'm', quantity: 3, options: {} },
  ];
  const mensaje = buildCartMessage(cart, 'Jalisco', { unitarios: [null, 250], total: 750, porCotizar: true });
  for (const parte of ['1. *Polo* (2 piezas)', 'Talla: M | Color: Azul marino', 'Total de DTF: 3 metros', 'Envío a: Jalisco', 'Precio por cotizar', '$250 MXN c/u = $750 MXN', 'Total estimado: $750 MXN + IVA, más lo que falta cotizar']) assert.ok(mensaje.includes(parte), parte);
});

test('el mensaje de envío lleva el producto y el código postal', () => {
  assert.equal(envioMessage('DTF por metro', '44100'), 'Vi tu página en internet y quiero cotizar DTF por metro con envío al código postal 44100.');
});
