import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { urlWompi, wompiConfigurado } from "@/lib/wompi";
import { siteUrl } from "@/lib/workshop";

export const dynamic = "force-dynamic";

// Link de pago en pesos de un cobro (el que se envía al cliente): abre el checkout de Wompi.
// Cada visita firma una referencia nueva, porque Wompi no deja repetirla: si el banco rechaza, el mismo link sirve otra vez.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ir = (u: string) => NextResponse.redirect(u, { status: 303, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
  const estadoDelPago = `${siteUrl()}/pago-recibido/wompi/${encodeURIComponent(id)}`;
  if (!wompiConfigurado() || !/^[0-9a-f-]{36}$/i.test(id)) return ir(estadoDelPago);
  const { data: c } = await createAdminClient().from("cobros").select("id, monto, moneda, estado, bold_link, cliente_email, cliente_nombre").eq("id", id).maybeSingle();
  // Pagado, en proceso o anulado: no se abre otro pago.
  if (!c || c.moneda !== "COP" || c.bold_link || !["pendiente", "rechazado"].includes(c.estado)) return ir(estadoDelPago);
  return ir(urlWompi({ cobroId: c.id, montoCop: Number(c.monto), sitio: siteUrl(), email: c.cliente_email, nombre: c.cliente_nombre }));
}
