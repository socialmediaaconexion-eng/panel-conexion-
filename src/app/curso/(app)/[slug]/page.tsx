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
  const c = await cursoDelAlumno(supabase, alumno.id, slug);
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
      volver={{ href: "/curso", texto: "Mis cursos" }}
    />
  );
}
