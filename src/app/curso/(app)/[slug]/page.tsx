import { notFound } from "next/navigation";
import { requireAlumno } from "@/lib/alumno";
import { cursoDelAlumno } from "@/lib/curso-alumno";
import { configCurso } from "@/lib/cursos-embudo";
import { areaAlumno, bonosAlumno, clinicaAlumno } from "@/lib/area-alumno";
import { PortadaCurso } from "@/components/curso/portada-curso";

type Props = { params: Promise<{ slug: string }> };

// Portada del curso. ALMA suma su promesa, bonos, clínica y la tarjeta de implementación (src/lib/area-alumno.ts);
// HOY SÍ y los demás cursos muestran el temario y el progreso de siempre.
export default async function CursoPage({ params }: Props) {
  const { slug } = await params;
  const { alumno, supabase } = await requireAlumno();
  const [c, { count }] = await Promise.all([
    cursoDelAlumno(supabase, alumno.id, slug),
    supabase.from("inscripciones").select("id", { count: "exact", head: true }).eq("alumno_id", alumno.id).eq("estado", "activa"),
  ]);
  if (!c) notFound();
  const area = areaAlumno(slug);
  const base = `/curso/${slug}`;

  return (
    <PortadaCurso
      titulo={c.curso.titulo}
      descripcion={c.curso.descripcion}
      area={area}
      bonos={area ? bonosAlumno(area, base) : []}
      clinica={area ? clinicaAlumno(area) : null}
      activa={c.activa}
      vencida={c.vencida}
      venceAt={c.venceAt}
      hechas={c.hechas}
      total={c.total}
      siguiente={c.siguiente}
      modulos={c.modulos}
      hrefLeccion={(l) => `${base}/${l.id}`}
      rutaLanding={configCurso(slug).ruta}
      // «← Mis cursos» solo con más de un curso: con uno, /curso vuelve a esta misma portada.
      volver={(count ?? 0) > 1 ? { href: "/curso", texto: "Mis cursos" } : null}
    />
  );
}
