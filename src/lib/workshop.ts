// Configuración y copy de ALMA by Conexión (el workshop low cost).
// Fuente del copy: «ALMA_oferta_copy_2026-12-01.md» (versión final aprobada por Fer el 1-dic-2026), secciones 3 y 5.
import type { NombreIcono } from "@/components/workshop/icono";
import { totalEmpezarUsd } from "@/lib/precio-alma";
// - Nombre, descripción, precios (USD y COP) y meses de acceso viven en la tabla `cursos` (Panel → Workshop → Contenido).
// - Módulos y lecciones viven en `modulos` y `lecciones` (la landing los lee de la base de datos).
// - Este archivo guarda el copy de la landing. Lo que depende de una decisión pendiente de Fer va con una bandera.

export const WORKSHOP = {
  // Curso que vende la landing /workshop (alias /alma). Debe existir en `cursos` y estar activo.
  slug: "alma",
  embudo: "workshop",
  nombre: "LLAMAH",
  marca: "LLAMAH by Conexión",
  siglas: "Arquetipo · Landing · Marca · Agentes",

  // ── Oferta y copy final aprobados por Fer el 1-dic-2026 («ALMA_oferta_copy_2026-12-01.md»). La landing promete exactamente esto. ──
  // Método: se construye en el computador (Windows o Mac) con Visual Studio Code y Claude Code; las lecciones se ven en el celular.
  // Descripción para compartir (metadatos de /workshop, /workshop/comprar y /workshop/gracias).
  descripcion: "Con Claude, en tu computador y sin programar, armas tu equipo de marketing de 6 asistentes, tu página que cobra y tu CRM en el celular. Taller ALMA de Conexión: 25 lecciones cortas.",
  lecciones: 25,              // total con Bienvenida y Cierre (respaldo si la base no responde; la lista se cuenta de la base)
  duracion: "Unas 2 h 45",    // video total (la suma de los minutos de WORKSHOP.modulosLanding)
  requisito: "Construyes en tu computador con Windows o Mac.",

  // Venta abierta solo hasta el 31-dic-2026 a las 23:59 hora Colombia (UTC-5). Después, los botones dicen «Venta cerrada»
  // y /workshop/comprar no deja pagar (lo lee cursos-embudo.ts → ventaAbierta).
  cierreVenta: "2026-12-31T23:59:59-05:00",
  ventaCerradaTexto: "Las inscripciones están cerradas. Muy pronto: LLAMAH.",

  // ── Valores de referencia (USD). Viven SOLO aquí y en `bonos`: los totales se calculan solos (bonos 491, referencia 735). ──
  valores: { taller: 197, clinica: 47 },

  // ── Bonos (S6). `texto` lo usa también el área del alumno; `detalle` es el segundo párrafo de la landing. ──
  // `enlace` del test lo usa SOLO el área del alumno: la landing ya no muestra «Hacer el test» (decisión del copy final).
  bonos: [
    {
      titulo: "Panel CRM tipo Conexión", icono: "layout-dashboard", valorUsd: 297,
      texto: "La versión automática de tu CRM. Tus ventas se registran solas. Te avisa de los pagos rechazados y de quién empezó a pagar y no terminó. Y le escribes por WhatsApp con un toque.",
      detalle: "Es la estructura que usamos en Conexión: una guía de 8 fases, datos de ejemplo y una clase en video.",
    },
    {
      titulo: "Biblioteca de asistentes y plantillas", icono: "download", valorUsd: 147,
      texto: "Tus 6 asistentes listos para descargar y usar en Claude Code: estratega, guionista, redactor de tu página, editor de video, diseñador y organizador semanal (project manager).",
      detalle: "Más 4 plantillas extra: 30 ideas de contenido, calendario de 30 días, guiones de venta por WhatsApp y el diario de tu marca.",
    },
    {
      titulo: "Diagnóstico de arquetipo de marca", icono: "compass", valorUsd: 47,
      texto: "Un test corto que te dice tu mezcla de arquetipos y cómo debe sonar tu marca. Te entrega tu frase, tu bio, 3 ideas de contenido y un post.",
      enlace: { href: "https://alma-conexion.vercel.app/arquetipos", texto: "Hacer el test" },
    },
  ] as { titulo: string; icono: NombreIcono; valorUsd: number; texto: string; detalle?: string; enlace?: { href: string; texto: string } }[],

  // ── Salida a servicio (S13): Conexión lo implementa por ti. ──
  servicio: {
    titulo: "¿No quieres hacerlo tú? Conexión te lo implementa.",
    texto: "Si prefieres que nuestro equipo te arme tus asistentes, tu página con pago y tu CRM, agenda una cita. Revisamos tu caso juntos.",
    cta: "Agendar una cita con el equipo",
    href: "/aplicar?utm_source=alma&utm_medium=landing&utm_campaign=implementacion",
  },

  // Ajustes sobre el temario de la base, por `orden` del módulo (los módulos y lecciones viven en Supabase).
  // Las migraciones 0012 y 0013 los dejan escritos en la base (mismos textos); mientras no se apliquen, la landing y la demo del área
  // del alumno los muestran igual, y cuando se apliquen no se duplica nada (la lección nueva se suma solo si no existe
  // una con el mismo título; los renombres de lecciones van por `orden`).
  temarioOferta: {
    2: {
      entregable: "Carpeta «Mi negocio» con tu CLAUDE.md.",
      lecciones: {
        1: { titulo: "Instala tu espacio de trabajo en el computador", descripcion: "Instalar Visual Studio Code, la extensión Claude Code y dejar lista tu cuenta de Claude Pro, pantalla por pantalla, en Windows o Mac." },
        2: { titulo: "Lo básico: tu carpeta, Claude Code y el diario de tu marca", descripcion: "Entender tus archivos, pedirle bien a Claude con el método de 4 partes (contexto, tarea, formato y ejemplo) y qué es el CLAUDE.md, el diario de tu marca." },
        3: { titulo: "Tu primer proyecto: Mi negocio", descripcion: "Crear tu carpeta «Mi negocio» con tu CLAUDE.md y tu Ficha ALMA para que Claude ya sepa quién eres." },
      },
    },
    3: { descripcion: "Tu equipo de marketing de 6 agentes: estratega de marca, guionista y redactor de tu landing en las lecciones, más editor de video, diseñador y organizador semanal (project manager) como skills descargables." },
    4: {
      descripcion: "Tu landing de captación publicada con tu link, WhatsApp, formulario y pasarela de pago conectada (Bold, Hotmart o Stripe).",
      leccionesNuevas: ["Conecta tu pasarela de pago"],
      lecciones: {
        2: { titulo: "Pídele a Claude Code tu landing", descripcion: "Claude Code crea tu página en tu carpeta con el copy del agente 3." },
        3: { titulo: "Publícala gratis con tu link", descripcion: "Tener tu landing en internet con tu link." },
      },
    },
    6: {
      titulo: "Tu CRM en el celular",
      descripcion: "Tus números y tus contactos, a la vista en tu celular.",
      entregable: "Tu CRM en el celular: tus contactos con su estado y tus 5 números, y tu rutina de 15 minutos los lunes.",
      lecciones: {
        2: { titulo: "Tu hoja de control, tus contactos y tus links con UTM", descripcion: "Registrar tus números y tus contactos (nombre, WhatsApp, estado, fuente, próxima acción y notas) en un solo lugar, y saber de qué red llega cada persona." },
        3: { titulo: "Pídele a Claude Code tu panel", descripcion: "Claude Code arma en tu carpeta un panel que lee tu hoja, con tus 5 números y tus contactos con botón de WhatsApp, guardado en la pantalla de inicio del celular." },
      },
    },
  } as Record<number, { titulo?: string; descripcion?: string; entregable?: string; leccionesNuevas?: string[]; lecciones?: Record<number, { titulo: string; descripcion?: string }> }>,

  // IVA solo para compradores de Colombia (decisión de Fer): COP con IVA incluido. En producción precio_cop va vacío: todos pagan en USD.
  notaCop: "IVA incluido",

  // ── Área del alumno (/curso/alma): lo que ve quien compra. Solo la oferta del 1-dic-2026, nada más. ──
  // (La comunidad en Skool y el grupo exclusivo ya no son parte de la oferta: se quitaron del área.)
  // Promesa que abre la portada del curso.
  promesaAlumno: "Arma con Claude tu equipo de marketing, tu sistema de captación con pago y tu CRM en el celular.",
  // Sitio público con las skills y las plantillas de cada módulo (src/lib/area-alumno.ts arma los enlaces por lección).
  sitioRecursos: "https://alma-conexion.vercel.app",

  // Clínica ALMA en vivo: una vez al mes, 60 min. Fer: pon la fecha con hora de Colombia, por ejemplo
  // "2026-12-17T19:00:00-05:00", y el enlace de la sala (Zoom, Meet…). Sin fecha, el área dice
  // «Te avisamos por correo la fecha de la próxima clínica». Pasada la clínica, vuelve a ese aviso solo.
  clinica: {
    fecha: "",
    enlace: "",
    duracion: "60 min",
  },

  // Bono «Panel CRM tipo Conexión»: la clase (YouTube no listado, Vimeo o mp4) y la guía de prompts (URL).
  // Vacíos = «Disponible pronto». Solo los ve un alumno con el curso activo (la demo nunca los muestra).
  bonoCrm: {
    video: "",
    guiaUrl: "",
  },

  // País del comprador → moneda: Colombia paga en COP (PSE, Nequi o tarjeta, IVA incluido); el resto en USD con tarjeta.
  paises: ["Colombia", "México", "Estados Unidos", "España", "Perú", "Chile", "Argentina", "Ecuador", "Guatemala", "Panamá", "República Dominicana", "Otro país"],

  // ── S1 · Promesa (hero) ──
  eyebrow: "Taller ALMA · by Conexión",
  titular: { antes: "Dale", resaltado: "ALMA", despues: "a tu negocio con IA." },
  bajada: "Con Claude, en tu computador y sin programar, armas tu equipo de marketing de 6 asistentes, tu página que cobra y tu CRM en el celular.",
  // Fila de 4 íconos bajo el video. `null` = el número de lecciones (sale de la base).
  bajoVideo: [
    ["book-open", null],
    ["clock", "Unas 2 h 45 en total"],
    ["smartphone", "Las ves desde el celular"],
    ["video", "Clínica en vivo cada mes"],
  ] as [NombreIcono, string | null][],
  cta: "Quiero entrar a ALMA",
  ctaFija: "ALMA · pago único",

  // Video de venta. Sube public/workshop-vsl.mp4 (16:9, H.264) y su portada, y cambia `listo` a true.
  // 16-dic: el VSL viejo (workshop-vsl.mp4, v4.1 del 21-nov) decía USD 45; se usa el mismo VSL final de /clase-alma (YouTube).
  video: { src: process.env.NEXT_PUBLIC_CLASE_ALMA_VIDEO || "https://youtu.be/TCmosmozZR4", poster: "/clase-alma-poster.jpg", listo: true, titulo: "Dale ALMA a tu negocio con IA" },

  // ── S2 · Para quién es ──
  paraQuien: {
    titulo: "¿Vendes tu servicio por Instagram y WhatsApp, y sientes que te falta orden?",
    parrafos: [
      "Un tutorial de Reels por aquí. Un truco de Canva por allá. La IA abierta, dándote textos que no suenan a ti.",
      "No te falta talento. Te falta un orden.",
    ],
    si: [
      "Ofreces un servicio con tu nombre: terapia, coaching, asesoría, clases o consultoría.",
      "Quieres tu propia página, donde te puedan pagar.",
      "Quieres usar la IA en serio, no como un buscador.",
      "Prefieres hacerlo tú, con guía, antes de pagarle a una agencia.",
      "Tienes un computador con Windows o Mac y unas 3 horas a la semana.",
    ],
    no: [
      "Buscas dinero fácil. Esto pide tu tiempo y tu trabajo.",
      "Solo tienes celular o tablet. Para construir necesitas un computador.",
      "Quieres que lo hagan por ti. Para eso está la implementación de Conexión (al final de la página).",
      "Buscas un curso avanzado de anuncios. ALMA es la base.",
    ],
  },

  // ── S3 · Qué vas a lograr ──
  logras: {
    titulo: "Al terminar, esto es tuyo:",
    tarjetas: [
      ["wand-2", "Tu equipo de 6 asistentes", "Escriben tus guiones, tu página y tus ideas con tu voz. Uno edita tus videos y otro organiza tu semana."],
      ["credit-card", "Tu página que cobra", "Publicada con tu link, con tu botón de WhatsApp y el botón para que te paguen (Bold, Hotmart o Stripe)."],
      ["smartphone", "Tu CRM en el celular", "Tus contactos con su estado y tus 5 números: visitas, clics a WhatsApp, contactos, citas o ventas, y de dónde llegan."],
    ] as [NombreIcono, string, string][],
    ademas: "tu arquetipo de marca, 10 ideas de contenido, tu mini manual de marca, tu video de 60 segundos y 3 piezas para redes.",
  },

  // ── S4 · Cómo funciona ──
  comoFunciona: {
    titulo: "Ves la lección en el celular. La construyes en tu computador.",
    tarjetas: [
      ["folder", "Tus archivos son tuyos", "Tu página, tus videos y tu panel quedan en una carpeta de tu computador."],
      ["wand-2", "Claude trabaja directo ahí", "No copias ni pegas: Claude crea tu página, edita tus videos y arma tu panel en tu carpeta."],
      ["laptop", "En uno o en varios computadores", "Usas tu misma cuenta de Claude en varios computadores, al mismo tiempo. Tu carpeta se sincroniza con GitHub y no pierdes nada."],
    ] as [NombreIcono, string, string][],
    nota: "Tu computador influye en la velocidad: mientras mejor sea, más rápido salen las cosas, sobre todo los videos.",
    subtitulo: "ALMA son 4 piezas. Las armas en 6 módulos cortos.",
    letras: [
      ["A", "de Arquetipo", "cómo suena tu marca."],
      ["L", "de Landing", "tu página que cobra."],
      ["M", "de Marca", "tu imagen, tu foto y tu video."],
      ["A", "de Agentes", "tu equipo de asistentes."],
    ] as [string, string, string][],
    orden: "Este es el orden. Cada módulo termina con algo tuyo construido.",
    rapidez: "En tu primera semana ya tienes tu ficha de marca y Claude instalado en tu computador, trabajando con tu negocio.",
  },
  // Tabla de módulos de la landing, por `orden` del módulo en la base. El número de lecciones sale de la base
  // (con los ajustes de temarioOferta); los minutos y los textos son los del copy final. Suman 165 min (2 h 45).
  modulosLanding: {
    0: { icono: "play-circle", titulo: "Bienvenida", minutos: 5, haces: "Ves el sistema terminado", salesCon: "Claridad de a dónde vas" },
    1: { icono: "compass", titulo: "A de Arquetipo", minutos: 25, haces: "Haces el test y defines de qué hablas", salesCon: "Tu ficha de marca: arquetipo, voz, 3 temas y tu frase" },
    2: { icono: "laptop", titulo: "Tu Claude listo", minutos: 20, haces: "Instalas Visual Studio Code y Claude Code, pantalla por pantalla, y aprendes a pedirle bien", salesCon: "Tu carpeta «Mi negocio» con el diario de tu marca: Claude ya sabe quién eres" },
    3: { icono: "wand-2", titulo: "A de Agentes", minutos: 25, haces: "Armas tu estratega, tu guionista y tu redactor de página", salesCon: "3 asistentes con tu voz y tu guion de 60 segundos" },
    4: { icono: "layout", titulo: "L de Landing", minutos: 40, haces: "Claude crea tu página en tu carpeta; la publicas y le pones WhatsApp y el botón de pago", salesCon: "Tu página publicada que capta y cobra" },
    5: { icono: "palette", titulo: "M de Marca", minutos: 25, haces: "Defines tus colores, grabas tu video con el celular y haces tus piezas", salesCon: "Tu mini manual, tu video y 3 piezas para redes" },
    6: { icono: "smartphone", titulo: "Tu CRM en el celular", minutos: 20, haces: "Anotas tus contactos y tus números, y Claude te arma tu panel", salesCon: "Tu CRM en el celular y tu rutina de 15 minutos los lunes" },
    7: { icono: "flag", titulo: "Cierre", minutos: 5, haces: "Repasas lo que armaste", salesCon: "Tu siguiente paso" },
  } as Record<number, { icono: NombreIcono; titulo: string; minutos: number; haces: string; salesCon: string }>,

  // ── S5 · Lo que recibes ── (`null` en el título = «N lecciones cortas», con N de la base)
  recibes: [
    ["book-open", null, "De 2 a 10 minutos. Las ves a tu ritmo, desde el celular."],
    ["file-text", "Una plantilla por módulo", "Copias, cambias lo tuyo y listo."],
    ["wand-2", "6 asistentes con tu voz", "3 los armas conmigo y 3 te los llevas listos."],
    ["credit-card", "Tu página con botón de pago", "Bold, Hotmart o Stripe, paso a paso."],
    ["smartphone", "Tu CRM en el celular", "Tus contactos y tus números, siempre a mano."],
    ["video", "Clínica en vivo cada mes", "60 minutos para resolver tus dudas conmigo."],
    ["calendar-check", "12 meses de acceso", "Con las actualizaciones del taller."],
  ] as [NombreIcono, string | null, string][],

  // ── S7 · Quién te guía ── [nombre por confirmar: «Fernanda Conde» o «Fernanda Villamizar Conde»]
  guia: {
    titulo: "Quién te guía",
    parrafos: [
      "Soy Fernanda Conde y dirijo Conexión, un equipo entre Colombia y México. Hacemos con IA, y con criterio humano, la marca, los videos, las páginas y los paneles de otros negocios.",
      "Estudié cine, lideré lanzamientos y aprendí a construir de noche con Claude.",
      "En ALMA te enseño el mismo orden con el que trabajamos, en versión básica, para que lo hagas tú.",
    ],
    firma: "Fernanda Conde · Conexión",
  },

  // ── S8 · La cuenta ──
  cuenta: {
    titulo: "Hagamos la cuenta",
    empezar: () => `Para empezar, en total, unos USD ${totalEmpezarUsd()}:`,
    empezarDetalle: (usd: string) => `${usd} de ALMA, USD 20 al mes de Claude Pro (se paga a Anthropic) y tu dominio desde unos USD 8 al año, que es opcional. Visual Studio Code y GitHub son gratis.`,
    comparacion: "Una agencia te cobra entre USD 1.000 y 5.000 por montarte esto, más una mensualidad. Con ALMA lo armas tú, y queda en tu carpeta.",
  },

  // ── S9 · Garantía ──
  garantia: "Garantía de 3 días: si no es para ti, te devolvemos el 100 %.",
  garantiaLanding: {
    titulo: "Garantía de 3 días",
    parrafos: [
      "Entra, mira las lecciones y empieza.",
      "Si en 3 días sientes que ALMA no es para ti, nos escribes y te devolvemos el 100 %. Sin explicaciones.",
    ],
  },

  // ── S10 · Preguntas frecuentes ── (respuesta en texto o en lista; el tercer elemento, si viene, es un enlace)
  faq: (p: { usd: string | null; lecciones: number; meses: number | null }): [string, string | string[], { href: string; texto: string }?][] => [
    ["¿Cuánto cuesta empezar, en total?", [
      `Unos USD ${totalEmpezarUsd()}.`,
      `${p.usd ?? "El precio"} de ALMA, en un solo pago.`,
      "USD 20 al mes de Claude Pro, que se pagan a Anthropic.",
      "Tu dominio (.com), desde unos USD 8 al año. Es opcional.",
      "Visual Studio Code y GitHub son gratis.",
    ]],
    ["¿Tengo que pagar Claude?", "Sí. Necesitas Claude Pro (USD 20 al mes), que es el plan que incluye Claude Code. Se paga directamente a Anthropic. ALMA no incluye la suscripción."],
    ["¿Qué computador necesito?", "Uno con Windows o Mac y conexión a internet. Tu computador influye en la velocidad: mientras mejor sea, más rápido salen las cosas, sobre todo al editar videos."],
    ["¿Puedo hacerlo solo desde el celular?", "No del todo. Las lecciones las ves en el celular y tu CRM lo miras en el celular. Pero construyes en tu computador: ahí Claude trabaja directo sobre tus archivos."],
    ["¿Por qué en el computador y no en la app de Claude?", [
      "Porque tus archivos quedan en tu carpeta y son tuyos.",
      "Claude trabaja directo sobre ellos: crea tu página, edita tus videos y arma tu panel, sin copiar ni pegar.",
      "En la app tendrías que hacer muchos pasos a mano.",
    ]],
    ["¿Puedo usar Claude en varios computadores?", "Sí. Usas tu misma cuenta en varios computadores y trabajas en cada uno al mismo tiempo. Tu carpeta se sincroniza con GitHub, así tienes todo en todos lados y no pierdes nada. El límite de uso de tu plan se comparte entre todos."],
    ["No sé nada de tecnología. ¿Puedo?", "Sí. Instalamos todo juntos, pantalla por pantalla. No necesitas programar, solo saber pedir: Claude escribe el código y tú das las instrucciones que te enseño."],
    ["No tengo tiempo. ¿Cuánto me toma?", [
      "Las lecciones duran de 2 a 10 minutos: unas 2 h 45 en total.",
      "Te recomiendo un módulo por semana, unas 3 horas semanales con tus tareas.",
      "En tu primera semana ya tienes tu ficha de marca y Claude trabajando con tu negocio.",
    ]],
    ["¿Es en vivo o grabado?", `Las ${p.lecciones} lecciones son grabadas y las ves cuando quieras. Una vez al mes hay una clínica en vivo de 60 minutos para resolver dudas.`],
    ["¿Sirve para mi negocio?", "Sirve si vendes un servicio o tienes marca personal: terapia, coaching, asesoría, clases o consultoría. No está pensado para tiendas con muchos productos."],
    ["¿El panel CRM del bono tiene costos extra?", "La guía usa GitHub, Supabase y Vercel, que tienen plan gratis para empezar. Si tu negocio crece, alguno puede pedirte un plan pago; la guía te dice cuándo."],
    ["¿Y si no me funciona?", "Tienes 3 días de garantía: si no es para ti, te devolvemos el 100 %. Y cada mes puedes traer tus dudas a la clínica en vivo."],
    ["¿Me garantizan clientes o ventas?", "No. Te garantizamos un método claro y las herramientas para armar tu sistema. Lo que pase después depende de tu oferta y de tu trabajo."],
    ["¿Cómo pago y cuándo entro?", `Desde Colombia pagas en pesos: tarjeta, PSE o Nequi. Desde otro país, con tarjeta. Es un pago único y seguro. Al confirmarse, recibes tu usuario y tu contraseña para entrar. Tienes ${p.meses ?? 12} meses de acceso.`],
    ["¿Hasta cuándo puedo comprar?", "Cuando quieras: ALMA sigue a la venta. El precio de lanzamiento (COP 250.000 · USD 74) va hasta el 30 de diciembre de 2026; el 31 de diciembre, solo ese día, cuesta COP 100.000 · USD 29; y desde el 1 de enero de 2027 queda en COP 500.000 · USD 149. Hora de Colombia."],
    ["¿ALMA es de Anthropic?", "No. Es un taller independiente de Conexión que enseña a usar Claude."],
    ["¿Y si prefiero que me lo hagan?", "Conexión te lo implementa. Agenda una cita con el equipo y revisamos tu caso.", { href: "/aplicar?utm_source=alma&utm_medium=landing&utm_campaign=faq", texto: "Agendar una cita con nuestro equipo" }],
  ],

  // ── S11 · Fechas del precio ── El texto sale de avisoPrecioAlma() (precio-alma.ts). ALMA no cierra la venta (Fer, 11-dic).

  // ── S12 · Llamado a la acción y pie ──
  cierre: { titulo: "Si lo puedes imaginar, lo puedes crear.", texto: (n: number) => `Tu equipo de asistentes, tu página que cobra y tu CRM en el celular. En ${n} lecciones cortas, a tu ritmo.` },
  pie: "ALMA es un taller educativo independiente; no está afiliado a Anthropic. Los resultados dependen de la implementación de cada persona.",

  // ── S14 · Resumen de la página de compra (/workshop/comprar), junto al formulario ──
  resumenCompra: (p: { lecciones: number; bonos: number; meses: number | null }) => [
    `${p.lecciones} lecciones cortas y la plantilla de cada módulo`,
    "6 asistentes con tu voz",
    "Tu página con botón de pago",
    "Tu CRM en el celular",
    "Clínica en vivo cada mes",
    `3 bonos por USD ${p.bonos}: Panel CRM, biblioteca de asistentes y diagnóstico de arquetipo`,
    `${p.meses ?? 12} meses de acceso`,
  ],

  // Tarjeta de cierre del área del alumno (portada y última lección): Conexión lo implementa por ti → /aplicar
  // (las 5 preguntas de calificación de Conexión; los UTM dicen que el contacto llegó desde el curso).
  siguientePaso: {
    titulo: "¿Quieres que lo hagamos por ti?",
    subtitulo: "Conexión te lo implementa",
    texto: "Si prefieres que el equipo de Conexión arme por ti tu equipo de agentes, tu landing con pago y tu CRM, responde unas preguntas cortas y revisamos juntos tu caso.",
    cta: "Quiero que Conexión me lo implemente",
    href: "/aplicar?utm_source=alma&utm_medium=curso&utm_campaign=implementacion",
  },

  // WhatsApp de soporte de la página de gracias (solo dígitos, con indicativo). Vacío = no se muestra. La landing no lo promete.
  soporteWhatsapp: "573044166768", // WhatsApp de soporte de las alumnas (Fer, 3-dic-2026).
};

// ¿Sigue abierta la venta de ALMA? (hasta el 31-dic-2026, 23:59 hora Colombia)
// Decisión de Fer (11-dic-2026): ALMA ya no cierra el 31-dic. La promo termina y desde el 1-ene sigue a precio regular (precio-alma.ts).
// Fer, 28-dic-2026: «baja ALMA de todas partes». Venta cerrada hasta lanzar LLAMAH.
export const ventaAlmaAbierta = () => false;

// Lecciones de un módulo con los ajustes de la oferta (temarioOferta): suma la lección nueva si la base aún no la tiene.
type ModuloMin = { orden: number; lecciones: { orden: number; titulo: string }[] };
export function leccionesConOferta(m: ModuloMin) {
  const ajuste = WORKSHOP.temarioOferta[m.orden];
  const titulos = m.lecciones.map((l) => (ajuste?.lecciones?.[l.orden]?.titulo ?? l.titulo).trim().toLowerCase());
  const nuevas = (ajuste?.leccionesNuevas ?? []).filter((x) => !titulos.includes(x.trim().toLowerCase()));
  return m.lecciones.length + nuevas.length;
}
// Total de lecciones del curso con los ajustes (25 con Bienvenida y Cierre); WORKSHOP.lecciones si la base no responde.
export const totalLeccionesOferta = (modulos: ModuloMin[]) => modulos.reduce((n, m) => n + leccionesConOferta(m), 0) || WORKSHOP.lecciones;

// Suma de los valores de los bonos (USD): 297 + 147 + 47 = 491.
export const valorBonos = () => WORKSHOP.bonos.reduce((t, b) => t + b.valorUsd, 0);
// Valor de referencia (USD): taller + una clínica + bonos = 197 + 47 + 491 = 735.
export const valorReferencia = () => WORKSHOP.valores.taller + WORKSHOP.valores.clinica + valorBonos();

export const EVENTOS_WORKSHOP = ["workshop_vista", "workshop_cta", "workshop_checkout", "workshop_pago", "workshop_acceso"] as const;

// "USD 74" / "COP 179.000", como lo escribe el copy de ALMA.
export function precioTexto(monto: number | null | undefined, moneda: "USD" | "COP") {
  if (!monto) return null;
  return `${moneda} ${new Intl.NumberFormat("es-CO", { maximumFractionDigits: moneda === "COP" ? 0 : 2 }).format(monto)}`;
}

// "$179.000" para el número grande de la tarjeta de precio (la moneda va aparte).
export function precioNumero(monto: number | null | undefined) {
  if (!monto) return null;
  return `$${new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 }).format(monto)}`;
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://conexionteam.app").replace(/\/$/, "");
}

export const monedaDePais = (pais: string): "COP" | "USD" => (pais === "Colombia" ? "COP" : "USD");

// Cookie con la inscripción de la última compra: la página de gracias la lee al volver de Bold.
export const COOKIE_INSCRIPCION = "cx-ws-insc";
