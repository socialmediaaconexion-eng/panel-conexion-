import Link from "next/link";
import type { Metadata } from "next";
import { FormImplementacion } from "./form";

// Pago de la Implementación del Sistema de Captación Conexión (USD 1.800): pago único o 2 cuotas de USD 900, con tarjeta en Bold.
// Página para enviar a clientes que ya decidieron (no enlazada desde la landing). La cuota 2 se cobra desde Panel → Cobros.
export const metadata: Metadata = {
  title: "Pago de tu implementación — Conexión",
  description: "Implementación del Sistema de Captación Conexión: USD 1.800 en un pago o en 2 cuotas.",
  robots: { index: false },
};

const INCLUYE = [
  "Estrategia de marca, mensaje y oferta",
  "Guion y grabación de tu video",
  "Página con preguntas, agenda o pago y página de gracias",
  "Campañas en Meta con públicos y anuncios",
  "Medición: de cada anuncio a cada venta",
  "Tu panel en el celular y automatizaciones",
  "Entrega funcionando en 30 días",
];

export default function PagoImplementacion() {
  return (
    <main className="embudo ws-pagina ws-pagina-resumen br-compra">
      <Link href="/vsl" aria-label="Conexión">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" className="embudo-logo" width={56} height={56} />
      </Link>
      <p className="eyebrow">Implementación del Sistema de Captación</p>
      <h1 className="embudo-h1">Empecemos tu <em>sistema de captación</em></h1>
      <p className="embudo-lead">Elige pago único o 2 cuotas, deja tus datos y paga con tarjeta de crédito o débito en Bold.</p>
      <div className="ws-compra-grid">
        <FormImplementacion />
        <aside className="ws-resumen-oferta" aria-label="Lo que incluye la implementación">
          <p className="ws-resumen-tag">Incluye</p>
          <ul>{INCLUYE.map((x) => <li key={x}>✓ {x}</li>)}</ul>
          <p>🛡️ Garantía de entrega: si el día 30 no está entregado lo acordado, seguimos sin costo hasta entregarlo.</p>
          <p>📣 La pauta se paga aparte, directo a Meta.</p>
        </aside>
      </div>
      <p className="muted small">¿Prefieres otra forma de pago? Escríbenos y lo resolvemos.</p>
    </main>
  );
}
