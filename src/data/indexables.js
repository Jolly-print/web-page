// Únicas páginas de /estados/… que se muestran en Google, con el motivo. El resto lleva "noindex, follow".
// Para agregar una necesita datos propios y reales: ver "Páginas de estados y municipios" en README.md.
const RECOLECCION = 'Zona metropolitana de Monterrey: el cliente recoge en el taller. Aprobada el 2026-12-23.';

export const INDEXABLES = {
  '/estados/nuevo-leon': 'Estado del taller: recolección en Monterrey. Aprobada el 2026-12-23.',
  '/estados/nuevo-leon/monterrey': RECOLECCION,
  '/estados/nuevo-leon/san-pedro-garza-garcia': RECOLECCION,
  '/estados/nuevo-leon/san-nicolas-de-los-garza': RECOLECCION,
  '/estados/nuevo-leon/guadalupe': RECOLECCION,
  '/estados/nuevo-leon/apodaca': RECOLECCION,
  '/estados/nuevo-leon/santa-catarina': RECOLECCION,
  '/estados/nuevo-leon/escobedo': RECOLECCION,
  '/estados/nuevo-leon/juarez': RECOLECCION,
  '/estados/nuevo-leon/garcia': RECOLECCION,
  '/estados/nuevo-leon/cadereyta': RECOLECCION,
  '/estados/nuevo-leon/santiago': RECOLECCION,
  '/estados/nuevo-leon/cienega-de-flores': RECOLECCION,
};
