import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAlumno } from "@/lib/alumno";
import { cursoDelAlumno } from "@/lib/curso-alumno";
import { configCurso } from "@/lib/cursos-embudo";
import { areaAlumno, recursosDeLeccion } from "@/lib/area-alumno";
import { fuenteVideo, recursosDe } from "@/lib/video";
import { firmar, firmarRecursos } from "@/lib/privado";
import { VistaLeccion } from "@/components/curso/vista-leccion";
import { TarjetaCierre } from "@/components/curso/tarjeta-cierre";
import { marcarLeccion } from "./actions";

type Props = { params: Promise<{ slug: string; leccion: string }> };

export default async function LeccionPage({ params }: Props) {
  const { slug, leccion } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(leccion)) notFound();
  const { alumno, supabase } = await requireAlumno();
  const c = await cursoDelAlumno(supabase, alumno.id, slug);
  if (!c) notFound();
  const actual = c.plano.find((l) => l.id === leccion);
  if (!actual) notFound();
  const base = `/curso/${slug}`;

  // El video y los recursos solo llegan si RLS lo permite (curso activo o vista previa).
  const { data: detalle } = await supabase.from("lecciones").select("id, titulo, descripcion, video_url, prompt, recursos").eq("id", leccion).maybeSingle();

  if (actual.bloqueada || !detalle) {
    return (
      <>
        <Link href={base} className="alu-volver">← {c.curso.titulo}</Link>
        <div className="alu-card alu-vacio">
          <strong>🔒 {actual.titulo}</strong>
          <p className="muted">{c.vencida ? "Tu acceso a este curso venció. Escríbenos si quieres renovarlo." : "Esta lección es parte del curso completo."}</p>
          {!c.vencida && <Link href={configCurso(slug).ruta} className="btn">Ver el taller</Link>}
        </div>
      </>
    );
  }

  const area = areaAlumno(slug);
  const accesibles = c.plano.filter((l) => !l.bloqueada);
  const pos = accesibles.findIndex((l) => l.id === leccion);
  const anterior = pos > 0 ? accesibles[pos - 1] : null;
  const siguiente = pos < accesibles.length - 1 ? accesibles[pos + 1] : null;
  const fuente = fuenteVideo(await firmar(detalle.video_url));

  return (
    <VistaLeccion
      volver={{ href: base, texto: c.curso.titulo }}
      fuente={fuente}
      alTerminar={fuente.tipo === "archivo" && !actual.vista ? marcarLeccion.bind(null, slug, leccion, true) : undefined}
      eyebrow={`${actual.modulo} · Lección ${actual.numero} de ${c.total}`}
      titulo={detalle.titulo}
      descripcion={detalle.descripcion}
      prompt={detalle.prompt}
      recursos={await firmarRecursos(recursosDeLeccion(area, actual.moduloOrden, actual.orden, recursosDe(detalle.recursos)))}
      recursosUrl={area?.recursosUrl || null}
      vista={actual.vista}
      marcar={{ action: marcarLeccion.bind(null, slug, leccion, !actual.vista) }}
      anterior={anterior ? `${base}/${anterior.id}` : null}
      siguiente={siguiente ? `${base}/${siguiente.id}` : null}
      todas={base}
      despues={!siguiente && c.activa && area ? <TarjetaCierre cierre={area.cierre} /> : null}
    />
  );
}
