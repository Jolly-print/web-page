export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const TECHNIQUES = [
  { value: 'Sin personalizar (lisa)', label: 'Sin personalizar (prenda lisa)' },
  { value: 'DTF', label: 'Impresión DTF' },
  { value: 'Bordado', label: 'Bordado computarizado' },
  { value: 'Sublimación', label: 'Sublimación' },
];

// tinte: tono para pintar la foto cuando el de la paleta es tan oscuro que borra los pliegues.
export const COLORS = [
  { name: 'Blanco', hex: '#ffffff' },
  { name: 'Negro', hex: '#16171d', tinte: '#2b2c33' },
  { name: 'Rojo', hex: '#d62839' },
  { name: 'Azul', hex: '#1d4ed8' },
  { name: 'Verde', hex: '#15803d' },
  { name: 'Amarillo', hex: '#facc15' },
  { name: 'Azul marino', hex: '#1f2f56' },
  { name: 'Celeste', hex: '#9dbfe8' },
  { name: 'Gris', hex: '#a3a8ab' },
  { name: 'Amarillo neón', hex: '#cbff00' },
];

const color = (nombre) => COLORS.find((c) => c.name === nombre);
// Gorra trucker: el frente siempre es blanco y el color va en malla y visera.
const conFrenteBlanco = ({ name, hex, tinte = hex }) => ({
  name: `Blanco con ${name.toLowerCase()}`,
  hex: `linear-gradient(90deg, #ffffff 50%, ${hex} 50%)`,
  tinte,
});

// color: el de la foto. Es el color inicial de cada prenda.
// precio: por pieza con impresión, en pesos y sin IVA. minimo: el de mayoreo; nunca se vende por debajo (ver utils/precios.js).
// logo: dónde va el logo de muestra sobre la foto: [centro x %, centro y %, ancho %, giro en grados].
export const productsData = [
  { id: 7, name: 'Playera Cuello Redondo', category: 'Playeras', precio: 250, minimo: 120, description: 'La básica que nunca falla, ideal para eventos y marcas.', img: '/playera_basica.png', logo: [50, 42, 24, 0], color: color('Blanco') },
  { id: 8, name: 'Sudadera con Capucha', category: 'Sudaderas', precio: 450, minimo: 320, description: 'Felpa suave con capucha, perfecta para bordado o DTF.', img: '/sudadera_capucha.png', logo: [50, 55, 15, 0], color: color('Negro') },
  { id: 9, name: 'Gorra Trucker (Malla)', category: 'Gorras', precio: 210, minimo: 120, description: 'Frente blanco para tu logo bordado o en parche; malla y visera en el color que elijas.', img: '/gorra_trucker.png', logo: [49, 39, 22, 5], color: conFrenteBlanco(color('Negro')), colores: COLORS.filter((c) => c.name !== 'Blanco').map(conFrenteBlanco) },
  { id: 5, name: 'Polo Piqué Corporativo', category: 'Camisas', precio: 320, minimo: 220, description: 'Imagen profesional para uniformes de empresa.', img: '/polo_pique.png', logo: [64, 40, 11, 0], color: color('Azul marino') },
  { id: 1, name: 'Playera Básica Cuello V', category: 'Playeras', precio: 250, minimo: 120, description: 'Corte moderno y cómodo para uso diario.', img: '/playera_cuello_v.webp', logo: [49, 48, 26, 0], color: color('Rojo'), credito: { autor: 'Spreadshirt', url: 'https://commons.wikimedia.org/wiki/File:Woman_in_a_V-Neck_T-Shirt.jpg' } },
  { id: 6, name: 'Playera Deportiva Dry-Fit', category: 'Playeras', precio: 250, minimo: 120, description: 'Tela transpirable ideal para sublimación y equipos.', img: '/playera_dryfit.webp', logo: [50, 46, 22, 0], color: color('Blanco') },
  { id: 3, name: 'Sudadera Hoodie de Felpa', category: 'Sudaderas', precio: 450, minimo: 320, description: 'Abrigadora y resistente para clima frío.', img: '/hoodie_felpa.webp', logo: [49, 40, 24, 0], color: color('Blanco') },
  { id: 4, name: 'Camisa de Vestir Oxford', category: 'Camisas', precio: 450, minimo: 320, description: 'Elegante para oficina, con tu logo bordado.', img: '/camisa_oxford.png', logo: [68, 43, 12, 0], color: color('Celeste') },
  { id: 11, name: 'Gorra Baseball Snapback', category: 'Gorras', precio: 210, minimo: 120, description: 'Visera plana y ajuste snapback.', img: '/gorra_snapback.png', logo: [43, 46, 17, 3], color: color('Negro') },
  { id: 12, name: 'Sombrero Bucket Hat', category: 'Gorras', precio: 210, minimo: 120, description: 'Tendencia urbana para tu marca o evento.', img: '/bucket_hat.png', logo: [54, 37, 15, 2], color: color('Negro') },
  { id: 10, name: 'Chaleco Brigadista', category: 'Uniformes', precio: 280, minimo: 180, description: 'Uniforme de seguridad con tu logo o leyenda.', img: '/chaleco_seguridad.png', logo: [57.5, 45, 10, 0], color: color('Amarillo neón') },
];

export const CATEGORIES = ['Todos', ...new Set(productsData.map((p) => p.category))];

// Colores que se pueden elegir: primero el de la foto.
export const coloresDe = (product) => [product.color, ...(product.colores || COLORS).filter((c) => c.name !== product.color.name)];

// Capa con solo la tela en blanco: se tiñe encima de la foto.
export const tintaDe = (img) => img.replace(/^\/(.+)\.\w+$/, '/tinta/$1.webp');
