import { estados } from './estados.js';
import { busquedas } from './busquedas.js';

// Ciudades con landing además de las principales de estados.js (que también se muestran en las páginas de estado).
const MAS_CIUDADES = {
  aguascalientes: ['Pabellón de Arteaga', 'San Francisco de los Romo'],
  'baja-california': ['San Quintín', 'San Felipe'],
  'baja-california-sur': ['Cabo San Lucas', 'San José del Cabo', 'Ciudad Constitución'],
  campeche: ['Calkiní', 'Candelaria'],
  chiapas: ['Chiapa de Corzo', 'Palenque', 'Tonalá', 'Villaflores', 'Ocosingo', 'Huixtla'],
  chihuahua: ['Nuevo Casas Grandes', 'Camargo', 'Jiménez', 'Meoqui', 'Ojinaga'],
  'ciudad-de-mexico': ['Ciudad de México', 'Álvaro Obregón', 'Azcapotzalco', 'Cuajimalpa', 'Iztacalco', 'Magdalena Contreras', 'Milpa Alta', 'Tláhuac', 'Tlalpan', 'Venustiano Carranza', 'Xochimilco'],
  coahuila: ['Ciudad Acuña', 'Frontera', 'Matamoros', 'San Pedro de las Colonias', 'Sabinas', 'Parras de la Fuente', 'Múzquiz'],
  colima: ['Armería', 'Comala'],
  durango: ['El Salto', 'Canatlán', 'Vicente Guerrero'],
  'estado-de-mexico': ['Chimalhuacán', 'Cuautitlán Izcalli', 'Tultitlán', 'Ixtapaluca', 'Atizapán de Zaragoza', 'Coacalco', 'Tecámac', 'Texcoco', 'Chalco', 'Valle de Chalco', 'Nicolás Romero', 'Huixquilucan', 'Cuautitlán', 'Zumpango', 'La Paz', 'Lerma', 'Zinacantepec', 'Atlacomulco', 'Ixtlahuaca', 'Tejupilco'],
  guanajuato: ['Silao', 'San Miguel de Allende', 'Dolores Hidalgo', 'Valle de Santiago', 'San Francisco del Rincón', 'Purísima del Rincón', 'Acámbaro', 'Pénjamo', 'Cortazar', 'Moroleón', 'Uriangato', 'San Luis de la Paz'],
  guerrero: ['Chilapa', 'Tlapa', 'Ometepec', 'Petatlán', 'Ciudad Altamirano'],
  hidalgo: ['Mineral de la Reforma', 'Huejutla', 'Ixmiquilpan', 'Actopan', 'Tepeji del Río', 'Ciudad Sahagún'],
  jalisco: ['Tlajomulco', 'El Salto', 'Lagos de Moreno', 'Tepatitlán', 'Ocotlán', 'Ciudad Guzmán', 'Autlán', 'Arandas', 'La Barca', 'Chapala', 'Ameca', 'San Juan de los Lagos'],
  michoacan: ['Zitácuaro', 'Apatzingán', 'La Piedad', 'Pátzcuaro', 'Sahuayo', 'Ciudad Hidalgo', 'Zacapu', 'Jiquilpan'],
  morelos: ['Yautepec', 'Emiliano Zapata', 'Jojutla', 'Xochitepec', 'Zacatepec', 'Tepoztlán'],
  nayarit: ['Xalisco', 'Acaponeta', 'Tecuala', 'Ixtlán del Río'],
  'nuevo-leon': ['Juárez', 'García', 'Cadereyta', 'Santiago', 'Linares', 'Montemorelos', 'Ciénega de Flores', 'Sabinas Hidalgo'],
  oaxaca: ['Huajuapan de León', 'Huatulco', 'Tehuantepec', 'Pinotepa Nacional', 'Matías Romero', 'Tlaxiaco', 'Miahuatlán'],
  puebla: ['Teziutlán', 'Huauchinango', 'Izúcar de Matamoros', 'Amozoc', 'Tepeaca', 'Zacatlán', 'Cuautlancingo'],
  queretaro: ['Tequisquiapan', 'Pedro Escobedo', 'Cadereyta de Montes', 'Jalpan'],
  'quintana-roo': ['Felipe Carrillo Puerto', 'Bacalar', 'Puerto Morelos', 'Isla Mujeres'],
  'san-luis-potosi': ['Rioverde', 'Tamazunchale', 'Ébano', 'Cárdenas'],
  sinaloa: ['Guamúchil', 'Navolato', 'Escuinapa', 'El Fuerte', 'El Rosario'],
  sonora: ['Guaymas', 'Agua Prieta', 'Caborca', 'Puerto Peñasco', 'Cananea', 'Huatabampo', 'Empalme'],
  tabasco: ['Macuspana', 'Huimanguillo', 'Tenosique', 'Cunduacán', 'Teapa', 'Frontera'],
  tamaulipas: ['Ciudad Madero', 'Altamira', 'Río Bravo', 'Ciudad Mante', 'San Fernando', 'Valle Hermoso'],
  tlaxcala: ['Zacatelco', 'Calpulalpan', 'Contla', 'San Pablo del Monte'],
  veracruz: ['Orizaba', 'Minatitlán', 'Tuxpan', 'San Andrés Tuxtla', 'Papantla', 'Martínez de la Torre', 'Acayucan', 'Cosoleacaque', 'Pánuco', 'Tantoyuca', 'Huatusco', 'Coatepec', 'Perote', 'Tierra Blanca', 'Agua Dulce'],
  yucatan: ['Kanasín', 'Umán', 'Ticul', 'Motul', 'Tekax', 'Izamal'],
  zacatecas: ['Río Grande', 'Sombrerete', 'Jalpa', 'Nochistlán', 'Ojocaliente'],
};

// Únicos municipios que se muestran en Google: Monterrey y su zona metropolitana. El resto lleva noindex.
const INDEXADAS = ['monterrey', 'san-pedro-garza-garcia', 'san-nicolas-de-los-garza', 'guadalupe', 'apodaca', 'santa-catarina', 'escobedo', 'juarez', 'garcia', 'cadereyta', 'santiago', 'cienega-de-flores'];

const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

const lista = estados.flatMap((estado) =>
  [...estado.cities, ...(MAS_CIUDADES[estado.slug] || [])].map((name) => ({ name, slug: slugify(name), estado }))
);

export const ciudades = lista.map((c) => {
  const repetida = lista.some((o) => o !== c && o.name === c.name);
  const path = `/estados/${c.estado.slug}/${c.slug}`;
  return {
    ...c,
    path,
    indexar: c.estado.slug === 'nuevo-leon' && INDEXADAS.includes(c.slug),
    // Hay dos Guadalupe, dos Cuauhtémoc…: con el estado, cada título es único.
    lugar: repetida ? `${c.name}, ${c.estado.name}` : c.name,
    busquedas: busquedas[path] || [],
  };
});

export const ciudadesDe = (estadoSlug) => ciudades.filter((c) => c.estado.slug === estadoSlug);
export const findCiudad = (estadoSlug, slug) => ciudadesDe(estadoSlug).find((c) => c.slug === slug);
