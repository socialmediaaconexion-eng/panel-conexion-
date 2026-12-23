"use client";

import { useActionState, useState } from "react";
import { pagarImplementacion } from "./actions";

// cop: null si Wompi no está conectado; montos null si hoy no se pudo consultar la TRM.
export type PagoCop = { trm: number | null; unico: number | null; cuota1: number | null } | null;
const pesos = (n: number) => `COP ${n.toLocaleString("es-CO")}`;

export function FormImplementacion({ cop }: { cop: PagoCop }) {
  const [error, action, pending] = useActionState(pagarImplementacion, null);
  const [opcion, setOpcion] = useState<"unico" | "cuota1">("unico");
  const [medio, setMedio] = useState<"usd" | "cop">("usd");
  const enPesos = medio === "cop" && cop;
  const usd = opcion === "unico" ? "USD 1.800" : "USD 900";
  return (
    <form action={action} className="embudo-form im-form">
      <input type="text" name="empresa_web" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <fieldset className="im-opciones">
        <legend className="im-legend">¿Cómo quieres pagar?</legend>
        <label className={`im-opcion${opcion === "unico" ? " on" : ""}`}>
          <input type="radio" name="opcion" value="unico" checked={opcion === "unico"} onChange={() => setOpcion("unico")} />
          <span className="im-op-tit">Pago único</span>
          <strong className="im-op-precio">USD 1.800</strong>
          <span className="im-op-det">Un solo pago hoy.</span>
        </label>
        <label className={`im-opcion${opcion === "cuota1" ? " on" : ""}`}>
          <input type="radio" name="opcion" value="cuota1" checked={opcion === "cuota1"} onChange={() => setOpcion("cuota1")} />
          <span className="im-op-tit">2 cuotas</span>
          <strong className="im-op-precio">2 × USD 900</strong>
          <span className="im-op-det">USD 900 hoy y USD 900 al día 15 de la implementación.</span>
        </label>
      </fieldset>
      {cop && (
        <fieldset className="im-opciones">
          <legend className="im-legend">¿Con qué medio?</legend>
          <label className={`im-opcion${medio === "usd" ? " on" : ""}`}>
            <input type="radio" name="medio" value="usd" checked={medio === "usd"} onChange={() => setMedio("usd")} />
            <span className="im-op-tit">En dólares</span>
            <span className="im-op-det">Tarjeta de crédito o débito, desde cualquier país. Con Bold.</span>
          </label>
          <label className={`im-opcion${medio === "cop" ? " on" : ""}`}>
            <input type="radio" name="medio" value="cop" checked={medio === "cop"} onChange={() => setMedio("cop")} />
            <span className="im-op-tit">En pesos colombianos</span>
            <span className="im-op-det">PSE, Nequi o tarjeta, si pagas desde Colombia. Con Wompi.</span>
          </label>
        </fieldset>
      )}
      <label htmlFor="im-nombre">Nombre completo<input id="im-nombre" name="nombre" required autoComplete="name" /></label>
      <label htmlFor="im-email">Correo<input id="im-email" name="email" type="email" required autoComplete="email" inputMode="email" /></label>
      <label htmlFor="im-wa">WhatsApp<input id="im-wa" name="whatsapp" type="tel" required placeholder="+52 55 0000 0000" autoComplete="tel" /></label>
      <div className="ws-resumen">
        <div><span className="muted small">{opcion === "unico" ? "Total · pago único" : "Hoy pagas · cuota 1 de 2"}</span><strong>{enPesos && cop[opcion] ? pesos(cop[opcion]) : usd}</strong></div>
        <span className="pill">{!enPesos ? "Tarjeta de crédito o débito, desde cualquier país" : cop.trm ? `${usd} a la TRM de hoy: ${cop.trm.toLocaleString("es-CO")}` : "Verás el total en pesos antes de pagar"}</span>
      </div>
      {error && <div className="alert error" role="alert">{error}</div>}
      <button type="submit" className="btn-big" disabled={pending}>{pending ? "Abriendo el pago…" : "Ir a pagar"}</button>
      <p className="muted small" style={{ margin: 0, textAlign: "center" }}>El pago se hace en {enPesos ? "Wompi" : "Bold"}, de forma segura. Te llega el comprobante a tu correo.</p>
    </form>
  );
}
