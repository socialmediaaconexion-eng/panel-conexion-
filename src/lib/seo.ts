// SEO y datos estructurados (JSON-LD) del sitio público de Conexión: lo leen Google, Bing y los buscadores de IA
// (ChatGPT, Perplexity, Gemini, Claude). Solo datos ciertos, sacados del copy aprobado: sin testimonios, cifras ni ratings.
// Validar en https://search.google.com/test/rich-results y https://validator.schema.org tras cada cambio.

export const SITIO = "https://conexionteam.app";

// Nodos compartidos del @graph (se enlazan por @id).
export const ID = {
  sitio: `${SITIO}/#sitio`,
  organizacion: `${SITIO}/#organizacion`,
  fer: `${SITIO}/#fernanda-conde`,
};

export const ORGANIZACION = {
  "@type": "Organization",
  "@id": ID.organizacion,
  name: "Conexión",
  alternateName: "Conexión Agency",
  url: SITIO,
  logo: { "@type": "ImageObject", url: `${SITIO}/logo-3d.png`, width: 800, height: 798 },
  description: "Equipo entre Colombia y México que hace con IA, y con criterio humano, la marca, los videos, las páginas y los paneles de otros negocios.",
  founder: { "@id": ID.fer },
  areaServed: ["Latinoamérica", "Estados Unidos"],
  knowsLanguage: "es",
};

export const FERNANDA = {
  "@type": "Person",
  "@id": ID.fer,
  name: "Fernanda Conde",
  jobTitle: "Estratega digital y productora audiovisual",
  description: "Estratega digital y productora audiovisual con más de 7 años de experiencia. Estudió cine y es la fundadora de Conexión.",
  image: `${SITIO}/vsl-horizontal-poster.jpg`,
  worksFor: { "@id": ID.organizacion },
  knowsAbout: ["Marketing digital", "Producción audiovisual", "Marca personal", "Inteligencia artificial para marketing", "Claude", "Claude Code"],
  knowsLanguage: "es",
};

export const SITIO_WEB = {
  "@type": "WebSite",
  "@id": ID.sitio,
  url: SITIO,
  name: "Conexión",
  inLanguage: "es",
  publisher: { "@id": ID.organizacion },
};

// Texto plano de una respuesta de preguntas frecuentes, igual al que se ve en la página (párrafo o lista).
export const textoRespuesta = (a: string | string[]) => (Array.isArray(a) ? a.join(" ") : a);

// <script type="application/ld+json">: escapa «<» para que el JSON no pueda cerrar la etiqueta.
export const jsonLd = (datos: unknown) => JSON.stringify(datos).replace(/</g, "\\u003c");
