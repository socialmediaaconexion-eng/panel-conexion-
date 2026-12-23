import Link from "next/link";
import { requireGestor } from "@/lib/auth";
import { fechaHora, waLink } from "@/lib/format";
import { boldConfigurado } from "@/lib/bold";
import { wompiConfigurado } from "@/lib/wompi";
import { CONSEJO } from "@/lib/consejo-real-config";
import { CURSOS_EMBUDO } from "@/lib/cursos-embudo";
import { BotonEnviar } from "@/components/boton-enviar";
import { NuevoCobro } from "./nuevo-cobro";
import { reintentarCobro, sincronizarCobros } from "./actions";
import { CopiarLink } from "./copiar";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ ver?: string }> };

const ESTADO: Record<string, [string, string]> = {
  borrador: ["Borrador", ""], pendiente: ["Esperando pago", "warn"], procesando: ["Procesando", "warn"],
  pagado: ["Pagado", "good"], rechazado: ["Rechazado", "red"], cancelado: ["Cancelado", ""], expirado: ["Vencido", ""],
};

const dinero = (n: number, m: string) => new Intl.NumberFormat("es-CO", { style: "currency", currency: m, maximumFractionDigits: m === "COP" ? 0 : 2 }).format(n);

// Tipo de cobro según su concepto: Consejo Real (consultoría 1 a 1), un curso (ALMA, HOY SÍ) o un servicio de la agencia.
type Tipo = "consejo" | "curso" | "servicio";
const MARCAS_CURSO = Object.values(CURSOS_EMBUDO).map((c) => c.marca);
const tipoDe = (concepto: string): Tipo =>
  concepto === CONSEJO.nombre ? "consejo" : MARCAS_CURSO.some((m) => concepto.startsWith(m)) ? "curso" : "servicio";
const FILTROS: [Tipo | "", string][] = [["", "Todos"], ["consejo", "Consejo Real"], ["curso", "Cursos"], ["servicio", "Servicios"]];

export default async function CobrosPage({ searchParams }: Props) {
  const { supabase } = await requireGestor();
  const { ver = "" } = await searchParams;
  const filtro = (FILTROS.find(([k]) => k === ver)?.[0] ?? "") as Tipo | "";
  if (boldConfigurado()) await sincronizarCobros();
  const { data } = await supabase.from("cobros").select("*").order("created_at", { ascending: false }).limit(100);
  const todos = data ?? [];
  const cobros = filtro ? todos.filter((c) => tipoDe(String(c.concepto ?? "")) === filtro) : todos;
  const cuenta = (t: Tipo | "") => (t ? todos.filter((c) => tipoDe(String(c.concepto ?? "")) === t).length : todos.length);
  const mes = new Date(); mes.setDate(1); mes.setHours(0, 0, 0, 0);
  const pagadoMes = cobros.filter((c) => c.estado === "pagado" && c.moneda === "USD" && new Date(c.pagado_at ?? c.created_at) >= mes).reduce((t, c) => t + Number(c.monto), 0);
  const pendiente = cobros.filter((c) => c.estado === "pendiente" && c.moneda === "USD").reduce((t, c) => t + Number(c.monto), 0);
  const esConsejo = filtro === "consejo";

  return (
    <>
      <h1>{esConsejo ? "Consejo Real" : "Cobros"}</h1>
      <p className="muted">
        {esConsejo
          ? `Consultoría 1 a 1 a USD ${CONSEJO.precioUsd}. Los pagos entran solos desde conexionteam.app${CONSEJO.ruta} (Bold); aquí ves quién pagó y quién no terminó.`
          : "Crea links de pago de Bold y envíaselos a tus clientes. El estado se actualiza solo al abrir esta página."}
      </p>
      {!boldConfigurado() && <div className="alert error">Bold todavía no está conectado: los cobros se guardan como borrador y no se genera el link. Falta la llave de identidad del Botón de pagos en Vercel (BOLD_API_KEY).</div>}

      <div className="filtros" aria-label="Tipo de cobro">
        {FILTROS.map(([k, l]) => (
          <Link key={k || "todos"} href={k ? `/panel/cobros?ver=${k}` : "/panel/cobros"} className={`pill ${filtro === k ? "red" : ""}`} aria-current={filtro === k ? "page" : undefined}>
            {l} <span className="muted">({cuenta(k)})</span>
          </Link>
        ))}
      </div>

      <div className="grid" style={{ margin: "14px 0" }}>
        <div className="card stat"><div className="n">{dinero(pagadoMes, "USD")}</div><div className="l">Pagado este mes (USD)</div></div>
        <div className="card stat"><div className="n">{dinero(pendiente, "USD")}</div><div className="l">Esperando pago (USD)</div></div>
        <div className="card stat"><div className="n">{cobros.filter((c) => c.estado === "pagado").length}</div><div className="l">{esConsejo ? "Consejos pagados" : "Cobros pagados"}</div></div>
      </div>

      <h2 id="nuevo-cobro">Nuevo cobro</h2>
      <NuevoCobro consejo={esConsejo} wompi={wompiConfigurado()} />

      <h2>Historial{filtro ? ` · ${FILTROS.find(([k]) => k === filtro)?.[1]}` : ""}</h2>
      <div className="table-wrap tarjetas"><table>
        <thead><tr><th>Cliente</th><th>Concepto</th><th>Monto</th><th>Estado</th><th>Link</th></tr></thead>
        <tbody>
          {cobros.length === 0 && <tr><td colSpan={5} className="muted">{filtro ? "No hay cobros de este tipo todavía." : "Todavía no hay cobros."}</td></tr>}
          {cobros.map((c) => {
            const [label, pill] = ESTADO[c.estado] ?? [c.estado, ""];
            const tipo = tipoDe(String(c.concepto ?? ""));
            const wa = c.url ? waLink(c.cliente_telefono, `Hola ${c.cliente_nombre.split(" ")[0]}, este es tu link de pago de Conexión (${c.concepto}): ${c.url}`) : null;
            return (
              <tr key={c.id}>
                <td><strong>{c.cliente_nombre}</strong><div className="muted small">{fechaHora(c.created_at)}</div></td>
                <td data-label="Concepto">{tipo === "consejo" ? <span className="pill marca">Consejo Real</span> : <>{c.concepto}{tipo === "curso" && <> <span className="pill">Curso</span></>}</>}</td>
                <td data-label="Monto" className="num">{dinero(Number(c.monto), c.moneda)}</td>
                <td data-label="Estado"><span className={`pill ${pill}`}>{label}</span>{c.error && <div className="muted small" title={c.error}>{c.error.startsWith("Wompi") ? "" : "Bold: "}{c.error.slice(0, 60)}</div>}</td>
                <td data-label="Link" className={c.url || (c.estado === "borrador" && boldConfigurado()) ? undefined : "vacio-movil"}>
                  {c.url ? (
                    <div className="row" style={{ gap: 6 }}>
                      <CopiarLink url={c.url} />
                      {wa && <a className="btn ghost small" href={wa} target="_blank" rel="noopener">Enviar por WhatsApp</a>}
                    </div>
                  ) : c.estado === "borrador" && boldConfigurado() ? (
                    <form action={reintentarCobro.bind(null, c.id)}><BotonEnviar chico enviando="Creando…">Crear link de pago</BotonEnviar></form>
                  ) : <span className="muted small">—</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table></div>

    </>
  );
}
