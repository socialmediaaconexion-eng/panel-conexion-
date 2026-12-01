import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LoginCursoForm } from "./form";
import { salirCurso } from "./actions";
import { Instalar } from "@/components/workshop/instalar";
import { MarcaCurso } from "@/components/workshop/marca";
import { configCurso, esCursoConocido } from "@/lib/cursos-embudo";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ e?: string; curso?: string }> };

const AVISOS: Record<string, { tipo: "ok" | "error"; texto: string }> = {
  "ya-activo": { tipo: "ok", texto: "Ya tienes acceso a este curso. Entra con tu correo y tu contraseña." },
  enlace: { tipo: "error", texto: "El enlace para cambiar la contraseña venció o ya se usó. Pide uno nuevo con «Olvidé mi contraseña»." },
  "sin-curso": { tipo: "error", texto: "Esta cuenta no tiene un curso activo. Entra con el correo con el que compraste." },
};

export default async function LoginCurso({ searchParams }: Props) {
  const { e, curso } = await searchParams;
  // ?curso=hoy-si: mismo login (una sola cuenta de alumno), con la marca del curso que compró.
  const cfg = configCurso(esCursoConocido(curso) ? curso : null);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data: alumno } = await supabase.from("alumnos").select("id").eq("user_id", user.id).maybeSingle();
    if (alumno) redirect("/curso");
  }
  const aviso = e ? AVISOS[e] : undefined;

  return (
    <main className={`public alu-login${cfg.tema === "alma" ? "" : ` ${cfg.tema}`}`}>
      <div className="public-card">
        <MarcaCurso cfg={cfg} className={cfg.logo ? "alu-login-logo" : "embudo-logo"} />
        <p className="eyebrow" style={{ margin: 0 }}>Área de alumnos</p>
        <h1>Entra a tu curso</h1>
        <p className="muted" style={{ margin: 0 }}>Usa el correo y la contraseña que te llegaron después de la compra.</p>
        {user && (
          // Sesión abierta que no es de alumno (por ejemplo, del panel del equipo): no se cuela al curso.
          <div className="alert error">
            Tienes abierta una sesión que no es de alumno{user.email ? ` (${user.email})` : ""}. Ciérrala para entrar con tu cuenta del curso.
            <form action={salirCurso} style={{ marginTop: 8 }}><button type="submit" className="ghost small">Cerrar esa sesión</button></form>
          </div>
        )}
        {aviso && !user && <div className={`alert ${aviso.tipo}`} role={aviso.tipo === "error" ? "alert" : "status"}>{aviso.texto}</div>}
        <LoginCursoForm />
        <Instalar />
      </div>
      <p className="muted small alu-login-pie">
        ¿Aún no tienes el curso? <Link href={cfg.ruta}>Conócelo aquí</Link> · <Link href={`/curso/vista-previa/${cfg.slug}`}>Ver la lección gratis</Link>
      </p>
    </main>
  );
}
