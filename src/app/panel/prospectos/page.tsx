import Link from "next/link";
import { requireSeller } from "@/lib/auth";
import { fecha, waLink } from "@/lib/format";
import { ESTADOS_PROSPECTO } from "@/lib/prospectos";
import { Seguimiento } from "./seguimiento";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ estado?: string; pais?: string }> };

type Prospecto = {
  id: string; pais: string | null; ciudad: string | null; empresa: string; sector: string | null; decisor: string | null;
  anios_operando: string | null; tamano_aprox: string | null;
  web: string | null; instagram_url: string | null; linkedin_url: string | null; correo: string | null; whatsapp: string | null; telefono: string | null;
  senal_busca_ia: string | null; senal_necesita: string | null; senal_puede_pagar: string | null; por_que_no_sola: string | null;
  puntaje_pago: number | null; puntaje_necesidad: number | null; mensaje_sugerido: string | null; fuente_url: string | null; verificado: boolean;
  estado: string; ultimo_contacto: string | null; proximo_paso: string | null; notas: string | null; sellers: { nombre: string } | { nombre: string }[] | null;
};

const enlace = (u: string | null) => (u && /^https?:\/\//.test(u) ? u : null);
const nombreDe = (s: Prospecto["sellers"]) => (Array.isArray(s) ? s[0]?.nombre : s?.nombre) ?? null;

// Prospectos investigados para escribirles a mano. Lo ve todo el equipo, closers incluidos.
export default async function ProspectosPage({ searchParams }: Props) {
  const { supabase } = await requireSeller();
  const { estado, pais } = await searchParams;

  const { data, error } = await supabase
    .from("prospectos")
    .select("*, sellers:asignado_a(nombre)")
    .order("pais").order("puntaje_pago", { ascending: false, nullsFirst: false }).order("empresa")
    .limit(500);
  const todos = (data ?? []) as Prospecto[];

  const conteo = new Map<string, number>();
  for (const p of todos) conteo.set(p.estado, (conteo.get(p.estado) ?? 0) + 1);
  const paises = [...new Set(todos.map((p) => p.pais).filter(Boolean))] as string[];

  const lista = todos
    .filter((p) => !estado || p.estado === estado)
    .filter((p) => !pais || p.pais === pais)
    .sort((a, b) => ((b.puntaje_pago ?? 0) + (b.puntaje_necesidad ?? 0)) - ((a.puntaje_pago ?? 0) + (a.puntaje_necesidad ?? 0)));

  const url = (cambio: { estado?: string | null; pais?: string | null }) => {
    const q = new URLSearchParams();
    const e = cambio.estado === undefined ? estado : cambio.estado;
    const p = cambio.pais === undefined ? pais : cambio.pais;
    if (e) q.set("estado", e);
    if (p) q.set("pais", p);
    const s = q.toString();
    return `/panel/prospectos${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <h1>Prospectos</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Empresas investigadas para escribirles a mano. Primer mensaje sin link, sin precio y sin vender; máximo 15 a 20 al día.
        Si alguien pide que no le escriban, márcalo como «Descartado».
      </p>

      {error && <div className="alert error" role="alert">Todavía no está lista la tabla de prospectos. Avísale a Fer.</div>}

      <div className="grid" style={{ marginTop: 12 }}>
        <div className="card stat"><div className="n">{todos.length}</div><div className="l">Prospectos</div></div>
        <div className="card stat"><div className="n">{conteo.get("nuevo") ?? 0}</div><div className="l">Sin contactar</div></div>
        <div className="card stat"><div className="n">{(conteo.get("contactado") ?? 0) + (conteo.get("respondio") ?? 0)}</div><div className="l">En conversación</div></div>
        <div className="card stat"><div className="n">{(conteo.get("llamada") ?? 0) + (conteo.get("propuesta") ?? 0)}</div><div className="l">Llamada o propuesta</div></div>
        <div className="card stat"><div className="n">{conteo.get("ganado") ?? 0}</div><div className="l">Clientes</div></div>
      </div>

      <nav className="filtros" aria-label="Filtrar por estado">
        <Link href={url({ estado: null })} className="pill" aria-current={!estado ? "page" : undefined}>Todos</Link>
        {Object.entries(ESTADOS_PROSPECTO).map(([k, v]) => (
          <Link key={k} href={url({ estado: k })} className={`pill ${v.clase}`} aria-current={estado === k ? "page" : undefined}>
            {v.label} {conteo.get(k) ?? 0}
          </Link>
        ))}
      </nav>
      {paises.length > 1 && (
        <nav className="filtros" aria-label="Filtrar por país">
          <Link href={url({ pais: null })} className="pill" aria-current={!pais ? "page" : undefined}>Todos los países</Link>
          {paises.map((p) => <Link key={p} href={url({ pais: p })} className="pill" aria-current={pais === p ? "page" : undefined}>{p}</Link>)}
        </nav>
      )}

      {todos.length > 0 && lista.length === 0 && <div className="card muted">No hay prospectos con ese filtro.</div>}
      {!error && todos.length === 0 && <div className="card muted">La lista se está armando. Aparece aquí apenas se cargue.</div>}

      <div className="pr-lista">
        {lista.map((p) => {
          const est = ESTADOS_PROSPECTO[p.estado] ?? ESTADOS_PROSPECTO.nuevo;
          const wa = waLink(p.whatsapp, p.mensaje_sugerido ?? "");
          const quien = nombreDe(p.sellers);
          return (
            <article key={p.id} className="card pr" aria-labelledby={`pr-${p.id}`}>
              <header className="pr-cab">
                <div>
                  <h2 id={`pr-${p.id}`}>{p.empresa}</h2>
                  <p className="muted small">
                    {[p.sector, [p.ciudad, p.pais].filter(Boolean).join(", "), p.anios_operando, p.tamano_aprox].filter(Boolean).join(" · ")}
                  </p>
                  {p.decisor && <p className="small"><strong>Decisor:</strong> {p.decisor}</p>}
                </div>
                <div className="pr-pills">
                  <span className={`pill ${est.clase}`}>{est.label}</span>
                  {p.puntaje_pago != null && <span className="pill" title="Capacidad de pago, de 1 a 5">Pago {p.puntaje_pago}/5</span>}
                  {p.puntaje_necesidad != null && <span className="pill" title="Necesidad de nuestro servicio, de 1 a 5">Necesidad {p.puntaje_necesidad}/5</span>}
                  {!p.verificado && <span className="pill warn">Por confirmar</span>}
                </div>
              </header>

              <div className="row pr-links">
                {wa && <a className="btn small" href={wa} target="_blank" rel="noopener">WhatsApp</a>}
                {p.correo && <a className="btn ghost small" href={`mailto:${p.correo}`}>{p.correo}</a>}
                {p.telefono && <a className="btn ghost small" href={`tel:${p.telefono.replace(/[^\d+]/g, "")}`}>{p.telefono}</a>}
                {enlace(p.web) && <a className="pill" href={enlace(p.web)!} target="_blank" rel="noopener">Web</a>}
                {enlace(p.instagram_url) && <a className="pill" href={enlace(p.instagram_url)!} target="_blank" rel="noopener">Instagram</a>}
                {enlace(p.linkedin_url) && <a className="pill" href={enlace(p.linkedin_url)!} target="_blank" rel="noopener">LinkedIn</a>}
              </div>

              <details className="pr-det">
                <summary>Por qué es buen prospecto y qué escribirle</summary>
                <dl>
                  {p.senal_busca_ia && <><dt>Busca IA</dt><dd>{p.senal_busca_ia}</dd></>}
                  {p.senal_necesita && <><dt>Lo necesita</dt><dd>{p.senal_necesita}</dd></>}
                  {p.senal_puede_pagar && <><dt>Puede pagarlo</dt><dd>{p.senal_puede_pagar}</dd></>}
                  {p.por_que_no_sola && <><dt>No lo haría sola</dt><dd>{p.por_que_no_sola}</dd></>}
                  {p.mensaje_sugerido && <><dt>Primer mensaje</dt><dd className="pr-msg">{p.mensaje_sugerido}</dd></>}
                  {enlace(p.fuente_url) && <><dt>Fuente</dt><dd><a href={enlace(p.fuente_url)!} target="_blank" rel="noopener">{p.fuente_url}</a></dd></>}
                </dl>
              </details>

              {(p.ultimo_contacto || quien) && (
                <p className="muted small" style={{ margin: "8px 0 0" }}>
                  {quien && <>Lo lleva {quien}. </>}{p.ultimo_contacto && <>Último movimiento: {fecha(p.ultimo_contacto)}.</>}
                </p>
              )}
              <Seguimiento id={p.id} estado={p.estado} notas={p.notas} proximo={p.proximo_paso} />
            </article>
          );
        })}
      </div>
    </>
  );
}
