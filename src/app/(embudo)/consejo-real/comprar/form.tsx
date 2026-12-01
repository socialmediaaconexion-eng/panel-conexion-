"use client";

import { useActionState } from "react";
import { CamposRastreo } from "@/components/rastreo";
import { comprarConsejo } from "../actions";

export function FormConsejo() {
  const [error, action, pending] = useActionState(comprarConsejo, null);
  return (
    <form action={action} className="embudo-form ws-compra" data-rastreo>
      <CamposRastreo />
      <input type="text" name="empresa_web" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <label htmlFor="b-nombre">Nombre completo<input id="b-nombre" name="nombre" required autoComplete="name" /></label>
      <label htmlFor="b-email">Correo<input id="b-email" name="email" type="email" required autoComplete="email" inputMode="email" /></label>
      <label htmlFor="b-wa">WhatsApp<input id="b-wa" name="whatsapp" type="tel" required placeholder="+57 300 000 0000" autoComplete="tel" /></label>
      <div className="ws-resumen">
        <div><span className="muted small">Total · pago único</span><strong>USD 147</strong></div>
        <span className="pill">Con tarjeta, en dólares, desde cualquier país</span>
      </div>
      {error && <div className="alert error" role="alert">{error}</div>}
      <button type="submit" className="btn-big" disabled={pending}>{pending ? "Abriendo el pago…" : "Ir a pagar"}</button>
      <p className="muted small" style={{ margin: 0, textAlign: "center" }}>El pago se hace en Bold, de forma segura. Al confirmarse, acordamos por WhatsApp las fechas de tus 2 sesiones.</p>
    </form>
  );
}
