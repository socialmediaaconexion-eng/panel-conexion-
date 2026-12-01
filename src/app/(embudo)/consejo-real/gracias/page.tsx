import Link from "next/link";
import type { Metadata } from "next";
import { Refrescar } from "@/components/workshop/refrescar";
import { CONSEJO, WA_DUDA, WA_PAGUE } from "@/lib/consejo-real-config";
import { agendaConsejo, estadoCompraConsejo } from "@/lib/consejo-real";

export const metadata: Metadata = { title: "Tu Consejo Real · Conexión", robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ c?: string; t?: string }> };

// Gracias del Consejo Real. Pago confirmado → agendar las 2 sesiones por WhatsApp (o agenda en línea si CONSEJO_AGENDA_URL existe).
// Pago en proceso → refresca sola. Sin compra reconocida o pago fallido → vuelve a intentar o escribe a Fer.
export default async function GraciasConsejo({ searchParams }: Props) {
  const { c, t } = await searchParams;
  const compra = await estadoCompraConsejo(c, t);
  const agenda = agendaConsejo();

  return (
    <main className="embudo ws-pagina br-gracias">
      <Link href={CONSEJO.ruta} aria-label="Consejo Real">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" className="embudo-logo" width={56} height={56} />
      </Link>

      {compra?.estado === "pagado" ? (
        <>
          <p className="eyebrow">Pago confirmado</p>
          <h1 className="embudo-h1">¡Gracias{compra.nombre ? `, ${compra.nombre}` : ""}! Ahora agendemos tus 2 sesiones</h1>
          <p className="embudo-lead">Escríbeme por WhatsApp y acordamos las fechas: la Sesión 1 y, de 3 a 5 días después, la Sesión 2. El link de la videollamada te llega a tu correo.</p>
          {agenda ? (
            <div className="br-agenda">
              <iframe src={agenda} title="Agenda del Consejo Real" loading="lazy" />
            </div>
          ) : (
            <a className="btn btn-big" href={WA_PAGUE(compra.nombre)} target="_blank" rel="noopener">Agendar mis sesiones por WhatsApp</a>
          )}
          <ol className="br-siguientes">
            <li><b>{agenda ? "Agenda tu Sesión 1" : "Agenda tus 2 sesiones"}</b> {agenda ? "en el calendario de arriba." : "escribiéndome por WhatsApp."}</li>
            <li><b>Llega a la Sesión 1 tal como estás.</b> Yo reviso tu Instagram antes. Si pautas, ten a mano el acceso a tu Administrador de anuncios.</li>
            <li><b>Entre sesiones, haz tu tarea:</b> te envío el cuestionario y me mandas tus fotos y los datos de tu oferta. Para la Sesión 2 ten Claude Pro con Claude Code en tu computador; si no lo tienes, te envío la guía.</li>
          </ol>
          {agenda && <a className="btn br-duda" href={WA_PAGUE(compra.nombre)} target="_blank" rel="noopener">Avisarle a Fer por WhatsApp</a>}
        </>
      ) : compra?.estado === "pendiente" ? (
        <>
          <Refrescar />
          <p className="eyebrow">Confirmando tu pago</p>
          <h1 className="embudo-h1">Estamos confirmando tu pago con Bold</h1>
          <p className="embudo-lead">Suele tardar menos de un minuto. Esta página se actualiza sola; cuando se confirme, aquí mismo agendamos tus 2 sesiones.</p>
          <p className="muted small">¿Ya pagaste y no avanza? <a href={WA_DUDA} target="_blank" rel="noopener">Escríbeme por WhatsApp</a>.</p>
        </>
      ) : (
        <>
          <p className="eyebrow">{compra?.estado === "fallido" ? "El pago no se completó" : "Consejo Real"}</p>
          <h1 className="embudo-h1">{compra?.estado === "fallido" ? "Tu pago no se completó" : "No encontramos tu compra en este navegador"}</h1>
          <p className="embudo-lead">{compra?.estado === "fallido" ? "No se hizo ningún cobro. Puedes intentarlo de nuevo." : "Si ya pagaste, escríbeme por WhatsApp y agendamos tus sesiones."}</p>
          <Link className="btn btn-big" href={`${CONSEJO.ruta}/comprar`}>Intentar de nuevo</Link>
          <p className="muted small"><a href={WA_DUDA} target="_blank" rel="noopener">Escribirle a Fer por WhatsApp</a></p>
        </>
      )}
    </main>
  );
}
