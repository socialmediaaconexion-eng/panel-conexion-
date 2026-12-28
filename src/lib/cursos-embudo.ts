// Registro de embudos de cursos: lo que cambia entre ALMA y HOY SÍ (marca, ruta, eventos, tema, bandera de venta).
// El flujo es el mismo para todos: landing → /comprar (país → moneda) → link de Bold → /gracias → activación
// automática (cron o gracias) o manual (panel) → área del alumno /curso. Agregar un curso = agregar una entrada aquí.
import { WORKSHOP, ventaAlmaAbierta } from "@/lib/workshop";
import { HOYSI } from "@/lib/hoysi";

export type TemaCurso = "alma" | "hoysi";

export type ConfigCurso = {
  slug: string;            // fila de `cursos`
  nombre: string;
  marca: string;
  ruta: string;            // landing (comprar y gracias cuelgan de aquí)
  embudo: string;          // embudo_eventos.embudo
  prefijo: string;         // prefijo de los eventos: `${prefijo}_vista`, `${prefijo}_pago`, …
  tema: TemaCurso;
  logo: string | null;     // null = la marca se dibuja con texto (HOY SÍ)
  refBold: string;         // prefijo de la referencia del link de Bold
  paises: string[];
  notaCop: string;
  garantia: string;
  soporteWhatsapp: string;
  ventaAbierta: boolean;   // false = checkout cerrado (lista de espera)
  wompi?: boolean;         // true = en pesos se cobra con Wompi (si están las llaves); si no, con Bold
  avisoCerrado?: string;   // lo que se dice con la venta cerrada (por defecto: «todavía no están abiertas»)
};

// En el sitio público nunca abre con llaves de prueba (cualquiera entraría con una tarjeta de prueba) ni sin el correo
// configurado (la persona pagaría y no recibiría su acceso).
function ventaWompiLista() {
  const v = (k: string) => process.env[k]?.trim() ?? "";
  if (!v("WOMPI_PUBLIC_KEY") || !v("WOMPI_INTEGRITY_SECRET") || !v("WOMPI_EVENTS_SECRET")) return false;
  if (process.env.NODE_ENV !== "production") return true;
  return v("WOMPI_PUBLIC_KEY").startsWith("pub_prod_") && Boolean(v("RESEND_API_KEY") && v("EMAIL_REMITENTE"));
}

export const CURSOS_EMBUDO: Record<string, ConfigCurso> = {
  [WORKSHOP.slug]: {
    slug: WORKSHOP.slug, nombre: WORKSHOP.nombre, marca: WORKSHOP.marca, ruta: "/workshop", embudo: WORKSHOP.embudo, prefijo: "workshop",
    tema: "alma", logo: "/llamah/logo.svg", refBold: "CXWS", paises: WORKSHOP.paises, notaCop: WORKSHOP.notaCop,
    garantia: WORKSHOP.garantia, soporteWhatsapp: WORKSHOP.soporteWhatsapp,
    // Se calcula en cada lectura: abierta hasta el 31-dic-2026, 23:59 hora Colombia (WORKSHOP.cierreVenta).
    get ventaAbierta() { return ventaAlmaAbierta(); },
    avisoCerrado: WORKSHOP.ventaCerradaTexto,
  },
  // LLAMAH · Machine Content (Fer, 28-dic-2026): USD 29, garantía de 3 días, pago con Wompi en pesos.
  // La venta se abre sola cuando están en Vercel las 3 llaves de Wompi de PRODUCCIÓN y el correo que entrega el acceso.
  "machine-content": {
    slug: "machine-content", nombre: "Machine Content", marca: "LLAMAH · Machine Content", ruta: "/llamah", embudo: "llamah", prefijo: "workshop", // la base solo acepta eventos workshop_* (ALMA ya no los usa); se separan por embudo
    tema: "alma", logo: "/llamah/logo.svg", refBold: "CXLL", paises: WORKSHOP.paises, notaCop: WORKSHOP.notaCop,
    garantia: "Garantía de 3 días: si no es para ti, te devolvemos el 100 %.", soporteWhatsapp: WORKSHOP.soporteWhatsapp, wompi: true,
    get ventaAbierta() { return ventaWompiLista(); },
    avisoCerrado: "Las inscripciones de Machine Content todavía no están abiertas. Vuelve pronto.",
  },
  [HOYSI.slug]: {
    slug: HOYSI.slug, nombre: HOYSI.nombre, marca: HOYSI.marca, ruta: HOYSI.ruta, embudo: HOYSI.embudo, prefijo: "hoysi",
    tema: "hoysi", logo: null, refBold: "CXHS", paises: HOYSI.paises, notaCop: HOYSI.notaCop,
    garantia: HOYSI.garantia, soporteWhatsapp: HOYSI.soporteWhatsapp, ventaAbierta: HOYSI.ventaAbierta,
  },
};

// Curso por defecto (ALMA) para lo que no trae curso: compras viejas, enlaces sin ?curso.
export const configCurso = (slug?: string | null): ConfigCurso => (slug && CURSOS_EMBUDO[slug]) || CURSOS_EMBUDO[WORKSHOP.slug];
export const configPorEmbudo = (embudo?: string | null) => Object.values(CURSOS_EMBUDO).find((c) => c.embudo === embudo) ?? null;
export const esCursoConocido = (slug?: string | null) => Boolean(slug && CURSOS_EMBUDO[slug]);

// Pasos del embudo, en orden. Los del navegador los manda rastrear(); los del servidor, registrarEventoCurso().
export const PASOS_EMBUDO = [
  ["vista", "Visitaron la landing"],
  ["video_play", "Le dieron play al video"],
  ["cta", "Clic en el botón de compra"],
  ["comprar", "Abrieron el formulario de compra"],
  ["checkout", "Se creó su link de Bold"],
  ["pago", "Pagaron"],
  ["gracias", "Vieron la página de gracias"],
  ["acceso", "Entraron al curso"],
] as const;
export type PasoEmbudo = (typeof PASOS_EMBUDO)[number][0];
export const PASOS_NAVEGADOR: PasoEmbudo[] = ["vista", "video_play", "cta", "comprar", "gracias"];
export const evento = (c: ConfigCurso, paso: PasoEmbudo | "espera") => `${c.prefijo}_${paso}`;

// Eventos que acepta /api/eventos desde el navegador, con el embudo al que pertenecen.
export const EVENTOS_NAVEGADOR_CURSOS = new Map<string, string>(
  Object.values(CURSOS_EMBUDO).flatMap((c) => PASOS_NAVEGADOR.map((p) => [evento(c, p), c.embudo] as [string, string])),
);

