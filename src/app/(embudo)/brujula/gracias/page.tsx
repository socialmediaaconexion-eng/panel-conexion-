import Link from "next/link";
import type { Metadata } from "next";
import { Refrescar } from "@/components/workshop/refrescar";
import { BRUJULA, WA_DUDA, WA_PAGUE } from "@/lib/brujula-config";
import { agendaBrujula, estadoCompraBrujula } from "@/lib/brujula";

export const metadata: Metadata = { title: "Tu Brújula — Conexión", robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ c?: string; t?: string }> };

// Gracias de la Brújula. Pago confirmado → agenda (link de Fer en BRUJULA_AGENDA_URL) + aviso por WhatsApp.
// Pago en proceso → refresca sola. Sin compra reconocida o pago fallido → vuelve a intentar o escribe a Fer.
export default async function GraciasBrujula({ searchParams }: Props) {
  const { c, t } = await searchParams;
  const compra = await estadoCompraBrujula(c, t);
  const agenda = agendaBrujula();

  return (
    <main className="embudo ws-pagina br-gracias">
      <Link href={BRUJULA.ruta} aria-label="Brújula de Marca y Ventas">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" className="embudo-logo" width={56} height={56} />
      </Link>

      {compra?.estado === "pagado" ? (
        <>
          <p className="eyebrow">Pago confirmado</p>
          <h1 className="embudo-h1">¡Lista{compra.nombre ? `, ${compra.nombre}` : ""}! Ahora elige la fecha de tu sesión</h1>
          <p className="embudo-lead">Escoge el día y la hora que mejor te queden. Te llega la invitación con el link de la videollamada a tu correo.</p>
          {agenda ? (
            <div className="br-agenda">
              <iframe src={agenda} title="Agenda de la Brújula de Marca y Ventas" loading="lazy" />
            </div>
          ) : (
            <a className="btn btn-big" href={WA_PAGUE(compra.nombre)} target="_blank" rel="noopener">Elegir mi fecha por WhatsApp</a>
          )}
          <ol className="br-siguientes">
            <li><b>Agenda tu sesión</b> {agenda ? "en el calendario de arriba." : "escribiéndome por WhatsApp."}</li>
            <li><b>Avísame por WhatsApp</b> que ya pagaste y te envío el cuestionario corto.</li>
            <li><b>Ten a mano tu cuenta de Claude</b>: antes de la sesión te digo cómo abrirla.</li>
          </ol>
          {agenda && <a className="btn br-duda" href={WA_PAGUE(compra.nombre)} target="_blank" rel="noopener">Avisarle a Fer por WhatsApp</a>}
        </>
      ) : compra?.estado === "pendiente" ? (
        <>
          <Refrescar />
          <p className="eyebrow">Confirmando tu pago</p>
          <h1 className="embudo-h1">Estamos confirmando tu pago con Bold</h1>
          <p className="embudo-lead">Suele tardar menos de un minuto. Esta página se actualiza sola; cuando se confirme, aquí mismo eliges la fecha de tu sesión.</p>
          <p className="muted small">¿Ya pagaste y no avanza? <a href={WA_DUDA} target="_blank" rel="noopener">Escríbeme por WhatsApp</a>.</p>
        </>
      ) : (
        <>
          <p className="eyebrow">{compra?.estado === "fallido" ? "El pago no se completó" : "Brújula de Marca y Ventas"}</p>
          <h1 className="embudo-h1">{compra?.estado === "fallido" ? "Tu pago no se completó" : "No encontramos tu compra en este navegador"}</h1>
          <p className="embudo-lead">{compra?.estado === "fallido" ? "No se hizo ningún cobro. Puedes intentarlo de nuevo." : "Si ya pagaste, escríbeme por WhatsApp y agendamos tu sesión."}</p>
          <Link className="btn btn-big" href={`${BRUJULA.ruta}/comprar`}>Intentar de nuevo</Link>
          <p className="muted small"><a href={WA_DUDA} target="_blank" rel="noopener">Escribirle a Fer por WhatsApp</a></p>
        </>
      )}
    </main>
  );
}
