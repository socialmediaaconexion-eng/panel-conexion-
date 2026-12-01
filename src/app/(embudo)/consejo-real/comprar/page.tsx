import Link from "next/link";
import type { Metadata } from "next";
import { CONSEJO, WA_DUDA } from "@/lib/consejo-real-config";
import { FormConsejo } from "./form";

export const metadata: Metadata = {
  title: "Reserva tu Consejo Real · Conexión",
  description: "Estrategia de Marca y Ventas 1 a 1 con Fernanda Conde: 2 sesiones. USD 147, pago único.",
  robots: { index: false },
};

const INCLUYE = [
  `Sesión 1 · ${CONSEJO.sesion1}: 60 min, grabada, con el semáforo de tus 6 piezas y la revisión de tu pauta`,
  "Plan escrito de 90 días, con tu estrategia de pauta, 3 bios y 10 ideas, antes de la Sesión 2",
  `Sesión 2 · ${CONSEJO.sesion2}: 60 min, grabada, con tu segmentación ajustada y Claude Code configurado con tu marca`,
  "Tu bio, tu oferta en una frase, tu primer contenido y el texto de tu primer anuncio",
  "14 días de WhatsApp después de la Sesión 2",
];

export default function ComprarConsejo() {
  return (
    <main className="embudo ws-pagina ws-pagina-resumen br-compra">
      <Link href={CONSEJO.ruta} aria-label="Volver al Consejo Real">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" className="embudo-logo" width={56} height={56} />
      </Link>
      <p className="eyebrow">Último paso</p>
      <h1 className="embudo-h1">Reserva tu <em>Consejo Real</em></h1>
      <p className="embudo-lead">Déjanos tus datos y paga con Bold. Al confirmarse el pago, me escribes por WhatsApp y acordamos las fechas de tus 2 sesiones.</p>
      <div className="ws-compra-grid">
        <FormConsejo />
        <aside className="ws-resumen-oferta" aria-label="Lo que incluye el Consejo Real">
          <p className="ws-resumen-tag">Incluye</p>
          <ul>{INCLUYE.map((x) => <li key={x}>✓ {x}</li>)}</ul>
          <p>📋 Todo lo que recibes queda por escrito y grabado.</p>
          <p>💻 Requisito: computador y Claude Pro (USD 20 al mes) con Claude Code. Si no lo tienes instalado, te envío la guía.</p>
        </aside>
      </div>
      <p className="muted small">¿Prefieres pagar de otra forma o tienes una duda? <a href={WA_DUDA} target="_blank" rel="noopener">Escríbeme por WhatsApp</a>.</p>
    </main>
  );
}
