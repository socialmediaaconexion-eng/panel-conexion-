import "server-only";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { crearLinkBold, boldConfigurado } from "@/lib/bold";
import { siteUrl } from "@/lib/workshop";
import { rutaPagoWompi, wompiConfigurado } from "@/lib/wompi";
import { copDeUsd, trmHoy } from "@/lib/trm";

// Pago de la Implementación del Sistema de Captación (USD 1.800): pago único o 2 cuotas de USD 900.
// Crea el cobro (visible en Panel → Cobros) con los datos del cliente y abre el checkout de Bold (USD, tarjeta)
// o el de Wompi (pesos a la TRM de hoy: tarjeta, PSE, Nequi), según lo que elija.
// La cuota 2 la envía Fer desde el panel (botón «Implementación · cuota 2 de 2») al día 15 de la implementación.
export const OPCIONES_IMPL = {
  unico: { concepto: "Implementación sistema Conexión (pago único)", monto: 1800 },
  cuota1: { concepto: "Implementación sistema Conexión · cuota 1 de 2", monto: 900 },
} as const;
export type OpcionImpl = keyof typeof OPCIONES_IMPL;

export async function procesarPagoImplementacion(formData: FormData): Promise<string | null> {
  const t = (k: string, n = 200) => String(formData.get(k) ?? "").trim().slice(0, n);
  if (t("empresa_web")) return null; // trampa para bots
  const nombre = t("nombre", 120);
  const email = t("email", 160).toLowerCase();
  const whatsapp = t("whatsapp", 40);
  const opcion = t("opcion", 20) as OpcionImpl;
  const o = OPCIONES_IMPL[opcion];
  if (!o) return "Elige cómo quieres pagar: pago único o 2 cuotas.";
  if (!nombre || !email || !whatsapp) return "Completa tu nombre, tu correo y tu WhatsApp.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Ese correo no parece válido. Revísalo.";
  if (whatsapp.replace(/\D/g, "").length < 10) return "Escribe tu WhatsApp con el indicativo del país (por ejemplo, +52 55 0000 0000).";

  if (t("medio", 10) === "cop") {
    if (!wompiConfigurado()) return "El pago en pesos no está disponible en este momento. Elige pagar en dólares o escríbenos.";
    const trm = await trmHoy();
    if (!trm) return "No pudimos consultar la tasa del dólar de hoy. Intenta de nuevo en un momento o paga en dólares.";
    const { data: c } = await createAdminClient().from("cobros")
      .insert({ cliente_nombre: nombre, cliente_email: email, cliente_telefono: whatsapp, concepto: `${o.concepto} · USD ${o.monto} a TRM ${trm}`, moneda: "COP", monto: copDeUsd(o.monto, trm), estado: "borrador" })
      .select("id").single();
    if (!c) return "No pudimos preparar tu pago. Intenta de nuevo en un momento.";
    const ruta = rutaPagoWompi(c.id);
    const { error: e } = await createAdminClient().from("cobros").update({ url: `${siteUrl()}${ruta}`, estado: "pendiente" }).eq("id", c.id);
    if (e) return "No pudimos preparar tu pago. Intenta de nuevo en un momento.";
    redirect(ruta);
  }
  if (!boldConfigurado()) return "El pago en línea no está disponible en este momento. Escríbenos y te enviamos el link de pago.";

  const admin = createAdminClient();
  const { data: cobro, error } = await admin.from("cobros")
    .insert({ cliente_nombre: nombre, cliente_email: email, cliente_telefono: whatsapp, concepto: o.concepto, moneda: "USD", monto: o.monto, estado: "borrador" })
    .select("id").single();
  if (error || !cobro) return "No pudimos preparar tu pago. Intenta de nuevo en un momento.";

  const r = await crearLinkBold({
    monto: o.monto, moneda: "USD", descripcion: o.concepto,
    referencia: `CXI-${cobro.id.slice(0, 8)}`, email, venceDias: 3,
    callbackUrl: `${siteUrl()}/pago-recibido`,
  });
  if (!r.ok) {
    await admin.from("cobros").update({ error: r.error }).eq("id", cobro.id);
    return "No pudimos abrir el pago con Bold. Intenta de nuevo en unos minutos o escríbenos.";
  }
  await admin.from("cobros").update({ bold_link: r.link, url: r.url, estado: "pendiente", error: null }).eq("id", cobro.id);
  redirect(r.url);
}
