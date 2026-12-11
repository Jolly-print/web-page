// Checks the prerendered output in dist/ (npm test builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = (path) => readFileSync(new URL(`../dist${path}/index.html`, import.meta.url), 'utf8');
const robots = (path) => html(path).match(/<meta name="robots" content="([^"]*)"/)[1];
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');

test('home targets bordados, DTF, DTF UV and sublimación', () => {
  const home = html('');
  assert.match(home, /<title>Bordados, DTF, DTF UV y sublimación en Monterrey \| Jolly Print<\/title>/);
  assert.match(home, /<h1[^>]*>Bordados, DTF, DTF UV y <span[^>]*>sublimación<\/span> en Monterrey<\/h1>/);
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
