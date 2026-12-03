import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LoginCursoForm } from "./form";
import { salirCurso } from "./actions";
import { Instalar } from "@/components/workshop/instalar";
import { MarcaCurso } from "@/components/workshop/marca";
import { configCurso, esCursoConocido } from "@/lib/cursos-embudo";
import { areaAlumno } from "@/lib/area-alumno";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ e?: string; curso?: string }> };

const AVISOS: Record<string, { tipo: "ok" | "error"; texto: string }> = {
  "ya-activo": { tipo: "ok", texto: "Ya tienes acceso a este curso. Entra con tu correo y tu contraseña." },
  enlace: { tipo: "error", texto: "El enlace para cambiar la contraseña venció o ya se usó. Pide uno nuevo con «Olvidé mi contraseña»." },
  "sin-curso": { tipo: "error", texto: "Esta cuenta no tiene un curso activo. Entra con el correo con el que compraste." },
};

// Lo que encuentra adentro (solo lo que promete la landing de ALMA, src/lib/workshop.ts). Se ve en computador.
const ADENTRO = [
  "Lecciones cortas que ves a tu ritmo, también desde el celular",
  "Una plantilla por módulo y tus asistentes listos para usar",
  "Tu avance se guarda solo: retomas donde quedaste",
  "Una clínica en vivo cada mes para resolver tus dudas",
];

export default async function LoginCurso({ searchParams }: Props) {
  const { e, curso } = await searchParams;
  // ?curso=hoy-si: mismo login (una sola cuenta de alumno), con la marca del curso que compró.
  const cfg = configCurso(esCursoConocido(curso) ? curso : null);
  const alma = cfg.tema === "alma";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data: alumno } = await supabase.from("alumnos").select("id").eq("user_id", user.id).maybeSingle();
    if (alumno) redirect("/curso");
  }
  const aviso = e ? AVISOS[e] : undefined;
  // Demo pública del área (sin iniciar sesión). La vista previa por lección no se enlaza: responde 404 si el curso
  // no tiene lecciones marcadas `vista_previa`.
  const demo = areaAlumno(cfg.slug)?.demo ? "/curso/demo" : null;
  const soporte = cfg.soporteWhatsapp
    ? `https://wa.me/${cfg.soporteWhatsapp}?text=${encodeURIComponent(`Hola, necesito ayuda para entrar a ${cfg.nombre}.`)}`
    : null;

  const avisos = (
    <>
      {user && (
        // Sesión abierta que no es de alumno (por ejemplo, del panel del equipo): no se cuela al curso.
        <div className="alert error" role="alert">
          Tienes abierta una sesión que no es de alumno{user.email ? ` (${user.email})` : ""}. Ciérrala para entrar con tu cuenta del curso.
          <form action={salirCurso} style={{ marginTop: 8 }}><button type="submit" className="ghost small">Cerrar esa sesión</button></form>
        </div>
      )}
      {aviso && !user && <div className={`alert ${aviso.tipo}`} role={aviso.tipo === "error" ? "alert" : "status"}>{aviso.texto}</div>}
    </>
  );

  return (
    <main className={`public alu-login${alma ? "" : ` ${cfg.tema}`}`}>
      {alma && (
        <section className="alu-login-lado" aria-label={`Qué encuentras en ${cfg.nombre}`}>
          <MarcaCurso cfg={cfg} className="alu-login-lado-logo" />
          <h2>Todo tu curso, en un solo lugar</h2>
          <ul>
            {ADENTRO.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>
      )}
      <div className="alu-login-col">
        <div className="public-card">
          <MarcaCurso cfg={cfg} className={cfg.logo ? "alu-login-logo" : "embudo-logo"} />
          <LoginCursoForm avisos={avisos} />
          <Instalar />
          {soporte && (
            <p className="alu-login-ayuda">
              ¿No puedes entrar? <a href={soporte} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
            </p>
          )}
        </div>
        <p className="muted small alu-login-pie">
          ¿Aún no tienes el curso? <Link href={cfg.ruta}>Conócelo aquí</Link>
          {demo && <> · <Link href={demo}>Mira cómo es por dentro</Link></>}
        </p>
      </div>
    </main>
  );
}
