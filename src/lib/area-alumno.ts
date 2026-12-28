// Área del alumno por curso: lo que se suma al temario de la base (portada, recursos por lección, bonos, clínica y
// tarjeta de cierre). Los cursos sin entrada aquí (HOY SÍ) se ven como siempre: temario, lecciones y progreso.
// La oferta de ALMA es la del 1-dic-2026 (src/lib/workshop.ts): este archivo no promete nada que la landing no diga.
import { WORKSHOP } from "@/lib/workshop";
import type { Recurso } from "@/lib/video";

export type AccionBono = { texto: string; href: string; externo?: boolean };
export type BonoAlumno = { titulo: string; texto: string; acciones: AccionBono[]; pronto?: string };
export type ClinicaAlumno = { titulo: string; texto: string; fecha: string | null; enlace: string | null; aviso: string };
export type TarjetaCierre = { titulo: string; subtitulo: string; texto: string; cta: string; href: string };

export type AreaAlumno = {
  slug: string;
  promesa: string;
  bienvenida: string;
  recursosUrl: string;
  // "orden del módulo.orden de la lección" → archivos públicos de esa lección (se suman a lecciones.recursos).
  recursosPorLeccion: Record<string, Recurso[]>;
  conRecursos?: string[];  // lecciones con descargas guardadas en la base (muestra la etiqueta «Recursos» en el temario)
  cierre: TarjetaCierre;
  demo: boolean; // /curso/demo: recorrido de muestra sin iniciar sesión
};

// ── ALMA ──
const SITIO = WORKSHOP.sitioRecursos.replace(/\/$/, "");
const plantilla = (archivo: string, nombre: string): Recurso => ({ nombre, url: `${SITIO}/recursos/plantillas/${archivo}` });
const skill = (archivo: string, nombre: string): Recurso => ({ nombre, url: `${SITIO}/recursos/skills/${archivo}` });
const ARQUETIPOS = WORKSHOP.bonos.find((b) => b.enlace)?.enlace?.href ?? `${SITIO}/arquetipos`;

// Archivos publicados en alma-conexion.vercel.app/recursos (verificados con 200 el 1-dic-2026).
// La clave es "módulo.lección" según el `orden` de la base (migraciones 0009 y 0012).
const RECURSOS_ALMA: Record<string, Recurso[]> = {
  // M1 · A de Arquetipo
  "1.1": [plantilla("m1-ficha-alma-de-marca.md", "Plantilla · Ficha de marca")],
  "1.2": [{ nombre: "Diagnóstico de arquetipo de marca (test)", url: ARQUETIPOS }],
  // M2 · Tu Claude listo
  "2.3": [plantilla("m2-instrucciones-proyecto-mi-negocio.md", "Plantilla · Instrucciones del proyecto «Mi negocio»")],
  // M3 · A de Agentes: 3 agentes en las lecciones y 3 skills descargables (las 6 en la última lección del módulo)
  "3.2": [skill("estratega-de-marca.zip", "Skill · Estratega de marca")],
  "3.3": [skill("guionista-anti-ia.zip", "Skill · Guionista anti-IA")],
  "3.4": [
    skill("redactor-de-landing.zip", "Skill · Redactor de landing"),
    skill("editor-de-video.zip", "Skill descargable · Editor de video"),
    skill("disenador.zip", "Skill descargable · Diseñador"),
    skill("project-manager.zip", "Skill descargable · Organizador semanal (project manager)"),
  ],
  // M4 · L de Landing
  "4.1": [plantilla("m4-landing-7-bloques.md", "Plantilla · Landing en 7 bloques")],
  "4.4": [plantilla("m4-mensaje-whatsapp-prellenado.txt", "Plantilla · Mensaje de WhatsApp prellenado")],
  // M5 · M de Marca
  "5.1": [plantilla("m5-mini-manual-de-marca.md", "Plantilla · Mini manual de marca")],
  // M6 · Tu panel en el celular
  "6.2": [
    plantilla("m6-hoja-de-control.csv", "Plantilla · Hoja de control"),
    plantilla("m6-links-utm.csv", "Plantilla · Links con UTM"),
  ],
};

const AREAS: Record<string, AreaAlumno> = {
  [WORKSHOP.slug]: {
    slug: WORKSHOP.slug,
    promesa: WORKSHOP.promesaAlumno,
    bienvenida: "Te damos la bienvenida a LLAMAH. Ve las lecciones en orden y a tu ritmo: un módulo por semana funciona muy bien. Cada módulo termina con algo construido.",
    recursosUrl: `${SITIO}/recursos`,
    recursosPorLeccion: RECURSOS_ALMA,
    cierre: WORKSHOP.siguientePaso,
    demo: false,
  },
  // LLAMAH · Machine Content (28-dic-2026). Videos y descargas en el bucket privado `llamah`.
  "machine-content": {
    slug: "machine-content",
    promesa: "Ordena, edita, revisa y publica tu contenido con tu propio equipo de asistentes.",
    bienvenida: "Ve las lecciones en orden y a tu ritmo. Cada módulo termina con algo tuyo funcionando.",
    recursosUrl: "",
    recursosPorLeccion: { "3.1": [{ nombre: "Haz el test de arquetipo", url: "/llamah/arquetipo.html" }] },
    conRecursos: ["2.1", "3.2", "5.2"],
    cierre: {
      titulo: "¿Quieres que lo instalemos contigo?",
      subtitulo: "Conexión te lo deja funcionando",
      texto: "Si prefieres compañía, el equipo de Conexión instala tu Machine Content contigo.",
      cta: "Escribir por WhatsApp",
      href: `https://wa.me/${WORKSHOP.soporteWhatsapp}?text=${encodeURIComponent("Hola, quiero que me ayuden a instalar mi Machine Content.")}`,
    },
    demo: false,
  },
};

export const areaAlumno = (slug?: string | null): AreaAlumno | null => (slug && AREAS[slug]) || null;

// Recursos de una lección: los que se cargaron en el panel (lecciones.recursos) + los del mapa, sin repetir.
export function recursosDeLeccion(area: AreaAlumno | null, moduloOrden: number, leccionOrden: number, deLaBase: Recurso[] = []): Recurso[] {
  const delMapa = area?.recursosPorLeccion[`${moduloOrden}.${leccionOrden}`] ?? [];
  const vistos = new Set<string>();
  return [...deLaBase, ...delMapa].filter((r) => (vistos.has(r.url) ? false : (vistos.add(r.url), true)));
}

export const tieneRecursos = (area: AreaAlumno | null, moduloOrden: number, leccionOrden: number) =>
  Boolean(area?.recursosPorLeccion[`${moduloOrden}.${leccionOrden}`]?.length || area?.conRecursos?.includes(`${moduloOrden}.${leccionOrden}`));

// «Tus bonos» (los 3 de la oferta). `base` es la ruta del curso (/curso/alma o /curso/demo); `conVideo` = false en la
// demo: la clase del CRM es contenido pago y no se enlaza.
export function bonosAlumno(area: AreaAlumno, base: string, conVideo = true): BonoAlumno[] {
  if (area.slug !== WORKSHOP.slug) return [];
  const [crm, skills, arquetipo] = WORKSHOP.bonos;
  const { video, guiaUrl } = WORKSHOP.bonoCrm;
  const accionesCrm: AccionBono[] = [];
  if (video && conVideo) accionesCrm.push({ texto: "Ver la clase", href: `${base}/bonos` });
  if (guiaUrl && conVideo) accionesCrm.push({ texto: "Guía de prompts", href: guiaUrl, externo: true });
  const pronto = !video && !guiaUrl ? "Clase y guía de prompts: disponible pronto"
    : !video ? "La clase: disponible pronto"
    : !guiaUrl ? "La guía de prompts: disponible pronto"
    : undefined;
  return [
    { titulo: crm.titulo, texto: crm.texto, acciones: accionesCrm, pronto: conVideo ? pronto : "En la demo no se muestra la clase" },
    { titulo: skills.titulo, texto: skills.texto, acciones: [{ texto: "Ir a la página de skills", href: area.recursosUrl, externo: true }] },
    { titulo: arquetipo.titulo, texto: arquetipo.texto, acciones: [{ texto: arquetipo.enlace?.texto ?? "Hacer el test", href: ARQUETIPOS, externo: true }] },
  ];
}

// Clínica ALMA en vivo (una vez al mes). La fecha y el enlace viven en WORKSHOP.clinica; pasada la clínica
// (90 min después de empezar) vuelve al aviso por correo hasta que Fer ponga la siguiente.
export function clinicaAlumno(area: AreaAlumno, ahora: Date = new Date()): ClinicaAlumno | null {
  if (area.slug !== WORKSHOP.slug) return null;
  const c = WORKSHOP.clinica;
  const inicio = c.fecha ? new Date(c.fecha) : null;
  const vigente = inicio && !Number.isNaN(inicio.getTime()) && inicio.getTime() + 90 * 60_000 >= ahora.getTime();
  const fecha = vigente
    ? `${new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "America/Bogota" }).format(inicio!)} (hora de Colombia)`
    : null;
  return {
    titulo: "Clínica LLAMAH en vivo",
    texto: `Una vez al mes, ${c.duracion} en vivo para resolver tus dudas y revisar lo que estás construyendo.`,
    fecha,
    enlace: vigente && c.enlace ? c.enlace : null,
    aviso: fecha ? (c.enlace ? "" : "El enlace para entrar te llega por correo antes de la clínica.") : "Te avisamos por correo la fecha de la próxima clínica.",
  };
}
