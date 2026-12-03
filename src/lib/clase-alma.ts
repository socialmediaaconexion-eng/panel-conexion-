import type { NombreIcono } from "@/components/workshop/icono";

// Página de anuncios del VSL de ALMA (/clase-alma). Copy de copy-ofertas, 2-dic-2026. Las cifras de la oferta salen de WORKSHOP y de la base.
export const CLASE_ALMA = {
  // VSL final: YouTube no listado (Fer, 3-dic-2026). Acepta también un .mp4 por la variable de entorno.
  video: process.env.NEXT_PUBLIC_CLASE_ALMA_VIDEO || "https://youtu.be/TCmosmozZR4",
  poster: "/clase-alma-poster.jpg",
  apareceEn: 437, // 7:17 del VSL v2 final: «Alma te va a costar nada más 74».
  seoTitulo: "ALMA: tu página con botón de pago, hecha con IA | Conexión",
  seoDescripcion: "25 lecciones cortas para armar con Claude, en tu computador y sin programar, tu página con botón de pago, 6 asistentes y tu CRM en el celular.",
  pildora: "Venta abierta hasta el 31 de diciembre",
  antetitulo: "Para quien vende terapia, coaching o asesoría por Instagram y WhatsApp",
  titular: { antes: "Arma con IA", resaltado: "tu página con botón de pago", despues: "y tu lista de clientes en el celular" },
  remate: "Tú pides con tus palabras. Claude escribe el código.",
  filtro: "Solo te sirve si tienes computador (Windows o Mac) y quieres armarlo tú, con guía.",
  aviso: "Tu video ya comenzó",
  accion: "Toca aquí para escuchar",
  bajoVideo: "Fernanda Conde te cuenta qué armas, qué incluye y cuánto cuesta. El botón para entrar aparece aquí cuando llega al precio.",
  oferta: {
    titulo: "Todo lo que recibes con ALMA",
    puntos: (p: { lecciones: number; bonos: number }): [NombreIcono, string, string][] => [
      ["book-open", `${p.lecciones} lecciones cortas,`, "unas 2 h 45 en total, con una plantilla por módulo"],
      ["wand-2", "6 asistentes con tu voz:", "3 los armas con guía y 3 te los llevas listos"],
      ["credit-card", "Tu página publicada,", "con WhatsApp y botón de pago"],
      ["smartphone", "Tu CRM en el celular:", "tus contactos y tus 5 números"],
      ["video", "Clínica en vivo cada mes:", "60 minutos para resolver tus dudas"],
      ["gift", `3 bonos por USD ${p.bonos}:`, "Panel CRM tipo Conexión, biblioteca de asistentes y diagnóstico de arquetipo"],
    ],
    nota: "Pago seguro con Bold. Al confirmarse, tu acceso llega al correo. La venta se cierra el 31 de diciembre de 2026 a las 11:59 p. m., hora de Colombia.",
    garantia: "Garantía de 3 días: si ALMA no es para ti, nos escribes y te devolvemos el 100 %.",
    requisitos: "Ves las lecciones en el celular, pero construyes en un computador con Windows o Mac y con Claude Pro (USD 20 al mes), que se paga aparte a Anthropic.",
  },
  faq: (precio: string): [string, string][] => [
    ["¿Necesito saber programar?", "No. Instalas todo paso a paso, pantalla por pantalla. Claude escribe el código y tú le das las instrucciones que te enseñamos."],
    ["¿Cuánto cuesta empezar, en total?", `Unos USD 100: ${precio} de ALMA, una sola vez, y USD 20 al mes de Claude Pro. Tu dominio (.com) es opcional, desde unos USD 8 al año.`],
    ["¿Puedo hacerlo solo desde el celular?", "No. En el celular ves las lecciones y tu CRM. Para construir necesitas un computador con Windows o Mac."],
    ["¿Me garantizan clientes o ventas?", "No. Recibes un método claro y las herramientas para armar tu sistema. Lo que pase después depende de tu oferta y de tu trabajo."],
  ],
  servicio: { pregunta: "¿No quieres hacerlo tú?", texto: "Conexión te lo implementa: agenda una cita", href: "/aplicar?utm_source=alma&utm_medium=landing_anuncios&utm_campaign=implementacion" },
  pie: "Este sitio no es parte de Facebook, Instagram ni Meta Platforms, Inc., ni está avalado por ellos. ALMA es un producto educativo independiente de Conexión; no está afiliado a Anthropic, la empresa que crea Claude. No garantizamos ventas, ingresos ni resultados: dependen de la oferta y del trabajo de cada persona.",
};
