import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../api/pagar.js';

const pedir = (body) => POST(new Request('https://jollyprint.com.mx/api/pagar', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }));
const fetchReal = globalThis.fetch;
const errorReal = console.error;
let enviado;

beforeEach(() => {
  process.env.MP_ACCESS_TOKEN = 'prueba';
  enviado = null;
  globalThis.fetch = async (url, init) => {
    enviado = { url, init, body: JSON.parse(init.body) };
    return Response.json({ init_point: 'https://mp.test/pagar' }, { status: 201 });
  };
});
afterEach(() => { globalThis.fetch = fetchReal; console.error = errorReal; delete process.env.MP_ACCESS_TOKEN; });

test('cobra el precio del servidor aunque el navegador mande otro', async () => {
  const r = await pedir({ metros: 2, precio: 1, unit_price: 1 });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { url: 'https://mp.test/pagar' });
  const [item] = enviado.body.items;
  assert.deepEqual([item.quantity, item.unit_price, item.currency_id], [2, 290, 'MXN']);
  assert.equal(enviado.body.back_urls.success, 'https://jollyprint.com.mx/pedido');
  assert.match(enviado.body.external_reference, /^JP-[0-9A-F]{8}$/);
  assert.equal(enviado.init.headers.Authorization, 'Bearer prueba');
});

test('rechaza metros inválidos sin llamar a Mercado Pago', async () => {
  for (const body of [{}, { metros: 0 }, { metros: -1 }, { metros: 1.5 }, { metros: '2' }, { metros: 501 }, 'no es json']) {
    assert.equal((await pedir(body)).status, 400);
  }
  assert.equal(enviado, null);
});

test('avisa si falta la credencial o si Mercado Pago falla', async () => {
  console.error = () => {};
  globalThis.fetch = async () => Response.json({ message: 'invalid token' }, { status: 401 });
  assert.equal((await pedir({ metros: 1 })).status, 502);
  delete process.env.MP_ACCESS_TOKEN;
  assert.equal((await pedir({ metros: 1 })).status, 503);
});
