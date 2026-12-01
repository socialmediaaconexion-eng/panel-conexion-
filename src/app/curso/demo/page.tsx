import { notFound } from "next/navigation";
import { areaAlumno, bonosAlumno, clinicaAlumno } from "@/lib/area-alumno";
import { configCurso } from "@/lib/cursos-embudo";
import { cursoDemo, SLUG_DEMO } from "@/lib/curso-demo";
import { PortadaCurso } from "@/components/curso/portada-curso";

type Props = { searchParams: Promise<{ nuevo?: string }> };

// Demo: portada con progreso parcial de ejemplo. ?nuevo=1 la muestra como la ve una alumna el primer día.
export default async function DemoPortada({ searchParams }: Props) {
  const { nuevo } = await searchParams;
  const area = areaAlumno(SLUG_DEMO);
  const c = await cursoDemo(nuevo === "1" ? 0 : undefined);
  if (!area || !c) notFound();

  return (
    <PortadaCurso
      titulo={c.curso.titulo}
      descripcion={c.curso.descripcion}
      area={area}
      bonos={bonosAlumno(area, "/curso/demo", false)}
      clinica={clinicaAlumno(area)}
      activa
      vencida={false}
      venceAt={c.venceAt}
      hechas={c.hechas}
      total={c.total}
      siguiente={c.siguiente}
      modulos={c.modulos}
      hrefLeccion={(l) => `/curso/demo/${l.numero}`}
      rutaLanding={configCurso(SLUG_DEMO).ruta}
      volver={null}
      demo
    />
  );
}
