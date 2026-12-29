import { requireGestor } from "@/lib/auth";
import { WORKSHOP } from "@/lib/workshop";
import { CURSOS_EMBUDO, PASOS_EMBUDO, configCurso, esCursoConocido, evento } from "@/lib/cursos-embudo";
import { cursoOculto } from "../oculto";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ dias?: string; por?: string; curso?: string }> };
type Ev = { evento: string; sesion: string; utm_source: string | null; utm_campaign: string | null; utm_content: string | null; dispositivo: string | null };

const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : "—");
const DIMENSIONES = { utm_source: "Fuente", utm_campaign: "Campaña", utm_content: "Anuncio" } as const;

// Embudo de cada curso (?curso=alma | hoy-si): personas únicas (sesión del navegador) por paso, conversión entre pasos y por UTM,
// y el puente ALMA → 5 preguntas → diagnóstico → implementación.
export default async function EmbudoWorkshop({ searchParams }: Props) {
  const { supabase } = await requireGestor();
  const sp = await searchParams;
  const n = [7, 30, 90].includes(Number(sp.dias)) ? Number(sp.dias) : 30;
  const dim = (sp.por && sp.por in DIMENSIONES ? sp.por : "utm_source") as keyof typeof DIMENSIONES;
  const curso = sp.curso ?? WORKSHOP.slug;
  const cfg = configCurso(esCursoConocido(curso) ? curso : WORKSHOP.slug);
  // Pasos en orden: visita, play, CTA, formulario de compra, link de Bold, pago, gracias, primer ingreso al curso.
  const PASOS: (readonly [string, string])[] = PASOS_EMBUDO.map(([p, nombre]) => [evento(cfg, p), nombre] as const);
  // LLAMAH: videos → registro → clase de 11 minutos → compra. El registro va entre la visita y el play.
  const llamah = cfg.embudo === "llamah";
  if (llamah) PASOS.splice(1, 2, [evento(cfg, "espera"), "Se registraron a la clase"], [evento(cfg, "video_play"), "Le dieron play a la clase"]);
  const iPago = PASOS.findIndex(([ev]) => ev === evento(cfg, "pago"));
  const url = (q: Record<string, string | number>) => `/panel/workshop/embudo?${new URLSearchParams({ dias: String(n), por: dim, curso: cfg.slug, ...Object.fromEntries(Object.entries(q).map(([k, v]) => [k, String(v)])) })}`;

  const desde = new Date(Date.now() - n * 86400_000).toISOString();

  const [{ data: evs }, { data: insc }, { count: enEspera }] = await Promise.all([
    supabase.from("embudo_eventos").select("evento, sesion, utm_source, utm_campaign, utm_content, dispositivo").eq("embudo", cfg.embudo).gte("created_at", desde).limit(50000),
    supabase.from("inscripciones").select("estado, origen, activada_at, alumnos(email), cursos!inner(slug)").eq("estado", "activa").eq("cursos.slug", cfg.slug).gte("activada_at", desde),
    supabase.from("lista_espera").select("id", { count: "exact", head: true }).eq("curso_slug", cfg.slug === "machine-content" ? "llamah-clase" : cfg.slug),
  ]);
  const E = (evs ?? []) as Ev[];
  const ses = (ev: string, filtro?: (e: Ev) => boolean) => new Set(E.filter((e) => e.evento === ev && (!filtro || filtro(e))).map((e) => e.sesion)).size;
  const pasos = PASOS.map(([ev, nombre]) => ({ ev, nombre, n: ses(ev) }));
  const tope = Math.max(1, ...pasos.map((p) => p.n));
  const vistas = E.filter((e) => e.evento === evento(cfg, "vista"));
  const espera = enEspera ?? 0; // total de la lista de espera (no depende del periodo)
  const movil = vistas.filter((e) => e.dispositivo === "movil").length;
  const fuga = pasos.slice(1)
    .map((p, i) => ({ de: pasos[i].nombre, a: p.nombre, perdida: pasos[i].n - p.n, tasa: pasos[i].n ? p.n / pasos[i].n : 1 }))
    .filter((f) => f.perdida > 0).sort((a, b) => a.tasa - b.tasa)[0];

  // Por UTM: la sesión hereda los UTMs de su primera visita (sessionStorage), así que cada paso trae los mismos.
  const valores = new Set(E.map((e) => e[dim] ?? ""));
  const filas = [...valores].map((v) => {
    const f = (e: Ev) => (e[dim] ?? "") === v;
    return { v: v || "(directo / sin UTM)", pasos: PASOS.map(([ev]) => ses(ev, f)) };
  }).sort((a, b) => b.pasos[0] - a.pasos[0] || b.pasos[iPago] - a.pasos[iPago]);

  // Puente a la agencia: alumnos activados en el periodo cuyo correo aplicó (5 preguntas), agendó o compró.
  const correos = [...new Set((insc ?? []).map((i) => {
    const a = Array.isArray(i.alumnos) ? i.alumnos[0] : i.alumnos;
    return (a as { email?: string } | null)?.email;
  }).filter(Boolean) as string[])];
  const manuales = (insc ?? []).filter((i) => i.origen === "manual").length;
  let aplicaron = 0, agendaron = 0, compraron = 0;
  if (correos.length) {
    const { data: leads } = await supabase.from("leads").select("id, email").in("email", correos.slice(0, 1000));
    const ids = (leads ?? []).map((l) => l.id);
    aplicaron = new Set((leads ?? []).map((l) => l.email)).size;
    if (ids.length) {
      const [{ data: citas }, { data: ventas }] = await Promise.all([
        supabase.from("citas").select("lead_id").in("lead_id", ids),
        supabase.from("ventas").select("lead_id").in("lead_id", ids),
      ]);
      const emailDe = new Map((leads ?? []).map((l) => [l.id, l.email]));
      agendaron = new Set((citas ?? []).map((c) => emailDe.get(c.lead_id))).size;
      compraron = new Set((ventas ?? []).map((v) => emailDe.get(v.lead_id))).size;
    }
  }
  const puente = [
    { nombre: "Alumnos activados", n: correos.length },
    { nombre: "Respondieron las 5 preguntas", n: aplicaron },
    { nombre: "Agendaron diagnóstico", n: agendaron },
    { nombre: "Compraron la implementación", n: compraron },
  ];

  return (
    <>
      <div className="filtros" aria-label="Curso">
        {Object.values(CURSOS_EMBUDO).map((c) => <a key={c.slug} href={url({ curso: c.slug })} className={`pill ${cfg.slug === c.slug ? "red" : ""}`} aria-current={cfg.slug === c.slug ? "page" : undefined}>{c.nombre}{cursoOculto(c.slug) ? " · oculto" : ""}</a>)}
      </div>
      <div className="filtros" aria-label="Periodo">
        {[7, 30, 90].map((d) => <a key={d} href={url({ dias: d })} className={`pill ${n === d ? "red" : ""}`} aria-current={n === d ? "page" : undefined}>Últimos {d} días</a>)}
      </div>
      {cursoOculto(cfg.slug) && <div className="alert warn">{cfg.nombre} está oculto al público: su página no abre, así que aquí solo verás datos de antes de ocultarlo.</div>}

      <h2 style={{ marginTop: 6 }}>Embudo de {cfg.nombre} paso a paso</h2>
      <p className="muted small" style={{ marginTop: -4 }}>
        Personas únicas en cada paso · {vistas.length ? `${Math.round((movil / vistas.length) * 100)}% entra desde el celular` : "aún sin visitas en este periodo"}
        {manuales ? ` · ${manuales} accesos manuales no cuentan en el embudo` : ""}
        {!cfg.ventaAbierta ? ` · venta cerrada: ${espera} ${espera === 1 ? "persona" : "personas"} en la lista de espera` : espera ? ` · ${espera} en la lista de espera` : ""}
      </p>
      <div className="card embudo-pasos">
        {pasos.map((p, i) => (
          <div key={p.ev} className="paso">
            <div className="paso-txt">
              <span>{p.nombre}</span>
              <span className="num"><strong>{p.n}</strong>{i > 0 && <span className="muted"> · {pct(p.n, pasos[i - 1].n)} del paso anterior</span>}</span>
            </div>
            <div className="paso-barra"><span style={{ width: `${p.n ? Math.max(2, (p.n / tope) * 100) : 0}%` }} /></div>
          </div>
        ))}
        <p className="muted small" style={{ margin: 0 }}>Conversión total visita → pago: <strong>{pct(pasos[iPago].n, pasos[0].n)}</strong></p>
        {fuga && <p className="paso-alerta">Donde más gente se va: de <strong>{fuga.de.toLowerCase()}</strong> a <strong>{fuga.a.toLowerCase()}</strong> (sigue el {Math.round(fuga.tasa * 100)}%, se pierden {fuga.perdida}).</p>}
      </div>

      <h2>Por UTM</h2>
      <div className="filtros" aria-label="Agrupar por">
        {Object.entries(DIMENSIONES).map(([k, l]) => <a key={k} href={url({ por: k })} className={`pill ${dim === k ? "red" : ""}`} aria-current={dim === k ? "page" : undefined}>{l}</a>)}
      </div>
      <div className="table-wrap"><table>
        <thead><tr><th>{DIMENSIONES[dim]}</th><th>Visitas</th>{llamah && <th>Registros</th>}<th>Play</th><th>CTA</th><th>Formulario</th><th>Link Bold</th><th>Pagos</th><th>Gracias</th><th>Acceso</th><th>Visita → pago</th></tr></thead>
        <tbody>
          {filas.length === 0 && <tr><td colSpan={11} className="muted">Sin datos en este periodo.</td></tr>}
          {filas.map((f) => (
            <tr key={f.v}><td>{f.v}</td>{f.pasos.map((x, i) => <td key={i} className="num">{x}</td>)}<td className="num">{pct(f.pasos[iPago], f.pasos[0])}</td></tr>
          ))}
        </tbody>
      </table></div>

      <h2>De {cfg.nombre} a la agencia</h2>
      <p className="muted small" style={{ marginTop: -4 }}>Alumnos activados en el periodo cuyo correo aparece en las aplicaciones (5 preguntas), las citas y las ventas del embudo de Conexión.</p>
      <div className="card embudo-pasos">
        {puente.map((p, i) => (
          <div key={p.nombre} className="paso">
            <div className="paso-txt"><span>{p.nombre}</span><span className="num"><strong>{p.n}</strong>{i > 0 && <span className="muted"> · {pct(p.n, puente[i - 1].n)} del paso anterior</span>}</span></div>
            <div className="paso-barra"><span style={{ width: `${p.n ? Math.max(2, (p.n / Math.max(1, puente[0].n)) * 100) : 0}%` }} /></div>
          </div>
        ))}
      </div>
    </>
  );
}
