# Jolly Print

Sitio web de catálogo para Jolly Print, un taller de personalización textil (impresión DTF, bordado computarizado y sublimación) ubicado en Monterrey, N.L., México.

Los usuarios exploran el catálogo, configuran talla / técnica / color por prenda, arman una "cotización" en el carrito y la envían por WhatsApp para recibir un precio final. El DTF por metro (archivo listo, recogido en el taller) también se paga en línea con Mercado Pago: `api/pagar.js` crea el cobro con `MP_ACCESS_TOKEN` (variable de entorno en Vercel, nunca `VITE_`) y el cliente regresa a `/pedido`. Lo demás se cotiza, porque la personalización varía por diseño y cantidad.

## Stack

- [React 19](https://react.dev/) + [React Router](https://reactrouter.com/)
- [Vite](https://vite.dev/) (con Rolldown) como build tool
- [Oxlint](https://oxc.rs/) para linting
- [lucide-react](https://lucide.dev/) para iconos
- CSS plano por componente/página (sin framework de UI)

## Requisitos

- Node.js 18+
- npm

## Uso

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo con HMR
npm run build    # build de producción en dist/
npm run preview  # previsualizar el build de producción
npm run lint      # correr Oxlint
```

## Estructura del proyecto

```
public/               # imágenes de productos, logo, favicon
src/
  components/          # Navbar, Hero, Footer, ProductCard, Sections (pasos, técnicas, FAQ, CTA)
                       # FilmCalculator: calculadora de DTF del inicio; su cálculo está en utils/film.js
  context/CartContext.jsx  # carrito + estado de envío (React Context, persistido en localStorage)
  config.js            # WhatsApp, redes, dirección y armado del mensaje de cotización
  data/products.js     # catálogo de productos (estático)
  data/estados.js      # los 32 estados con ciudades principales y región
  pages/               # Landing, Catalog, Cart, Estados, EstadoLanding, NotFound
  App.jsx              # rutas de la app
  main.jsx             # entry point
vercel.json            # rewrite SPA para que funcionen las rutas profundas en Vercel
```

## Rutas

- `/` inicio · `/catalogo` catálogo (`?categoria=Gorras`) · `/carrito` cotización
- `/servicios` DTF por metro (58 cm), estampado DTF y bordado en prenda del cliente (datos en `src/data/services.js`)
- `/estados` índice de estados · `/estados/:slug` landing por estado (ej. `/estados/jalisco`)

## SEO y build

- `npm run build` compila el sitio, genera el HTML de cada ruta (`scripts/prerender.js` + `src/entry-server.jsx`), `sitemap.xml`, `robots.txt` y `404.html`.
- Títulos, descripciones y la lista de rutas viven en `src/seo.js`. Dominio oficial: `https://jollyprint.com.mx` (`SITE_URL` en `src/seo.js` y `canonical`/`og:url` en `index.html`).
- Google Ads / Analytics: define `VITE_GOOGLE_TAG_ID` y `VITE_GOOGLE_ADS_CONVERSION` en las variables de entorno de Vercel; cada clic a WhatsApp se registra como lead (`src/analytics.js`).

## Notas

- El mensaje de WhatsApp siempre inicia con "Vi tu página en internet y quiero cotizar…" (ver `QUOTE_INTRO` en `src/config.js`).
- El carrito no calcula precios finales: solo arma un mensaje de WhatsApp con los artículos y opciones seleccionadas para que el equipo de Jolly Print cotice manualmente (la personalización tiene un costo único de digitalización/ponchado que depende del diseño).
- El catálogo de productos vive en `src/data/products.js`; para agregar o editar prendas se edita ese archivo y se colocan las imágenes correspondientes en `public/`.
- Cada prenda lleva `color`: el de su foto. Es el color inicial; si eligen otro, la tarjeta avisa que la foto es de referencia.
- Precio por metro y texto de entrega: `PRECIO_METRO` y `ENTREGA_TEXTO` en `src/config.js`.
- `public/playera_cuello_v.webp` es CC BY 2.0: si se usa, se conserva el crédito (`credito` en `products.js`).
