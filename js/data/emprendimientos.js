/**
 * ============================================================================
 * BASE DE DATOS LOCAL DE EMPRENDIMIENTOS - PRENDER (CFP408)
 * ============================================================================
 * Nota para el equipo:
 * Para agregar o modificar emprendimientos, solo es necesario editar este archivo.
 * Las fotos se ubican en assets/images/emprendimientos/{id}/ provistas por
 * el curso de Fotografía.
 */

export const emprendimientos = [
  {
    id: "chiripiorca-creaciones",
    nombre: "Chiripiorca Creaciones",
    categoria: "Diseño",
    descripcionCorta: "Diseños personales y para emprendedores. Personalizamos regalos y los convertimos en recuerdos.",
    descripcionLarga: "Emprendimiento creativo nacido del amor por el diseño y por los detalles que hacen único cada momento. Nos especializamos en Diseño Gráfico, ambientación de eventos, diseño de páginas web y creaciones personalizadas, pensadas para cada persona, cada marca y cada ocasión personal. Para particulares, creamos piezas únicas y con sentido: regalos, recuerdos y decoración que cuentan una historia y se hacen con dedicación desde la idea hasta la entrega. Para emprendedores y comerciantes, vamos mucho más allá de lo gráfico. Brindamos asesorías personalizadas según la necesidad de cada emprendimiento, acompañando su desarrollo, su imagen y su crecimiento, con mentorías, orientación y herramientas prácticas para que cada proyecto avance con claridad y con identidad propia. En Chiripiorca Creaciones creemos que cada emprendimiento tiene algo especial para mostrar, y nuestro trabajo es ayudar a que se vea, se sienta y crezca. Creamos con amor, acompañamos con compromiso y celebramos cada logro junto a nuestros clientes.",
    emprendedor: "Nadia Virginia Robledo",
    fotoPrincipal: "assets/images/emprendimientos/chiripiorca/foto-1.jpeg",
    galeria: [
      "assets/images/emprendimientos/chiripiorca/foto-2.jpeg",
      "assets/images/emprendimientos/chiripiorca/foto-3.jpeg",
      "assets/images/emprendimientos/chiripiorca/foto-4.jpeg",
      "assets/images/emprendimientos/chiripiorca/foto-5.jpeg"
    ],
    redes: {
      whatsapp: "5491169285133",
      instagram: "chiripiorcacreaciones",
      email: "chiripiorcacreaciones@gmail.com"
    },
    destacado: true
  },
  {
    id: "aralestampa",
    nombre: "ARALESTAMPA",
    categoria: "Textil",
    descripcionCorta: "Remeras y prendas con estampas ilustradas y diseños originales.",
    descripcionLarga: "Diseño y estampado de prendas textiles con ilustraciones y motivos gráficos, para sumar un estilo propio a cada pieza.",
    emprendedor: "Lara Morales",
    fotoPrincipal: "assets/images/emprendimientos/aralestampa/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "aral.estampa",
      email: ""
    },
    destacado: false
  },
  {
    id: "arcoiris-deco-kids",
    nombre: "ARCOIRIS DECO KIDS",
    categoria: "Textil",
    descripcionCorta: "Indumentaria, accesorios y artículos textiles para bebés y niños.",
    descripcionLarga: "Propuestas textiles infantiles que incluyen prendas, accesorios y artículos para acompañar a bebés y niños, con estampas y detalles delicados.",
    emprendedor: "Pamela De La Torre",
    fotoPrincipal: "assets/images/emprendimientos/arcoiris-deco-kids/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "arcoiris.decokids",
      email: ""
    },
    destacado: false
  },
  {
    id: "cositas-bonitas",
    nombre: "COSITAS BONITAS",
    categoria: "Artesanía",
    descripcionCorta: "Aromatizadores, velas y objetos decorativos artesanales para el hogar.",
    descripcionLarga: "Productos artesanales para perfumar y decorar espacios, con opciones como aromatizadores, velas y piezas decorativas.",
    emprendedor: "María Laura Donadio",
    fotoPrincipal: "assets/images/emprendimientos/cositas-bonitas/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "cositasbonitasdelau",
      email: ""
    },
    destacado: false
  },
  {
    id: "edu-masajista",
    nombre: "Edu Masajista ok",
    categoria: "Servicios",
    descripcionCorta: "Masajes a domicilio a coordinar/Atencion en gabinete.",
    descripcionLarga: "Buscamos aliviar dolores y tensiones, mejorar la circulación, reducir el estrés y favorecer la recuperación física o el bienestar general de la persona, adaptando la sesión a objetivos relajantes, deportivos o terapéuticos.",
    emprendedor: "Eduardo Perez",
    fotoPrincipal: "assets/images/emprendimientos/edu-masajista/principal.jpeg",
    galeria: [
      "assets/images/emprendimientos/edu-masajista/stock-masaje-1.jpeg",
      "assets/images/emprendimientos/edu-masajista/stock-masaje-2.jpeg"
    ],
    redes: {
      whatsapp: "",
      instagram: "edumasajistaok",
      email: ""
    },
    destacado: true
  },
  {
    id: "dgdesing",
    nombre: "DGDesing",
    categoria: "Artesanía",
    descripcionCorta: "Velas artesanales para decorar y aromatizar tus espacios.",
    descripcionLarga: "Elaboración de velas decorativas y aromáticas para crear ambientes cálidos y acompañar momentos especiales.",
    emprendedor: "Daiana Godoy",
    fotoPrincipal: "assets/images/emprendimientos/dgdesing/principal.jpeg",
    galeria: [
      "assets/images/emprendimientos/dgdesing/velas-referencia-1.jpg",
      "assets/images/emprendimientos/dgdesing/velas-referencia-2.jpg"
    ],
    redes: {
      whatsapp: "",
      instagram: "",
      email: ""
    },
    destacado: false
  },
  {
    id: "latiendita",
    nombre: "La Tiendita de Chechu",
    categoria: "Textil",
    descripcionCorta: "Venta de remeras y prendas variadas para distintos estilos.",
    descripcionLarga: "Venta de indumentaria y remeras de distintos estilos, con prendas variadas para diferentes gustos.",
    emprendedor: "Cecilia Duport",
    fotoPrincipal: "assets/images/emprendimientos/latiendita/principal.jpeg",
    galeria: [
      "assets/images/emprendimientos/latiendita/remeras-detalle-1.jpg",
      "assets/images/emprendimientos/latiendita/remeras-detalle-2.jpg"
    ],
    redes: {
      whatsapp: "",
      instagram: "latienditadechechu",
      email: ""
    },
    destacado: false
  },
  {
    id: "chimmue",
    nombre: "Chimmue",
    categoria: "Artesanía",
    descripcionCorta: "Muñecos coleccionables, llaveros y sonajeros tejidos a mano a crochet con mucho amor ¡y listos para regalar!",
    descripcionLarga: "En Chimmue, cada creación cobra vida a través del tejido a crochet. Desde personajes de peliculas y llaveros compartidos hasta sonajeros para bebés, cada pieza está hecha a mano con mucho amor, dedicación y atención a cada detalle. Sus diseños combinan ternura y creatividad, y vienen acompañados de un packaging especial, listo para regalar y sorprender en cualquier fecha del año.",
    emprendedor: "Mia Belén Trezza",
    fotoPrincipal: "",
    galeria: [],
    redes: {
      whatsapp: "1138776903",
      instagram: "",
      email: ""
    },
    destacado: false
  },
  {
    id: "marr-ktendencia",
    nombre: "MARR-KTENDENCIA",
    categoria: "Diseño",
    descripcionCorta: "Regalos personalizados y detalles decorativos hechos para cada ocasión.",
    descripcionLarga: "MARR-KTENDENCIA crea regalos personalizados y objetos decorativos con diseños coloridos para cumpleaños, fiestas y momentos especiales. Cada pieza se prepara con dedicación para convertir una idea en un recuerdo único.",
    emprendedor: "Romina",
    fotoPrincipal: "assets/images/emprendimientos/marr-ktendencia/marr-ktendencia.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "marr_ktendencia",
      email: ""
    },
    destacado: false
  },
  {
    id: "meetsmai",
    nombre: "MEETSMAI",
    categoria: "Textil",
    descripcionCorta: "Muñecos y personajes textiles confeccionados a mano.",
    descripcionLarga: "MEETSMAI diseña y confecciona muñecos textiles inspirados en personajes divertidos. Cada creación combina telas suaves, colores llamativos y detalles hechos a mano, ideal para regalar o coleccionar.",
    emprendedor: "Adriana Samanta Rivera",
    fotoPrincipal: "assets/images/emprendimientos/meetsmai/meetsmai.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "meetsmai",
      email: ""
    },
    destacado: true
  },
  {
    id: "nails-styles",
    nombre: "NAILS STYLES",
    categoria: "Servicios",
    descripcionCorta: "Manicuría y diseños de nail art personalizados.",
    descripcionLarga: "NAILS STYLES ofrece manicuría y diseños de nail art personalizados, desde estilos delicados para todos los días hasta propuestas con brillo y detalles para ocasiones especiales.",
    emprendedor: "Malena Maldonado",
    fotoPrincipal: "assets/images/emprendimientos/nails-styles/nails-styles.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "nailsstyles496",
      email: ""
    },
    destacado: false
  },
  {
    id: "lq-branding",
    nombre: "LQ BRANDING",
    categoria: "Servicios",
    descripcionCorta: "Diseño y desarrollo de páginas web para marcas y emprendimientos.",
    descripcionLarga: "LQ BRANDING crea páginas web para presentar marcas, servicios y productos en internet. Cada sitio busca transmitir la identidad del proyecto y ofrecer una experiencia clara, atractiva y fácil de navegar.",
    emprendedor: "Leonel Quiroga",
    fotoPrincipal: "assets/images/emprendimientos/lq-branding/lq-branding.png",
    galeria: [],
    redes: {
      whatsapp: "5491144641997",
      instagram: "lqbranding",
      email: ""
    },
    destacado: true
  },
  {
    id: "sof-sai-sublimaciones",
    nombre: "SOF SAI Sublimaciones",
    categoria: "Textil",
    descripcionCorta: "Merchandising de artistas y productos personalizados.",
    descripcionLarga: "SOF SAI Sublimaciones crea merchandising inspirado en artistas y productos personalizados. La propuesta incluye prendas, accesorios y objetos con diseños impresos para acompañar tus gustos o convertir tus ideas en regalos únicos.",
    emprendedor: "Sofia Sainato",
    fotoPrincipal: "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-1.jpeg",
    galeria: [
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-2.jpeg",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-3.jpeg",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-4.jpeg",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-5.jpeg",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-6.jpeg"
    ],
    redes: {
      whatsapp: "5491165390996",
      instagram: "sofsaisublimacion",
      email: ""
    },
    destacado: false
  },
  {
    id: "daruma",
    nombre: "Daruma",
    categoria: "Diseño",
    descripcionCorta: "Objetos de diseño y piezas creativas para regalar, decorar y personalizar tus espacios.",
    descripcionLarga: "Daruma es un proyecto de diseño que crea piezas originales con una mirada creativa y atención en los detalles. Cada propuesta busca sumar identidad y color a los espacios cotidianos, además de ofrecer opciones especiales para regalar.",
    emprendedor: "Laura Zambrino",
    fotoPrincipal: "assets/images/emprendimientos/daruma/DARUMA.jpeg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "",
      email: ""
    },
    destacado: false
  },
  {
    id: "desde-cero",
    nombre: "Desde cero",
    categoria: "Textil",
    descripcionCorta: "Ropa para mujeres y niños, combinando tendencias y comodidad.",
    descripcionLarga: "Desde cero ofrece prendas para mujeres y niños, con diseños pensados para acompañar distintas ocasiones y estilos. La propuesta combina tendencias actuales con comodidad para el uso diario.",
    emprendedor: "Veronica Segovia",
    fotoPrincipal: "assets/images/emprendimientos/desde-cero/DESDE-CERO.jpg",
    galeria: [],
    redes: {
      whatsapp: "5491178171166",
      instagram: "desdecero_23",
      email: ""
    },
    destacado: false
  },
  {
    id: "design-pool-pro",
    nombre: "Design Pool Pro",
    categoria: "Servicios",
    descripcionCorta: "Equipos, accesorios y soluciones para instalación y mantenimiento de piscinas.",
    descripcionLarga: "Design Pool Pro reúne equipos y accesorios para proyectos de piscinas y brinda soluciones para su instalación y mantenimiento. Su propuesta busca acompañar cada etapa, desde la puesta en marcha hasta el cuidado periódico.",
    emprendedor: "Rosario Laso",
    fotoPrincipal: "assets/images/emprendimientos/design-pool-pro/DESIGN-POOL-PRO.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "design_pool_pro",
      email: ""
    },
    destacado: false
  },
  {
    id: "petu-donitas",
    nombre: "PETU DONITAS",
    categoria: "Gastronomía",
    descripcionCorta: "Donitas artesanales decoradas con chocolate, glasé y granas de colores.",
    descripcionLarga: "Donitas elaboradas artesanalmente y decoradas con chocolate, glasé y granas de colores. Una opción dulce para disfrutar y compartir.",
    emprendedor: "Ruddy Rojas Altamirano",
    fotoPrincipal: "assets/images/emprendimientos/petu-donitas/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "5491150411870",
      instagram: "petu.donitas",
      email: ""
    },
    destacado: false
  },
  {
    id: "pulseras-jazmin",
    nombre: "PULSERAS JAZMIN",
    categoria: "Artesanía",
    descripcionCorta: "Pulseras artesanales con hilos de colores, cuentas y dijes.",
    descripcionLarga: "Pulseras confeccionadas a mano con hilos de colores, cuentas y dijes. Diseños artesanales para llevar o regalar.",
    emprendedor: "Felicitas Servin",
    fotoPrincipal: "assets/images/emprendimientos/pulseras-jazmin/principal.jpeg",
    galeria: [],
    redes: {
      whatsapp: "5491128748953",
      instagram: "pulseras.jazmin",
      email: ""
    },
    destacado: false
  },
  {
    id: "sabores-al-horno",
    nombre: "SABORES AL HORNO",
    categoria: "Gastronomía",
    descripcionCorta: "Productos horneados artesanales, preparados para disfrutar y compartir.",
    descripcionLarga: "Preparaciones horneadas artesanales, elaboradas para disfrutar en casa o compartir. En la imagen se presentan panes de miga aireada y dorada.",
    emprendedor: "Carolina Maldonado",
    fotoPrincipal: "assets/images/emprendimientos/sabores-al-horno/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "5491138894803",
      instagram: "saboresalhorno.sv_",
      email: ""
    },
    destacado: false
  },
  {
    id: "sherpa-serigrafia",
    nombre: "SHERPA.SERIGRAFIA",
    categoria: "Textil",
    descripcionCorta: "Indumentaria personalizada mediante serigrafía, con remeras y gorras estampadas.",
    descripcionLarga: "Prendas personalizadas mediante serigrafía, como remeras y gorras estampadas, según los productos que aparecen en la imagen.",
    emprendedor: "Marcos César Rafael Casanave",
    fotoPrincipal: "assets/images/emprendimientos/sherpa-serigrafia/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "",
      email: ""
    },
    destacado: false
  },
  {
    id: "tinta-paper",
    nombre: "TINTA PAPER",
    categoria: "Diseño",
    descripcionCorta: "Souvenirs, cuadros y regalos personalizados para eventos y fechas especiales.",
    descripcionLarga: "Souvenirs, cuadros y regalos personalizados para eventos y fechas especiales.",
    emprendedor: "Gimena Visciglio",
    fotoPrincipal: "assets/images/emprendimientos/tinta-paper/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "arcoiris.decokids",
      email: ""
    },
    destacado: false
  },
  {
    id: "floreria-margatira-ok",
    nombre: "floreria margarita",
    categoria: "Artesanía",
    descripcionCorta: "Venta de flores, plantas, macetas, floreros, arreglos para eventos y jardineria.",
    descripcionLarga: "Venta de flores, plantas, macetas, floreros, arreglos para eventos y jardineria.",
    emprendedor: "Cecilia Vega",
    fotoPrincipal: "assets/images/emprendimientos/floreria-margatira-ok/principal.jpg",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "",
      email: ""
    },
    destacado: false
  },
  {
    id: "loreley-vintage",
    nombre: "loreley vintage",
    categoria: "Artesanía",
    descripcionCorta: "Tocados artesanales y personalizados para eventos y ocaciones especiales.",
    descripcionLarga: "Tocados artesanales y personalizados para eventos y ocaciones especiales.",
    emprendedor: "Lorena Faraone",
    fotoPrincipal: "",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "",
      email: ""
    },
    destacado: false
  },
  {
    id: "look.deportes",
    nombre: "look deportes",
    categoria: "Textil",
    descripcionCorta: "indumentaria deportiva para mujeres y hombres.",
    descripcionLarga: "indumentaria deportiva para mujeres y hombres.",
    emprendedor: "Gabriela Bianco",
    fotoPrincipal: "",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "",
      email: ""
    },
    destacado: false
  },
  {
    id: "alquimia-custom",
    nombre: "Alquimia Custom",
    categoria: "Diseño",
    descripcionCorta: "Etiquetas, Sellos, Exhibidores, Placas QR y Productos personalizados",
    descripcionLarga: "Etiquetas, Sellos, Exhibidores, Placas QR y Productos personalizados",
    emprendedor: "Andrea Caserez",
    fotoPrincipal: "",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "alquimia.custom",
      email: ""
    },
    destacado: false
  },
  {
    id: "noviximo",
    nombre: "Noviximo",
    categoria: "Textil",
    descripcionCorta: "Estampados personalizados con diseño de Malvinas, Ferrocarriles y Automovilismo",
    descripcionLarga: "Estampados personalizados con diseño de Malvinas, Ferrocarriles y Automovilismo",
    emprendedor: "Roxana Reyna",
    fotoPrincipal: "",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "noviximo",
      email: ""
    },
    destacado: false
  },
];
