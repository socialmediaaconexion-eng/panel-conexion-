import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/seo";

// Solo se bloquea lo que es del equipo o de la API. Las páginas privadas o de pago (gracias, compra, agenda, área del alumno…)
// llevan noindex en su metadata: no se bloquean aquí para que Google pueda leer ese noindex.
const PRIVADO = ["/panel", "/api", "/login", "/sin-acceso"];

// Buscadores y asistentes de IA que queremos que lean y citen el sitio (ChatGPT, Perplexity, Claude, Gemini, Copilot, Apple…).
// Van con su propio grupo porque un bot que encuentra su nombre ignora el grupo «*».
const BOTS_IA = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "PerplexityBot", "Perplexity-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "Google-Extended", "Googlebot", "Bingbot",
  "Applebot", "Applebot-Extended",
  "DuckAssistBot", "Amazonbot", "meta-externalagent", "MistralAI-User", "cohere-ai", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVADO },
      { userAgent: BOTS_IA, allow: "/", disallow: PRIVADO },
    ],
    sitemap: `${SITIO}/sitemap.xml`,
    host: SITIO,
  };
}
