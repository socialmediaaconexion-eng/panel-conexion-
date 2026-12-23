import { requireGestor } from "@/lib/auth";
import { ACTUALIZADO, DEL_EQUIPO, ESTADOS_TAREA } from "@/lib/clientes";
import { AGENTES } from "@/lib/equipo-virtual";

export const dynamic = "force-dynamic";

// Equipo virtual: qué hace cada agente y qué tareas de clientes tiene abiertas.
export default async function EquipoVirtual() {
  await requireGestor();
  const agentes = AGENTES.map((a) => ({ ...a, tareas: DEL_EQUIPO.filter((t) => t.quien === a.clave) }))
    .sort((a, b) => b.tareas.length - a.tareas.length);

  return (
    <>
      <h1>Equipo virtual</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        {AGENTES.length} agentes de IA, coordinados por Nico y dirigidos por Fer. Nada se publica ni se paga sin su aprobación. Actualizado el {ACTUALIZADO}.
      </p>
      <div className="ev-grid" style={{ marginTop: 16 }}>
        {agentes.map((a) => (
          <section key={a.clave} className="card ev" aria-labelledby={`a-${a.clave}`}>
            <h2 id={`a-${a.clave}`}>{a.nombre}</h2>
            <p className="muted small">{a.hace}</p>
            {a.tareas.length === 0 ? <span className="pill good">Disponible</span> : (
              <ul>
                {a.tareas.map((t) => (
                  <li key={t.que}><strong>{t.cliente}:</strong> {t.que} <span className={`pill ${ESTADOS_TAREA[t.estado].clase}`}>{ESTADOS_TAREA[t.estado].label}</span></li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
