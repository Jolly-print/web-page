export const ANCHO_FILM = 58;
const SEPARACION = 1;
export const COPIAS_MAX = 200;
export const METROS_DIBUJADOS = 2;

// 59 / 5.9 debe dar 10 columnas aunque el punto flotante diga 9.999…
const EPS = 1e-9;

// "10.5" o "10,5" → 10.5; cualquier otra cosa → NaN.
export const leerNumero = (texto) => {
  const limpio = texto.trim().replace(',', '.');
  return /^\d*\.?\d+$|^\d+\.$/.test(limpio) ? Number(limpio) : NaN;
};

const orientar = (ancho, alto, piezas, girado) => {
  if (ancho > ANCHO_FILM) return null;
  const columnas = Math.floor((ANCHO_FILM + SEPARACION) / (ancho + SEPARACION) + EPS);
  const filas = Math.ceil(piezas / columnas);
  const largo = filas * alto + (filas - 1) * SEPARACION;
  return { columnas, filas, largo, metros: Math.ceil(largo / 100 - EPS), girado, anchoPuesto: ancho, altoPuesto: alto };
};

// Devuelve la orientación con menor largo, o { error: 'datos' | 'ancho' }.
export const calcularFilm = ({ ancho, alto, piezas }) => {
  const validos = [ancho, alto, piezas].every((n) => Number.isFinite(n) && n > 0) && Number.isInteger(piezas);
  if (!validos) return { error: 'datos' };
  const normal = orientar(ancho, alto, piezas, false);
  const girado = orientar(alto, ancho, piezas, true);
  if (!normal && !girado) return { error: 'ancho' };
  if (!normal) return girado;
  return girado && girado.largo < normal.largo ? girado : normal;
};

// Posición en cm de cada copia que se dibuja.
export const acomodar = ({ columnas, anchoPuesto, altoPuesto }, piezas) => {
  const filasVisibles = Math.ceil((METROS_DIBUJADOS * 100) / (altoPuesto + SEPARACION));
  const total = Math.min(piezas, COPIAS_MAX, filasVisibles * columnas);
  return Array.from({ length: total }, (_, i) => ({
    x: (i % columnas) * (anchoPuesto + SEPARACION),
    y: Math.floor(i / columnas) * (altoPuesto + SEPARACION),
  }));
};

export const formatMetros = (n) => `${n.toLocaleString('es-MX')} ${n === 1 ? 'metro' : 'metros'}`;

export const textoResultado = ({ ancho, alto, piezas }, { metros }) =>
  `${piezas.toLocaleString('es-MX')} ${piezas === 1 ? 'logo' : 'logos'} de ${ancho} × ${alto} cm ${piezas === 1 ? 'cabe' : 'caben'} en ${formatMetros(metros)}`;
