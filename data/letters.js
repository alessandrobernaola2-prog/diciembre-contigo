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
  remitentePrincipal: "Con todo mi amor, Romer 💗",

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
    id: "celeste",
    titulo: "Para mi querida Ivoncita",
    autor: "Celeste",
    firma: "Att: Cele 💗",
    relacion: "Tu mejor amiga",
    color: "rose",
    mensaje: [
      "En este día tan especial para ti, quiero expresarte todo el cariño que te tengo, a lo mejor estas palabras no alcancen para expresar todo el cariño, la admiración y la gratitud que siento por ti, pero te aseguro que nacen desde el fondo de mi corazón.",
      "En este momento agradezco a la vida por ponerte en mi camino. A lo mejor me verás llevarme bien con los chicos, pero tú te convertiste en mucho más que una simple amiga, eres mi MEJOR AMIGA y parte de mi familia. Nunca pensé que dentro de la universidad encontraría una amistad tan bonita, tan real y tan especial como la tuya.",
      "Durante todo este tiempo hemos compartido muchas cosas; como ir a clases, hacer trabajos juntas, hacer llamadas para chismear, compartir nuestras preocupaciones, risas y tantos otros momentos, por eso y muchas cosas más, te convertiste en una de mis personas favoritas y, sin darme cuenta, en mi lugar seguro.",
      "Admiro muchísimo la persona que eres. Tienes un instinto cuidador que pocas personas poseen. Gracias por preocuparte por mí y por cuidarme incluso en los pequeños detalles y hacerme sentir protegida, es algo que valoro más de lo que imaginas. Gracias por tener ese corazón tan bonito, por tu amabilidad y por esa disposición que siempre tienes para todo.",
      "Admiro tu capacidad de seguir adelante incluso cuando las cosas no son fáciles, de encontrar fuerzas donde quizás otros se rendirían y por demostrarnos que eres mucho más fuerte de lo que a veces crees.",
      "Quiero que sepas que no eres solamente mi mejor amiga; eres esa persona con la que puedo ser yo misma, con quien puedo compartir mis alegrías, mis preocupaciones, mis ocurrencias y hasta mis momentos más difíciles. Eres la tranquilidad que encuentro en medio de tantas cosas, ese abrazo que reconforta incluso sin necesidad de palabras y esa amistad que hace que la vida para mí sea un lugar mucho más bonito.",
      "Gracias por cuidarme tanto, por tu paciencia, por tu compañía y por cada pequeño gesto que quizás para ti parece insignificante, pero que para mí significa muchísimo. Ojalá la vida te devuelva todo el amor que entregas a quienes tenemos la suerte de conocerte.",
      "En este nuevo año de vida deseo que nunca pierdas esa esencia tan linda que te caracteriza. Que cumplas cada uno de tus sueños y que recuerdes lo increíble, inteligente, fuerte y maravillosa que eres.",
      "Y, sobre todo, espero que la vida me permita seguir compartiendo contigo muchísimos cumpleaños más, más anécdotas, más risas y más recuerdos que algún día podamos recordar con alegría y tener la satisfacción de mirar hacia atrás y decir: ¡qué bonito fue coincidir juntas!",
      "A lo mejor no soy tan buena amiga contigo como me gustaría serlo, es algo que siempre me cuestiono, a lo mejor dirás que sí soy una buena amiga, pero ya quisiera yo tener esa calidad de amistad que tú me brindas. De todas las personas que conozco eres la que mejor me comprende y te agradezco otra vez por eso. Prometo mejorar como persona y como amiga, y entregarte una mejor versión de mí misma. Nunca olvides lo mucho que me importas y lo tanto tanto que te quiero. Gracias por ser todo lo que necesito, tu sola compañía hace que me sienta mejor.",
      "Por último y para ya no aburrirte más, quiero que sepas que no estás sola, estoy segura que tienes maravillosas personas que están al lado tuyo, como tu familia que te quiere tanto y obviamente yo.",
      "Te quiero muchísimo. Nunca dudes de lo especial que eres para mí. Feliz cumple Ivoncita; sin llorar por favor...."
    ],
    foto: "",
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  },
  {
    id: "fabio",
    titulo: "Feliz cumple oie",
    autor: "Fabio",
    firma: "Tu amigo, Fabio",
    relacion: "Gran amigo",
    color: "emerald",
    mensaje: [
      "Feliz cumple oie. Más allá de las bromas de siempre, hoy quería desearte lo mejor de verdad.",
      "Eres una de esas amistades que da gusto tener porque siempre estás ahí con buena vibra, escuchando y sacando una sonrisa hasta en los días más pesados. Me alegra un montón ver lo bien que te está yendo ahorita y lo feliz que estás, porque se nota que le pones ganas a todo y te mereces que te pasen cosas buenas.",
      "Espero que disfrutes muchísimo tu día con los tuyos, que la pases chill y que este año venga con puras cosas buenas en la universidad y en tu vida. Ya sabes que cuando necesites hablar, desahogarte o simplemente pasar el rato, acá tienes un amigo. Pásala increíble hoy."
    ],
    foto: "",
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  },
  {
    id: "angela",
    titulo: "Que cada deseo que pidas hoy se haga realidad",
    autor: "Angela",
    firma: "Un abrazoteee, Angela",
    relacion: "Amiga",
    color: "lavender",
    mensaje: [
      "Ivonne, desearte que lo pases de lo mejor en este día muy especial en compañía de los chicos y de tu familia, capaz no seamos tan cercanas pero te aprecio bastante y agradezco mucho tu amistad.",
      "Que la vida te sorprenda de la mejor manera posible, que te dé mucha salud y momentos inolvidables.",
      "Que cada deseo que pidas hoy se haga realidad y que la felicidad siempre te acompañe."
    ],
    foto: "",
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  },
  {
    id: "alvaro",
    titulo: "Después de la tormenta siempre sale el arcoíris",
    autor: "Alvaro",
    firma: "Te quiero mucho, Alvaro",
    relacion: "Tu segunda familia",
    color: "gold",
    mensaje: [
      "Hola Ivone, siendo hoy 1 de diciembre, desearte un feliz cumpleaños, eres una gran persona y espero que el día de hoy la pases genial, que todas tus metas se cumplan, porque yo sé que tú quieres o amas la carrera en la que estamos actualmente, y sé que esa carrera te va a traer muchas cosas buenas. Créeme que académicamente y personalmente también eres una persona destacada, que siempre ha querido sobresalir, que siempre ha querido hacer las cosas bien.",
      "Obviamente todo el mundo comete errores, porque los errores son parte de la vida, de los errores se aprende, nunca tengas miedo de equivocarte, porque justamente estas equivocaciones son las que nos traen mucha más sabiduría, oportunidades, aprendizaje sobre todo, porque de las cosas positivas nunca se ha aprendido nada, y si es que algo positivo pasa en tu vida es porque algo negativo ya pasó; como dicen, después de la tormenta sale el arcoíris, y eso es verdad, las cosas siempre cambian, las cosas siempre mejoran.",
      "Me alegra mucho verte feliz con Romer, puesto que es una persona que ha alegrado tu vida mucho, y es algo que mereces: mereces estar tranquila, feliz, es algo que siempre has merecido desde hace tiempo. Desde que te conocí en sí, recuerdo y agradezco también al destino por haber ido a esa parroquia, puesto que ahí conocí a personas geniales, sobre todo a ti, que nunca pensé que te convertirías en una de las personas más importantes en mi vida, junto a mi familia y a mi segunda familia también, que son ustedes, todo mi grupo de amigos.",
      "La verdad soy muy afortunado de tenerlos a todos ustedes, y también quiero agradecerte personalmente a ti por haberme apoyado siempre, también por haberme criticado algunos errores que tuve, puesto que uno como ser humano es muy incapaz de reconocer sus propios errores y siempre atribuye responsabilidad a agentes externos, por lo cual tú me hiciste darme cuenta de varias cosas que hacía mal o que quizá debería dejar de hacer.",
      "La verdad todos ustedes son una fuente de fuerza para mí: tú, Celeste, Brenda, Aarón, Romer, todo nuestro grupito, porque siempre han sabido cómo poder aconsejarme o guiarme en las decisiones que he tomado. La verdad han sido varios cumpleaños en los cuales he estado presente, y me alegra que me hayas dejado formar parte de tu vida.",
      "Espero que hoy sea un día muy feliz para ti, que todo marche bien en tu vida, y si necesitas algo más adelante o si quieres conversar con alguien o si algo pasa, tú sabes que siempre voy a estar para ti, así como tú estuviste para mí. Sé que casi nunca lo he dicho, pero te quiero y, nada, gracias por todo, gracias por cada momento, por acompañarme en mi sufrimiento, por cada risa y también por cada llanto, aunque nunca he sido mucho de llorar, pero ustedes son las personas que más han tocado mi corazón. Feliz cumpleaños, Ivone."
    ],
    foto: "",
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  },
  {
    id: "aaron",
    titulo: "¡Feliz cumpleaños, Ivonciña!",
    autor: "Aaron",
    firma: "Un abrazote fuerte, Aaron",
    relacion: "Gran amigo",
    color: "coral",
    mensaje: [
      "Feliz día, Iv. El día de hoy espero q la pases súper bien junto a tus papis y disfrutes mucho junto a todas las personas q te acompañen en este día tan especial y, claro, junto al mastodonte jsjsjs. Espero q la pases genial, q disfrutes cada instante xq te lo mereces. Eres una persona increíble, una chica fantástica y una de las mejores personas q pude haber conocido.",
      "De todo corazón, Ivonciña, deseo q la pases genial, q disfrutes cada instante xq de eso se trata, ¿no? Olvídate de todo, olvídate de las tareas de la U x un momento, de los trabajos, de las preocupaciones, de todo, y disfruta este día junto a todas las personas q te aman. Olvídate del mundo x un momento y sé feliz. Hoy es tu día y espero q te lleves muchos recuerdos bonitos de él.",
      "Solo puedo decirte gracias x ser esa persona q siempre me apoyó, q siempre estuvo para mí. Gracias x cada consejo, x brindarme siempre todo tu apoyo incondicional, x preocuparte x mí, x sacarme una sonrisa aun cuando lo único q quería era estar solo para pensar, x escucharme y tenerme paciencia, incluso en aquellos momentos en los q ni yo mismo sabía cómo explicar lo q me pasaba. Gracias x todo, Ivoncita, de verdad te aprecio mucho.",
      "Quizás no te lo diga muy seguido, pero valoro muchísimo cada pequeño detalle y cada momento compartido contigo. Gracias también x integrarme a esa linda familia q tienes con los chicos, x hacerme sentir parte de ella y x todos esos momentos de risas y ocurrencias q hemos compartido.",
      "Espero q puedas cumplir cada una de tus metas, cada uno de tus sueños y q nunca dudes de lo increíble q eres y de todo lo q eres capaz de lograr. Espero q la vida te devuelva todo ese cariño y esa alegría q tú les brindas a las personas q te rodean, xq de verdad te mereces muchas cosas bonitas. Y así como tú estuviste para mí en muchos momentos, quiero q sepas q también puedes contar conmigo cuando lo necesites.",
      "Bueno, solo decirte eso, Iv, q te deseo lo mejor del mundo, q la pases genial, q disfrutes mucho, q hoy es tu día. Sonríe y nunca dejes de hacerlo, xq te mereces más q nadie ser feliz. Nunca pierdas esa forma tan bonita de ser q tienes y q hace q las personas a tu alrededor te aprecien tanto. Disfruta mucho de tu día, Iv. Te mando un abrazote fuerte, fuerte y espero q este nuevo añito de vida esté lleno de cosas bonitas, muchas alegrías y momentos inolvidables. ¡Feliz cumpleaños, Ivonciña! Tqm, nunca lo olvides."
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
    etiquetaEspecial: "🎂 Feliz Cumpleaños, mi amor · Carta Principal",
    titulo: "¡Feliz cumpleaños, mi amor! 💗",
    autor: "Romer 💗",
    mensaje: [
      "Mi amor, hoy es tu cumpleaños y quiero que sepas que me haces inmensamente feliz. Sé que llevamos alrededor de 5 meses juntos, y solo quiero decirte que han sido los mejores 5 meses que pude vivir amor, me haces muy feliz, me encanta cómo eres, especialmente cuando estás alegre y puedo verte sonreír.",
      "Sé que también hemos tenido nuestros días malos, pero me hace muy feliz saber que podemos superar esas cosas juntos. Quiero que sigamos afrontando todo lo que venga, ya sean momentos buenos o malos, porque al final de eso se trata mi amor, de apoyarnos mutuamente cuando lo necesitamos, de estar allí cuando uno quiera caer y necesite un soporte, y de seguir creciendo como pareja para cumplir nuestros objetivos poco a poco, sin dejar de disfrutar lo que vamos construyendo.",
      "Cuando no estás conmigo me hacen falta esas pequeñas cosas que quizá parecen simples pero para mí significan mucho, como tenerte cerca, abrazarte, sentir tu olor, besarte y simplemente poder estar contigo. Me gusta mucho tu manera de tratarme, lo atenta que eres y esos detalles que hacen que me sienta querido.",
      "Sin más, agradecerte amor en este día tan especial por compartir tu tiempo conmigo, por compartirme tus alegrías, tus enojos, tus tristezas, por ser simplemente tú. Eres una niña muy maravillosa de la cual estoy perdidamente enamorado y con la que quiero compartir todo el tiempo posible. Cuando estoy contigo me siento feliz, tranquilo y en confianza, siento que puedo ser yo mismo sin tener que aparentar nada, me gusta muchísimo estar a tu lado y disfrutar de tu compañía.",
      "Quiero que tengas algo muy claro hoy y siempre amor, eres una persona demasiado importante para mí y lo que siento por ti es algo que quiero cuidar, no quiero que dudes de lo mucho que te amo ni de lo especial que eres en mi vida. Porque si tuviera que definir lo que eres para mí, diría que eres mi más valiosa presea, desde que llegaste le diste brillo y sentido a mis días.",
      "¡Feliz cumpleaños mi amor! Que seas muy feliz hoy y siempre 💗🥹",
      "Te amooooooooooo!!!!! 💗"
    ],
    foto: "", // Ej: "assets/fotos/cumple.jpg"
    fotoPie: "",
    cancion: "",
    cancionTitulo: ""
  },
  {
    dia: 2,
    titulo: "Lo hermoso de coincidir contigo, mi amor 💓",
    autor: "De quien te ama con todo su corazón. 💓",
    mensaje: [
      "Esta es la segunda carta amor, en esta carta quiero recordarte lo hermoso que fue que coincidas en mi vida, eres una persona tan única y especial, con una energía única, esa que te hace ser tan tú, eres una persona tan maravillosa amor, desde tu dedicación y esfuerzo que le pones a lo que haces hasta tus infinitas ganas de dormir.",
      "Me alegra mucho poder compartir mi vida contigo, haces tan especial mi forma de vivir, con tus risas, tus dramas, tus ocurrencias, espero que como pareja podamos superar todos los obstáculos que se nos presenten, recordarte que te amo mucho mi amor, con todo mi corazón, quiero compartir todo momento contigo y quiero estar para cualquier momento tuyo amor ya sea bueno o malo, quiero estar para ti sin importar lo que sea."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 3,
    titulo: "Seguir construyendo esto tan bonito contigo ❤️",
    autor: "Te amo muchísimo, mi amor ❤️",
    mensaje: [
      "Amor: Quiero que sepas que me haces inmensamente feliz. No sé si te lo digo tantas veces como debería, pero me encanta tenerte en mi vida. Me encanta saber que cuento contigo, que estás pendiente de mí y que te preocupas por cómo estoy. Quizás para ti sean pequeños detalles, pero para mí significan muchísimo. Amo esa manera que tienes de cuidarme, de preocuparte por mí cuando lo necesito y de hacerme sentir que no estoy solo. Son esas cosas las que hacen que te quiera cada día más.",
      "No quiero que pienses que no valoro todo lo que haces por mí, porque créeme que sí. Agradezco muchísimo que hayas llegado a mi vida, que me permitas conocerte cada día un poquito más y que compartas conmigo tantos momentos. Me gusta estar contigo, conversar contigo, reír contigo y simplemente disfrutar de tu compañía. Incluso los momentos más sencillos se vuelven especiales cuando los comparto a tu lado.",
      "Sé que no todo ha sido perfecto. Hemos tenido diferencias, discusiones y momentos en los que quizás no hemos sabido entendernos de la mejor manera. Pero hay algo que valoro muchísimo de nosotros: que, a pesar de todo, seguimos teniendo las ganas de intentarlo, de no rendirnos y de seguir construyendo esto tan bonito que tenemos. Yo quiero seguir haciéndolo contigo. Quiero que aprendamos el uno del otro, que sepamos comprendernos mejor y que cada dificultad nos ayude a conocernos y querernos de una manera más bonita.",
      "También quiero pedirte perdón si alguna vez no he sido lo que esperabas, si en algún momento no he sabido actuar como necesitabas o si mis acciones no han demostrado todo lo que siento por ti. Nunca quisiera hacerte sentir que no eres importante para mí. Estoy aprendiendo, y quiero seguir aprendiendo a quererte de la manera en que mereces.",
      "Amor, pienso en el futuro y me gusta imaginarte en él. Me gustaría disfrutar la vida contigo, conocer lugares, vivir experiencias, cumplir sueños, descubrir cosas nuevas y tener muchísimas historias que algún día podamos recordar juntos. Quiero vivirlo todo contigo, tanto los días extraordinarios como esos días comunes en los que no necesitamos hacer nada especial para ser felices.",
      "No sé qué nos tenga preparado la vida, pero sí sé que hoy me siento muy feliz de tenerte a mi lado y que quiero seguir eligiendo compartir mis días contigo. No quiero que olvides lo mucho que te amo, lo importante que eres para mí y que, si de mí depende, siempre voy a dar lo mejor de mí para cuidar lo que estamos construyendo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 4,
    titulo: "Nuestras llamadas y el día que te pedí ser novios ❤️",
    autor: "Te amo muchísimo, mi niña. ❤️",
    mensaje: [
      "Holaa amor, no sé en qué momento leerás esto o cuándo lo harás, espero te esté gustando el calendario que te hice, quizá no es lo que esperas o quizá no es como lo quieras, pero créeme que lo hice con mucho amor y ojalá sí te guste, nunca hice cartas, no soy bueno haciendo estas cosas, no sé escribir lo que siento, pero sé que por ti siento mucho, sé que eres una persona muy importante en mi vida y si algo que me gusta es que casi todas las noches tenemos nuestras llamadas, quizá no siempre son de muchas risas pero yo siento que nos hacen conectar y sentirnos cerca, son pocas las veces que no hablamos antes de dormir, y para mí ese espacio se ha vuelto tan especial que ya es parte de lo que hace que mi día termine bien. Me encanta escucharte, saber cómo estuviste y compartir ese ratito que es solo nuestro.",
      "Amo esa parte de ti en la que eres como una niña, mi niña, tienes una ternura tan tuya que me derrite, me hace solo mirarte sonreír y pensar en qué sería de mí sin ti y realmente no hay nada, pintaste mi vida amor y te agradezco mucho por eso.",
      "Y a la vez, admiro muchísimo lo valiente que eres, hay una fuerza en ti que me inspira un montón, y me siento muy orgulloso de la mujer tan valiente que eres.",
      "Hoy también me acordé de cuando te pedí ser novios. Estaba tan nervioso que casi no me creía lo que estaba haciendo, pero lo hice porque quería que supieras lo mucho que me importabas, desde ese momento hasta hoy, seguir eligiéndote y teniéndote en mi vida ha sido de las cosas más bonitas que me han pasado.",
      "No te lleno de promesas porque sé que no te gustan, pero sí quiero que sepas lo que siento: te amo con todo de mí y eres con quien quiero compartir mi vida. Sé que no soy la mejor persona, pero de verdad quiero serlo para ti, ir mejorando cada día para darte lo mejor de mí."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 5,
    titulo: "La suerte de tenerte en mi vida 💓",
    autor: "Te amo con todo mi corazón. 💓",
    mensaje: [
      "Mi amoooooorrrr holaaaa, buenos días o quizá tardes o noches o madrugadas, no sé en qué momento estés leyendo esto mi amor pero quiero recordarte hoy lo importante que eres para mí, cuando las cosas se ponen difíciles o cuando necesito a alguien, sé que cuento contigo. Amo que me apoyes, que estés ahí para mí y que me hagas sentir acompañado.",
      "Amor eres una chica maravillosa: buena, atenta, hermosa, divertida, empeñosa y sí, también un poquito renegoncita, que con esa actitud tan tuya haces que todo sea más real y más nuestro. Eres alguien que de verdad es un regalo tener en la vida, de esas personas que cualquier persona quisiera tener cerca, y la suerte de poder llamarte mía es toda mía, eso está confuso jajaja",
      "Me gustaría tanto que al leer esta carta sientas todo el cariño que puse en cada palabra, que te emocione y te recuerde lo valiosa que eres, te digo desde el fondo de mi corazón que deseo darle tranquilidad a tu vida, hacerte feliz y que disfrutes todo conmigo.",
      "Gracias por ser como eres y por dejarme estar a tu lado."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 6,
    titulo: "Tus flores, Arequipa y caminar paso a paso ❤️",
    autor: "Te amo muchísimo, mi amor. ❤️",
    mensaje: [
      "Mi niñaaaaaa, hola de nuevo, ahí voy de pesado todos los días hablándote por aquí.",
      "Sabes, hoy estuve avanzando tus flores, no soy bueno haciendo cosas con mis manos, creo que esas cosas no son para mí, pero tú eres mi motivo y por ti podría hasta hacerte un carro con mis manos sin saber nada de eso, espero que te guste el ramo que te estoy haciendo amor, me estoy preparando mucho para que quede lo más bonito posible y sabes olvidé comprar los palitos para las flores jaja, por lo que te cuento estarás pensando en que te escribí esto hace mucho, perdón si no es más actual amor, pero trato de tenerlo todo listo para tu cumple, espero que me salgan bien todas las cositas que te estoy preparando y ojalá te gusten amor, en serio espero que sí porque realmente lo estoy haciendo solo yo y lo hago con mucho amor.",
      "Al escribir esta carta me viene a la mente ese recuerdo tan bonito de cuando estuvimos en Arequipa, me encantaría volver a dormir contigo así como lo hicimos allá, sentir esa calma y esa cercanía amor en verdad lo extraño mucho, deseo poder volver a estar así, sin embargo no tenemos que correr ni adelantarnos a nada, me encanta la idea de que vayamos paso a paso, sin prisas, disfrutando de cada etapa tal como llega, disfrutando tanto los momentos grandes como los más sencillos, quiero que disfrutes todo a mi lado y que sientas que este espacio que estamos construyendo es un lugar bonito para ti, con mis ganas sinceras de caminar a tu lado, de cuidarte y de seguir viviendo momentos que nos hagan sonreír.",
      "Eres muy especial para mí, hoy y siempre."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 7,
    titulo: "Siempre en primera fila aplaudiéndote ❤️",
    autor: "Te amo muchísimo, mi niña. ❤️",
    mensaje: [
      "Holaa mi amor, espero que hoy hayas tenido un día bonito, o si recién lo estás empezando, deseo que sea increíble, hoy recordé lo mucho que quieres y te esfuerzas en la carrera amor y de verdad que admiro muchísimo tu dedicación y tus ganas de salir adelante.",
      "A veces quisiera poder quitarte un poquito del estrés o del cansancio que cargas, pero como no siempre se puede, quiero que al menos tengas claro que aquí estoy yo para escucharte, para engreírte y para recordarte lo capaz que eres de lograr todo lo que te propones.",
      "No te exijas de más ni te olvides de respirar un ratito, estoy súper orgulloso de la mujer tan aplicada, inteligente y valiente que tengo a mi lado.",
      "Sigue brillando así como lo haces, que yo siempre voy a estar en primera fila aplaudiéndote."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 8,
    titulo: "La paz de estar contigo en tu espacio 💓",
    autor: "Te amo con todo mi corazón, mi amor. 💓",
    mensaje: [
      "Mi amoooor, aquí estoy de nuevo cumpliendo con mi misión diaria de recordarte cuánto te amo jajaja.",
      "Sabes amor, hoy pensé en lo mucho que disfruto los ratos que pasamos juntos en tu casa. A veces uno piensa que para tener una cita bonita hay que salir a mil lugares, pero contigo me he dado cuenta de que mi plan favorito es simplemente estar ahí contigo, en tu espacio, conversando de cualquier tontería o simplemente estando cerca.",
      "Me da una paz increíble estar a tu lado en esos momentos tan tranquilos, ver cómo eres en tu día a día, compartir un ratito en tu casa y sentir esa confianza tan bonita entre nosotros hace que me sienta en el lugar correcto, contigo hasta el silencio se siente cómodo y bonito.",
      "Gracias por abrirme las puertas de tu mundo y dejarme ser parte de tus días, incluso de los más normales, no necesito nada extraordinario para ser feliz si te tengo cerca."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 9,
    titulo: "Tu sonrisa que ilumina todo ❤️",
    autor: "Te amo muchísimo, mi amor. ❤️",
    mensaje: [
      "Holaaaa mi niña hermosa, buenos días, tardes o noches, según a qué hora abras esta cartita. Hoy solo quería pasar por aquí a recordarte lo mucho que me gustas y lo feliz que me hace tenerte en mi vida.",
      "Desde que empecé a planear este calendario para tu cumple, me quedo pensando en cómo el tiempo pasa volando cuando estoy contigo.",
      "Me encanta todo de ti: tu sonrisa, tu mirada, esa forma tan tuya de ser tan dulce cuando quieres y también tus momentos de renegoncita que, aunque a veces me hagan reír, me encantan porque eres tú al cien por ciento.",
      "A veces me quedo mirándote y pienso en la suerte tan grande que tuve de coincidir contigo, eres una chica increíble, de esas que te alegran el día con un simple mensaje o con una llamada antes de dormir. Espero que hoy te acuerdes de sonreír mucho, porque tienes una sonrisa que de verdad ilumina todo."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 10,
    titulo: "Gracias por tu paciencia y tu forma de quererme ❤️",
    autor: "Te amo con todo de mí, mi niña. ❤️",
    mensaje: [
      "Amoooooorrr, hoy te escribo algo un poquito más desde el fondo de lo que siento. Ya es la décima carta de este calendario y, aunque sigo pensando que escribir no es mi mayor talento, cada palabra que pongo aquí es totalmente sincera.",
      "Quiero agradecerte por la paciencia que me tienes (sí amor, me tienes paciencia aunque dices no tener jaja y muchas gracias por eso amor), por tu forma tan bonita de quererme y por hacerme sentir tan especial. A veces siento que no me alcanza la vida para devolverte toda la tranquilidad y el cariño que me das, como te dije antes, no soy perfecto y sigo aprendiendo todos los días a ser un mejor novio para ti, pero lo que sí te puedo asegurar es que mis ganas de cuidarte y de hacerte feliz son lo más real que tengo.",
      "Me encanta lo que estamos construyendo, paso a paso, sin apuros, disfrutando cada etapa, saber que cuento contigo y que tú cuentas conmigo es de las cosas que más valoro en este mundo.",
      "Gracias por existir y por dejarme quererte tanto."
    ],
    foto: "",
    cancion: ""
  },
  {
    dia: 11,
    titulo: "Eres mi persona favorita, hoy y siempre 💓",
    autor: "Te amo muchísimo, mi amor. 💓",
    mensaje: [
      "Mi amoooooorrrr, hola de nuevo, ya casi vamos por la mitad del calendario y yo sigo aquí escribiéndote como si fuera el primer día, hoy solo quería recordarte algo muy sencillo pero que nunca quiero que se te olvide: lo valiosa e importante que eres para mí.",
      "Me encanta cómo nuestra relación se ha ido formando de momentos reales: nuestras llamadas antes de dormir, los ratos que compartimos en tu casa, las risas, las veces que nos ponemos serios para hablar de nosotros y hasta los días en los que estamos ocupados pero igual nos hacemos un espacio, todo eso por pequeño que parezca, para mí vale oro.",
      "Deseo de corazón que en tu vida nunca te falte calma, alegría y motivos para sentirte orgullosa de ti misma y mientras tú me lo permitas, yo quiero seguir estando ahí a tu lado, acompañándote en tus metas, celebrando tus logros y abrazándote cuando el día se ponga pesado.",
      "Eres mi persona favorita, hoy y siempre."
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
