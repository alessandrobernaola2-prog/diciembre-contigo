/**
 * ============================================================================
 * 💌 DICIEMBRE CONTIGO — ARCHIVO DE CONFIGURACIÓN Y CARTAS
 * ============================================================================
 * ¡Hola! Aquí es el ÚNICO archivo que necesitas editar para personalizar
 * todo el calendario de cumpleaños y adviento para tu amor.
 *
 * CÓMO FUNCIONAN LOS CAMPOS DE CADA CARTA:
 * - dia:     Número del día en diciembre (1 al 24).
 * - titulo:  Título que aparece en el encabezado de la carta.
 * - autor:   Quién firma la carta (ej. "Con todo mi amor").
 * - mensaje: Puede ser una lista de párrafos ["Párrafo 1", "Párrafo 2"]
 *            O un texto largo entre comillas invertidas `...` separado por
 *            líneas en blanco.
 * - foto:    (Opcional) Ruta a una imagen en "assets/fotos/..." o enlace https://...
 * - fotoPie: (Opcional) Pequeña nota debajo de la foto (tipo Polaroid).
 * - cancion: (Opcional) Enlace de Spotify o YouTube.
 * - cancionTitulo: (Opcional) Nombre de la canción para mostrar en el botón musical.
 * ============================================================================
 */

window.ADVENT_CONFIG = {
  // Apodo cariñoso con el que le hablas de "tú" en toda la página
  destinataria: "amor",

  // Tu firma por defecto
  remitentePrincipal: "Te amo con todo mi corazón",

  // Año del calendario y mes (12 = diciembre)
  anio: 2026,
  mes: 12,
  totalDias: 24,

  // Zona horaria exacta para calcular la medianoche (00:00:00) sin desfases
  zonaHoraria: "America/Lima",

  // Textos de la portada principal (hablándole siempre de "tú")
  portada: {
    eyebrow: "1 al 24 de diciembre · Tu regalo de cumpleaños",
    titulo: "24 cartas para ti, mi amor",
    subtitulo:
      "Preparé este calendario para celebrar tu cumpleaños y acompañarte cada día hasta Navidad. Cada medianoche se desbloquea un sobre nuevo pensado solo para ti.",
    mensajeCumpleanos:
      "¡Feliz cumpleaños, mi amor! Hoy se abre tu sobre principal junto con las cartas sorpresa que te escribieron tus amigos."
  },

  // Mensajes cariñosos (en segunda persona) cuando toca un sobre antes de tiempo
  mensajesBloqueados: [
    "Todavía está cerradito con llave, mi amor 💕 Cada sobre tiene su propia medianoche para sorprenderte.",
    "¡Un poquito de paciencia, amor! ✨ Esta carta se está guardando para abrirse en su día exacto a las 00:00.",
    "Prometo que la espera vale la pena, bonita. Vuelve cuando el reloj llegue a cero.",
    "Shhh... todavía no hagas trampa, mi amor 🥰 Un sobre por día para que tu cumpleaños dure todo diciembre.",
    "Este sobre aún sigue dormido. Muy pronto podrás romper el sello y leerlo."
  ]
};

/**
 * ============================================================================
 * 🎂 CARTAS DE TUS AMIGOS (SOLO PARA EL DÍA 1 - TU CUMPLEAÑOS)
 * ============================================================================
 * Aparecen dentro del sobre especial del 1 de diciembre junto a tu carta
 * principal. Puedes agregar o quitar tantas cartas como quieras.
 */
window.FRIEND_LETTERS = [
  {
    id: "amigo-1",
    titulo: "Por mil risas y cafés más contigo",
    autor: "Camila",
    relacion: "Tu mejor amiga",
    color: "rose", // Opcional: "rose", "gold", "emerald", "lavender", "coral"
    mensaje: [
      "¡Feliz cumpleaños, amiga hermosa! Qué suerte tan grande la mía de coincidir contigo en esta vida y de verte crecer, brillar y lograr todo lo que te propones.",
      "Gracias por ser refugio, risa asegurada y el abrazo más sincero cuando más hace falta. Espero que este nuevo año te regale viajes inolvidables, paz en el corazón y todos los sueños por los que tanto trabajas.",
      "¡Te quiero muchísimo! Hoy celebramos tu vida a lo grande."
    ],
    foto: "", // Ej: "assets/fotos/amiga-1.jpg"
    fotoPie: "Una de nuestras tardes favoritas",
    cancion: "",
    cancionTitulo: ""
  },
  {
    id: "amigo-2",
    titulo: "Que nunca cambie esa luz tan tuya",
    autor: "Mateo",
    relacion: "Amigo de toda la vida",
    color: "emerald",
    mensaje: [
      "¡Feliz vuelta al sol! Empezar diciembre siempre es sinónimo de celebrar tu cumple y recordar todas las anécdotas que hemos acumulado.",
      "Eres de esas personas que hacen que cualquier lugar se sienta en casa. Disfruta muchísimo tu día, déjate consentir como te mereces y guarda energías para celebrar pronto.",
      "¡Un abrazo gigante!"
    ],
    foto: "",
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  },
  {
    id: "amigo-3",
    titulo: "Brindo por todo lo bonito que viene para ti",
    autor: "Valeria",
    relacion: "Cómplice de aventuras",
    color: "lavender",
    mensaje: [
      "¡Muy feliz cumpleaños! Deseo que esta nueva etapa llegue cargada de alegría tranquila, proyectos que te ilusionen y personas que te quieran bonito todos los días.",
      "Gracias por tu nobleza, tu sentido del humor y tu forma tan especial de cuidar a quienes quieres. ¡Disfruta muchísimo tu 1 de diciembre!"
    ],
    foto: "",
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  }
];

/**
 * ============================================================================
 * ✉️ TUS 24 CARTAS DE DICIEMBRE (DEL 1 AL 24)
 * ============================================================================
 */
window.ADVENT_LETTERS = [
  {
    dia: 1,
    esCumpleanos: true,
    etiquetaEspecial: "🎂 Feliz Cumpleaños, mi amor · Sobre Principal",
    titulo: "¡Feliz cumpleaños, amor! Hoy empieza tu mes favorito",
    autor: "Con todo mi amor, siempre tuyo",
    mensaje: [
      "¡Feliz cumpleaños, mi amor! Si estás leyendo esto, ya dieron las 00:00 del 1 de diciembre y acaba de empezar oficialmente tu nuevo año de vida. No quería darte un regalo que durara un solo rato: quería regalarte algo que te abrazara todo el mes.",
      "Hoy celebro tu vida, tu ternura, tu risa cuando algo te toma por sorpresa, tu valentía y esa manera tan mágica que tienes de hacerme feliz con solo estar cerca.",
      "Preparé 24 sobres para ti: cada medianoche desde hoy hasta Nochebuena podrás abrir uno nuevo. Pero en este primer sobre no vengo solo: aquí mismo te esperan también las cartas sorpresa que escribieron tus amigos para celebrarte hoy.",
      "Pide un deseo bien grande, amor. Yo ya pedí el mío: seguir caminando de tu mano hoy y todos los diciembres que nos esperan."
    ],
    foto: "", // Ej: "assets/fotos/cumple.jpg"
    fotoPie: "Celebrando a mi persona favorita en el mundo",
    cancion: "https://open.spotify.com/track/3dYD57lRAUcMHufyqn9GcI",
    cancionTitulo: "Nuestra canción para empezar tu cumpleaños"
  },
  {
    dia: 2,
    titulo: "La resaca bonita de tu cumpleaños",
    autor: "Te amo, mi amor",
    mensaje: [
      "Ayer fue tu gran día, amor, pero para mí un solo día jamás alcanza para festejar todo lo que eres.",
      "Hoy abres tu segundo sobre para recordarte que tu celebración sigue: en tu mañana tranquila, en tus metas nuevas y en todo lo que te quiero.",
      "Que hoy tengas un día precioso y lleno de sonrisas."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 3,
    titulo: "El momento en que supe que eras tú",
    autor: "Siempre contigo",
    mensaje: [
      "Hay recuerdos que guardo como tesoros, amor, y uno de mis favoritos es darme cuenta de la paz que sentía cada vez que estaba contigo.",
      "No hizo falta nada complicado: bastó escucharte hablar de lo que te gusta y sentir cómo el tiempo pasaba distinto a tu lado.",
      "Gracias por llegar a mi vida para hacerla tan bonita."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 4,
    titulo: "Pequeñas cosas tuyas que me enamoran",
    autor: "Tu amor",
    mensaje: [
      "Hoy quiero contarte mis detalles favoritos de ti: tus gestos cuando te concentras, cómo te brillan los ojos cuando pruebas algo rico y la dulzura de tu voz cuando me cuentas tu día.",
      "Me enamoras en los planes grandes, pero todavía más cuando simplemente eres tú."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 5,
    titulo: "Una canción que me lleva directo a ti",
    autor: "Con todo mi cariño",
    mensaje: [
      "Hay canciones que ya no puedo escuchar sin pensar inmediatamente en ti, mi amor. Tienen tu nombre escrito en cada nota.",
      "Ponte audífonos unos minutos hoy, respira profundo y deja que esta melodía te abrace por mí."
    ],
    foto: "",
    cancion: "https://www.youtube.com/watch?v=450p7goxZqg",
    cancionTitulo: "Dale play mientras lees tu carta"
  },
  {
    dia: 6,
    titulo: "Lo orgulloso que estoy de ti",
    autor: "Tu fan número uno",
    mensaje: [
      "No sé si te lo dices lo suficiente a ti misma, amor, así que hoy vengo a recordártelo yo: estoy profundamente orgulloso de la mujer que eres.",
      "Veo las ganas y el corazón que le pones a todo, incluso cuando estás cansada. Nunca dudes de lo lejos que vas a llegar."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 7,
    titulo: "Tu primera semana de diciembre",
    autor: "Te amo",
    mensaje: [
      "Ya pasó una semana desde tu cumpleaños y cada día confirmo que mi lugar favorito en el mundo es donde sea que estés tú.",
      "Esta carta vale por un abrazo larguísimo y lleno de besos apenas nos veamos."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 8,
    titulo: "La paz que siento contigo",
    autor: "Con amor",
    mensaje: [
      "Me encanta cuánto nos reímos juntos, pero amo todavía más esa tranquilidad tan nuestra cuando simplemente nos abrazamos en silencio.",
      "Estar contigo se siente como llegar a casa, mi amor."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 9,
    titulo: "Un recuerdo que repetiría mil veces",
    autor: "Siempre tuyo",
    mensaje: [
      "Si pudiera guardar un momento nuestro para revivirlo siempre, elegiría cualquiera de nuestras tardes sin prisa, riéndonos de cualquier ocurrencia.",
      "Contigo hasta el plan más sencillo se vuelve mi recuerdo favorito del año."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 10,
    titulo: "Diez días recordándote cuánto vales",
    autor: "Te adoro",
    mensaje: [
      "Te amo por tu nobleza, por tu ternura, por tu inteligencia, por tu risa contagiosa y por lo bonito que cuidas a quienes amas.",
      "Pero sobre todo te amo porque a tu lado aprendí lo que es querer en paz y de verdad."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 11,
    titulo: "Por si hoy necesitas un respiro",
    autor: "Siempre en tu equipo",
    mensaje: [
      "Si en algún momento del día te sientes cansada o con mil cosas en la cabeza, amor, acuérdate de estas líneas.",
      "No tienes que poder con todo sola. Respira bonito, ve paso a paso y recuerda que aquí estoy para sostener tu mano siempre."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 12,
    titulo: "Mitad del camino hacia Navidad",
    autor: "Con todo mi amor",
    mensaje: [
      "¡Llegaste al sobre número doce, amor! Vamos justo a la mitad de este calendario y todavía tengo tantas cosas lindas que decirte.",
      "Espero que abrir tu sobre cada día te esté sacando una sonrisa tan grande como la mía al prepararlo para ti."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 13,
    titulo: "Vale por una cita inolvidable",
    autor: "Tu amor",
    mensaje: [
      "Este sobre trae una promesa oficial: una cita sin mirar el celular, comiendo algo delicioso y brindando por todos tus deseos de este nuevo año.",
      "Tú solo dime cuándo quieres cobrarlo y yo me encargo de todo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 14,
    titulo: "Tu risa es mi sonido favorito",
    autor: "Enamorado de ti",
    mensaje: [
      "Podría reconocer tu risa en cualquier lugar del mundo, amor. Tiene el poder mágico de alegrarme hasta el día más gris.",
      "Prometo seguir inventando tonterías todos los días solo para verte sonreír así."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 15,
    titulo: "Gracias por estar en mi vida",
    autor: "Te amo",
    mensaje: [
      "A mitad de diciembre todos empiezan a hacer balances del año. El mío empieza y termina dando gracias por tenerte conmigo.",
      "Hiciste que este año fuera infinitamente más feliz, mi amor."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 16,
    titulo: "Todo lo bonito que aprendo de ti",
    autor: "Con admiración y amor",
    mensaje: [
      "A tu lado aprendo a mirar con más cariño, a valorar los pequeños detalles y a disfrutar más el presente.",
      "Admiro tu sensibilidad y esa mezcla perfecta entre dulzura y fuerza que tienes."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 17,
    titulo: "Los viajes y aventuras que nos esperan",
    autor: "Tu compañero de aventuras",
    mensaje: [
      "Me ilusiona muchísimo pensar en todos los lugares que vamos a conocer juntos: atardeceres nuevos, caminatas de la mano, comidas ricas y mil fotos abrazados.",
      "Lo más bonito de nuestra historia apenas está empezando, amor."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 18,
    titulo: "Un abrazo a distancia en este sobre",
    autor: "Te pienso siempre",
    mensaje: [
      "Hoy quiero pedirte algo sencillo: cierra los ojos tres segundos e imagina que te abrazo bien fuerte y te doy un beso en la frente.",
      "Que tengas un día hermoso, vida mía."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 19,
    titulo: "Tú iluminas todo diciembre",
    autor: "Con amor",
    mensaje: [
      "En estas fechas todo se llena de lucecitas, pero ninguna brilla tan bonito como tus ojos cuando estás ilusionada.",
      "Qué felicidad terminar un año más compartiendo la vida contigo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 20,
    titulo: "Recta final hacia Nochebuena",
    autor: "Siempre contigo",
    mensaje: [
      "Ya quedan poquitos sobres por abrir en esta página, amor, pero mis ganas de sorprenderte y cuidarte duran los 365 días del año.",
      "Gracias por dejarme quererte tan bonito."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 21,
    titulo: "Nuevos comienzos a tu lado",
    autor: "Tu amor",
    mensaje: [
      "Hoy empieza el verano y vienen días llenos de sol, energía y planes juntos.",
      "Deseo de corazón que cada sueño que tienes guardado se te cumpla uno por uno."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 22,
    titulo: "Mi mejor coincidencia eres tú",
    autor: "Te amo muchísimo",
    mensaje: [
      "Antes del ajetreo de las fiestas quería detenerme un ratito solo para decirte que volvería a elegirte mil veces más.",
      "Eres mi casualidad más bonita y mi certeza favorita, amor."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 23,
    titulo: "A un día de Nochebuena",
    autor: "Con todo mi corazón",
    mensaje: [
      "Penúltimo sobre, mi amor. Qué lindo ha sido acompañarte mañana tras mañana desde que empezó tu cumpleaños aquel 1 de diciembre.",
      "Recuerda que puedes volver a entrar aquí siempre que quieras releer cuánto te amo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 24,
    titulo: "Feliz Nochebuena, el amor de mi vida",
    autor: "Te amo hoy, mañana y siempre",
    mensaje: [
      "¡Llegaste al sobre 24, mi amor! Empezamos este viaje celebrando tu cumpleaños el 1 de diciembre y hoy abrimos la última carta en Nochebuena.",
      "Gracias por cada sonrisa, cada abrazo, cada conversación y por hacerme tan inmensamente feliz.",
      "Que esta noche esté llena de magia, paz y amor para ti. ¡Feliz Navidad y feliz vida entera juntos, amor! Te amo con todo mi corazón."
    ],
    foto: "",
    cancion: ""
  }
];
