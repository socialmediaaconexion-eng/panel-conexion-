import Link from "next/link";
import type { Metadata } from "next";
import { BRUJULA, WA_DUDA } from "@/lib/brujula-config";
import { FormBrujula } from "./form";

export const metadata: Metadata = {
  title: "Reserva tu Brújula de Marca y Ventas — Conexión",
  description: "Consultoría 1 a 1 con Fernanda Conde. USD 147, pago único.",
  robots: { index: false },
};

const INCLUYE = [
  "Sesión 1 a 1 de 90 minutos con Fernanda, grabada",
  "La brújula: semáforo de tus 5 piezas",
  "Tu asistente de IA configurado con tu marca, más tu bio, tu oferta y tu primer contenido",
  "Plan escrito de 90 días, con 3 bios y 10 ideas de contenido",
  "14 días de WhatsApp para dudas",
];

export default function ComprarBrujula() {
  return (
    <main className="embudo ws-pagina ws-pagina-resumen br-compra">
      <Link href={BRUJULA.ruta} aria-label="Volver a la Brújula">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" className="embudo-logo" width={56} height={56} />
      </Link>
      <p className="eyebrow">Último paso</p>
      <h1 className="embudo-h1">Reserva tu <em>Brújula de Marca y Ventas</em></h1>
      <p className="embudo-lead">Déjanos tus datos y paga en Bold. Al confirmarse el pago, eliges la fecha y la hora de tu sesión.</p>
      <div className="ws-compra-grid">
        <FormBrujula />
        <aside className="ws-resumen-oferta" aria-label="Lo que incluye la Brújula">
          <p className="ws-resumen-tag">Incluye</p>
          <ul>{INCLUYE.map((x) => <li key={x}>✓ {x}</li>)}</ul>
          <p>🛡️ Garantía de 24 horas: si al terminar la sesión sientes que no te sirvió, te devuelvo el 100 %.</p>
          <p>📅 {BRUJULA.cuposMes}.</p>
        </aside>
      </div>
      <p className="muted small">¿Prefieres pagar de otra forma o tienes una duda? <a href={WA_DUDA} target="_blank" rel="noopener">Escríbeme por WhatsApp</a>.</p>
    </main>
  );
}
