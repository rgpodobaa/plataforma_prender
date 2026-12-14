/**
 * ============================================================================
 * BASE DE DATOS LOCAL DE EMPRENDIMIENTOS - PRENDÉ (CFP408)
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
    fotoPrincipal: "assets/images/emprendimientos/chiripiorca/img-1.webp",
    galeria: [
      "assets/images/emprendimientos/chiripiorca/img-2.webp",
      "assets/images/emprendimientos/chiripiorca/img-3.webp",
      "assets/images/emprendimientos/chiripiorca/img-4.webp",
      "assets/images/emprendimientos/chiripiorca/img-5.webp"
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
    fotoPrincipal: "assets/images/emprendimientos/aralestampa/principal.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/arcoiris-deco-kids/principal.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/cositas-bonitas/principal.webp",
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
    descripcionCorta: "Masajes a domicilio a coordinar/Atención en gabinete.",
    descripcionLarga: "Buscamos aliviar dolores y tensiones, mejorar la circulación, reducir el estrés y favorecer la recuperación física o el bienestar general de la persona, adaptando la sesión a objetivos relajantes, deportivos o terapéuticos.",
    emprendedor: "Eduardo Perez",
    fotoPrincipal: "assets/images/emprendimientos/edu-masajista/principal.webp",
    galeria: [
      "assets/images/emprendimientos/edu-masajista/stock-masaje-1.webp",
      "assets/images/emprendimientos/edu-masajista/stock-masaje-2.webp"
    ],
    redes: {
      whatsapp: "",
      instagram: "edumasajistaok",
      email: ""
    },
    destacado: true
  },
  {
    id: "dgdesign",
    nombre: "DGDesign",
    categoria: "Artesanía",
    descripcionCorta: "Regalos personalizados, velas aromáticas, objetos de diseño, sublimación y prendas básicas.",
    descripcionLarga: "Regalos personalizados, velas decorativas y aromáticas, objetos de diseño, sublimación, estampas y prendas básicas pensadas para crear ambientes cálidos y acompañar momentos especiales.",
    emprendedor: "Daiana Godoy",
    fotoPrincipal: "assets/images/emprendimientos/dgdesing/principal.webp",
    galeria: [
      "assets/images/emprendimientos/dgdesing/velas-referencia-1.webp",
      "assets/images/emprendimientos/dgdesing/velas-referencia-2.webp"
    ],
    redes: {
      whatsapp: "",
      instagram: "dgdesign.arg",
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
    fotoPrincipal: "assets/images/emprendimientos/latiendita/principal.webp",
    galeria: [
      "assets/images/emprendimientos/latiendita/remeras-detalle-1.webp",
      "assets/images/emprendimientos/latiendita/remeras-detalle-2.webp"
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
    descripcionLarga: "En Chimmue, cada creación cobra vida a través del tejido a crochet. Desde personajes de películas y llaveros compartidos hasta sonajeros para bebés, cada pieza la creo a mano con mucho amor y atención al detalle. En todos mis diseños busco ternura y creatividad, y vienen acompañados de un packaging especial ¡listo para regalar en cualquier fecha del año!",
    emprendedor: "Mía Belén Trezza",
    fotoPrincipal: "assets/images/emprendimientos/chimmue/chimmue-1-principal.webp",
    galeria: [
      "assets/images/emprendimientos/chimmue/chimmue-2.webp",
      "assets/images/emprendimientos/chimmue/chimmue-3.webp",
      "assets/images/emprendimientos/chimmue/chimmue-4.webp",
      "assets/images/emprendimientos/chimmue/chimmue-5.webp"
    ],
    redes: {
      whatsapp: "5491138776903",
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
    fotoPrincipal: "assets/images/emprendimientos/marr-ktendencia/marr-ktendencia.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "marr_ktendencia",
      email: "rominacoss@gmail.com"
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
    fotoPrincipal: "assets/images/emprendimientos/meetsmai/meetsmai.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/nails-styles/nails-styles.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/lq-branding/lq-branding.webp",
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
    emprendedor: "Sofía Sainato",
    fotoPrincipal: "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-1.webp",
    galeria: [
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-2.webp",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-3.webp",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-4.webp",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-5.webp",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-6.webp",
      "assets/images/emprendimientos/sof-sai-sublimaciones/sof-sai-sublimaciones-7.webp"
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
    descripcionCorta: "Papelería creativa, productos personalizados, estampados y objetos de diseño.",
    descripcionLarga: "Daruma es un proyecto de diseño que crea piezas originales con una mirada creativa y atención en los detalles. Cada propuesta busca sumar identidad y color a los espacios cotidianos, además de ofrecer opciones especiales para regalar.",
    emprendedor: "Laura Zambrino",
    fotoPrincipal: "assets/images/emprendimientos/daruma/DARUMA.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "daruma.ideascreativas",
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
    emprendedor: "Verónica Segovia",
    fotoPrincipal: "assets/images/emprendimientos/desde-cero/DESDE-CERO.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/design-pool-pro/DESIGN-POOL-PRO.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/petu-donitas/principal.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/pulseras-jazmin/principal.webp",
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
    fotoPrincipal: "assets/images/emprendimientos/sabores-al-horno/principal.webp",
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
    descripcionLarga: "Serigrafía textil y estampados personalizados en prendas y accesorios como remeras y gorras, adaptados a cada proyecto.",
    emprendedor: "Marcos César Rafael Casanave",
    fotoPrincipal: "assets/images/emprendimientos/sherpa-serigrafia/principal.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "sherpa.serigrafia",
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
    fotoPrincipal: "assets/images/emprendimientos/tinta-paper/principal.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "tinta.paper",
      email: ""
    },
    destacado: false
  },
  {
    id: "floreria-margarita",
    nombre: "Florería Margarita",
    categoria: "Artesanía",
    descripcionCorta: "Venta de flores, plantas, macetas, floreros, arreglos para eventos y jardinería.",
    descripcionLarga: "Venta de flores frescas, plantas, macetas, floreros, arreglos personalizados para eventos y artículos de jardinería.",
    emprendedor: "Cecilia Vega",
    fotoPrincipal: "assets/images/emprendimientos/floreria-margarita/principal.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "floreriamargarita_ok",
      email: ""
    },
    destacado: false
  },
  {
    id: "loreley-vintage",
    nombre: "Loreley Vintage",
    categoria: "Artesanía",
    descripcionCorta: "Tocados artesanales y personalizados para eventos y ocasiones especiales.",
    descripcionLarga: "Tocados artesanales y personalizados hechos a mano en diferentes estilos y temáticas para desfiles, casamientos, festividades y ocasiones especiales.",
    emprendedor: "Lorena Faraone",
    fotoPrincipal: "assets/images/emprendimientos/loreley-vintage/principal.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "loreley_vintage",
      email: ""
    },
    destacado: false
  },
  {
    id: "look-deportes",
    nombre: "Look Deportes",
    categoria: "Textil",
    descripcionCorta: "Indumentaria deportiva para mujeres y hombres.",
    descripcionLarga: "Venta de indumentaria deportiva cómoda y versátil para mujeres y hombres, ideal para entrenamiento y uso diario.",
    emprendedor: "Gabriela Bianco",
    fotoPrincipal: "assets/images/emprendimientos/look-deportes/principal.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "look.deportes",
      email: ""
    },
    destacado: false
  },
  {
    id: "alquimia-custom",
    nombre: "Alquimia Custom",
    categoria: "Diseño",
    descripcionCorta: "Etiquetas, sellos, exhibidores, placas QR y productos personalizados.",
    descripcionLarga: "Diseño y elaboración de etiquetas, sellos, exhibidores, placas QR y productos personalizados para potenciar la imagen de cada marca o emprendimiento.",
    emprendedor: "Andrea Verónica Caserez",
    fotoPrincipal: "assets/images/emprendimientos/alquimia-custom/principal.webp",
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
    descripcionCorta: "Estampados personalizados con diseños de Malvinas, ferrocarriles y automovilismo.",
    descripcionLarga: "Diseños personalizados en sublimación y DTF (merchandising) con temáticas de Malvinas, ferroaficionados y automovilismo.",
    emprendedor: "Rosana Reyna",
    fotoPrincipal: "assets/images/emprendimientos/noviximo/principal.webp",
    galeria: [],
    redes: {
      whatsapp: "",
      instagram: "noviximo",
      email: ""
    },
    destacado: false
  },
  {
    id: "kevin-envoltorios-stickers",
    nombre: "KEVIN E&S",
    categoria: "Diseño",
    descripcionCorta: "Todo personalizado para tus eventos: Cumpleaños infantiles, 15 Años, 18, 50, Boda, Bautismo, Comunion y Baby Shower.",
    descripcionLarga: "Stickers, Envoltorios, Bolsitas, Milkbox, Piñatas, Toppers para tortas, Tripticos con fotos, Tarjetas de presentacion, Tarjetas para souvenir y centro de mesa, Pergaminos, Calendarios e Invitaciones. ¡Todo con el diseño y la tematica que eligas! .",
    emprendedor: "Kevin Rafael Zubieta Ortiz",
    fotoPrincipal: "assets/images/emprendimientos/kevin-E&S/logo-nuevo.webp",
    galeria: [
      "assets/images/emprendimientos/kevin-E&S/kevin-stickers-1.webp",
      "assets/images/emprendimientos/kevin-E&S/kevin-stickers-2.webp",
      "assets/images/emprendimientos/kevin-E&S/kevin-stickers-3.webp",
      "assets/images/emprendimientos/kevin-E&S/kevin-stickers-4.webp",
      "assets/images/emprendimientos/kevin-E&S/kevin-stickers-5.webp"
    ],
    redes: {
      whatsapp: "5491156247154",
      instagram: "kevinenvoltoriosystickers",
      email: ""
    },
    destacado: false
  }
];
