import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { crearLinkBold, boldConfigurado, estadoLinkBold } from "@/lib/bold";
import { firmarLead, verificarLead } from "@/lib/agenda";
import { siteUrl } from "@/lib/workshop";
import { CONSEJO } from "@/lib/consejo-real-config";

// Compra del Consejo Real: cobro en la tabla `cobros` + link de Bold (USD 147) → checkout de Bold → /consejo-real/gracias,
// donde, con el pago confirmado, se agendan las 2 sesiones. El cobro aparece en el panel (Cobros) como cualquier otro.
export const COOKIE_CONSEJO = "consejo_real_cobro";

// Link de agenda de Fer (Google Calendar «Agenda de citas», Calendly…). Si no está, se agenda por WhatsApp.
export function agendaConsejo(): string | null {
  const u = (process.env.CONSEJO_AGENDA_URL ?? "").trim();
  return /^https:\/\//.test(u) ? u : null;
}

export async function procesarCompraConsejo(formData: FormData): Promise<string | null> {
  const t = (k: string, n = 200) => String(formData.get(k) ?? "").trim().slice(0, n);
  if (t("empresa_web")) return null; // trampa para bots
  const nombre = t("nombre", 120);
  const email = t("email", 160).toLowerCase();
  const whatsapp = t("whatsapp", 40);
  if (!nombre || !email || !whatsapp) return "Completa tu nombre, tu correo y tu WhatsApp.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Ese correo no parece válido. Revísalo.";
  if (whatsapp.replace(/\D/g, "").length < 10) return "Escribe tu WhatsApp con el indicativo del país (por ejemplo, +57 300 000 0000).";
  if (!boldConfigurado()) return "El pago en línea no está disponible en este momento. Escríbeme por WhatsApp y te envío el link de pago.";

  const admin = createAdminClient();
  const { data: cobro, error } = await admin.from("cobros")
    .insert({ cliente_nombre: nombre, cliente_email: email, cliente_telefono: whatsapp, concepto: CONSEJO.nombre, moneda: "USD", monto: CONSEJO.precioUsd, estado: "borrador" })
    .select("id").single();
  if (error || !cobro) return "No pudimos preparar tu pago. Intenta de nuevo en un momento.";

  const r = await crearLinkBold({
    monto: CONSEJO.precioUsd, moneda: "USD", descripcion: `${CONSEJO.nombre} · Estrategia de Marca y Ventas 1 a 1`,
    referencia: `${CONSEJO.refBold}-${cobro.id.slice(0, 8)}`, email, venceDias: 2,
    callbackUrl: `${siteUrl()}${CONSEJO.ruta}/gracias?c=${cobro.id}&t=${firmarLead(cobro.id)}`,
  });
  if (!r.ok) {
    await admin.from("cobros").update({ error: r.error }).eq("id", cobro.id);
    return "No pudimos abrir el pago con Bold. Intenta de nuevo en unos minutos o escríbeme por WhatsApp.";
  }
  await admin.from("cobros").update({ bold_link: r.link, url: r.url, estado: "pendiente", error: null }).eq("id", cobro.id);
  (await cookies()).set(COOKIE_CONSEJO, cobro.id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 30 * 86400 });
  redirect(r.url);
}

export type EstadoConsejo = { estado: "pagado" | "pendiente" | "fallido"; nombre: string } | null;

// Estado del pago para la página de gracias: por el link firmado de Bold (?c=&t=) o por la cookie de este navegador.
// Si el cobro sigue pendiente, consulta a Bold y deja el cobro al día.
export async function estadoCompraConsejo(c?: string, t?: string): Promise<EstadoConsejo> {
  let id: string | undefined;
  if (c && t && /^[0-9a-f-]{36}$/i.test(c) && verificarLead(c, t)) id = c;
  else id = (await cookies()).get(COOKIE_CONSEJO)?.value;
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;

  const admin = createAdminClient();
  const { data: cobro } = await admin.from("cobros").select("id, estado, bold_link, cliente_nombre, concepto").eq("id", id).maybeSingle();
  if (!cobro || cobro.concepto !== CONSEJO.nombre) return null;
  const nombre = String(cobro.cliente_nombre ?? "").split(" ")[0] || "";
  let estado = String(cobro.estado);
  if (estado !== "pagado" && cobro.bold_link) {
    const st = await estadoLinkBold(cobro.bold_link);
    if (st && st !== estado) {
      estado = st;
      await admin.from("cobros").update({ estado: st, actualizado_at: new Date().toISOString(), ...(st === "pagado" ? { pagado_at: new Date().toISOString() } : {}) }).eq("id", cobro.id);
    }
  }
  if (estado === "pagado") return { estado: "pagado", nombre };
  if (["rechazado", "cancelado", "expirado"].includes(estado)) return { estado: "fallido", nombre };
  return { estado: "pendiente", nombre };
}
