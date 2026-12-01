import "server-only";
import type { createClient } from "@/lib/supabase/server";
import { temarioPublico, type LeccionResumen, type ModuloResumen } from "@/lib/cursos";

type Cliente = Awaited<ReturnType<typeof createClient>>;
// numero: posición de la lección en todo el curso (1, 2, 3…); moduloOrden: `orden` del módulo (para los recursos por lección).
export type LeccionPlano = LeccionResumen & { modulo: string; moduloOrden: number; numero: number; bloqueada: boolean; vista: boolean };
export type ModuloPlano = Omit<ModuloResumen, "lecciones"> & { lecciones: LeccionPlano[] };

// Arma el plano del curso (módulos en orden, lecciones numeradas, vistas y bloqueadas). Lo usan el área del alumno y la demo.
export function planoDelCurso(modulos: ModuloResumen[], vistas: (l: LeccionResumen, numero: number) => boolean, bloqueada: (l: LeccionResumen) => boolean) {
  let numero = 0;
  const mods: ModuloPlano[] = modulos.map((m) => ({
    ...m,
    lecciones: m.lecciones.map((l) => {
      numero++;
      return { ...l, modulo: m.titulo, moduloOrden: m.orden, numero, bloqueada: bloqueada(l), vista: vistas(l, numero) };
    }),
  }));
  const plano = mods.flatMap((m) => m.lecciones);
  const total = plano.length;
  const hechas = plano.filter((l) => l.vista).length;
  const siguiente = plano.find((l) => !l.bloqueada && !l.vista) ?? plano.find((l) => !l.bloqueada) ?? null;
  return { modulos: mods, plano, total, hechas, siguiente };
}

// Curso visto por un alumno: el temario sale sin videos (clave de servicio, columnas elegidas) y el acceso a cada
// lección lo decide RLS con la sesión del alumno (curso activo o vista previa).
export async function cursoDelAlumno(supabase: Cliente, alumnoId: string, slug: string) {
  const t = await temarioPublico(slug);
  if (!t) return null;
  const [{ data: insc }, { data: progreso }] = await Promise.all([
    supabase.from("inscripciones").select("id, vence_at").eq("curso_id", t.curso.id).eq("alumno_id", alumnoId).eq("estado", "activa").maybeSingle(),
    supabase.from("progreso_lecciones").select("leccion_id").eq("alumno_id", alumnoId),
  ]);
  // Acceso por tiempo limitado (ALMA: 12 meses). La misma regla la aplica RLS en fn_tiene_curso.
  const venceAt = (insc?.vence_at as string | null) ?? null;
  const vencida = Boolean(insc && venceAt && new Date(venceAt).getTime() <= Date.now());
  const activa = Boolean(insc) && !vencida;
  const vistas = new Set((progreso ?? []).map((p) => p.leccion_id as string));
  const p = planoDelCurso(t.modulos, (l) => vistas.has(l.id), (l) => !activa && !l.vista_previa);
  return { curso: t.curso, activa, vencida, venceAt, ...p };
}
