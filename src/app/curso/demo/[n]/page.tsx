import { notFound } from "next/navigation";
import { areaAlumno, recursosDeLeccion } from "@/lib/area-alumno";
import { cursoDemo, detalleDemo, SLUG_DEMO, VISTAS_DEMO } from "@/lib/curso-demo";
import { fuenteVideo, recursosDe } from "@/lib/video";
import { VistaLeccion } from "@/components/curso/vista-leccion";
import { TarjetaCierre } from "@/components/curso/tarjeta-cierre";

type Props = { params: Promise<{ n: string }>; searchParams: Promise<{ vista?: string }> };

const SIN_VIDEO_DEMO = { titulo: "Vista de muestra", texto: "En la demo los videos del curso no se reproducen. Quien compra ALMA ve aquí la lección completa." };

// Demo de una lección (1..25). «Marcar como vista» solo cambia lo que se ve (?vista=1 / ?vista=0): nada se guarda.
export default async function DemoLeccion({ params, searchParams }: Props) {
  const [{ n }, { vista: v }] = await Promise.all([params, searchParams]);
  const numero = Number(n);
  const area = areaAlumno(SLUG_DEMO);
  const c = await cursoDemo();
  if (!area || !c || !Number.isInteger(numero)) notFound();
  const l = c.plano.find((x) => x.numero === numero);
  if (!l) notFound();

  const d = await detalleDemo(l.id);
  // Solo una lección de vista previa puede traer su video real (es gratis); las demás muestran el aviso de la demo.
  const fuente = d.previa ? fuenteVideo(d.video_url) : { tipo: "ninguno" as const };
  const vista = v ? v === "1" : numero <= VISTAS_DEMO;
  const ultima = numero === c.total;

  return (
    <VistaLeccion
      volver={{ href: "/curso/demo", texto: c.curso.titulo }}
      fuente={fuente}
      vacio={d.previa ? undefined : SIN_VIDEO_DEMO}
      eyebrow={`${l.modulo} · Lección ${l.numero} de ${c.total}`}
      titulo={l.titulo}
      descripcion={d.descripcion}
      prompt={d.prompt}
      recursos={recursosDeLeccion(area, l.moduloOrden, l.orden, recursosDe(d.recursos))}
      recursosUrl={area.recursosUrl}
      vista={vista}
      marcar={{ href: `/curso/demo/${numero}?vista=${vista ? 0 : 1}` }}
      anterior={numero > 1 ? `/curso/demo/${numero - 1}` : null}
      siguiente={ultima ? null : `/curso/demo/${numero + 1}`}
      todas="/curso/demo"
      despues={ultima ? <TarjetaCierre cierre={area.cierre} /> : null}
    />
  );
}
