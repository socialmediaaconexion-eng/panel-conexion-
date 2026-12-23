"use client";

import { useActionState } from "react";
import { guardarSeguimiento } from "./actions";
import { ESTADOS_PROSPECTO } from "@/lib/prospectos";

// Formulario corto de seguimiento dentro de cada tarjeta de prospecto.
export function Seguimiento({ id, estado, notas, proximo }: { id: string; estado: string; notas: string | null; proximo: string | null }) {
  const [res, action, pending] = useActionState(guardarSeguimiento, null);
  return (
    <form action={action} className="pr-seg">
      <input type="hidden" name="id" value={id} />
      <label htmlFor={`pe-${id}`}>Estado
        <select id={`pe-${id}`} name="estado" defaultValue={estado}>
          {Object.entries(ESTADOS_PROSPECTO).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </label>
      <label htmlFor={`pp-${id}`}>Próximo paso
        <input id={`pp-${id}`} name="proximo_paso" defaultValue={proximo ?? ""} placeholder="Ej.: escribir de nuevo el lunes" maxLength={300} />
      </label>
      <label htmlFor={`pn-${id}`} className="pr-seg-notas">Notas
        <textarea id={`pn-${id}`} name="notas" defaultValue={notas ?? ""} rows={2} maxLength={2000} placeholder="Qué respondió, con quién hablaste…" />
      </label>
      <button type="submit" className="small" disabled={pending} aria-busy={pending}>{pending ? "Guardando…" : "Guardar"}</button>
      {res?.error && <div className="alert error" role="alert">{res.error}</div>}
      {res?.ok && <span className="muted small" role="status">{res.ok}</span>}
    </form>
  );
}
