/**
 * ============================================================================
 * 💌 DICIEMBRE CONTIGO — ARCHIVO DE CONFIGURACIÓN Y CARTAS
 * ============================================================================
 * ¡Hola! Aquí es el ÚNICO archivo que necesitas editar para personalizar
 * todo el calendario de cumpleaños y adviento de Ivone.
 *
 * CÓMO FUNCIONAN LOS CAMPOS DE CADA CARTA:
 * - dia:     Número del día en diciembre (1 al 24).
 * - titulo:  Título que aparece en el encabezado de la carta.
 * - autor:   Quién firma la carta (ej. "Con todo mi amor, [Tu nombre]").
 * - mensaje: Puede ser una lista de párrafos ["Párrafo 1", "Párrafo 2"]
 *            O un texto largo entre comillas invertidas `...` separado por
 *            líneas en blanco. ¡Usa el formato que te resulte más cómodo!
 * - foto:    (Opcional) Ruta a una imagen en la carpeta "assets/fotos/..."
 *            o un enlace https://... Déjalo en "" si esa carta no lleva foto.
 * - fotoPie: (Opcional) Pequeña nota debajo de la foto (tipo Polaroid).
 * - cancion: (Opcional) Enlace de Spotify o YouTube (ej. "https://open.spotify.com/track/...")
 *            Déjalo en "" si no lleva canción.
 * - cancionTitulo: (Opcional) Nombre de la canción para mostrar en el botón musical.
 * ============================================================================
 */

window.ADVENT_CONFIG = {
  // Nombre de la cumpleañera
  destinataria: "Ivone",

  // Tu firma por defecto o apodo (también puedes personalizar "autor" en cada carta)
  remitentePrincipal: "Tu amor",

  // Año del calendario y mes (12 = diciembre)
  anio: 2026,
  mes: 12,
  totalDias: 24,

  // Zona horaria exacta para calcular la medianoche (00:00:00) sin desfases
  zonaHoraria: "America/Lima",

  // Textos de la portada principal
  portada: {
    eyebrow: "1 — 24 de diciembre · Edición especial de cumpleaños",
    titulo: "Veinticuatro sobres para celebrar tu vida, Ivone",
    subtitulo:
      "Hoy empieza tu mes favorito y una nueva vuelta al sol. Guardé veinticuatro cartas para acompañarte cada mañana desde tu cumpleaños hasta Nochebuena.",
    mensajeCumpleanos:
      "¡Feliz cumpleaños, mi amor! Hoy el primer sobre brilla distinto porque celebra el día en que llegaste al mundo."
  },

  // Mensajes cariñosos aleatorios cuando intenta abrir un sobre antes de tiempo
  mensajesBloqueados: [
    "Todavía está lacrado con cariño, mi amor. Cada carta tiene su propia medianoche.",
    "Un poquito de paciencia, Ivone bonita ✨ Este sobre se está guardando para sorprenderte en su día exacto.",
    "Prometo que la espera vale la pena. Vuelve cuando el reloj marque las 00:00 de ese día.",
    "Shhh... esta carta sigue calentándose en su sobre. Muy pronto será toda tuya.",
    "Nada de adelantarse, cumpleañera hermosa. Un sobre por día para hacer durar la magia todo diciembre."
  ]
};

/**
 * ============================================================================
 * 🎂 CARTAS DE AMIGOS Y PERSONAS ESPECIALES (SOLO PARA EL DÍA 1 - CUMPLEAÑOS)
 * ============================================================================
 * Aparecen dentro de la experiencia especial del 1 de diciembre junto a tu
 * carta principal. Puedes agregar o quitar tantas cartas como quieras.
 */
window.FRIEND_LETTERS = [
  {
    id: "amigo-1",
    titulo: "Por mil risas y cafés más contigo",
    autor: "Camila",
    relacion: "Mejor amiga",
    mensaje: [
      "¡Feliz cumpleaños, Ivone hermosa! Qué suerte tan grande la mía de coincidir contigo en esta vida y de verte crecer, brillar y lograr todo lo que te propones.",
      "Gracias por ser refugio, risa asegurada y el abrazo más sincero cuando más hace falta. Espero que este nuevo año te regale viajes inolvidables, paz en el corazón y todos los sueños por los que tanto trabajas.",
      "¡Te quiero muchísimo! Hoy celebramos tu vida a lo grande."
    ],
    foto: "", // Ej: "assets/fotos/camila-ivone.jpg"
    fotoPie: "Una de nuestras tardes favoritas",
    cancion: "", // Ej: "https://open.spotify.com/track/..."
    cancionTitulo: ""
  },
  {
    id: "amigo-2",
    titulo: "Que nunca cambie esa luz tan tuya",
    autor: "Mateo",
    relacion: "Amigo de toda la vida",
    mensaje: [
      "¡Feliz vuelta al sol, Ivone! Empezar diciembre siempre es sinónimo de celebrar tu cumple y recordar todas las anécdotas que hemos acumulado.",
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
    titulo: "Brindo por todo lo bonito que viene",
    autor: "Valeria",
    relacion: "Cómplice de aventuras",
    mensaje: [
      "Ivone querida, ¡muy feliz cumpleaños! Deseo que esta nueva etapa llegue cargada de alegría tranquila, proyectos que te ilusionen y personas que te quieran bonito todos los días.",
      "Gracias por tu nobleza, tu sentido del humor y tu forma tan especial de cuidar a quienes quieres. ¡Feliz 1 de diciembre!"
    ],
    foto: "",
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  }
];

/**
 * ============================================================================
 * ✉️ LAS 24 CARTAS DE DICIEMBRE (DEL 1 AL 24)
 * ============================================================================
 */
window.ADVENT_LETTERS = [
  {
    dia: 1,
    esCumpleanos: true,
    etiquetaEspecial: "Feliz Cumpleaños · Carta Principal",
    titulo: "Feliz cumpleaños, Ivone: el día favorito de mi calendario",
    autor: "Con todo mi amor, siempre tuyo",
    mensaje: [
      "Feliz cumpleaños, mi amor. Mientras lees esto ya es 1 de diciembre, y no quería que empezara tu nuevo año de vida con un regalo cualquiera, sino con algo que durara tanto como las ganas que tengo de hacerte feliz cada día.",
      "Celebrar tu cumpleaños es celebrar la ternura con la que miras el mundo, tu risa cuando algo te toma por sorpresa, tu fortaleza silenciosa y esa manera tan tuya de volver extraordinario cualquier momento cotidiano.",
      "Quise preparar veinticuatro sobres para ti: uno por cada día desde hoy hasta Nochebuena. Pero este primer sobre no vengo a firmarlo solo; más abajo te esperan también las palabras de personas que te adoran y que quisieron abrazarte hoy a la distancia.",
      "Pide un deseo grande, Ivone. Yo ya pedí el mío: seguir caminando a tu lado y celebrando tu vida hoy y todos los diciembres que nos esperan."
    ],
    foto: "", // Ej: "assets/fotos/cumple-ivone.jpg"
    fotoPie: "Celebrando mi persona favorita en el mundo",
    cancion: "https://open.spotify.com/track/3dYD57lRAUcMHufyqn9GcI", // Reemplaza con su canción favorita
    cancionTitulo: "Nuestra canción para empezar tu cumpleaños"
  },
  {
    dia: 2,
    titulo: "La resaca bonita de tu cumpleaños",
    autor: "Con amor",
    mensaje: [
      "Ayer fue tu gran día, pero para mí un solo día jamás alcanza para festejar todo lo que eres.",
      "Hoy abres el segundo sobre solo para recordarte que la celebración sigue: en tu café de la mañana, en la calma de empezar un nuevo mes y en saber que aquí tienes a alguien que te admira profundamente.",
      "Que hoy sea un día suave, luminoso y lleno de sonrisas tranquilas."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 3,
    titulo: "El momento exacto en que supe que eras tú",
    autor: "Con amor",
    mensaje: [
      "Hay recuerdos que guardo como fotografías dobladas en el bolsillo, y uno de mis favoritos es darme cuenta de la paz que sentía cada vez que estaba contigo.",
      "No hizo falta ningún espectáculo: bastó escucharte hablar de lo que te apasiona y notar cómo el tiempo pasaba distinto a tu lado.",
      "Gracias por haber llegado a mi vida para quedarte."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 4,
    titulo: "Pequeñas cosas tuyas que me encantan",
    autor: "Con amor",
    mensaje: [
      "Hoy quiero hacer inventario de mis detalles favoritos de ti: tus gestos cuando estás concentrada, cómo te brillan los ojos cuando pruebas algo rico y la calidez de tu voz cuando me cuentas tu día.",
      "A veces uno cree que el amor vive solo en los grandes planes, pero el mío vive en mirarte ser tú misma sin darte cuenta."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 5,
    titulo: "Una canción que tiene tu nombre",
    autor: "Con amor",
    mensaje: [
      "Hay melodías que ya no puedo escuchar sin pensar inmediatamente en ti. Se quedaron atadas a nuestras conversaciones largas y a los trayectos compartidos.",
      "Ponte audífonos unos minutos hoy, respira hondo y deja que esta canción te abrace de mi parte."
    ],
    foto: "",
    cancion: "https://www.youtube.com/watch?v=450p7goxZqg",
    cancionTitulo: "Dale play mientras lees esta carta"
  },
  {
    dia: 6,
    titulo: "Sobre tu fuerza y todo lo que logras",
    autor: "Con amor",
    mensaje: [
      "No sé si te lo dices lo suficiente a ti misma, así que hoy te lo escribo yo: estoy inmensamente orgulloso de la mujer que eres.",
      "He visto el esfuerzo que pones incluso cuando estás cansada y el corazón que entregas en todo lo que haces. Nunca dudes de todo lo que eres capaz de construir."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 7,
    titulo: "Una semana de diciembre contigo",
    autor: "Con amor",
    mensaje: [
      "Ya pasó una semana desde tu cumpleaños y cada día confirmo que mi lugar favorito en el mundo no es una ciudad ni un paisaje: es donde sea que estés tú.",
      "Vale por un abrazo largo, sin prisa y sin mirar el reloj la próxima vez que nos veamos."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 8,
    titulo: "Nuestros silencios cómodos",
    autor: "Con amor",
    mensaje: [
      "Me encanta cuánto nos reímos juntos, pero amo todavía más que podamos estar en silencio sin necesitar llenar el aire con nada.",
      "Estar a tu lado descansa el alma, Ivone. Gracias por ser hogar."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 9,
    titulo: "Un recuerdo que volvería a vivir mil veces",
    autor: "Con amor",
    mensaje: [
      "Si pudiera guardar un día en un frasco para abrirlo cuando te extraño, elegiría una de esas tardes nuestras donde no teníamos prisa por llegar a ningún lado.",
      "Contigo hasta los planes más sencillos terminan convirtiéndose en mis mejores memorias del año."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 10,
    titulo: "Diez días, diez razones para quererte",
    autor: "Con amor",
    mensaje: [
      "Te quiero por tu honestidad, por tu ternura, por tu inteligencia, por tu risa contagiosa y por cómo haces sentir especiales a quienes te rodean.",
      "Pero sobre todo te quiero porque a tu lado aprendí una forma más bonita, libre y serena de amar."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 11,
    titulo: "Para cuando tengas un día pesado",
    autor: "Con amor",
    mensaje: [
      "No sé cómo pinte tu agenda hoy, pero si en algún momento el día se siente cuesta arriba, vuelve a estas líneas.",
      "No tienes que poder con todo al mismo tiempo. Respira, tómate una pausa y recuerda que siempre estoy en tu equipo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 12,
    titulo: "Mitad del camino hacia Nochebuena",
    autor: "Con amor",
    mensaje: [
      "Llegamos al sobre número doce. Mitad de este pequeño calendario artesanal y todavía me quedan tantas cosas por decirte.",
      "Espero que abrir cada carta por la mañana te esté sacando al menos la mitad de la sonrisa que a mí me dio escribirlas pensando en ti."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 13,
    titulo: "Un plan pendiente para nosotros",
    autor: "Con amor",
    mensaje: [
      "Este sobre incluye una promesa: una cita sin celulares, con nuestra comida favorita, sobremesa eterna y brindis por todo lo que soñamos para este nuevo año tuyo.",
      "Tú solo elige el día; yo me encargo del resto."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 14,
    titulo: "Tu risa, mi sonido favorito",
    autor: "Con amor",
    mensaje: [
      "Podría reconocer tu risa en medio de cualquier multitud. Es genuina, cálida y tiene el superpoder inmediato de arreglarme cualquier mal rato.",
      "Prometo seguir buscando excusas tontas todos los días solo para volver a escucharla."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 15,
    titulo: "Quince de diciembre: gratitud pura",
    autor: "Con amor",
    mensaje: [
      "A mitad de diciembre todo el mundo empieza a correr y hacer balances del año. Mi balance empieza y termina agradeciendo que estés en mi vida.",
      "Has hecho de este año un lugar infinitamente más cálido, Ivone."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 16,
    titulo: "Lo que aprendo de ti",
    autor: "Con amor",
    mensaje: [
      "Contigo aprendo a mirar con más empatía, a cuidar los detalles pequeños y a valorar lo que de verdad importa.",
      "Admiro tu sensibilidad y esa mezcla perfecta entre dulzura y carácter que te hace única."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 17,
    titulo: "Los viajes que todavía no hacemos",
    autor: "Con amor",
    mensaje: [
      "Me ilusiona pensar en todos los mapas que nos faltan por marcar juntos: playas nuevas, ciudades con frío para caminar de la mano, cafés escondidos y fotos borrosas de felicidad.",
      "Lo mejor de nuestra historia todavía se está escribiendo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 18,
    titulo: "Un abrazo en papel",
    autor: "Con amor",
    mensaje: [
      "Hoy la carta es breve pero sincera: cierra los ojos tres segundos e imagina que te abrazo fuerte por la espalda y te doy un beso en la frente.",
      "Que tengas un viernes o un día precioso, mi vida. Te pienso siempre."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 19,
    titulo: "Cómo iluminas diciembre",
    autor: "Con amor",
    mensaje: [
      "Las calles se llenan de luces en estas fechas, pero ninguna compite con la calidez que transmites cuando estás contenta.",
      "Qué bonito es cerrar el año compartiendo ilusiones contigo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 20,
    titulo: "Cuenta regresiva de fin de año",
    autor: "Con amor",
    mensaje: [
      "Quedan apenas unos sobres en este tablero, pero mi cariño por ti no sabe de calendarios ni de fechas límite.",
      "Gracias por dejarme quererte, cuidarte y acompañarte en cada estación."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 21,
    titulo: "Solsticio y nuevos comienzos",
    autor: "Con amor",
    mensaje: [
      "Hoy cambia la estación y empieza oficialmente el verano por aquí. Vienen días largos, soleados y llenos de vida, igual que la energía que traes a mis días.",
      "Deseo que todo lo que empieces en esta etapa florezca hermoso."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 22,
    titulo: "Mi deseo anticipado",
    autor: "Con amor",
    mensaje: [
      "Antes de que lleguen los brindis y el ruido de las fiestas, quería detenerme un instante para decirte que eres mi coincidencia favorita.",
      "Elegirte cada día es la decisión más sencilla y feliz de todas."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 23,
    titulo: "La víspera de la víspera",
    autor: "Con amor",
    mensaje: [
      "Penúltimo sobre, Ivone. Mirar atrás desde aquel 1 de diciembre en que cumpliste años hasta hoy me llena el pecho de ternura.",
      "Guarda estas cartas para cuando quieras recordar cuánto te quiero y cuántas personas celebran tu existencia."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 24,
    titulo: "Nochebuena contigo en el corazón",
    autor: "Con todo mi amor, hoy y siempre",
    mensaje: [
      "Llegamos al sobre veinticuatro. Empezamos este calendario celebrando tu vida el 1 de diciembre y hoy cerramos la última casilla en Nochebuena.",
      "Gracias por cada sonrisa al abrir estas cartas, por cada abrazo de este año y por todo lo que somos cuando estamos juntos.",
      "Que esta noche esté llena de paz, amor del bueno y sueños compartidos. Feliz Navidad y feliz vida entera a mi lado, Ivone. Te amo muchísimo."
    ],
    foto: "",
    cancion: ""
  }
];
