import { ENTREGA_TEXTO, ESCALONES_METRO, PRECIO_METRO_TEXTO, VOLUMEN_METRO_TEXTO, formatPesos } from '../config';

// Dedicated SEO landing pages, one per service / search intent.
export const servicePages = [
  {
    slug: 'bordado-computarizado',
    nav: 'Bordado computarizado',
    title: 'Bordados en Monterrey | Bordado computarizado de logos y gorras | Jolly Print',
    description:
      'Bordado computarizado de logos en polos, camisas, gorras, chamarras y uniformes en Monterrey. Ponchado de tu diseño, acabado premium y envíos a todo México. Cotiza por WhatsApp.',
    eyebrow: 'Bordado',
    h1: ['Bordado computarizado en', 'Monterrey'],
    intro:
      'Bordamos tu logo con máquinas de bordado computarizado sobre polos, camisas, gorras, chamarras y uniformes. Un acabado con textura y relieve que transmite calidad y dura años: ideal para la imagen de tu empresa, equipo o marca.',
    bullets: ['Ponchado de tu logo', 'Prendas nuestras o tuyas', 'Envíos a todo México'],
    img: '/servicios/bordado.svg',
    imgAlt: 'Bastidor con un logo bordado con hilo de colores',
    waTopic: 'bordado computarizado',
    configurator: 'bordado-tu-prenda',
    sections: [
      {
        h2: '¿Qué es el bordado computarizado?',
        p: [
          'Es un proceso en el que una máquina de bordar reproduce tu logo puntada por puntada a partir de un archivo digital llamado ponchado. Así cada pieza sale idéntica, ya sean 5 o 500.',
          'A diferencia de la impresión, el diseño queda formado por hilo: no se despega, no se cuartea y aguanta lavadas frecuentes. Por eso es la técnica favorita para uniformes y gorras.',
        ],
      },
      {
        h2: '¿Qué podemos bordar?',
        list: [
          'Polos y camisas corporativas',
          'Gorras: frente, costados y parte trasera',
          'Sudaderas y chamarras',
          'Mandiles, filipinas y batas',
          'Chalecos y uniformes de trabajo',
          'Las prendas que tú nos traes',
        ],
      },
      {
        h2: 'Ubicaciones y tamaños más comunes',
        list: [
          'Pecho izquierdo o derecho: logo chico, hasta unos 10 cm',
          'Manga: nombres, banderas o logos pequeños',
          'Frente de gorra',
          'Espalda: diseños grandes, hasta unos 30 cm',
        ],
        p: ['El tamaño final depende de tu diseño y de la prenda. Te asesoramos para que el logo se vea nítido y proporcionado.'],
      },
      {
        h2: 'El ponchado se paga una sola vez',
        p: [
          'Antes de bordar, tu logo se convierte en un archivo de puntadas que le dice a la máquina el recorrido, el tipo de puntada y el color de cada parte. A eso se le llama ponchado o digitalización.',
          'Se cobra una sola vez por diseño: en tus siguientes pedidos con el mismo logo ya no lo vuelves a pagar.',
        ],
        guide: 'que-es-el-ponchado',
      },
      {
        h2: 'Consejos para que tu bordado se vea increíble',
        list: [
          'En logos chicos, procura que las letras midan al menos 5 mm de alto.',
          'El hilo trabaja con colores sólidos: los degradados y sombras se simplifican.',
          'Si tu logo tiene mucho detalle fino o fotografía, considera la impresión DTF.',
        ],
      },
    ],
    faq: [
      { q: '¿Cuántas piezas tengo que pedir?', a: 'Cotizamos pedidos chicos y grandes. El precio por pieza mejora conforme aumenta la cantidad, y el ponchado se paga una sola vez por diseño.' },
      { q: '¿Puedo llevar mis propias prendas?', a: 'Sí. Con el servicio de bordado en tu prenda tú pones las playeras, polos o gorras y nosotros bordamos tu logo.' },
      { q: '¿Qué archivo necesito?', a: 'Tu logo en la mejor calidad que tengas: PNG o JPG grande, PDF o vectorial. A partir de ahí hacemos el ponchado.' },
      { q: '¿Cuánto tarda mi pedido?', a: ENTREGA_TEXTO },
    ],
    related: ['gorras-personalizadas', 'uniformes-empresariales', 'impresion-dtf'],
  },
  {
    slug: 'impresion-dtf',
    nav: 'Estampado DTF en prendas',
    title: 'Estampado DTF en Playeras, Sudaderas y Gorras en Monterrey | Jolly Print',
    description:
      'Estampamos tu diseño a todo color en playeras, sudaderas y gorras, nuestras o tuyas. Algodón, poliéster y mezclas, claras u oscuras. Desde una pieza. Cotiza por WhatsApp.',
    eyebrow: 'Estampado en prendas',
    h1: 'Estampado DTF en playeras, sudaderas y gorras en Monterrey',
    intro:
      'Recibes la prenda ya estampada: imprimimos tu diseño a todo color y lo planchamos en nuestras prendas o en las que tú nos traes. Funciona en algodón, poliéster y mezclas, claras u oscuras.',
    bullets: ['Colores ilimitados', 'Desde una pieza', 'Prendas claras y oscuras'],
    img: '/servicios/estampado-dtf.svg',
    imgAlt: 'Playera con un diseño a color estampado con plancha térmica',
    waTopic: 'estampado DTF en prendas',
    configurator: 'estampado-dtf-tu-prenda',
    sections: [
      {
        h2: 'Cómo estampamos tu prenda',
        p: [
          'Tu diseño se imprime con tintas textiles sobre una película especial (film), se le aplica un polvo adhesivo y se cura con calor. Después se transfiere a la prenda con una plancha térmica.',
          'El resultado es un estampado flexible y de colores vivos que se adapta a casi cualquier tela.',
        ],
      },
      {
        h2: 'Ventajas del DTF',
        list: [
          'Colores ilimitados, fotografías y degradados',
          'Funciona en telas claras y oscuras',
          'Algodón, poliéster y mezclas',
          'Sin costo de pantallas: conviene desde una sola pieza',
          'Tacto suave y flexible',
        ],
      },
      {
        h2: 'Tamaños y ubicaciones',
        list: [
          'Logo chico (hasta 10 cm): pecho, manga o gorra',
          'Tamaño carta (21.5 × 28 cm): frente o espalda',
          'Tamaño tabloide (28 × 43 cm): espalda completa',
        ],
      },
      {
        h2: '¿DTF, sublimación o bordado?',
        p: [
          'El DTF es la opción más versátil para diseños a color. La sublimación es ideal para prendas deportivas claras de poliéster, y el bordado para logos corporativos con acabado premium.',
        ],
        guide: 'dtf-vs-sublimacion-vs-serigrafia-vs-bordado',
      },
      {
        h2: '¿Tienes plancha y solo necesitas el film?',
        p: ['Si vas a estampar en tu propio taller, compra el film impreso y lo planchas tú.'],
        enlace: { to: '/dtf-por-metro', texto: 'Ver DTF por metro con envío a todo México' },
      },
    ],
    faq: [
      { q: '¿El DTF se cuartea o se despega?', a: 'Bien aplicado y con los cuidados de lavado adecuados, el DTF es flexible y resistente. Te compartimos las recomendaciones para que tu prenda dure.' },
      { q: '¿Sirve en playeras negras o de color?', a: 'Sí. El DTF lleva una base de tinta blanca, por eso los colores se ven vivos incluso en prendas oscuras.' },
      { q: '¿Desde cuántas piezas puedo pedir?', a: 'Desde una pieza, porque el DTF no necesita pantallas ni moldes. En volumen el precio por pieza mejora.' },
    ],
    related: ['gorras-personalizadas', 'uniformes-empresariales', 'sublimacion'],
  },
  {
    slug: 'dtf-por-metro',
    nav: 'DTF por metro',
    title: 'DTF por Metro con Envío a Todo México | Jolly Print',
    description: `DTF por metro de 58 cm, impreso en Monterrey y enviado por paquetería a los 32 estados. ${formatPesos(ESCALONES_METRO[0].precio)} + IVA el metro y baja desde ${ESCALONES_METRO[1].desde}. Cotiza tu envío por WhatsApp.`,
    eyebrow: 'DTF por metro',
    h1: 'DTF por metro con envío a todo México',
    intro:
      'Imprimimos tu DTF en Monterrey y te lo mandamos por paquetería a cualquiera de los 32 estados, listo para planchar en tu taller. Pagas el producto, más IVA, más el envío a tu código postal.',
    resumen: 'Film DTF impreso de 58 cm de ancho, listo para planchar en tu taller, con envío por paquetería a los 32 estados.',
    bullets: [PRECIO_METRO_TEXTO, '58 cm de ancho', 'Te ayudamos a armar tu hoja', 'Envío a los 32 estados'],
    img: '/servicios/dtf-metro.svg',
    imgAlt: 'Rollo de film DTF de 58 cm de ancho con varios diseños impresos',
    waTopic: 'DTF por metro',
    configurator: 'dtf-por-metro',
    configuratorFirst: true,
    sections: [
      {
        h2: 'Qué pagas: producto + IVA + envío',
        list: [
          `Producto: ${PRECIO_METRO_TEXTO.replace(', más IVA', '')}. ${VOLUMEN_METRO_TEXTO}`,
          'IVA: se suma al precio del producto.',
          'Envío: se cotiza aparte según tu código postal y los metros que pidas.',
        ],
        enlace: { to: '/estados#cotizar-envio', texto: 'Cotizar el envío a mi código postal' },
      },
      {
        h2: 'Cómo pedir desde cualquier estado',
        list: [
          'Calcula tus metros y mándanos tus diseños por WhatsApp, con tu código postal.',
          'Revisamos los metros y, si no tienes tu hoja armada, te ayudamos a acomodar los diseños.',
          'Te respondemos con el precio del producto, el IVA y el costo de envío.',
          'Imprimimos en Monterrey y sale por paquetería a tu dirección.',
        ],
        enlace: { to: '/', texto: 'Calcular cuántos metros necesito' },
      },
      {
        h2: 'Aprovecha cada metro',
        p: [
          'Un metro mide 58 × 100 cm, así que puedes acomodar varios diseños de distintos tamaños en la misma hoja: logos de pecho, diseños de espalda, mangas o etiquetas.',
          'Si no tienes tu hoja armada, mándanos tus diseños por separado y te ayudamos a acomodarlos para aprovechar el espacio.',
        ],
      },
      {
        h2: 'Cómo enviar tu archivo',
        list: [
          'PNG con fondo transparente',
          '300 dpi al tamaño real de impresión',
          'Evita sombras, brillos o pixeles semitransparentes',
          'Deja alrededor de 1 cm de separación entre diseños',
        ],
        guide: 'como-preparar-archivo-dtf',
      },
      {
        h2: 'Cómo se aplica',
        p: [
          'El DTF se transfiere con plancha térmica. Pregúntanos la temperatura, el tiempo y la presión recomendados para nuestro film y obtén el mejor resultado en algodón, poliéster y mezclas.',
        ],
      },
      {
        h2: '¿Estás en Monterrey?',
        p: ['Puedes recoger tu pedido en nuestro punto en el Centro de Monterrey, sin pagar envío.'],
      },
      {
        h2: 'Precio por volumen',
        p: ['Mientras más metros llevas en el mismo pedido, menos pagas por todos.'],
        table: {
          head: ['Metros', 'Precio por metro'],
          rows: ESCALONES_METRO.map(({ desde, precio }, i) => {
            const siguiente = ESCALONES_METRO[i + 1];
            return [siguiente ? `${desde} a ${siguiente.desde - 1} metros` : `${desde} metros o más`, `${formatPesos(precio)} + IVA`];
          }),
        },
        nota: 'Cada metro mide 58 × 100 cm.',
      },
    ],
    faq: [
      { q: '¿Cuánto cuesta el metro?', a: `${PRECIO_METRO_TEXTO}. ${VOLUMEN_METRO_TEXTO}` },
      { q: '¿Cuánto cuesta el envío?', a: 'Depende de tu código postal y de los metros que pidas. Mándanos los dos datos por WhatsApp y te lo cotizamos junto con tu pedido.' },
      { q: '¿A qué estados envían?', a: 'A los 32 estados de la República, por paquetería.' },
      { q: '¿Qué medida tiene el DTF por metro?', a: '58 cm de ancho por metro lineal. Puedes pedir varios metros en el mismo pedido.' },
      { q: '¿Manejan medidas especiales?', a: 'Pregúntanos por WhatsApp y te cotizamos la medida que necesites.' },
      { q: '¿Lo puedo aplicar con plancha doméstica?', a: 'Recomendamos plancha térmica para que la temperatura y la presión sean parejas en todo el diseño.' },
      { q: '¿En qué telas funciona?', a: 'Algodón, poliéster y mezclas, en prendas claras y oscuras.' },
    ],
    related: ['impresion-dtf', 'sublimacion', 'bordado-computarizado'],
  },
  {
    slug: 'sublimacion',
    nav: 'Sublimación',
    title: 'Sublimación textil en Monterrey | Jerseys y playeras deportivas | Jolly Print',
    description:
      'Sublimación textil para jerseys, uniformes deportivos y playeras dry-fit de poliéster. Diseños que no se sienten ni se cuartean. Cotiza por WhatsApp, envíos a todo México.',
    eyebrow: 'Sublimación',
    h1: ['Sublimación textil en', 'Monterrey'],
    intro:
      'La sublimación convierte la tinta en gas para que se integre a las fibras del poliéster: el diseño no se siente, no se cuartea y la prenda sigue respirando. Es la técnica ideal para jerseys deportivos y prendas claras de poliéster.',
    bullets: ['No se siente al tacto', 'No se cuartea', 'Ideal para deportes'],
    img: '/playera_dryfit.webp',
    imgAlt: 'Playera deportiva dry-fit para sublimar',
    waTopic: 'sublimación',
    sections: [
      {
        h2: '¿Cómo funciona la sublimación?',
        p: [
          'El diseño se imprime con tinta de sublimación en papel especial y se transfiere con calor y presión. A esa temperatura la tinta pasa a gas y se fija dentro de la fibra de poliéster.',
          'Como la tinta queda dentro de la tela y no encima, el estampado no tiene relieve y resiste muy bien el uso y el lavado.',
        ],
      },
      {
        h2: '¿En qué prendas funciona?',
        list: [
          'Poliéster o telas con alto porcentaje de poliéster',
          'Prendas blancas o de colores claros',
          'No funciona en algodón ni en prendas oscuras: para esas usa DTF',
        ],
      },
      {
        h2: 'Ideal para',
        list: ['Jerseys y uniformes deportivos', 'Ligas y torneos', 'Carreras y eventos', 'Playeras dry-fit para promoción'],
      },
    ],
    faq: [
      { q: '¿Puedo sublimar una playera de algodón?', a: 'No. La sublimación solo se fija en poliéster. Para algodón la mejor opción es la impresión DTF.' },
      { q: '¿Se borra con las lavadas?', a: 'La tinta queda dentro de la fibra, por eso es muy resistente al lavado y no se cuartea.' },
      { q: '¿Sirve en prendas negras?', a: 'No, la sublimación necesita prendas blancas o claras. En prendas oscuras usamos DTF.' },
    ],
    related: ['impresion-dtf', 'uniformes-empresariales', 'dtf-por-metro'],
  },
  {
    slug: 'uniformes-empresariales',
    nav: 'Uniformes empresariales',
    title: 'Uniformes empresariales bordados en Monterrey | Polos y camisas con logo | Jolly Print',
    description:
      'Uniformes para empresas en Monterrey con tu logo bordado o estampado: polos, camisas, playeras, chalecos y gorras. Tallas para todo tu equipo y reposiciones con el mismo diseño.',
    eyebrow: 'Uniformes',
    h1: 'Uniformes empresariales con tu logo en Monterrey',
    intro:
      'Polos, camisas, playeras, chalecos, gorras y sudaderas con el logo de tu empresa, bordado o estampado. Dale a todo tu equipo una imagen profesional y uniforme.',
    bullets: ['Bordado o DTF', 'Todas las tallas', 'Reposiciones fáciles'],
    img: '/polo_pique.png',
    imgAlt: 'Polo corporativo azul marino para uniforme',
    waTopic: 'uniformes empresariales',
    sections: [
      {
        h2: 'Prendas para uniformar a tu equipo',
        list: [
          'Polos piqué y camisas de vestir',
          'Playeras para eventos y promociones',
          'Chalecos de seguridad y brigadistas',
          'Gorras con tu logo',
          'Sudaderas y chamarras',
        ],
        catalog: true,
      },
      {
        h2: '¿Bordado o DTF para tu uniforme?',
        p: [
          'El bordado da una imagen premium y dura años: es lo más usado en polos, camisas y gorras corporativas.',
          'El DTF es ideal cuando tu logo tiene muchos colores o degradados, o para playeras de eventos y campañas.',
        ],
      },
      {
        h2: 'Cómo hacemos tu pedido',
        list: [
          'Nos mandas tu logo y la lista de tallas por persona',
          'Hacemos el ponchado o preparamos el archivo de impresión',
          'Te enviamos el precio y la fecha de entrega',
          'En reposiciones usamos el mismo diseño: sin volver a pagar el ponchado',
        ],
      },
      {
        h2: 'Para todo tipo de negocio',
        list: ['Restaurantes y cafeterías', 'Talleres y construcción', 'Clínicas y consultorios', 'Escuelas', 'Tiendas y franquicias', 'Oficinas'],
      },
    ],
    faq: [
      { q: '¿Puedo pedir distintas tallas en el mismo pedido?', a: 'Sí. Mándanos la lista de tallas y colores por persona y lo incluimos en el precio.' },
      { q: '¿Si después necesito más uniformes?', a: 'Reutilizamos el mismo ponchado o archivo, así tus nuevas piezas salen iguales y no vuelves a pagar la digitalización.' },
      { q: '¿Pueden usar las prendas que ya tengo?', a: 'Sí, también bordamos o estampamos las prendas que tú nos traes.' },
    ],
    related: ['bordado-computarizado', 'gorras-personalizadas', 'impresion-dtf'],
  },
  {
    slug: 'gorras-personalizadas',
    nav: 'Gorras personalizadas',
    title: 'Gorras bordadas y personalizadas en Monterrey | Trucker y snapback | Jolly Print',
    description:
      'Gorras bordadas o estampadas con tu logo: trucker, snapback, baseball y bucket hat. Para marcas, equipos, eventos y promoción. Cotiza por WhatsApp, envíos a todo México.',
    eyebrow: 'Gorras',
    h1: ['Gorras bordadas y', 'personalizadas'],
    intro:
      'Gorras con tu logo bordado o estampado: trucker, snapback, baseball y bucket hat. Perfectas para tu marca, tu equipo, un evento o como artículo promocional.',
    bullets: ['Bordado o DTF', 'Varios modelos', 'También en tus gorras'],
    img: '/gorra_snapback.png',
    imgAlt: 'Gorra snapback negra lista para bordar',
    waTopic: 'gorras personalizadas',
    sections: [
      {
        h2: 'Modelos de gorra',
        list: ['Trucker con malla', 'Snapback de visera plana', 'Baseball clásica', 'Bucket hat'],
        catalog: 'Gorras',
      },
      {
        h2: 'Bordado en gorras',
        p: [
          'El bordado es la forma más duradera de personalizar una gorra. El lugar más común es el frente, y también se pueden bordar los costados y la parte trasera.',
        ],
      },
      {
        h2: 'DTF en gorras',
        p: ['Si tu logo tiene muchos colores o detalle fino, el DTF permite reproducirlo tal cual sobre el frente de la gorra.'],
      },
      {
        h2: 'Ideas para tus gorras',
        list: ['Merch para tu marca o negocio', 'Equipos deportivos', 'Despedidas, viajes y eventos', 'Promocionales para clientes'],
      },
    ],
    faq: [
      { q: '¿Qué técnica conviene para gorras?', a: 'El bordado es la más duradera y la que da mejor imagen. El DTF conviene para logos a todo color.' },
      { q: '¿Pueden bordar gorras que yo compré?', a: 'Sí, con el servicio de bordado en tu prenda personalizamos las gorras que nos traigas.' },
    ],
    related: ['bordado-computarizado', 'uniformes-empresariales', 'impresion-dtf'],
  },
];

export const findServicePage = (slug) => servicePages.find((p) => p.slug === slug);
