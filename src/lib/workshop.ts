// Configuración y copy de ALMA by Conexión (el workshop low cost).
// Fuente del copy: "Workshop Conexion\1 - Producto del workshop.md" (estratega de producto, 20-nov-2026), sección 7.
// - Nombre, descripción, precios (USD y COP) y meses de acceso viven en la tabla `cursos` (Panel → Workshop → Contenido).
// - Módulos y lecciones viven en `modulos` y `lecciones` (la landing los lee de la base de datos).
// - Este archivo guarda el copy de la landing. Lo que depende de una decisión pendiente de Fer va con una bandera.

export const WORKSHOP = {
  // Curso que vende la landing /workshop (alias /alma). Debe existir en `cursos` y estar activo.
  slug: "alma",
  embudo: "workshop",
  nombre: "ALMA",
  marca: "ALMA by Conexión",
  siglas: "Arquetipo · Landing · Marca · Agentes",

  // ── Oferta unificada (aprobada por Fer el 1-dic-2026). La landing promete exactamente esto. ──
  // Descripción para compartir (metadatos de /workshop, /workshop/comprar y /workshop/gracias).
  descripcion: "Arma con Claude, sin saber programar, tu equipo de marketing, tu sistema de captación con pago y tu CRM en el celular. Taller ALMA de Conexión: 25 lecciones cortas, a tu ritmo.",
  lecciones: 25,              // total con Bienvenida y Cierre (respaldo si la base no responde; la lista se cuenta de la base)

  // Venta abierta solo hasta el 31-dic-2026 a las 23:59 hora Colombia (UTC-5). Después, los botones dicen «Venta cerrada»
  // y /workshop/comprar no deja pagar (lo lee cursos-embudo.ts → ventaAbierta).
  cierreVenta: "2026-12-31T23:59:59-05:00",
  avisoCierre: "Precio de fin de año · disponible hasta el 31 de diciembre",
  ventaCerradaTexto: "La venta de ALMA cerró el 31 de diciembre de 2026.",

  // Lo que cuesta empezar: unos USD 100. El precio de ALMA sale de cursos.precio_usd; lo demás se paga aparte.
  costoEmpezar: {
    total: "Unos USD 100 para empezar",
    otros: [
      ["Claude Pro", "USD 20 al mes", "Se paga directamente a Anthropic."],
      ["Tu dominio", "Desde unos USD 8 al año", "Opcional: tu página puede vivir gratis."],
    ] as [string, string, string][],
  },

  // ── Bonos. Los valores (USD) viven SOLO aquí: el total «Valor de los bonos» se calcula solo. ──
  bonos: [
    { titulo: "Panel CRM tipo Conexión", texto: "Una clase para armar un panel como el de Conexión: tus contactos, tus ventas y tus carritos abandonados en el celular.", valorUsd: 497 },
    { titulo: "Página de skills para tus agentes", texto: "Descarga las skills de tus 6 agentes y las plantillas de cada módulo.", valorUsd: 197 },
    { titulo: "Diagnóstico de arquetipo de marca", texto: "El test para descubrir el arquetipo de tu marca.", valorUsd: 47, enlace: { href: "https://alma-conexion.vercel.app/arquetipos", texto: "Hacer el test" } },
  ] as { titulo: string; texto: string; valorUsd: number; enlace?: { href: string; texto: string } }[],

  // ── Salida a servicio: Conexión lo implementa por ti. ──
  servicio: {
    titulo: "¿No quieres hacerlo tú? Conexión te lo implementa",
    texto: "Si prefieres que el equipo de Conexión arme por ti tu equipo de agentes, tu landing con pago y tu CRM, agenda una cita y revisamos juntos tu caso.",
    cta: "Agendar una cita con nuestro equipo",
    href: "/aplicar?utm_source=alma&utm_medium=landing&utm_campaign=implementacion",
  },

  // Ajustes de la oferta sobre el temario de la base, por `orden` del módulo (los módulos y lecciones viven en Supabase).
  // La migración 0012 los deja escritos en la base; mientras no se aplique, la landing los muestra igual, y cuando se
  // aplique no se duplican (la lección nueva se suma solo si no existe una con el mismo título).
  temarioOferta: {
    3: { descripcion: "Tu equipo de marketing de 6 agentes: estratega de marca, guionista y redactor de tu landing en las lecciones, más editor de video, diseñador y project manager como skills descargables." },
    4: { descripcion: "Tu landing de captación publicada con tu link, WhatsApp, formulario y pasarela de pago conectada (Bold, Hotmart o Stripe).", leccionesNuevas: ["Conecta tu pasarela de pago"] },
  } as Record<number, { descripcion?: string; leccionesNuevas?: string[] }>,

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

  // ── Hero ──
  eyebrow: "Taller ALMA · by Conexión",
  titular: { antes: "Dale", resaltado: "ALMA", despues: "a tu negocio con IA." },
  bajada: "Un taller corto y práctico en el que te guío paso a paso para armar, con Claude y sin saber programar, tu equipo de marketing, tu sistema de captación con pago y tu CRM en el celular.",
  bajoVideo: (lecciones: number) => `${lecciones} lecciones cortas · Unas 2 h 45 · A tu ritmo · Desde el celular`,
  cta: "Quiero entrar a ALMA",
  ctaFija: "ALMA · pago único",

  // Video de venta. Sube public/workshop-vsl.mp4 (16:9, H.264) y su portada, y cambia `listo` a true.
  video: { src: "/workshop-vsl.mp4", poster: "/workshop-vsl-poster.jpg", listo: true, titulo: "Dale ALMA a tu negocio con IA" },

  // ── El problema ──
  problema: {
    titulo: "Nadie te enseñó el sistema. Solo las piezas sueltas.",
    parrafos: [
      "Un tutorial de Reels por aquí, un truco de Canva por allá, un curso de anuncios que nunca terminaste. Y la IA abierta en el celular, dándote textos que suenan a cualquiera menos a ti.",
      "No te falta talento. Te falta un orden.",
    ],
  },

  // ── La solución ──
  solucion: {
    titulo: "ALMA son las cuatro piezas que vas a construir.",
    letras: [
      ["A", "de Arquetipo", "Descubres qué tipo de marca eres y qué contenido te toca hacer."],
      ["L", "de Landing", "Creas con Claude tu landing de captación, con pasarela de pago, y la publicas con tu link."],
      ["M", "de Marca", "Le das identidad, tu foto, tu video y tus creativos."],
      ["A", "de Agentes", "Armas tu equipo de marketing: 6 agentes de Claude que trabajan con tu voz."],
    ] as [string, string, string][],
    cierre: "Y al final conectas todo a un panel que miras desde el celular.",
  },

  // ── Lo que te llevas ──
  teLlevas: [
    "Tu arquetipo de marca y 10 ideas de contenido que sí van contigo.",
    "Claude instalado y entendido: proyectos, archivos y artefactos, sin tecnicismos.",
    "Tu equipo de marketing de 6 agentes: estratega de marca, guionista, redactor de tu landing, editor de video, diseñador y project manager.",
    "Tu landing de captación publicada con tu link, WhatsApp, formulario y pasarela de pago conectada (Bold, Hotmart o Stripe).",
    "Tu mini manual de marca, un video de 60 segundos y 3 creativos.",
    "Tu panel en el celular con los 5 números que importan.",
  ],

  // ── Quién te guía ── (sin cifras de clientes hasta tener su permiso: dato pendiente #6)
  guia: {
    titulo: "Quién te guía",
    texto: "Soy Fernanda Conde y dirijo Conexión, un equipo Colombia–México que hace con IA, y con criterio humano, la marca, los videos, las landings y los paneles de otros negocios. Estudié cine, lideré lanzamientos y aprendí a construir de noche con Claude. En ALMA te enseño el mismo orden con el que trabajamos, en versión básica, para que lo hagas tú.",
    firma: "Fernanda Conde · Conexión",
  },

  // ── Para quién es / no es ──
  paraQuien: [
    "Tienes un servicio, un saber o una idea concreta que quieres mostrar con tu propia marca.",
    "Quieres usar la IA en serio, no como un buscador.",
    "Prefieres hacerlo tú, con guía, antes de contratar a alguien.",
    "Puedes dedicar unas 3 horas a la semana.",
  ],
  noEsPara: [
    "Buscas dinero fácil y sin esfuerzo. Esto requiere tu tiempo y tu implementación.",
    "Quieres que alguien lo haga por ti. Para eso está la implementación de Conexión.",
    "Esperas un curso avanzado de pauta o automatización. ALMA es la base; eso viene después.",
    "Esperas que la IA lo haga todo sin que revises nada.",
  ],

  // ── Precio ── (el número de lecciones y los meses de acceso salen de la base de datos)
  incluye: (p: { lecciones: number; meses: number | null }) => [
    `${p.lecciones} lecciones cortas grabadas (unas 2 h 45), a tu ritmo y desde el celular.`,
    "Clínica ALMA en vivo una vez al mes (60 min).",
    "Tu equipo de marketing de 6 agentes: 3 en las lecciones y 3 como skills descargables.",
    "Tu landing de captación con pasarela de pago conectada.",
    "3 bonos: Panel CRM tipo Conexión, página de skills y diagnóstico de arquetipo.",
    p.meses ? `${p.meses} meses de acceso con actualizaciones.` : "Acceso con actualizaciones.",
  ],
  garantia: "Garantía de 3 días: si no es para ti, te devolvemos el 100 %.",
  notaUsd: "Con tarjeta, en dólares, desde cualquier país.",
  botonCop: "Pagar en pesos (PSE, Nequi o tarjeta)",
  botonUsd: "Pagar en dólares (tarjeta)",

  // ── Preguntas frecuentes ── (el tercer elemento, si viene, es un enlace que se muestra bajo la respuesta)
  faq: (p: { usd: string | null; lecciones: number; meses: number | null }): [string, string, { href: string; texto: string }?][] => [
    ["¿Cuánto cuesta empezar, en total?", `Unos USD 100: ${p.usd ?? "el precio de ALMA"} de ALMA (pago único), USD 20 al mes de Claude Pro, que se pagan directamente a Anthropic, y tu dominio desde unos USD 8 al año. El dominio es opcional: tu página puede vivir gratis.`],
    ["¿Tengo que pagar Claude?", "Puedes empezar con el plan gratis, pero para armar todo lo de ALMA cuenta con Claude Pro: USD 20 al mes, que se pagan directamente a Anthropic. ALMA no incluye la suscripción a Claude."],
    ["¿Es en vivo?", `Las ${p.lecciones} lecciones son cortas y grabadas, y las ves a tu ritmo. Además, una vez al mes hay una clínica ALMA en vivo de 60 minutos.`],
    ["¿Puedo hacerlo solo desde el celular?", "Sí, las lecciones se ven desde el celular y tu panel queda en el celular. Para publicar la landing es más cómodo un computador, pero no es obligatorio."],
    ["¿Necesito saber programar o diseñar?", "No. Claude escribe el código y tú das las instrucciones que te enseño."],
    ["¿Cuánto tiempo me toma?", `Unas 2 h 45 de video en ${p.lecciones} lecciones cortas, más el tiempo de tus tareas. Recomendamos un módulo por semana.`],
    ["¿Sirve para mi tipo de negocio?", "Sirve para servicios, marca personal y negocios pequeños. No está pensado para tiendas con catálogos grandes."],
    ["¿Cómo pago?", `Con tarjeta de crédito o débito, en dólares${p.usd ? ` (${p.usd})` : ""}, desde cualquier país. El pago se hace en Bold y es un pago único.`],
    ["¿Hasta cuándo puedo comprar?", "Hasta el 31 de diciembre de 2026 a las 11:59 p. m., hora de Colombia. Es el precio de fin de año: después de esa fecha se cierra la venta."],
    ["¿Cuándo tengo acceso?", `Al confirmarse el pago recibes en tu correo tu usuario y tu contraseña.${p.meses ? ` Tienes ${p.meses} meses de acceso con actualizaciones.` : ""}`],
    ["¿Y si no es para mí?", "Tienes 3 días de garantía: si no es para ti, te devolvemos el 100 %."],
    ["¿Me van a garantizar clientes o ventas?", "No. Te garantizamos un método claro y las herramientas para construir tu sistema. Lo que pase después depende de tu oferta y de tu trabajo."],
    ["¿ALMA es de Anthropic?", "No. Es un taller independiente de Conexión que enseña a usar Claude. Claude Pro se paga aparte, directamente a Anthropic."],
    ["¿Y si después quiero que lo hagan por mí?", "Conexión te lo implementa: en una cita con nuestro equipo revisamos juntos tu caso.", { href: "/aplicar?utm_source=alma&utm_medium=landing&utm_campaign=faq", texto: "Agendar una cita con nuestro equipo" }],
  ],

  // ── Cierre y pie ──
  cierre: { titulo: "Si lo puedes imaginar, lo puedes crear.", texto: "ALMA es el primer paso. Lo demás lo construyes tú, con orden y con tu voz." },
  pie: "ALMA es un taller educativo independiente; no está afiliado a Anthropic. Los resultados dependen de la implementación de cada persona.",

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
  soporteWhatsapp: "",
};

// ¿Sigue abierta la venta de ALMA? (hasta el 31-dic-2026, 23:59 hora Colombia)
export const ventaAlmaAbierta = (ahora: Date = new Date()) => ahora.getTime() <= new Date(WORKSHOP.cierreVenta).getTime();

// Suma de los valores de los bonos (USD), para «Valor de los bonos».
export const valorBonos = () => WORKSHOP.bonos.reduce((t, b) => t + b.valorUsd, 0);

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
