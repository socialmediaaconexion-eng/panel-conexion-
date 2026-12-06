import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/seo";

// Solo páginas públicas e indexables, con su URL final (sin redirecciones): «/» redirige a /vsl y «/alma» a /workshop,
// por eso no van. Lo privado o de pago (aplicar, agenda, gracias, compra, links, planes, implementación, curso) lleva noindex.
const PAGINAS: { ruta: string; prioridad: number; frecuencia: "weekly" | "monthly" | "yearly" }[] = [
  { ruta: "/workshop", prioridad: 1, frecuencia: "weekly" },
  { ruta: "/vsl", prioridad: 0.9, frecuencia: "monthly" },
  { ruta: "/consejo-real", prioridad: 0.9, frecuencia: "monthly" },
  { ruta: "/cotizar", prioridad: 0.5, frecuencia: "monthly" },
  { ruta: "/privacidad", prioridad: 0.2, frecuencia: "yearly" },
  { ruta: "/terminos", prioridad: 0.2, frecuencia: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map((p) => ({ url: SITIO + p.ruta, changeFrequency: p.frecuencia, priority: p.prioridad }));
}
