// Checks the prerendered output in dist/ (npm test builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { FOTOS } from '../src/data/fotos.js';

const html = (path) => readFileSync(new URL(`../dist${path}/index.html`, import.meta.url), 'utf8');
const robots = (path) => html(path).match(/<meta name="robots" content="([^"]*)"/)[1];
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');

test('home targets bordados, DTF, DTF UV and sublimación', () => {
  const home = html('');
  assert.match(home, /<title>Bordados, DTF, DTF UV y sublimación en Monterrey \| Jolly Print<\/title>/);
  assert.match(home, /<h1[^>]*>Bordados, DTF, DTF UV y sublimación en Monterrey<\/h1>/);
});

test('only the local state page is indexed and listed in the sitemap', () => {
  assert.equal(robots('/estados/nuevo-leon'), 'index, follow');
  assert.ok(sitemap.includes('/estados/nuevo-leon<'));
  for (const slug of ['jalisco', 'ciudad-de-mexico', 'zacatecas']) {
    assert.equal(robots(`/estados/${slug}`), 'noindex');
    assert.ok(!sitemap.includes(`/estados/${slug}<`));
  }
});

test('service pages stay indexed and in the sitemap', () => {
  for (const slug of ['bordado-computarizado', 'impresion-dtf', 'sublimacion', 'dtf-por-metro']) {
    assert.equal(robots(`/${slug}`), 'index, follow');
    assert.ok(sitemap.includes(`/${slug}<`));
  }
});

test('home keeps the Monterrey WhatsApp, structured data and every internal link resolves', () => {
  const home = html('');
  const wa = [...home.matchAll(/href="(https:\/\/wa\.me\/[^"?]*)/g)].map((m) => m[1]);
  assert.ok(wa.length >= 4 && wa.every((u) => u === 'https://wa.me/528123955473'));
  assert.match(home, /"@type":"LocalBusiness"/);
  const links = new Set([...home.matchAll(/href="(\/[^"#?.]*)["#?]/g)].map((m) => m[1].replace(/\/$/, '')));
  for (const path of links) assert.ok(html(path), path);
});

test('a workshop photo is shown only once it is marked as ready and its file exists', () => {
  for (const { archivo, lista } of Object.values(FOTOS)) {
    assert.equal(html('').includes(`/fotos/${archivo}`), lista, archivo);
    if (lista) assert.ok(existsSync(new URL(`../dist/fotos/${archivo}`, import.meta.url)), archivo);
  }
});
