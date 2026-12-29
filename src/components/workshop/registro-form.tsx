"use client";

import { useActionState, useEffect } from "react";
import { CamposRastreo } from "@/components/rastreo";
import { pixel } from "@/components/pixel-meta";
import { REGISTRO as R } from "@/lib/llamah-registro";
import { registrarse } from "@/app/(workshop)/llamah/registro/actions";

// Registro a la clase: solo pide el correo (el nombre es opcional, para saludar).
export function RegistroForm() {
  const [st, action, pending] = useActionState(registrarse, null);
  useEffect(() => { if (st?.nuevo) pixel("CompleteRegistration", { content_name: "Clase LLAMAH" }); }, [st]);
  if (st?.ok) return (
    <div className="ll-listo" role="status">
      <strong>{R.ok.titulo}</strong><p>{R.ok.texto}</p><small>{R.ok.ayuda}</small>
    </div>
  );
  return (
    <form action={action} className="ll-registro" id="registro" data-rastreo>
      <CamposRastreo />
      <input type="text" name="empresa_web" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <label className="sr-only" htmlFor="r-nombre">Tu nombre (opcional)</label>
      <input id="r-nombre" name="nombre" autoComplete="given-name" placeholder="Tu nombre (opcional)" maxLength={120} />
      <label className="sr-only" htmlFor="r-email">Tu correo</label>
      <input id="r-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="Tu correo" required maxLength={160} />
      <label className="ll-acepto"><input type="checkbox" name="acepto" required /><span>{R.acepto} <a href="/privacidad" target="_blank" rel="noopener">Privacidad</a></span></label>
      {st?.error && <p className="ll-error" role="alert">{st.error}</p>}
      <button type="submit" className="btn-big" disabled={pending}>{pending ? "Enviando…" : R.boton}</button>
      <small>{R.micro}</small>
    </form>
  );
}
