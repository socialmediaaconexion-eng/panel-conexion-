import "server-only";
import { temarioPublico, type ModuloResumen } from "@/lib/cursos";
import { createAdminClient } from "@/lib/supabase/admin";
import { planoDelCurso } from "@/lib/curso-alumno";
import { WORKSHOP } from "@/lib/workshop";

// Demo del área del alumno (/curso/demo): el curso de ALMA tal como lo ve quien compra, sin iniciar sesión.
// - El temario sale de la base con temarioPublico (sin video_url).
// - El progreso es de ejemplo (VISTAS_DEMO lecciones vistas); nada se guarda.
// - El video, el prompt y los recursos de la base solo se leen si la lección es `vista_previa` (la misma regla de RLS):
//   la demo nunca deja ver un video pago.
export const SLUG_DEMO = WORKSHOP.slug;
export const VISTAS_DEMO = 7;
export const ALUMNA_DEMO = { nombre: "Alumna demo", email: "alumna.demo@ejemplo.com" };

// Ajustes de la oferta del 1-dic-2026 mientras las migraciones 0012 y 0013 no estén aplicadas (igual que la landing):
// la lección nueva se suma sin id real, y el título, la descripción y el entregable del módulo y los títulos de las
// lecciones (método de VS Code y Claude Code) se actualizan. Con las migraciones aplicadas no cambia nada.
function conOferta(modulos: ModuloResumen[]): ModuloResumen[] {
  return modulos.map((m) => {
    const ajuste = WORKSHOP.temarioOferta[m.orden];
    if (!ajuste) return m;
    const renombradas = m.lecciones.map((l) => (ajuste.lecciones?.[l.orden] ? { ...l, titulo: ajuste.lecciones[l.orden].titulo } : l));
    const titulos = renombradas.map((l) => l.titulo.trim().toLowerCase());
    const nuevas = (ajuste.leccionesNuevas ?? []).filter((x) => !titulos.includes(x.trim().toLowerCase()));
    const max = Math.max(0, ...m.lecciones.map((l) => l.orden));
    return {
      ...m,
      titulo: ajuste.titulo ?? m.titulo,
      descripcion: ajuste.descripcion ?? m.descripcion,
      entregable: ajuste.entregable ?? m.entregable,
      lecciones: [...renombradas, ...nuevas.map((titulo, i) => ({ id: `oferta-${m.orden}-${i}`, orden: max + i + 1, titulo, duracion_min: 10, vista_previa: false }))],
    };
  });
}

export async function cursoDemo(vistas = VISTAS_DEMO) {
  const t = await temarioPublico(SLUG_DEMO);
  if (!t) return null;
  const p = planoDelCurso(conOferta(t.modulos), (_l, numero) => numero <= vistas, () => false);
  const venceAt = new Date(Date.now() + 360 * 86400_000).toISOString();
  return { curso: t.curso, venceAt, ...p };
}

// Detalle de una lección para la demo: la descripción siempre; video, prompt y recursos solo si es vista previa.
export async function detalleDemo(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { descripcion: null, video_url: null, prompt: null, recursos: [] as unknown, previa: false };
  const admin = createAdminClient();
  const [{ data: base }, { data: previa }] = await Promise.all([
    admin.from("lecciones").select("id, descripcion").eq("id", id).maybeSingle(),
    admin.from("lecciones").select("id, video_url, prompt, recursos").eq("id", id).eq("vista_previa", true).maybeSingle(),
  ]);
  return {
    descripcion: (base?.descripcion as string | null) ?? null,
    video_url: (previa?.video_url as string | null) ?? null,
    prompt: (previa?.prompt as string | null) ?? null,
    recursos: (previa?.recursos ?? []) as unknown,
    previa: Boolean(previa),
  };
}
