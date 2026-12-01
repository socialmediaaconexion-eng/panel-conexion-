import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireAlumno } from "@/lib/alumno";
import { cursoDelAlumno } from "@/lib/curso-alumno";
import { areaAlumno, bonosAlumno } from "@/lib/area-alumno";
import { WORKSHOP } from "@/lib/workshop";
import { fuenteVideo } from "@/lib/video";
import { Reproductor } from "@/components/curso/reproductor";
import { TusBonos } from "@/components/curso/tus-bonos";

type Props = { params: Promise<{ slug: string }> };

// «Tus bonos»: la clase del Panel CRM tipo Conexión (video y guía de prompts de WORKSHOP.bonoCrm) y los otros dos bonos.
// Es contenido pago: solo con el curso activo.
export default async function BonosPage({ params }: Props) {
  const { slug } = await params;
  const area = areaAlumno(slug);
  if (!area || slug !== WORKSHOP.slug) notFound();
  const { alumno, supabase } = await requireAlumno();
  const c = await cursoDelAlumno(supabase, alumno.id, slug);
  if (!c) notFound();
  if (!c.activa) redirect(`/curso/${slug}`);
  const base = `/curso/${slug}`;
  const [crm] = WORKSHOP.bonos;
  const { video, guiaUrl } = WORKSHOP.bonoCrm;

  return (
    <>
      <Link href={base} className="alu-volver">← {c.curso.titulo}</Link>
      <Reproductor fuente={fuenteVideo(video)} titulo={crm.titulo} />
      <div className="alu-leccion">
        <p className="eyebrow" style={{ margin: 0 }}>Bono · Clase</p>
        <h1 className="alu-h1">{crm.titulo}</h1>
        <p className="alu-desc">{crm.texto}</p>
        <section className="alu-card">
          <strong>Guía de prompts</strong>
          {guiaUrl
            ? <ul className="alu-recursos"><li><a href={guiaUrl} target="_blank" rel="noopener noreferrer" download><span aria-hidden="true">⬇</span> Descargar la guía de prompts</a></li></ul>
            : <p className="muted small" style={{ margin: "6px 0 0" }}>Disponible pronto. Te avisamos por correo cuando esté lista.</p>}
        </section>
      </div>
      <TusBonos bonos={bonosAlumno(area, base).slice(1)} titulo="Tus otros bonos" />
    </>
  );
}
