# Jolly Print

Sitio web de catálogo para Jolly Print, un taller de personalización textil (impresión DTF, bordado computarizado y sublimación) ubicado en Monterrey, N.L., México.

Los usuarios exploran el catálogo, configuran talla / técnica / color por prenda, arman una "cotización" en el carrito y la envían por WhatsApp para confirmar el precio final — no hay checkout ni pagos en línea.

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
- `/estados` índice de estados · `/estados/:slug` landing por estado (ej. `/estados/jalisco`) · `/estados/:slug/:ciudad` landing por ciudad (ej. `/estados/jalisco/zapopan`)

## SEO y build

- `npm run build` compila el sitio, genera el HTML de cada ruta (`scripts/prerender.js` + `src/entry-server.jsx`), `sitemap.xml`, `robots.txt` y `404.html`.
- Títulos, descripciones y la lista de rutas viven en `src/seo.js`. Dominio oficial: `https://jollyprint.com.mx` (`SITE_URL` en `src/seo.js` y `canonical`/`og:url` en `index.html`).
- Google Ads / Analytics: define `VITE_GOOGLE_TAG_ID` y `VITE_GOOGLE_ADS_CONVERSION` en las variables de entorno de Vercel; cada clic a WhatsApp se registra como lead (`src/analytics.js`). Los clics de llamada no envían nada hasta definir `VITE_GOOGLE_ADS_CONVERSION_LLAMADA`.

### Páginas de estados y municipios

- Todas llevan `noindex, follow` y quedan fuera del sitemap, salvo las de `src/data/indexables.js`: son la misma plantilla con otro nombre, y Google puede tratarlas como spam.
- **Regla:** una página de estado o municipio solo vuelve a Google si tiene datos propios y reales, como costo y tiempo de envío o pedidos entregados ahí. Cambiar el nombre del lugar o agregar texto de relleno no cuenta.
- Para reactivar una: publica esos datos en la página y agrega su ruta a `src/data/indexables.js` con el motivo y la fecha de aprobación. Los tests fallan si una página queda indexable sin estar en esa lista o sin motivo.
- No las bloquees en `robots.txt`: Google necesita leer el `noindex`.

## Notas

- El mensaje de WhatsApp siempre inicia con "Vi tu página en internet y quiero cotizar…" (ver `QUOTE_INTRO` en `src/config.js`).
- Precios: cada prenda lleva `precio` y `minimo` en `src/data/products.js`; los escalones de mayoreo (piezas totales en el carrito) están en `src/utils/precios.js`. El carrito da un total estimado; bordado, prendas lisas y servicios se cotizan por WhatsApp.
- El catálogo de productos vive en `src/data/products.js`; para agregar o editar prendas se edita ese archivo y se colocan las imágenes correspondientes en `public/`.
- Cada prenda lleva `color`: el de su foto. Es el color inicial; si eligen otro, se pinta la foto con `public/tinta/<foto>.webp` (640 × 640, solo la tela en blanco y el resto transparente). Una prenda nueva necesita su capa. La gorra trucker siempre lleva el frente blanco: su capa lo deja fuera y sus colores son "Blanco con…" (`colores`). También necesita `public/estampado/<foto>.webp` (960 × 960, transparente): el logo de muestra ya deformado y sombreado con los pliegues de esa foto.
- Precio por metro (por escalón de metros) y texto de entrega: `ESCALONES_METRO` y `ENTREGA_TEXTO` en `src/config.js`.
- `playera_cuello_v.webp` y `sudadera_sin_capucha.webp` son montajes hechos con las fotos de la playera básica y la sudadera con capucha, sobre el mismo fondo gris. La cuello V anterior era CC BY 2.0 y ya no se usa.
