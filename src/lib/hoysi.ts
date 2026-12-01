// Configuración y copy de HOY SÍ — Taller de cierre de ventas con IA y corazón (por Alex Cuna · by Conexión).
// Fuente: "Desktop\Alex - Workshop HOY SI\" → 1 - Estrategia de marca personal Alex.md (arquetipo Cuidador
// Valiente, Método HOY, buyer) y 2 - Diseño del workshop.md (agenda, entregables, precio, ética). 23-nov-2026.
// Reglas: sin logros, cifras ni testimonios inventados (lo no confirmado va como [CONFIRMAR CON ALEX]); sin marca,
// materiales ni programas de Sinergéticos; "el día es hoy para decidir, no para presionar"; sin urgencia falsa.
// - Precio, meses de acceso y estado (activo) viven en la tabla `cursos` (slug "hoy-si"), editable en Panel → Workshops → Contenido.
// - Este archivo guarda el copy de la landing y la bandera de lanzamiento.

export const HOYSI = {
  slug: "hoy-si",
  ruta: "/hoy-si",
  embudo: "hoy-si",
  nombre: "HOY SÍ",
  marca: "HOY SÍ by Conexión",

  // ── Lanzamiento ──
  // false = la landing muestra "Próximamente" + lista de espera y el checkout de Bold queda cerrado.
  // Pasar a true SOLO cuando Fer y Alex confirmen: (1) fecha de la edición en vivo, (2) precio, (3) que el contrato
  // de Alex permite enseñar ventas por su cuenta, y cuando la fila `hoy-si` de `cursos` esté activa (migración 0010).
  ventaAbierta: false,
  // false = /hoy-si, /hoy-si/comprar y /hoy-si/gracias responden 404 (Fer, 1-dic-2026: "deshabilítala hasta nuevo aviso").
  paginaVisible: false,
  indexar: false, // noindex hasta el lanzamiento

  // Precio de referencia de la landing mientras la fila del curso no esté activa (la base de datos manda cuando lo esté).
  precioBetaUsd: 45,
  precioGrabadoUsd: 45,
  cupos: 30, // límite operativo real de la edición en vivo (role-plays): no es urgencia inventada
  fechaEnVivo: "[POR DEFINIR]", // fecha y hora de la edición en vivo (Colombia / México)
  duracion: "2 horas en vivo",

  paises: ["Colombia", "México", "Estados Unidos", "España", "Perú", "Chile", "Argentina", "Ecuador", "Guatemala", "Panamá", "República Dominicana", "Otro país"],
  notaCop: "IVA incluido",
  garantia: "Garantía de 3 días: si no es para ti, te devolvemos el 100 %.",
  soporteWhatsapp: "", // solo dígitos con indicativo; vacío = no se muestra. [CONFIRMAR CON ALEX / FER]

  // ── Hero ──
  eyebrow: "Taller de cierre de ventas con IA y corazón",
  titular: {
    antes: "Convierte el",
    resaltado: "“lo voy a pensar”",
    despues: "en una decisión clara en tu próxima conversación de venta, sin presionar a nadie.",
  },
  bajada: "En 2 horas sales con tu guion de cierre, las respuestas a las 5 objeciones de tu negocio y tus mensajes de seguimiento listos, hechos con IA y guiados por un closer.",
  bajoVideo: "Edición en vivo · 2 horas · Con Alex Cuna",
  cta: "Quiero mi lugar en HOY SÍ",
  ctaEspera: "Avísame cuando abra",
  ctaFija: "HOY SÍ · edición en vivo",
  lema: "¡El día es hoy!",

  // Video de venta. Cuando exista, sube public/hoysi/vsl.mp4 (16:9, H.264) y cambia `listo` a true.
  video: { src: "/hoysi/vsl.mp4", poster: "/hoysi/vsl-poster.jpg", listo: false, titulo: "Un mensaje de Alex" },

  // ── El problema ──
  problema: {
    titulo: "Te escriben, les explicas todo… y desaparecen.",
    dolores: [
      "Das el precio y te dejan en visto.",
      "Te dicen “está caro” y terminas bajando el precio.",
      "Pierdes horas en chats que no compran.",
      "Te da pena insistir porque no quieres sonar a vendedor.",
    ],
    remate: "No te faltan interesados. Te falta llevar cada conversación a una decisión.",
  },

  // ── Los dos enemigos (posicionamiento: decidir, no presionar) ──
  enemigos: {
    titulo: "Ni presión ni “lo pienso” eterno",
    texto: "Hay dos formas de perder una venta: empujar a la gente hasta que se va, o tener tanto miedo de molestar que nunca la invitas a decidir. HOY SÍ está en medio: firme para invitar a decidir hoy, suave en el trato.",
    regla: "“El día es hoy” es para decidir, no para presionar. Un no claro también es un buen cierre.",
  },

  // ── La solución: el Método HOY (las 4 C) ──
  metodo: {
    eyebrow: "El Método HOY",
    titulo: "Una conversación de venta en 4 pasos que termina en una decisión.",
    pasos: [
      ["Conecta", "La persona antes que el producto", "Generas confianza en los primeros minutos, escuchas más de lo que hablas y pides permiso para preguntar.", "Claude te prepara la conversación: una ficha de la persona y 3 preguntas de apertura."],
      ["Comprende", "El diagnóstico", "Preguntas hasta encontrar el porqué real: el problema, lo que ya intentó y lo que le cuesta seguir igual.", "Claude te da las preguntas de diagnóstico para tu negocio."],
      ["Clarifica", "Emoción y estrategia", "Unes lo que la persona siente con un plan concreto, presentas el precio con calma y atiendes las objeciones.", "Claude arma tu banco de objeciones y hace de cliente difícil para que practiques."],
      ["Concreta hoy", "La decisión", "Invitas a decidir hoy: un sí con pago, un no claro o un siguiente paso con fecha. Nada de “lo pienso” sin forma.", "Claude redacta tus mensajes de seguimiento para los días 0, 1, 3 y 7."],
    ] as [string, string, string, string][],
    cierre: "La IA te prepara. La confianza la pones tú.",
  },

  // ── Lo que te llevas (los 9 entregables del diseño del taller) ──
  teLlevas: [
    "La tarjeta del Método HOY: las 4 C en una página, con frases clave.",
    "Tu guion de cierre en 4 C, con espacios para tu negocio (no un guion genérico).",
    "La ficha prellamada para preparar cada conversación en 5 minutos.",
    "Tu banco de objeciones: las 5 universales más 3 de tu negocio, con respuestas en tu voz.",
    "Tu secuencia de seguimiento por WhatsApp (días 0, 1, 3 y 7), con salida digna.",
    "Los 7 prompts de Claude, listos para copiar.",
    "El checklist de antes, durante y después de la llamada.",
    "El scorecard para autoevaluarte en el reto de 7 días.",
    "La grabación del taller.",
  ],

  // ── Agenda de la edición en vivo (2 horas) ──
  agenda: [
    { tiempo: "10 min", titulo: "Intro · El día es hoy, para decidir, no para presionar", texto: "Los dos enemigos de la venta, el Método HOY en una tarjeta y tu copiloto de IA configurado con el contexto de tu negocio.", sale: "Claude listo con tu negocio" },
    { tiempo: "35 min", titulo: "Módulo 1 · Conecta y comprende", texto: "La llamada se gana antes de dar el precio: los primeros 3 minutos, las 5 preguntas de diagnóstico y el error de dar el precio en el primer mensaje.", sale: "Tu ficha prellamada y tus 5 preguntas de diagnóstico" },
    { tiempo: "35 min", titulo: "Módulo 2 · Clarifica", texto: "Cómo presentar el precio con calma y qué hay detrás de cada objeción. Role-play en vivo con Claude como cliente difícil.", sale: "Tu banco de objeciones con respuestas y un role-play hecho" },
    { tiempo: "30 min", titulo: "Módulo 3 · Concreta hoy", texto: "Cómo invitar a decidir con tres salidas válidas, qué responder al “lo voy a pensar”, cuándo no venderle a alguien y el seguimiento respetuoso.", sale: "Tu secuencia de seguimiento y tu checklist de llamada" },
    { tiempo: "10 min", titulo: "Cierre · Tu plan de 7 días", texto: "El reto: aplicar el método en 3 conversaciones reales y autoevaluarte. Preguntas y respuestas.", sale: "Tu reto de 7 días y tu scorecard" },
  ],

  // ── Quién te guía ── (todo lo biográfico está pendiente de la entrevista con Alex)
  guia: {
    titulo: "Quién te guía",
    // COPY PROVISIONAL: se reescribe con la entrevista (archivo 3). Nada de cifras hasta que Alex las confirme.
    parrafos: [
      "Soy Alex Cuna. Papá, empresario y closer: vendo como cuido a mi familia, con alegría, con verdad y con la convicción de que hoy es el día para decidir.",
      "[CONFIRMAR CON ALEX: años en ventas, tipo de productos o servicios que ha cerrado y cómo quiere presentar su experiencia liderando closers]",
      "[CONFIRMAR CON ALEX: su historia del porqué (familia y riesgo) y el origen de “¡El día es hoy!”]",
    ],
    firma: "Alex Cuna · ¡El día es hoy!",
  },

  // ── Para quién es / no es ──
  paraQuien: [
    "Vendes tu propio servicio o producto por WhatsApp, por llamada o en persona.",
    "Ya tienes interesados, pero muchas conversaciones terminan en “lo voy a pensar”.",
    "Sostienes a tu familia con lo que vendes, o quieres que así sea.",
    "Quieres vender con confianza, sin sentir que ruegas ni que presionas.",
  ],
  noEsPara: [
    "Todavía no tienes nada que vender.",
    "Buscas trabajo como closer o una promesa de ingresos.",
    "Quieres técnicas para presionar a la gente.",
    "Esperas que la IA venda por ti.",
  ],

  // ── Precio ──
  incluye: (p: { cupos: number }) => [
    "Taller en vivo de 2 horas con Alex, con role-play.",
    "Los 9 entregables: guion, ficha, objeciones, seguimiento, prompts, checklist y scorecard.",
    "La grabación del taller.",
    `Cupo para ${p.cupos} personas, para que haya role-plays en vivo.`,
  ],
  notaBeta: (p: { grabado: string | null }) => `Pago único${p.grabado ? ` de ${p.grabado}` : ""}, el mismo precio de ALMA. Primero en vivo; después queda grabado al mismo precio.`,
  botonCop: "Pagar en pesos (PSE, Nequi o tarjeta)",
  botonUsd: "Pagar en dólares (tarjeta)",

  // ── Preguntas frecuentes ──
  faq: (p: { usd: string | null; fecha: string; cupos: number }): [string, string][] => [
    ["¿Cuándo es?", `La primera edición es en vivo por videollamada, el ${p.fecha}. Dura unas 2 horas y queda grabada.`],
    ["¿Y si no puedo asistir en vivo?", "Te queda la grabación y todos los entregables. Lo ideal es estar en vivo para el role-play, pero no es obligatorio."],
    ["¿Por qué solo hay " + p.cupos + " cupos?", "Porque en vivo hacemos role-plays y queremos que haya espacio para practicar. Es un límite real de la edición en vivo, no una táctica."],
    ["Yo no soy vendedor. ¿Me sirve?", "Sí. Está pensado para quien vende su propio servicio o producto sin ser “vendedor”. Vas a aprender a conversar y a ayudar a decidir, no a presionar."],
    ["No sé usar IA.", "No hace falta. Abrimos Claude juntos y te damos los prompts listos para copiar. Puedes usar el plan gratis."],
    ["¿Tengo que pagar Claude?", "No. Puedes hacerlo con el plan gratis de Claude. HOY SÍ no incluye ninguna suscripción y no está afiliado a Anthropic."],
    ["¿El método es para presionar a la gente?", "No. La regla del Método HOY es decidir, no presionar: nada de urgencia falsa, culpa ni seguimiento que acosa. Un no claro también es un buen cierre."],
    ["¿Me garantizan ventas?", "No. Te garantizamos que sales con tus piezas hechas y un método claro. Lo que vendas depende de tu oferta y de tu práctica."],
    ["¿Cómo pago?", `Con tarjeta de crédito o débito en dólares${p.usd ? ` (${p.usd})` : ""} desde cualquier país. Si el pago en pesos está habilitado, en Colombia puedes pagar con PSE o Nequi. Es un pago único.`],
    ["¿Cuándo recibo el acceso?", "Al confirmarse el pago te llega a tu correo el usuario y la contraseña de tu área de alumno, con el enlace de la sesión en vivo."],
    ["¿Puedo pegar chats de mis clientes en la IA?", "Solo con su permiso, cambiando nombres y quitando teléfonos, correos y datos sensibles. En el taller te enseñamos a hacerlo bien."],
  ],

  // ── Lista de espera (mientras ventaAbierta = false) ──
  espera: {
    titulo: "Las inscripciones abren muy pronto",
    texto: "Déjanos tu correo o tu WhatsApp y te avisamos primero cuando abramos la edición en vivo. Sin spam: un aviso y listo.",
    ok: "¡Listo! Te avisamos apenas abramos. ¡El día es hoy!",
  },

  // ── Cierre y pie ──
  cierre: { titulo: "¡El día es hoy!", texto: "No para presionar a nadie: para dejar de aplazar. Tu próxima conversación de venta puede terminar en una decisión clara." },
  pie: "HOY SÍ es un taller educativo independiente; no está afiliado a Anthropic. No promete ventas ni ingresos: los resultados dependen de la oferta y la práctica de cada persona.",
};
