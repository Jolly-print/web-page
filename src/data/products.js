export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const TECHNIQUES = [
  { value: 'Sin personalizar (lisa)', label: 'Sin personalizar (prenda lisa)' },
  { value: 'DTF', label: 'Impresión DTF' },
  { value: 'Bordado', label: 'Bordado computarizado' },
  { value: 'Sublimación', label: 'Sublimación' },
];

export const COLORS = [
  { name: 'Blanco', hex: '#ffffff' },
  { name: 'Negro', hex: '#16171d' },
  { name: 'Rojo', hex: '#d62839' },
  { name: 'Azul', hex: '#1d4ed8' },
  { name: 'Verde', hex: '#15803d' },
  { name: 'Amarillo', hex: '#facc15' },
];

// color: el de la foto. Es el color inicial de cada prenda.
const FOTO = {
  blanco: COLORS[0],
  negro: COLORS[1],
  marino: { name: 'Azul marino', hex: '#1f2f56' },
  celeste: { name: 'Celeste', hex: '#9dbfe8' },
  gris: { name: 'Gris', hex: '#a3a8ab' },
  neon: { name: 'Amarillo neón', hex: '#cbff00' },
  bicolor: { name: 'Blanco con negro', hex: 'linear-gradient(90deg, #ffffff 50%, #16171d 50%)' },
};

export const productsData = [
  { id: 7, name: 'Playera Cuello Redondo', category: 'Playeras', description: 'La básica que nunca falla, ideal para eventos y marcas.', img: '/playera_basica.png', color: FOTO.blanco },
  { id: 8, name: 'Sudadera con Capucha', category: 'Sudaderas', description: 'Felpa suave con capucha, perfecta para bordado o DTF.', img: '/sudadera_capucha.png', color: FOTO.negro },
  { id: 9, name: 'Gorra Trucker (Malla)', category: 'Gorras', description: 'Frente sólido para tu logo bordado o en parche.', img: '/gorra_trucker.png', color: FOTO.bicolor },
  { id: 5, name: 'Polo Piqué Corporativo', category: 'Camisas', description: 'Imagen profesional para uniformes de empresa.', img: '/polo_pique.png', color: FOTO.marino },
  { id: 1, name: 'Playera Básica Cuello V', category: 'Playeras', description: 'Corte moderno y cómodo para uso diario.', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=640&q=70', color: FOTO.blanco },
  { id: 6, name: 'Playera Deportiva Dry-Fit', category: 'Playeras', description: 'Tela transpirable ideal para sublimación y equipos.', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=640&q=70', color: FOTO.blanco },
  { id: 3, name: 'Sudadera Hoodie de Felpa', category: 'Sudaderas', description: 'Abrigadora y resistente para clima frío.', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=640&q=70', color: FOTO.gris },
  { id: 4, name: 'Camisa de Vestir Oxford', category: 'Camisas', description: 'Elegante para oficina, con tu logo bordado.', img: '/camisa_oxford.png', color: FOTO.celeste },
  { id: 11, name: 'Gorra Baseball Snapback', category: 'Gorras', description: 'Visera plana y ajuste snapback.', img: '/gorra_snapback.png', color: FOTO.negro },
  { id: 12, name: 'Sombrero Bucket Hat', category: 'Gorras', description: 'Tendencia urbana para tu marca o evento.', img: '/bucket_hat.png', color: FOTO.negro },
  { id: 10, name: 'Chaleco Brigadista', category: 'Uniformes', description: 'Uniforme de seguridad con tu logo o leyenda.', img: '/chaleco_seguridad.png', color: FOTO.neon },
];

export const CATEGORIES = ['Todos', ...new Set(productsData.map((p) => p.category))];

// Colores que se pueden elegir: primero el de la foto.
export const coloresDe = (product) => [product.color, ...COLORS.filter((c) => c.name !== product.color.name)];
