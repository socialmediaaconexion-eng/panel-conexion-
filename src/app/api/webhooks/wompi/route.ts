import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { activarInscripcion } from "@/lib/workshop-acceso";
import { avisoValido, cobroDeReferencia, ESTADO_WOMPI, llavesWompi, type EventoWompi } from "@/lib/wompi";

// Avisos de Wompi (transaction.updated). Se registra en Wompi → Desarrolladores → URL de eventos:
// https://conexionteam.app/api/webhooks/wompi. Si no respondemos 200, Wompi reintenta a los 30 min, 3 h y 24 h.
export const runtime = "nodejs";

export async function POST(req: Request) {
  const { eventos } = llavesWompi();
  if (!eventos) return NextResponse.json({ error: "No configurado" }, { status: 503 });
  const e = (await req.json().catch(() => null)) as EventoWompi | null;
  if (!e || !avisoValido(e, eventos)) return NextResponse.json({ error: "Firma inválida" }, { status: 401 });

  const tx = e.data?.transaction;
  const id = cobroDeReferencia(tx?.reference);
  const estado = ESTADO_WOMPI[tx?.status ?? ""];
  if (e.event !== "transaction.updated" || !id || !estado) return NextResponse.json({ ok: true, ignorado: true });

  const admin = createAdminClient();
  const { data: cobro, error } = await admin.from("cobros").select("id, monto, moneda").eq("id", id).maybeSingle();
  if (error) return NextResponse.json({ error: "Base no disponible" }, { status: 500 });
  if (!cobro) return NextResponse.json({ ok: true, ignorado: true });

  const ahora = new Date().toISOString();
  // Nunca se marca pagado un monto distinto al del cobro.
  if (tx?.currency !== "COP" || cobro.moneda !== "COP" || tx.amount_in_cents !== Math.round(Number(cobro.monto) * 100)) {
    console.error("[wompi] monto_no_coincide", { cobro: id, tx: tx?.id });
    const r = await admin.from("cobros").update({ error: `Wompi: el monto no coincide (transacción ${tx?.id}). Revisar.`, actualizado_at: ahora }).eq("id", id);
    return NextResponse.json({ ok: !r.error }, { status: r.error ? 500 : 200 });
  }

  let q = admin.from("cobros").update({ estado, error: null, actualizado_at: ahora, ...(estado === "pagado" ? { pagado_at: ahora } : {}) }).eq("id", id);
  // Los avisos pueden llegar repetidos o en desorden: un cobro pagado solo cambia si Wompi lo anula.
  if (estado !== "cancelado") q = q.neq("estado", "pagado");
  const r = await q;
  if (r.error) return NextResponse.json({ error: "No se pudo guardar" }, { status: 500 });
  // Si el cobro es de un curso (ALMA…), la inscripción se activa y el acceso sale ya, sin esperar al cron.
  if (estado === "pagado") {
    const { data: ins } = await admin.from("inscripciones").select("id").eq("cobro_id", id).eq("estado", "pendiente_pago");
    for (const i of ins ?? []) await activarInscripcion(i.id, admin).catch((err) => console.error("[wompi] activar", i.id, err));
  }
  return NextResponse.json({ ok: true });
}
