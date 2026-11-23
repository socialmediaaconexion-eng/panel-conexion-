"use client";

import { useActionState } from "react";
import { CamposRastreo } from "@/components/rastreo";

type Estado = { ok?: string; error?: string } | null;

// Lista de espera mientras la venta está cerrada: correo y/o WhatsApp, con la sesión y los UTMs de la visita.
export function ListaEsperaForm({ accion, boton }: { accion: (prev: Estado, f: FormData) => Promise<Estado>; boton: string }) {
  const [st, action, pending] = useActionState(accion, null);
  if (st?.ok) return <div className="alert ok hs-espera-ok" role="status">{st.ok}</div>;
  return (
    <form action={action} className="embudo-form hs-espera" data-rastreo>
      <CamposRastreo />
      <input type="text" name="empresa_web" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <label htmlFor="e-nombre">Tu nombre<input id="e-nombre" name="nombre" autoComplete="given-name" /></label>
      <label htmlFor="e-email">Correo<input id="e-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="tu@correo.com" /></label>
      <label htmlFor="e-wa">WhatsApp<input id="e-wa" name="whatsapp" type="tel" autoComplete="tel" placeholder="+57 300 000 0000" /></label>
      <p className="muted small" style={{ margin: 0 }}>Con uno de los dos es suficiente.</p>
      <label className="hs-acepto"><input type="checkbox" name="acepto" required /> <span>Acepto que me escriban para avisarme cuando abran las inscripciones. Ver <a href="/privacidad" target="_blank" rel="noopener">privacidad</a>.</span></label>
      {st?.error && <div className="alert error" role="alert">{st.error}</div>}
      <button type="submit" className="btn-big" disabled={pending}>{pending ? "Guardando…" : boton}</button>
    </form>
  );
}
