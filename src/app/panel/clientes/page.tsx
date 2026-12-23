import Link from "next/link";
import { requireGestor } from "@/lib/auth";
import { nombreDe } from "@/lib/equipo-virtual";
import { ACTUALIZADO, CLIENTES, DEL_EQUIPO, ESTADOS_TAREA, LO_PRIMERO, PARA_APROBAR, SEMAFOROS, ordenar } from "@/lib/clientes";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ ver?: string }> };

// Clientes: en qué vamos con cada uno, quién hace cada tarea y qué falta que Fer apruebe.
export default async function Clientes({ searchParams }: Props) {
  await requireGestor();
  const { ver } = await searchParams;
  const elegido = CLIENTES.find((x) => x.slug === ver);
  const lista = elegido ? [elegido] : CLIENTES;

  return (
    <>
      <h1>Clientes</h1>
      <p className="muted" style={{ marginTop: 0 }}>En qué vamos, quién lo hace y qué falta por aprobar. Actualizado el {ACTUALIZADO}.</p>

      <nav className="row cli-filtros" aria-label="Filtrar por cliente">
        <Link href="/panel/clientes" className={`pill ${!elegido ? "red" : ""}`} aria-current={!elegido ? "page" : undefined}>Todos</Link>
        {CLIENTES.map((x) => (
          <Link key={x.slug} href={`/panel/clientes?ver=${x.slug}`} className={`pill ${elegido?.slug === x.slug ? "red" : ""}`} aria-current={elegido?.slug === x.slug ? "page" : undefined}>
            {x.nombre.split(" · ")[0]}
          </Link>
        ))}
      </nav>

      {!elegido && (
        <>
          <div className="cli-dos">
            <section className="card cli-foco">
              <h2>Por aprobar</h2>
              <ol>{PARA_APROBAR.map((t) => <li key={t.que}><strong>{t.cliente}.</strong> {t.que}</li>)}</ol>
            </section>
            <section className="card">
              <h2>Lo primero para Fer</h2>
              <ul>{LO_PRIMERO.map((t) => <li key={t.que}><strong>{t.cliente}.</strong> {t.que}{t.fecha ? ` (${t.fecha})` : ""}</li>)}</ul>
            </section>
          </div>
          <p style={{ margin: "14px 0 0" }}><Link href="/panel/equipo-virtual">Ver las {DEL_EQUIPO.length} tareas del equipo virtual →</Link></p>
        </>
      )}

      {lista.map((x) => (
        <section key={x.slug} id={x.slug} className="card cli" aria-labelledby={`t-${x.slug}`}>
          <div className="cli-cab">
            <div>
              <h2 id={`t-${x.slug}`}>{x.nombre}</h2>
              <p className="muted small">{x.servicio}</p>
            </div>
            <span className={`pill ${SEMAFOROS[x.semaforo].clase}`}>{SEMAFOROS[x.semaforo].label}</span>
          </div>
          <p><strong>En qué vamos:</strong> {x.vamos}</p>
          <p><strong>Dónde quedamos:</strong> {x.quedamos}</p>
          <ul className="cli-tareas">
            {ordenar(x.tareas).map((t) => (
              <li key={t.que} className={t.estado === "hecho" ? "ok" : undefined}>
                <span className={`pill ${ESTADOS_TAREA[t.estado].clase}`}>{ESTADOS_TAREA[t.estado].label}</span>
                <span className="cli-que">{t.que}</span>
                <span className="cli-quien">{nombreDe(t.quien)}{t.fecha ? ` · ${t.fecha}` : ""}</span>
              </li>
            ))}
          </ul>
          <details className="cli-proceso" open={!!elegido}>
            <summary>Lo que ya trabajamos ({x.proceso.length})</summary>
            <ol>{x.proceso.map((h) => <li key={h.fecha + h.que}><time>{h.fecha}</time><span>{h.que}</span></li>)}</ol>
          </details>
          {x.enlaces && <p className="cli-enlaces">{x.enlaces.map((e) => <a key={e.url} href={e.url} target="_blank" rel="noopener noreferrer">{e.nombre} ↗</a>)}</p>}
        </section>
      ))}
    </>
  );
}
