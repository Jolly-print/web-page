// Checks the prerendered output in dist/ (npm test builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { estados } from '../src/data/estados.js';
import { ciudades } from '../src/data/ciudades.js';
import { INDEXABLES } from '../src/data/indexables.js';
import { productsData } from '../src/data/products.js';
import { piezasPorMetro } from '../src/data/ciudadPages.js';

const html = (path) => readFileSync(new URL(`../dist${path}/index.html`, import.meta.url), 'utf8');
const robots = (path) => html(path).match(/<meta name="robots" content="([^"]*)"/)[1];
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');

test('home targets bordados, DTF, DTF UV and sublimación', () => {
  const home = html('');
  assert.match(home, /<title>Bordados, DTF, DTF UV y sublimación en Monterrey \| Jolly Print<\/title>/);
  assert.match(home, /<h1[^>]*>Bordados, DTF, DTF UV y sublimación en Monterrey<\/h1>/);
});

test('only approved state and city pages are indexable, each with its reason', () => {
  assert.equal(estados.length, 32);
  assert.equal(ciudades.filter((c) => c.indexar && c.estado.slug === 'nuevo-leon').length, 12);
  const paths = [...estados.map((e) => `/estados/${e.slug}`), ...ciudades.map((c) => c.path)];
  for (const path of paths) {
    const aprobada = path in INDEXABLES;
    assert.equal(robots(path), aprobada ? 'index, follow' : 'noindex, follow', `${path}: ver "Páginas de estados y municipios" en README.md`);
    assert.equal(sitemap.includes(`${path}<`), aprobada, path);
  }
  for (const [path, motivo] of Object.entries(INDEXABLES)) {
    assert.ok(paths.includes(path), `${path} no existe`);
    assert.ok(motivo?.trim(), `${path} no tiene motivo`);
  }
  assert.equal(robots('/estados'), 'index, follow');
  assert.ok(sitemap.includes('/estados<'));
  assert.doesNotMatch(readFileSync(new URL('../dist/robots.txt', import.meta.url), 'utf8'), /Disallow: \/estados/);
});

test('every city page has its own title, h1, image, price table and FAQ', () => {
  const titles = new Set();
  for (const { path, lugar, indexar, estado } of ciudades) {
    const soloRecoge = indexar && estado.slug === 'nuevo-leon';
    const page = html(path);
    const main = page.slice(page.indexOf('<main'), page.indexOf('</main>'));
    const title = page.match(/<title>(.*?)<\/title>/)[1];
    assert.equal(title, `Venta De Uniformes Con Impresión DTF En ${lugar} Precio`);
    assert.equal(main.match(/<h1[^>]*>(.*?)<\/h1>/)[1], title);
    assert.ok(!titles.has(title), title);
    titles.add(title);
    assert.equal(main.includes('lunes a viernes de 9:00 a 18:00 y sábado de 10:00 a 15:00'), soloRecoge, path);
    if (soloRecoge) assert.doesNotMatch(main, /domicilio|pide envío|te lo enviamos/, path);
    assert.ok([...main.matchAll(/<img[^>]* alt="([^"]*)"/g)].some((m) => m[1].includes(lugar)), path);
    assert.match(main, /<h2/);
    assert.match(main, /<h3/);
    assert.match(main, /<table>.*\$200 MXN \+ IVA.*<\/table>/s);
    const preguntas = [...main.matchAll(/class="faq-q"[^>]*><span>(.*?)<\/span>/g)].map((m) => m[1]);
    assert.ok(preguntas.length >= 4 && new Set(preguntas).size === preguntas.length, path);
  }
  assert.equal(ciudades.length, new Set(ciudades.map((c) => c.path)).size);
});

test('every state and city page lists the price of every product', () => {
  const paths = [...estados.map((e) => `/estados/${e.slug}`), ...ciudades.map((c) => c.path)];
  for (const path of paths) {
    const page = html(path);
    for (const p of productsData) assert.ok(page.includes(`<th scope="row">${p.name}</th><td>$${p.precio}</td>`), `${path} ${p.name}`);
  }
});

test('designs that fit in one metre of film', () => {
  assert.equal(piezasPorMetro(10, 10), 45);
  assert.equal(piezasPorMetro(21.5, 28), 8);
  assert.equal(piezasPorMetro(28, 43), 4);
});

test('the DTF price in structured data is the one shown on the page', () => {
  const page = html('/dtf-por-metro');
  const offers = JSON.parse(page.match(/"offers":(\[.*?\}\])/)[1]);
  assert.deepEqual(offers.map((o) => o.price), [200, 180, 150]);
  for (const { price } of offers) assert.ok(page.slice(page.indexOf('<main')).includes(`<td>$${price} MXN + IVA</td>`), price);
});

test('call button on the key pages, in every footer and in LocalBusiness', () => {
  const llamar = 'href="tel:+528119901732"';
  for (const path of ['', '/dtf-por-metro', '/servicios', '/carrito']) {
    const page = html(path);
    assert.ok(page.slice(page.indexOf('<main'), page.indexOf('</main>')).includes(llamar), path);
  }
  for (const path of ['', '/catalogo', '/guias', '/estados/jalisco', '/estados/jalisco/zapopan', '/aviso-de-privacidad']) {
    const page = html(path);
    assert.ok(page.slice(page.indexOf('<footer')).includes(llamar), path);
  }
  const negocio = [...html('').matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((d) => d['@type'] === 'LocalBusiness');
  assert.equal(negocio.telephone, '+528119901732');
  assert.equal(negocio.contactPoint.telephone, '+528123955473');
});

test('Google listing linked in the workshop section and the footer', () => {
  const ficha = 'href="https://www.google.com/maps/place/?q=place_id:ChIJ33rfRSm_YoYRdwXw4XzZDYg"';
  const home = html('');
  assert.ok(home.slice(home.indexOf('<main'), home.indexOf('</main>')).includes(ficha));
  assert.doesNotMatch(home, /maps\/search/);
  for (const path of ['', '/dtf-por-metro', '/estados/jalisco']) {
    const page = html(path);
    assert.ok(page.slice(page.indexOf('<footer')).includes(ficha), path);
  }
});

const texto = (path) => { const p = html(path); return p.slice(p.indexOf('<main'), p.indexOf('</main>')); };
const titulo = (path) => html(path).match(/<title>(.*?)<\/title>/)[1];
const h1 = (path) => texto(path).match(/<h1[^>]*>(.*?)<\/h1>/)[1];
const datos = (path) => [...html(path).matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

test('DTF por metro is the national page and does not compete with estampado', () => {
  assert.equal(titulo('/dtf-por-metro'), 'DTF por Metro con Envío a Todo México | Jolly Print');
  assert.equal(h1('/dtf-por-metro'), 'DTF por metro con envío a todo México');
  assert.match(texto('/dtf-por-metro'), /Imprimimos tu DTF en Monterrey.*paquetería.*más IVA, más el envío/);
  assert.doesNotMatch(titulo('/impresion-dtf') + h1('/impresion-dtf'), /por metro|México/i);
  assert.ok(texto('/impresion-dtf').includes('href="/dtf-por-metro"'));
  const area = (path) => JSON.stringify(datos(path).find((d) => d['@type'] === 'Service').areaServed);
  assert.doesNotMatch(area('/dtf-por-metro'), /Monterrey/);
  for (const path of ['', '/bordado-computarizado', '/uniformes-empresariales']) assert.match(titulo(path), /Monterrey/, path);
  for (const path of ['/bordado-computarizado', '/uniformes-empresariales']) assert.match(area(path), /Monterrey/, path);
});

test('the states page lists every state with its main cities and the postal code form', () => {
  const page = texto('/estados');
  for (const e of estados) {
    assert.ok(new RegExp(`href="/estados/${e.slug}"[^>]*>${e.name}</a>`).test(page), e.name);
    for (const c of e.cities) assert.ok(page.includes(c), c);
  }
  assert.match(page, /id="cotizar-envio"/);
  assert.equal(datos('/estados').find((d) => d['@type'] === 'Service').areaServed.length, 32);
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
