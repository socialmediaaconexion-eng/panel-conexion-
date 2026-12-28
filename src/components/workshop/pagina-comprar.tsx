import Link from "next/link";
import { WORKSHOP, precioTexto, totalLeccionesOferta } from "@/lib/workshop";
import { leccionesTotales, temarioPublico } from "@/lib/cursos";
import { evento, type ConfigCurso } from "@/lib/cursos-embudo";
import { ComprarForm } from "./comprar-form";
import { MarcaCurso } from "./marca";
import { VistaUnaVez } from "./vista";

// Página /comprar de cualquier curso: datos del alumno → país → link de Bold. Si la venta está cerrada
// (ventaAbierta = false) o el curso no está activo, muestra `cerrado` (la lista de espera) en lugar del formulario.
// `resumen` (opcional) es el resumen de la oferta que va junto al formulario (ALMA, S14 del copy final).
export async function PaginaComprar({ cfg, accion, moneda, cerrado, resumen }: {
  cfg: ConfigCurso; accion: (prev: string | null, f: FormData) => Promise<string | null>; moneda?: string; cerrado?: React.ReactNode;
  resumen?: (p: { lecciones: number; meses: number | null }) => React.ReactNode;
}) {
  const t = await temarioPublico(cfg.slug);
  const cop = precioTexto(t?.curso.precio_cop, "COP");
  const usd = precioTexto(t?.curso.precio_usd, "USD");
  const abierto = cfg.ventaAbierta && Boolean(t);
  const cerradaPorFecha = !cfg.ventaAbierta && Boolean(cfg.avisoCerrado); // ALMA después del 31-dic-2026
  return (
    <main className={`embudo ws-pagina${abierto && resumen ? " ws-pagina-resumen" : ""}`}>
      {abierto && <VistaUnaVez evento={evento(cfg, "comprar")} />}
      <Link href={cfg.ruta} aria-label={`Volver a ${cfg.nombre}`}><MarcaCurso cfg={cfg} decorativa /></Link>
      <p className="eyebrow">{abierto ? "Último paso" : cerradaPorFecha ? "Venta cerrada" : "Próximamente"}</p>
      <h1 className="embudo-h1">Entra a <em>{t?.curso.titulo || cfg.nombre}</em></h1>
      {abierto ? (
        <>
          <p className="embudo-lead">Déjanos tus datos para crear tu acceso. Después pagas en línea y te llega el usuario y la contraseña a tu correo.</p>
          {resumen ? (
            <div className="ws-compra-grid">
              {resumen({ lecciones: cfg.slug === WORKSHOP.slug ? totalLeccionesOferta(t?.modulos ?? []) : leccionesTotales(t?.modulos ?? []), meses: t?.curso.meses_acceso ?? null })}
              <ComprarForm accion={accion} cop={cop} usd={usd} paises={cfg.paises} inicial={moneda === "USD" ? "Otro país" : "Colombia"} notaCop={cfg.notaCop} />
            </div>
          ) : <ComprarForm accion={accion} cop={cop} usd={usd} paises={cfg.paises} inicial={moneda === "USD" ? "Otro país" : "Colombia"} notaCop={cfg.notaCop} />}
        </>
      ) : cerrado ?? <div className="alert error">{cerradaPorFecha ? cfg.avisoCerrado : "Este curso no está disponible en este momento."}</div>}
      <p className="muted small">{cfg.garantia} Pago único · {cfg.marca}</p>
    </main>
  );
}
