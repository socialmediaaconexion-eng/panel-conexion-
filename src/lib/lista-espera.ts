import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { configCurso } from "@/lib/cursos-embudo";
import { registrarEventoCurso } from "@/lib/workshop-acceso";

export type EstadoEspera = { ok?: string; error?: string } | null;

// Lista de espera de un curso con la venta cerrada (ventaAbierta = false): guarda correo y/o WhatsApp con la sesión
// y los UTMs (tabla lista_espera, migración 0010). El panel la muestra en Workshops → Lista de espera.
export async function procesarEspera(slug: string, formData: FormData, ok: string): Promise<EstadoEspera> {
  const cfg = configCurso(slug);
  const t = (k: string, n = 200) => String(formData.get(k) ?? "").trim().slice(0, n);
  if (t("empresa_web")) return { ok }; // trampa para bots
  const nombre = t("nombre", 120) || null;
  const email = t("email", 160).toLowerCase() || null;
  const whatsapp = t("whatsapp", 40) || null;
  if (!email && !whatsapp) return { error: "Déjanos tu correo o tu WhatsApp para avisarte." };
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Ese correo no parece válido. Revísalo." };
  if (whatsapp && whatsapp.replace(/\D/g, "").length < 10) return { error: "Escribe tu WhatsApp con el indicativo del país (por ejemplo, +57 300 000 0000)." };
  if (formData.get("acepto") !== "on") return { error: "Necesitamos tu autorización para escribirte con el aviso." };

  const rastreo = {
    sesion: t("sesion", 64) || null,
    utm_source: t("utm_source") || null, utm_medium: t("utm_medium") || null,
    utm_campaign: t("utm_campaign") || null, utm_content: t("utm_content") || null,
  };
  const admin = createAdminClient();
  // Sin duplicados: si ya está en la lista (mismo correo o mismo WhatsApp), solo se confirma.
  const existe = async (col: "email" | "whatsapp", v: string) =>
    Boolean((await admin.from("lista_espera").select("id").eq("curso_slug", cfg.slug).eq(col, v).limit(1)).data?.length);
  if ((email && (await existe("email", email))) || (whatsapp && (await existe("whatsapp", whatsapp)))) return { ok };

  const { error } = await admin.from("lista_espera").insert({ curso_slug: cfg.slug, nombre, email, whatsapp, ...rastreo });
  if (error) return { error: "No pudimos guardar tus datos. Intenta de nuevo en un momento." };
  await registrarEventoCurso("espera", rastreo, admin, cfg.slug);
  return { ok };
}
