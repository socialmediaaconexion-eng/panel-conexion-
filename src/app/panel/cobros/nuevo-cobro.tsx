"use client";

import { useActionState, useState } from "react";
import { CONSEJO } from "@/lib/consejo-real-config";
import { crearCobro } from "./actions";

// Planes de Conexión (precios dados por Fernanda, 19-nov-2026) + Consejo Real (1-dic-2026).
// El concepto «Consejo Real» debe quedar igual para que el cobro se etiquete como tal en el historial.
const PLANES = [
  { boton: "Implementación · USD 1.800", concepto: "Implementación sistema Conexión (pago único)", monto: "1800", moneda: "USD" },
  { boton: "Implementación · cuota 2 de 2 · USD 900", concepto: "Implementación sistema Conexión · cuota 2 de 2", monto: "900", moneda: "USD" },
  { boton: "Suscripción · USD 1.500", concepto: "Suscripción mensual: contenido, campañas y panel", monto: "1500", moneda: "USD" },
  { boton: `Consejo Real · USD ${CONSEJO.precioUsd}`, concepto: CONSEJO.nombre, monto: String(CONSEJO.precioUsd), moneda: "USD" },
  { boton: "Otro monto", concepto: "", monto: "", moneda: "USD" },
];
const I_CONSEJO = 3;

export function NuevoCobro({ consejo = false, wompi = false }: { consejo?: boolean; wompi?: boolean }) {
  const [estado, action, pending] = useActionState(crearCobro, null);
  const [plan, setPlan] = useState(consejo ? I_CONSEJO : 0);
  const p = PLANES[plan];
  return (
    <form action={action} className="card cobro-form" key={plan}>
      <div className="row" style={{ gap: 8 }} role="group" aria-label="Plan">
        {PLANES.map((x, i) => (
          <button key={x.boton} type="button" className={`pill-btn${plan === i ? " on" : ""}`} aria-pressed={plan === i} onClick={() => setPlan(i)}>{x.boton}</button>
        ))}
      </div>
      <div className="cotizar-grid">
        <label htmlFor="cb-nombre">Cliente<input id="cb-nombre" name="cliente_nombre" required /></label>
        <label htmlFor="cb-email">Correo (opcional: Bold le envía el link)<input id="cb-email" name="cliente_email" type="email" /></label>
        <label htmlFor="cb-tel">WhatsApp<input id="cb-tel" name="cliente_telefono" type="tel" placeholder="+57 300 000 0000" /></label>
        <label htmlFor="cb-concepto">Concepto<input id="cb-concepto" name="concepto" required defaultValue={p.concepto} maxLength={100} /></label>
        <label htmlFor="cb-monto">Monto<input id="cb-monto" name="monto" required inputMode="decimal" defaultValue={p.monto} /></label>
        <label htmlFor="cb-moneda">Moneda
          <select id="cb-moneda" name="moneda" defaultValue={p.moneda}><option>USD</option><option>COP</option></select>
        </label>
        {wompi && (
          <label htmlFor="cb-pasarela">Se paga con
            <select id="cb-pasarela" name="pasarela" defaultValue="bold"><option value="bold">Bold (USD o COP, tarjeta)</option><option value="wompi">Wompi (solo COP: PSE, Nequi, tarjeta)</option></select>
          </label>
        )}
      </div>
      {estado?.error && <div className="alert error" role="alert">{estado.error}</div>}
      {estado?.ok && <div className="alert ok" role="status">{estado.ok}</div>}
      <button type="submit" disabled={pending} aria-busy={pending}>{pending ? "Creando link…" : wompi ? "Crear link de pago" : "Crear link de pago Bold"}</button>
    </form>
  );
}
