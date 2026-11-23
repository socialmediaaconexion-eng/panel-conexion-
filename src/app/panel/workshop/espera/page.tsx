import { requireGestor } from "@/lib/auth";
import { fechaHora } from "@/lib/format";
import { CURSOS_EMBUDO, configCurso, esCursoConocido } from "@/lib/cursos-embudo";
import { HOYSI } from "@/lib/hoysi";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ curso?: string }> };
type Fila = { id: string; nombre: string | null; email: string | null; whatsapp: string | null; utm_source: string | null; utm_campaign: string | null; created_at: string };

const soloDigitos = (s: string) => s.replace(/\D/g, "");

// Lista de espera de los cursos con la venta cerrada (HOY SÍ mientras HOYSI.ventaAbierta = false).
// Al abrir la venta: avisar a todos por correo o WhatsApp con el link de la landing.
export default async function ListaEspera({ searchParams }: Props) {
  const { supabase } = await requireGestor();
  const { curso = HOYSI.slug } = await searchParams;
  const cfg = configCurso(esCursoConocido(curso) ? curso : HOYSI.slug);
  const { data } = await supabase.from("lista_espera")
    .select("id, nombre, email, whatsapp, utm_source, utm_campaign, created_at")
    .eq("curso_slug", cfg.slug).order("created_at", { ascending: false }).limit(2000);
  const filas = (data ?? []) as Fila[];
  const correos = filas.map((f) => f.email).filter(Boolean).join(", ");
  const aviso = encodeURIComponent(`¡Hola! Ya abrimos las inscripciones de ${cfg.nombre}: https://conexionteam.app${cfg.ruta}`); // COPY PROVISIONAL

  return (
    <>
      <div className="row" style={{ margin: "10px 0 14px" }}>
        {Object.values(CURSOS_EMBUDO).map((c) => <a key={c.slug} href={`/panel/workshop/espera?curso=${c.slug}`} className={`pill ${cfg.slug === c.slug ? "red" : ""}`}>{c.nombre}</a>)}
      </div>
      <h2>Lista de espera de {cfg.nombre}</h2>
      <p className="muted small" style={{ marginTop: -4 }}>
        {cfg.ventaAbierta ? "La venta está abierta." : "La venta está cerrada: la landing muestra «Próximamente» y este formulario."} {filas.length} {filas.length === 1 ? "persona" : "personas"} · {filas.filter((f) => f.email).length} con correo · {filas.filter((f) => f.whatsapp).length} con WhatsApp.
      </p>
      {correos && (
        <details className="card" style={{ marginBottom: 12 }}>
          <summary>Copiar todos los correos</summary>
          <textarea readOnly rows={3} defaultValue={correos} style={{ width: "100%", marginTop: 8 }} />
        </details>
      )}
      <div className="table-wrap"><table>
        <thead><tr><th>Persona</th><th>Contacto</th><th>Origen</th><th>Fecha</th></tr></thead>
        <tbody>
          {filas.length === 0 && <tr><td colSpan={4} className="muted">Todavía nadie se ha anotado.</td></tr>}
          {filas.map((f) => (
            <tr key={f.id}>
              <td><strong>{f.nombre || "—"}</strong></td>
              <td>
                {f.email && <div className="small">{f.email}</div>}
                {f.whatsapp && <div className="small"><a href={`https://wa.me/${soloDigitos(f.whatsapp)}?text=${aviso}`} target="_blank" rel="noopener">{f.whatsapp}</a></div>}
              </td>
              <td className="small">{f.utm_source ?? "directo"}{f.utm_campaign ? ` · ${f.utm_campaign}` : ""}</td>
              <td className="small">{fechaHora(f.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </>
  );
}
