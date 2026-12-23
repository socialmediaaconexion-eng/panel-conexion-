import { requireGestor } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { dinero, fecha } from "@/lib/format";
import { ActionForm } from "@/components/action-form";
import { crearComision, registrarPagoComision } from "./actions";

export const dynamic = "force-dynamic";

type Pago = { id: string; monto: number; fecha: string; nota: string | null };
type Comision = {
  id: string; cliente: string; concepto: string; moneda: string; monto_total: number; notas: string | null; created_at: string;
  sellers: { nombre: string } | { nombre: string }[] | null; comision_pagos: Pago[];
};

// Comisiones del equipo: cuánto se le debe a cada closer, cuánto se le ha pagado y el saldo. Solo gestores.
export default async function ComisionesPage() {
  await requireGestor();
  const admin = createAdminClient();
  const [{ data, error }, { data: equipo }] = await Promise.all([
    admin.from("comisiones").select("*, sellers(nombre), comision_pagos(id, monto, fecha, nota)").order("created_at", { ascending: false }),
    admin.from("sellers").select("id, nombre").eq("activo", true).order("nombre"),
  ]);
  const comisiones = (data ?? []) as Comision[];

  const saldos = new Map<string, number>();
  for (const c of comisiones) {
    const pagado = c.comision_pagos.reduce((s, p) => s + Number(p.monto), 0);
    saldos.set(c.moneda, (saldos.get(c.moneda) ?? 0) + Number(c.monto_total) - pagado);
  }

  return (
    <>
      <h1>Comisiones</h1>
      <p className="muted" style={{ marginTop: 0 }}>Lo que se le debe a cada closer por cliente, lo que ya se le pagó y el saldo. Solo lo ven Fer y los gestores.</p>
      {error && <div className="alert error" role="alert">Falta crear las tablas de comisiones en Supabase (migración 0015).</div>}

      <div className="grid" style={{ marginTop: 12 }}>
        {[...saldos.entries()].map(([m, s]) => (
          <div key={m} className="card stat"><div className="n">{dinero(s, m)}</div><div className="l">Saldo por pagar en {m}</div></div>
        ))}
        {!error && comisiones.length === 0 && <div className="card muted">Todavía no hay comisiones registradas.</div>}
      </div>

      {comisiones.map((c) => {
        const pagado = c.comision_pagos.reduce((s, p) => s + Number(p.monto), 0);
        const saldo = Number(c.monto_total) - pagado;
        const quien = (Array.isArray(c.sellers) ? c.sellers[0]?.nombre : c.sellers?.nombre) ?? "—";
        return (
          <section key={c.id} className="card" style={{ marginTop: 14 }} aria-labelledby={`cm-${c.id}`}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <div>
                <h2 id={`cm-${c.id}`} style={{ margin: 0 }}>{quien} · {c.cliente}</h2>
                <p className="muted small" style={{ margin: "2px 0 0" }}>{c.concepto}</p>
              </div>
              <span className={`pill ${saldo <= 0 ? "good" : "warn"}`}>{saldo <= 0 ? "Pagada" : `Saldo ${dinero(saldo, c.moneda)}`}</span>
            </div>
            <div className="grid" style={{ marginTop: 10 }}>
              <div className="card stat"><div className="n">{dinero(Number(c.monto_total), c.moneda)}</div><div className="l">Comisión total</div></div>
              <div className="card stat"><div className="n">{dinero(pagado, c.moneda)}</div><div className="l">Pagado</div></div>
              <div className="card stat"><div className="n">{dinero(saldo, c.moneda)}</div><div className="l">Saldo</div></div>
            </div>
            {c.notas && <p className="small" style={{ marginTop: 10 }}>{c.notas}</p>}
            {c.comision_pagos.length > 0 && (
              <ul className="small" style={{ marginTop: 8 }}>
                {[...c.comision_pagos].sort((a, b) => a.fecha.localeCompare(b.fecha)).map((p) => (
                  <li key={p.id}>{fecha(p.fecha + "T12:00:00")}: {dinero(Number(p.monto), c.moneda)}{p.nota ? ` · ${p.nota}` : ""}</li>
                ))}
              </ul>
            )}
            {saldo > 0 && (
              <details style={{ marginTop: 8 }}>
                <summary>Registrar un pago</summary>
                <ActionForm action={registrarPagoComision} submit="Registrar pago">
                  <input type="hidden" name="comision_id" value={c.id} />
                  <div className="row">
                    <label htmlFor={`cp-m-${c.id}`}>Monto ({c.moneda})<input id={`cp-m-${c.id}`} name="monto" inputMode="decimal" defaultValue={saldo} required /></label>
                    <label htmlFor={`cp-f-${c.id}`}>Fecha<input id={`cp-f-${c.id}`} name="fecha" type="date" /></label>
                  </div>
                  <label htmlFor={`cp-n-${c.id}`}>Nota<input id={`cp-n-${c.id}`} name="nota" maxLength={300} placeholder="Ej.: transferencia" /></label>
                </ActionForm>
              </details>
            )}
          </section>
        );
      })}

      <h2 style={{ marginTop: 28 }}>Nueva comisión</h2>
      <ActionForm action={crearComision} submit="Guardar comisión">
        <div className="row">
          <label htmlFor="cn-quien">Para
            <select id="cn-quien" name="seller_id" required>{(equipo ?? []).map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}</select>
          </label>
          <label htmlFor="cn-cliente">Cliente<input id="cn-cliente" name="cliente" required maxLength={120} /></label>
        </div>
        <label htmlFor="cn-concepto">Concepto<input id="cn-concepto" name="concepto" required maxLength={200} placeholder="Ej.: comisión por cerrar la implementación" /></label>
        <div className="row">
          <label htmlFor="cn-moneda">Moneda<select id="cn-moneda" name="moneda" defaultValue="MXN"><option>MXN</option><option>COP</option><option>USD</option></select></label>
          <label htmlFor="cn-total">Comisión total<input id="cn-total" name="monto_total" inputMode="decimal" required /></label>
          <label htmlFor="cn-pagado">Ya pagado<input id="cn-pagado" name="pagado" inputMode="decimal" placeholder="0" /></label>
        </div>
        <label htmlFor="cn-notas">Notas<input id="cn-notas" name="notas" maxLength={1000} /></label>
      </ActionForm>
    </>
  );
}
