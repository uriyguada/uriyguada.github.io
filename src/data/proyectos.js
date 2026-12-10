// Contenido de la web. Es la única fuente de verdad: textos, colores, imágenes y videos.
// Los textos van EXACTAMENTE así (mayúsculas, tildes, signos). No agregar textos nuevos.
// Rutas de imágenes relativas a /public. Videos: ver docs/ESPEC.md → "Videos".

export const dupla = {
  nombre: 'Uri & Guada',
  bajada: 'DUPLA CREATIVA',
  personas: [
    {
      id: 'uri',
      nombre: 'Uri',
      foto: '/img/dupla/uri.jpg',          // ya preparada para duotono (gris aclarado)
      fotoColor: '/img/dupla/uri-color.jpg',
      color: '#EBA5B3',                     // duotono rosa
      tinta: '#7A1229',
      mail: 'uborits@gmail.com',
      telefono: '+54 9 11 6543-4316',
      whatsapp: 'https://wa.me/5491165434316',
      linkedin: 'https://www.linkedin.com/in/uriborits/',
      linkedinTexto: '/in/uriborits',
    },
    {
      id: 'guada',
      nombre: 'Guada',
      foto: '/img/dupla/guada.png',
      fotoColor: '/img/dupla/guada.png',
      color: '#8EC8D2',                     // duotono celeste
      tinta: '#0F4C57',
      mail: 'guadaalonsom@gmail.com',
      telefono: '+54 9 381 333-6632',
      whatsapp: 'https://wa.me/5493813336632',
      linkedin: 'https://www.linkedin.com/in/guadalupe-alonso-monteros-a10521319/',
      linkedinTexto: '/in/guadalupe-alonso-monteros',
    },
  ],
  creditos: ['DIR. DE ARTE · URI BORITS', 'REDACCIÓN · GUADA ALONSO MONTEROS'],
};

// Tierlist: de arriba hacia abajo.
export const tiers = [
  { id: 'obra-maestra', label: 'Obra maestra', color: '#E98A84' },
  { id: 'cine',         label: 'Cine',         color: '#F0B27C' },
  { id: 'esta-bien',    label: 'Está bien',    color: '#F1D27A' },
  { id: 'me-dormi',     label: 'Me dormí',     color: '#B8DA86' },
  { id: 'mucha-merd',   label: 'Mucha merd',   color: '#A39BE6' },
];

// Pegatinas del hero de cada ficha (marco 1120×600 en desktop):
//  s1 = pastilla arriba-izq (formato)     s2 = sello circular arriba-der (lugar / marca)
//  s3 = estrella abajo-der (guiño)        s4 = etiqueta abajo-izq (dato)
// Un proyecto puede no tener alguna; no inventar las que faltan.

export const proyectos = [
  {
    slug: 'anda-pidiendo',
    n: '01',
    titulo: 'ANDÁ PIDIENDO',
    tituloLineas: ['ANDÁ', 'PIDIENDO'],
    marca: 'PEDIDOSYA',
    marcaTicket: 'PEDIDOSYA',
    para: 'PedidosYa',
    color: '#EBA5B3',  // color de la entrada (duotonos, tierlist, ticket)
    tinta: '#7A1229',  // texto sobre la entrada
    heroBg: '#BA0101', // fondo del hero de la ficha (y del panel en el visor)
    ticket: { img: '/img/anda-pidiendo/hero-sillon.jpg', pos: '50% 30%', rot: -1 },
    hero: { img: '/img/anda-pidiendo/hero-sillon.jpg', alt: 'Hombre dormido en el sillón esperando su pedido', pos: '50% 30%' },
    pegatinas: {
      s1: { texto: 'VÍA PÚBLICA', bg: '#EBA5B3' },
      s2: { anillo: 'SUBTE DE BUENOS AIRES · LÍNEAS A–H ·', centro: 'SUBTE', bg: '#E9A06A' },
      s3: { texto: ['LA MÁS', 'PEDIDA'], bg: '#EBC54C' },
    },
    logline: 'SI PEDÍS MIENTRAS VIAJÁS EN SUBTE, CUANDO LLEGÁS A TU CASA LA COMIDA YA TE ESTÁ ESPERANDO.',
    video: {
      origen: '../anda pidiedno.mp4',
      archivo: '/video/anda-pidiendo.mp4',
      poster: '/img/anda-pidiendo/poster-video.jpg',
      alt: 'Fotograma del videocaso en el andén del subte',
      dur: '00:58',
    },
    tira: [
      { img: '/img/anda-pidiendo/anden.jpg', alt: 'Andén del subte' },
      { img: '/img/anda-pidiendo/mapa.jpg', alt: 'Mapa del pedido' },
      { img: '/img/anda-pidiendo/grafica-carabobo.jpg', alt: 'Gráfica de Carabobo en el andén' },
      { img: '/img/anda-pidiendo/hero-sillon.jpg', alt: 'Hombre esperando en el sillón' },
    ],
    board: { img: '/img/anda-pidiendo/board.jpg', alt: 'Board final de Andá pidiendo' },
    piezas: {
      titulo: 'Las piezas', fondo: '#EBA5B3', tituloColor: '#4A0A18', pestaña: 'GRÁFICAS',
      layout: 'una-grande-dos-chicas',
      items: [
        { img: '/img/anda-pidiendo/graficas.jpg', alt: 'Cuatro gráficas de estación' },
        { img: '/img/anda-pidiendo/grafica-carabobo.jpg', alt: 'Gráfica de Carabobo instalada en el andén' },
        { img: '/img/anda-pidiendo/anden.jpg', alt: 'Andén del subte' },
      ],
    },
    estrellas: 4.5,
  },
  {
    slug: 'mucha-merd',
    n: '02',
    titulo: 'MUCHA MERD',
    tituloLineas: ['MUCHA', 'MERD'],
    marca: 'EL OJO DE IBEROAMÉRICA',
    marcaTicket: 'EL OJO',
    para: 'El Ojo de Iberoamérica',
    color: '#8EC8D2', tinta: '#0F4C57', heroBg: '#1D6766',
    ticket: { img: '/img/mucha-merd/logo-vertical.jpg', pos: '50% 60%', rot: 1 },
    proximaImg: '/img/mucha-merd/logo-horizontal.jpg',
    hero: { img: '/img/mucha-merd/hero-pared-votar.jpg', alt: 'Pared con las primeras ideas de los grandes creativos, cada una con su cartel de votar', pos: '50% 50%' },
    pegatinas: {
      s1: { texto: 'NUEVA CATEGORÍA', bg: '#8EC8D2' },
      s2: { anillo: 'EL OJO DE IBEROAMÉRICA · 30 AÑOS ·', centro: '30', bg: '#EEE6D3' },
      s3: { texto: ['VOTÁ', 'LA PEOR'], bg: '#EBC54C' },
      s4: { texto: 'LE FALTA UNA VUELTITA', bg: '#EBA5B3' },
    },
    logline: 'UNA CATEGORÍA QUE PREMIA LAS PEORES PRIMERAS IDEAS DE LOS GRANDES CREATIVOS. EL JURADO: ESTUDIANTES DE TODA IBEROAMÉRICA.',
    video: {
      origen: '../mucha-merd-final.mp4',
      archivo: '/video/mucha-merd.mp4',
      poster: '/img/mucha-merd/poster-video-frases.jpg',
      alt: 'Fotograma del videocaso: las frases que escucharon los grandes creativos',
      dur: '01:31',
    },
    tira: [
      { img: '/img/mucha-merd/bayala.jpg', alt: 'El audio de WhatsApp de Carlos Bayala' },
      { img: '/img/mucha-merd/poster-video-frases.jpg', alt: 'Las frases de mierda' },
      { img: '/img/mucha-merd/hero-pared-votar.jpg', alt: 'La pared para votar' },
    ],
    board: { img: '/img/mucha-merd/board.jpg', alt: 'Board de Mucha merd' },
    piezas: null,
    estrellas: 4.5,
  },
  {
    slug: 'clari',
    n: '03',
    titulo: 'CLARI',
    tituloLineas: ['CLARI'],
    marca: '★',             // la marca es spoiler: NUNCA escribirla en ningún lado (ni alt, ni meta, ni código)
    marcaTicket: '★',
    para: 'ella',
    color: '#BBA7D8', tinta: '#3B2563', heroBg: '#5B3E96',
    ticket: { img: '/img/clari/ticket.jpg', pos: '50% 50%', rot: -1 },
    hero: { img: '/img/clari/hero-salto.jpg', alt: 'Clari salta en una escalera con remera de alien y anteojos de sol', pos: '55% 45%' },
    pegatinas: {
      s1: { texto: 'ROLINGA · FLOGGER · EMO', bg: '#BBA7D8' },
      s2: { anillo: 'FIESTA DE 15 · TEMÁTICA GALAXIA ·', centro: '15', bg: '#8EC8D2' },
      s4: { texto: 'CHOCOLATE DUBAI EN TAZA', bg: '#EBA5B3' },
    },
    logline: 'ELLA ES CLARI Y SE SUBE A TODAS LAS MODAS.',
    video: {
      origen: '../3 - Clari.mp4',
      archivo: '/video/clari.mp4',
      rotulo: 'Comercial',          // no es un videocaso
      pestaña: 'COMERCIAL',
      poster: '/img/clari/poster-video-fiesta-15.jpg',
      alt: 'Fotograma: la entrada de Clari a su fiesta de 15 con vestido violeta tornasol',
      dur: '00:58',
    },
    tira: [
      { img: '/img/clari/rolinga.jpg', alt: 'Clari rolinga en un recital' },
      { img: '/img/clari/poster-video-fiesta-15.jpg', alt: 'La fiesta de 15' },
      { img: '/img/clari/cuarto.jpg', alt: 'Su cuarto de fan' },
      { img: '/img/clari/slime.jpg', alt: 'Clari haciendo slime' },
    ],
    board: null,
    piezas: null,
    estrellas: 4,
  },
  {
    slug: 'spotifuck',
    n: '04',
    titulo: 'SPOTIFUCK',
    tituloLineas: ['SPOTIFUCK'],
    marca: 'SPOTIFY',
    marcaTicket: 'SPOTIFY',
    para: 'Spotify',
    color: '#86AE76', tinta: '#1E3B16', heroBg: '#1F5C3F',
    ticket: { img: '/img/spotifuck/hero-cama.jpg', pos: '50% 40%', rot: -1 },
    hero: { img: '/img/spotifuck/hero-cama.jpg', alt: 'Pareja en la cama, un cuadro de Jesús en la pared y el celular con Spotify en la mesa de luz', pos: '50% 40%' },
    pegatinas: {
      s1: { texto: 'PLAYLIST HOT', bg: '#86AE76' },
      s2: { anillo: 'TULIPÁN · PRESERVATIVOS GRATIS ·', centro: 'GRATIS', bg: '#EBA5B3' },
      s3: { texto: ['A PELO', 'NOOOO'], bg: '#EBC54C' },
      s4: { texto: 'CÓDIGO: SPOTIFUCK', bg: '#EEE6D3' },
    },
    logline: 'CUANDO PONÉS PLAY A TU PLAYLIST HOT, SPOTIFY TE MANDA UN MENSAJE CON UN CÓDIGO PARA RETIRAR PRESERVATIVOS TULIPÁN GRATIS.',
    video: {
      origen: '../1 - SPOTIFUCK.mp4',
      archivo: '/video/spotifuck.mp4',
      poster: '/img/spotifuck/poster-video.jpg',
      alt: 'Fotograma animado del videocaso de Spotifuck',
      dur: '01:00',
    },
    tira: [
      { img: '/img/spotifuck/celular.jpg', alt: 'El celular brilla en la mesa de luz' },
      { img: '/img/spotifuck/pareja.jpg', alt: 'La pareja' },
      { img: '/img/spotifuck/poster-video.jpg', alt: 'La escena en la cama' },
    ],
    board: { img: '/img/spotifuck/board.jpg', alt: 'Board de Spotifuck' },
    piezas: null,
    estrellas: 4,
  },
  {
    slug: 'la-p-que-te-pario',
    n: '05',
    titulo: 'LA P#%! QUE TE PARIÓ',
    tituloLineas: ['LA P#%! QUE', 'TE PARIÓ'],
    marca: 'AMNISTÍA INTERNACIONAL',
    marcaTicket: 'AMNISTÍA INTERNACIONAL',
    para: 'Amnistía Internacional',
    color: '#E2662C', tinta: '#3E1303', heroBg: '#D9541E',
    ticket: { img: '/img/lpqtp/hero-soldado.jpg', pos: '50% 40%', rot: 1 },
    hero: { img: '/img/lpqtp/hero-soldado.jpg', alt: 'Las manos de una madre jugando Counter-Strike 2', pos: '50% 40%' },
    pegatinas: {
      s1: { texto: 'EN VIVO POR KICK', bg: '#86AE76' },
      s2: { anillo: 'AMNISTÍA INTERNACIONAL · COUNTER-STRIKE 2 ·', centro: 'CS2', bg: '#EBC54C' },
      s3: { texto: ['MAMÁ', 'EN PARTIDA'], bg: '#EEE6D3' },
      s4: { texto: '¿SE LO MOSTRARÍAS A TU MAMÁ?', bg: '#EBA5B3' },
    },
    logline: 'MADRES DE STREAMERS DE COUNTER-STRIKE 2 JUEGAN EN EL EQUIPO DE SUS HIJOS SIN QUE ELLOS LO SEPAN. EN VIVO.',
    video: {
      origen: '../la-pu-que-te-pario_videocaso.mp4',
      archivo: '/video/la-p-que-te-pario.mp4',
      poster: '/img/lpqtp/poster-video-placentero.jpg',
      alt: 'Fotograma del videocaso: para muchas mujeres, jugar no es placentero',
      dur: '01:35',
    },
    tira: [
      { img: '/img/lpqtp/poster-video-placentero.jpg', alt: 'Jugar no es placentero' },
      { img: '/img/lpqtp/hero-soldado.jpg', alt: 'La madre en la partida' },
      { img: '/img/lpqtp/normales.jpg', alt: 'Insultos que dejaron de parecer normales' },
    ],
    board: { img: '/img/lpqtp/board.jpg', alt: 'Board de La P#%! que te parió' },
    piezas: null,
    estrellas: 4,
  },
  {
    slug: 'no-me-bano',
    n: '06',
    titulo: 'NO ME BAÑO',
    tituloLineas: ['NO ME', 'BAÑO'],
    marca: 'DOVE MEN+CARE',
    marcaTicket: 'DOVE MEN+CARE',
    para: 'Dove Men+Care',
    color: '#8FA8CF', tinta: '#1C2D4F', heroBg: '#24365C',
    ticket: { img: '/img/no-me-bano/pared-nueva.jpg', pos: '50% 45%', rot: -1 },
    hero: { img: '/img/no-me-bano/pared-nueva.jpg', alt: 'Pared con el grafiti No me baño y hojas secas en la vereda', pos: '50% 45%' },
    pegatinas: {
      s1: { texto: 'INTERVENCIÓN CALLEJERA', bg: '#8FA8CF' },
      s2: { anillo: 'USÁ DOVE MEN+CARE · EN TODAS PARTES ·', centro: 'DOVE', bg: '#EEE6D3' },
      s3: { texto: ['EN TODAS', 'PARTES'], bg: '#EBC54C' },
    },
    logline: 'LOS GRAFITIS “NO ME BAÑO” YA SON PARTE DE LA CIUDAD. DOVE MEN+CARE LES CONTESTA AL LADO, SIN TAPARLOS.',
    video: {
      origen: '../5 - NO ME BAÑO - Dove MEN+ Care.mp4',
      archivo: '/video/no-me-bano.mp4',
      poster: '/img/no-me-bano/poster-video-rosa.jpg',
      alt: 'Fotograma del videocaso: el grafiti No me baño en rosa',
      dur: '01:06',
    },
    tira: [
      { img: '/img/no-me-bano/noche.jpg', alt: 'La pintada de noche en una esquina' },
      { img: '/img/no-me-bano/poster-video-rosa.jpg', alt: 'La pintada en rosa' },
      { img: '/img/no-me-bano/mural.jpg', alt: 'El mural con la respuesta de Dove Men+Care' },
    ],
    board: { img: '/img/no-me-bano/board.jpg', alt: 'Board de No me baño' },
    piezas: null,
    estrellas: 4,
  },
];
