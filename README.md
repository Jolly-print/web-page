# Jolly Print

Sitio web de catálogo para Jolly Print, un taller de personalización textil (impresión DTF, bordado computarizado y sublimación) ubicado en Monterrey, N.L., México.

Los usuarios exploran el catálogo, configuran talla / técnica / color por prenda, arman una "cotización" en el carrito y la envían por WhatsApp para recibir un precio final — no hay checkout ni pagos en línea, ya que los costos de personalización varían por diseño y cantidad.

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
- `/servicios` DTF por metro (59 cm), estampado DTF y bordado en prenda del cliente (datos en `src/data/services.js`)
- `/estados` índice de estados · `/estados/:slug` landing por estado (ej. `/estados/jalisco`)

## Notas

- El mensaje de WhatsApp siempre inicia con "Vi tu página en internet y quiero cotizar…" (ver `QUOTE_INTRO` en `src/config.js`).
- El carrito no calcula precios finales: solo arma un mensaje de WhatsApp con los artículos y opciones seleccionadas para que el equipo de Jolly Print cotice manualmente (la personalización tiene un costo único de digitalización/ponchado que depende del diseño).
- El catálogo de productos vive en `src/data/products.js`; para agregar o editar prendas se edita ese archivo y se colocan las imágenes correspondientes en `public/`.
