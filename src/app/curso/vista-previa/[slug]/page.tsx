import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { temarioPublico } from "@/lib/cursos";
import { planoDelCurso } from "@/lib/curso-alumno";
import { configCurso, esCursoConocido } from "@/lib/cursos-embudo";
import { areaAlumno, recursosDeLeccion } from "@/lib/area-alumno";
import { fuenteVideo, recursosDe } from "@/lib/video";
import { MarcaCurso } from "@/components/workshop/marca";
import { VistaLeccion } from "@/components/curso/vista-leccion";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Lección gratis", robots: { index: false, follow: false } };

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ l?: string }> };

// Vista previa SIN iniciar sesión: solo las lecciones marcadas `vista_previa` (la Bienvenida). Se arma con la clave de
// servicio filtrando vista_previa = true, así que nunca expone una lección paga. Sirve para ALMA y para HOY SÍ.
export default async function VistaPrevia({ params, searchParams }: Props) {
  const [{ slug }, { l }] = await Promise.all([params, searchParams]);
  if (!esCursoConocido(slug)) notFound();
  const t = await temarioPublico(slug);
  if (!t) notFound();
  const cfg = configCurso(slug);
  const { plano, total } = planoDelCurso(t.modulos, () => false, (x) => !x.vista_previa);
  const previas = plano.filter((x) => x.vista_previa);
  const elegida = previas.find((x) => x.id === l) ?? previas[0];
  if (!elegida) notFound();

  const { data: d } = await createAdminClient().from("lecciones")
    .select("id, titulo, descripcion, video_url, prompt, recursos")
    .eq("id", elegida.id).eq("vista_previa", true).maybeSingle();
  if (!d) notFound();
  const i = previas.indexOf(elegida);
  const sig = previas[i + 1] ?? null;
  const area = areaAlumno(slug);
  const login = `/curso/login${cfg.tema === "alma" ? "" : `?curso=${slug}`}`;

  return (
    <div className={`alu-shell${cfg.tema === "alma" ? "" : ` ${cfg.tema}`}`}>
      <header className="alu-top">
        <Link href={cfg.ruta} className="alu-marca" aria-label={cfg.marca}>
          <MarcaCurso cfg={cfg} className={cfg.logo ? "" : "hs-curso-logo"} decorativa />
        </Link>
        <Link href={login} className="btn alu-btn-sec alu-top-btn">Entrar</Link>
      </header>
      <main className="alu-main">
        <VistaLeccion
          volver={{ href: cfg.ruta, texto: `Conoce ${cfg.nombre}` }}
          fuente={fuenteVideo(d.video_url)}
          eyebrow={`Lección gratis · ${elegida.modulo}`}
          titulo={d.titulo}
          descripcion={d.descripcion}
          prompt={d.prompt}
          recursos={recursosDeLeccion(area, elegida.moduloOrden, elegida.orden, recursosDe(d.recursos))}
          recursosUrl={null}
          vista={false}
          marcar={null}
          anterior={null}
          siguiente={sig ? `/curso/vista-previa/${slug}?l=${sig.id}` : null}
          todas={null}
          despues={
            <section className="alu-card alu-vacio alu-centro">
              <strong>¿Quieres ver las {total} lecciones?</strong>
              <p className="muted">Esta es la lección de bienvenida. El curso completo está en tu cuenta apenas compras.</p>
              <Link href={cfg.ruta} className="btn alu-btn-full">Ver {cfg.nombre} completo</Link>
              <Link href={login} className="alu-link-sec">Ya tengo acceso: entrar</Link>
            </section>
          }
        />
      </main>
    </div>
  );
}
