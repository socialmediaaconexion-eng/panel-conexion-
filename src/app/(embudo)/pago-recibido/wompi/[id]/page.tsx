import Link from "next/link";
import type { Metadata } from "next";
import { Refrescar } from "@/components/workshop/refrescar";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Tu pago — Conexión", robots: { index: false } };
export const dynamic = "force-dynamic";

// Wompi devuelve aquí a la persona, haya pagado o no. El estado real lo escribe el webhook en el cobro;
// mientras llega, la página se actualiza sola. No muestra datos del cliente.
export default async function PagoWompi({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let estado = "", url: string | null = null;
  if (/^[0-9a-f-]{36}$/i.test(id)) {
    const { data } = await createAdminClient().from("cobros").select("estado, url").eq("id", id).maybeSingle();
    estado = data?.estado ?? "";
    url = data?.url ?? null;
  }
  const pagado = estado === "pagado", fallido = estado === "rechazado" || estado === "cancelado";
  const esperando = estado === "pendiente" || estado === "procesando";
  return (
    <main className="typ">
      {esperando && <Refrescar />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-3d.png" alt="Conexión" className="embudo-logo" />
      {pagado && <span className="typ-check" aria-hidden="true">✓</span>}
      <h1 className="lp-h2">
        {pagado ? "Gracias, recibimos tu pago" : fallido ? "Tu pago no se completó" : esperando ? "Estamos confirmando tu pago" : "No encontramos este pago"}
      </h1>
      <p className="lp-lead">
        {pagado ? "Wompi te envía el comprobante a tu correo. Nuestro equipo te escribe por WhatsApp para los siguientes pasos."
          : fallido ? "Puedes intentarlo de nuevo con otro medio de pago o escribirnos y lo resolvemos contigo."
          : esperando ? "Con PSE puede tardar unos minutos. Esta página se actualiza sola; si ya pagaste, no vuelvas a pagar."
          : "Si ya pagaste, escríbenos por WhatsApp y lo revisamos contigo."}
      </p>
      {estado === "rechazado" && url ? <a href={url} className="btn">Intentar de nuevo</a> : <Link href="/vsl" className="btn">Volver a Conexión</Link>}
    </main>
  );
}
