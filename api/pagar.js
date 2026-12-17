import { randomUUID } from 'node:crypto';
import { metrosValidos, PAGABLE_ID, PRECIO_METRO_CON_IVA } from '../src/utils/pago.js';

// El precio sale del servidor: del navegador solo se aceptan los metros.
export async function POST(request) {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return Response.json({ error: 'pago-no-disponible' }, { status: 503 });

  const metros = (await request.json().catch(() => null))?.metros;
  if (!metrosValidos(metros)) return Response.json({ error: 'metros-invalidos' }, { status: 400 });

  const regreso = `${new URL(request.url).origin}/pedido`;
  try {
    const respuesta = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        items: [{
          id: PAGABLE_ID,
          title: 'DTF por metro (58 cm de ancho)',
          description: 'IVA incluido. Se recoge en el taller, Monterrey.',
          quantity: metros,
          unit_price: PRECIO_METRO_CON_IVA,
          currency_id: 'MXN',
        }],
        external_reference: `JP-${randomUUID().slice(0, 8).toUpperCase()}`,
        back_urls: { success: regreso, pending: regreso, failure: regreso },
        auto_return: 'approved',
      }),
    });
    const datos = await respuesta.json();
    if (!respuesta.ok || !datos.init_point) throw new Error(`Mercado Pago ${respuesta.status}: ${datos.message}`);
    return Response.json({ url: datos.init_point });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'pago-fallido' }, { status: 502 });
  }
}
