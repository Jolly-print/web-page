export const GUIAS_PUBLISHED = '2026-12-10';

export const guias = [
  {
    slug: 'dtf-vs-sublimacion-vs-serigrafia-vs-bordado',
    title: 'DTF, sublimación, serigrafía o bordado: ¿cuál conviene para tus playeras? | Jolly Print',
    h1: 'DTF, sublimación, serigrafía o bordado: ¿cuál te conviene?',
    description:
      'Comparamos impresión DTF, sublimación, serigrafía y bordado: telas, colores, prendas oscuras, pedidos chicos y durabilidad. Elige la mejor técnica para tus playeras, gorras o uniformes.',
    summary: 'Comparativa clara de las cuatro técnicas más usadas para personalizar ropa, y cuándo conviene cada una.',
    readMinutes: 5,
    sections: [
      {
        p: [
          'Cuando vas a personalizar playeras, gorras o uniformes, la técnica cambia el resultado, la durabilidad y el precio. Estas son las cuatro más comunes y para qué sirve cada una.',
        ],
      },
      {
        h2: 'Impresión DTF',
        p: ['Tu diseño se imprime en un film y se transfiere con calor. Reproduce cualquier color, fotografía o degradado, en telas claras y oscuras.'],
        list: ['Úsala para: diseños a color, pedidos chicos o variados, algodón y mezclas.', 'Considera otra opción si: buscas un acabado con textura de hilo.'],
        link: 'impresion-dtf',
      },
      {
        h2: 'Sublimación',
        p: ['La tinta se convierte en gas y se integra a la fibra del poliéster. No se siente al tacto y no se cuartea.'],
        list: ['Úsala para: jerseys deportivos y prendas blancas o claras de poliéster.', 'No sirve para: algodón ni prendas oscuras.'],
        link: 'sublimacion',
      },
      {
        h2: 'Serigrafía',
        p: ['Se prepara una pantalla por cada color y la tinta se aplica a través de ella. Es muy económica en tirajes grandes de pocos colores, pero preparar las pantallas encarece los pedidos chicos o con muchos colores.'],
        list: ['Úsala para: cientos de piezas con un diseño de 1 a 3 colores.', 'Considera otra opción si: tu diseño tiene muchos colores o pides pocas piezas.'],
      },
      {
        h2: 'Bordado',
        p: ['El diseño se forma con hilo. Es el acabado más duradero y el que mejor imagen da a uniformes y gorras.'],
        list: ['Úsalo para: logos corporativos, polos, camisas y gorras.', 'Considera otra opción si: tu diseño tiene degradados, fotos o detalle muy fino.'],
        link: 'bordado-computarizado',
      },
      {
        h2: 'Comparativa rápida',
        table: {
          head: ['', 'DTF', 'Sublimación', 'Serigrafía', 'Bordado'],
          rows: [
            ['Telas', 'Algodón, poliéster y mezclas', 'Solo poliéster', 'Casi todas', 'Casi todas'],
            ['Prendas oscuras', 'Sí', 'No', 'Sí', 'Sí'],
            ['Colores y degradados', 'Ilimitados', 'Ilimitados', 'Pocos colores', 'Colores sólidos'],
            ['Pedidos chicos', 'Muy conveniente', 'Conveniente', 'Poco conveniente', 'Conveniente (ponchado único)'],
            ['Sensación', 'Suave y flexible', 'No se siente', 'Capa de tinta', 'Relieve de hilo'],
          ],
        },
      },
      {
        h2: '¿Todavía no sabes cuál elegir?',
        p: ['Mándanos tu diseño por WhatsApp con el tipo de prenda y la cantidad, y te recomendamos la técnica que mejor se vea y más te convenga.'],
      },
    ],
  },
  {
    slug: 'como-preparar-archivo-dtf',
    title: 'Cómo preparar tu archivo para impresión DTF (guía paso a paso) | Jolly Print',
    h1: 'Cómo preparar tu archivo para impresión DTF',
    description:
      'Guía para preparar tus diseños para DTF: formato PNG con fondo transparente, 300 dpi, tamaño real, separación entre diseños y errores comunes que arruinan la impresión.',
    summary: 'Formato, resolución, tamaño y los errores más comunes al mandar diseños para DTF.',
    readMinutes: 4,
    sections: [
      {
        p: ['Un buen archivo es la mitad de un buen estampado. Sigue estos pasos para que tu DTF salga nítido y con colores fieles.'],
      },
      {
        h2: '1. Usa PNG con fondo transparente',
        p: ['Todo lo que no sea transparente se imprime. Si tu diseño tiene un fondo blanco que no quieres, quítalo antes de enviarlo. PDF y archivos vectoriales también funcionan.'],
      },
      {
        h2: '2. Resolución de 300 dpi al tamaño real',
        p: ['Diseña al tamaño en que se va a imprimir. Por ejemplo, un diseño de 28 cm de ancho a 300 dpi mide unos 3,300 pixeles. Agrandar una imagen pequeña no agrega calidad: se verá pixeleada.'],
      },
      {
        h2: '3. Cuidado con sombras y transparencias',
        p: ['Sombras suaves, brillos y bordes difuminados se imprimen como pixeles semitransparentes que suelen verse sucios. Usa bordes definidos o conviértelos a puntos sólidos.'],
      },
      {
        h2: '4. Grosor mínimo de líneas y letras',
        p: ['Las líneas muy delgadas pueden no adherirse bien. Como regla general, evita trazos menores a 1 mm y letras demasiado pequeñas.'],
      },
      {
        h2: '5. Si armas tu propia hoja de DTF por metro',
        list: ['El ancho útil es de 59 cm.', 'Deja alrededor de 1 cm entre diseños para poder recortarlos.', 'Acomoda diseños grandes y chicos juntos para aprovechar el metro.'],
        link: 'dtf-por-metro',
      },
      {
        h2: 'Errores más comunes',
        list: ['Mandar una captura de pantalla o una imagen de WhatsApp comprimida.', 'Diseños con fondo blanco o de color sin querer.', 'Imágenes pequeñas estiradas al tamaño final.', 'Textos que no se convirtieron a curvas en archivos vectoriales.'],
      },
      {
        h2: '¿No tienes tu archivo listo?',
        p: ['Mándanos lo que tengas por WhatsApp y te decimos si sirve o qué necesita. Si compras DTF por metro, también te ayudamos a acomodar tus diseños.'],
      },
    ],
  },
  {
    slug: 'que-es-el-ponchado',
    title: '¿Qué es el ponchado para bordado y por qué se paga una sola vez? | Jolly Print',
    h1: '¿Qué es el ponchado y por qué se paga una sola vez?',
    description:
      'El ponchado o digitalización convierte tu logo en un archivo de puntadas para la máquina de bordar. Te explicamos qué es, por qué se cobra una sola vez y cómo lograr un buen bordado.',
    summary: 'Qué es la digitalización de un logo para bordado, por qué se cobra y cómo lograr un buen resultado.',
    readMinutes: 3,
    sections: [
      {
        p: ['Si alguna vez cotizaste un bordado, seguro te mencionaron el "ponchado". Aquí te explicamos qué es y por qué es tan importante para que tu logo se vea bien.'],
      },
      {
        h2: 'El ponchado es la receta del bordado',
        p: ['Una máquina de bordar no entiende una imagen: necesita instrucciones de por dónde pasar la aguja, qué tipo de puntada usar, en qué dirección y en qué orden cambiar de color. Convertir tu logo en esas instrucciones se llama ponchado o digitalización.'],
      },
      {
        h2: '¿Por qué se cobra?',
        p: ['Es un trabajo técnico que se hace a mano, puntada por puntada, adaptando tu logo al tamaño y a la tela. Un buen ponchado es la diferencia entre un bordado limpio y uno con hilos sueltos o letras ilegibles.'],
      },
      {
        h2: '¿Por qué se paga una sola vez?',
        p: ['Una vez hecho, el archivo se guarda. En tus siguientes pedidos con el mismo logo y tamaño se reutiliza, así que ya no lo vuelves a pagar, y todas tus piezas salen iguales.'],
      },
      {
        h2: 'Consejos para un buen resultado',
        list: ['Manda tu logo en la mejor calidad que tengas.', 'En tamaños chicos, simplifica detalles muy finos.', 'Evita degradados: el hilo trabaja con colores sólidos.', 'Dinos en qué prenda y tamaño lo quieres para digitalizarlo a la medida.'],
      },
    ],
    linkEnd: 'bordado-computarizado',
  },
  {
    slug: 'como-cuidar-prendas-personalizadas',
    title: 'Cómo lavar y cuidar tus prendas estampadas y bordadas | Jolly Print',
    h1: 'Cómo cuidar tus prendas estampadas y bordadas',
    description:
      'Consejos para lavar playeras con DTF, sublimación y bordado: lavar al revés, agua fría o tibia, sin cloro, sin planchar sobre el diseño. Haz que tus prendas personalizadas duren más.',
    summary: 'Lavado, secado y planchado para que tus prendas personalizadas duren mucho más.',
    readMinutes: 3,
    sections: [
      {
        p: ['Una prenda bien cuidada conserva su diseño por mucho más tiempo. Estos consejos sirven para DTF, sublimación y bordado.'],
      },
      {
        h2: 'Lavado',
        list: ['Voltea la prenda al revés antes de lavarla.', 'Usa agua fría o tibia.', 'Detergente suave y sin cloro.', 'Evita dejarla remojando mucho tiempo.'],
      },
      {
        h2: 'Secado',
        list: ['De preferencia sécala al aire, a la sombra.', 'Si usas secadora, elige temperatura baja.'],
      },
      {
        h2: 'Planchado',
        list: ['Nunca planches directo sobre un estampado.', 'Plancha la prenda al revés o pon una tela encima del diseño.', 'En bordados, plancha por el reverso para no aplastar el relieve.'],
      },
      {
        h2: 'Las primeras 24 horas',
        p: ['Después de estampar una prenda con DTF, espera alrededor de un día antes de lavarla por primera vez para que el adhesivo termine de asentarse.'],
      },
    ],
    linkEnd: 'impresion-dtf',
  },
];

export const findGuia = (slug) => guias.find((g) => g.slug === slug);
