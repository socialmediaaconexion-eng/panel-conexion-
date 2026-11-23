import Link from "next/link";
import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { verificarInscripcion } from "@/lib/workshop-acceso";
import { COOKIE_INSCRIPCION } from "@/lib/workshop";
import { evento, type ConfigCurso } from "@/lib/cursos-embudo";
import { MarcaCurso } from "./marca";
import { Refrescar } from "./refrescar";
import { VistaUnaVez } from "./vista";

const ocultar = (e: string) => e.replace(/^(.{2}).*(@.*)$/, "$1•••$2");

// Bold vuelve aquí después del checkout (callback_url). Consulta el estado del link y, si ya está pagado,
// activa la inscripción y envía el acceso en ese mismo momento (el cron hace lo mismo por si nadie vuelve).
export async function PaginaGracias({ cfg, i }: { cfg: ConfigCurso; i?: string }) {
  const id = i || (await cookies()).get(COOKIE_INSCRIPCION)?.value || "";
  const valido = /^[0-9a-f-]{36}$/i.test(id);
  const estado = valido ? await verificarInscripcion(id) : null;
  let email = "";
  if (estado) {
    const { data } = await createAdminClient().from("inscripciones").select("alumnos(email)").eq("id", id).maybeSingle();
    const a = Array.isArray(data?.alumnos) ? data?.alumnos[0] : data?.alumnos;
    email = (a as { email?: string } | null)?.email ?? "";
  }
  const soporte = cfg.soporteWhatsapp ? `https://wa.me/${cfg.soporteWhatsapp}` : null;
  const login = `/curso/login${cfg.tema === "alma" ? "" : `?curso=${cfg.slug}`}`;
  const comprar = `${cfg.ruta}/comprar`;
  const marca = <MarcaCurso cfg={cfg} />;
  const vista = <VistaUnaVez evento={evento(cfg, "gracias")} />;

  // COPY PROVISIONAL (todos los estados)
  if (estado?.estado === "activa") {
    return (
      <main className="typ">
        {vista}{marca}
        <span className="typ-check" aria-hidden="true">✓</span>
        <h1 className="lp-h2">¡Listo! Ya tienes acceso</h1>
        <p className="lp-lead">Te enviamos tu usuario y tu contraseña a <strong>{ocultar(email)}</strong>. Revisa también la carpeta de spam o promociones.</p>
        <Link href={login} className="btn btn-big">Entrar a mi curso</Link>
        {soporte && <p className="muted small">¿No te llegó el correo? <a href={soporte}>Escríbenos por WhatsApp</a></p>}
      </main>
    );
  }

  const fallo = estado?.pago && ["rechazado", "cancelado", "expirado"].includes(estado.pago);
  if (fallo) {
    return (
      <main className="typ">
        {marca}
        <h1 className="lp-h2">El pago no se completó</h1>
        <p className="lp-lead">Bold nos reporta el pago como {estado!.pago}. No se hizo ningún cobro. Puedes intentarlo de nuevo con otro medio de pago.</p>
        <Link href={comprar} className="btn btn-big">Intentar de nuevo</Link>
      </main>
    );
  }

  if (estado) {
    return (
      <main className="typ">
        <Refrescar />
        {vista}{marca}
        <span className="ws-espera" aria-hidden="true" />
        <h1 className="lp-h2">Estamos confirmando tu pago</h1>
        <p className="lp-lead">Bold está procesando el pago. Apenas se confirme, te llega el acceso a <strong>{ocultar(email)}</strong>. Esta página se actualiza sola.</p>
        <p className="muted small">Si pagaste con PSE, la confirmación puede tardar unos minutos. Puedes cerrar esta página: el acceso te llega igual al correo.</p>
      </main>
    );
  }

  return (
    <main className="typ">
      {marca}
      <h1 className="lp-h2">¿Ya compraste {cfg.nombre}?</h1>
      <p className="lp-lead">Si ya pagaste, tu usuario y tu contraseña llegan al correo que registraste. Si todavía no, puedes entrar desde aquí.</p>
      <div className="row" style={{ justifyContent: "center" }}>
        <Link href={login} className="btn btn-big">Entrar a mi curso</Link>
        {cfg.ventaAbierta && <Link href={comprar} className="btn ghost-btn">Comprar {cfg.nombre}</Link>}
      </div>
    </main>
  );
}
