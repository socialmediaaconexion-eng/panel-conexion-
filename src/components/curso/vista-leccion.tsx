import Link from "next/link";
import type { FuenteVideo, Recurso } from "@/lib/video";
import { Reproductor } from "./reproductor";
import { CopiarPrompt } from "./copiar-prompt";

type Props = {
  volver: { href: string; texto: string };
  fuente: FuenteVideo;
  vacio?: { titulo: string; texto: string };
  alTerminar?: () => Promise<void>;
  eyebrow: string;
  titulo: string;
  descripcion: string | null;
  prompt: string | null;
  recursos: Recurso[];
  recursosUrl: string | null;
  vista: boolean;
  // Formulario (alumno) o enlace (demo: muestra el estado sin guardar nada). null = sin botón (vista previa pública).
  marcar: { action: () => Promise<void> } | { href: string } | null;
  anterior: string | null;
  siguiente: string | null;
  todas: string | null; // null = sin «Ver módulos» (vista previa pública)
  despues?: React.ReactNode; // tarjeta de cierre en la última lección, invitación a comprar en la vista previa…
};

// Lección (la misma en el área del alumno, la demo y la vista previa): video arriba (ancho completo en el celular),
// título, descripción, prompt para copiar, recursos descargables, «Marcar como vista» y anterior / siguiente.
export function VistaLeccion(p: Props) {
  const etiqueta = p.vista ? "✓ Vista · desmarcar" : "Marcar como vista";
  const clase = p.vista ? "ghost alu-btn-full" : "alu-btn-full";
  return (
    <>
      <Link href={p.volver.href} className="alu-volver">← {p.volver.texto}</Link>
      <Reproductor fuente={p.fuente} titulo={p.titulo} alTerminar={p.alTerminar} vacio={p.vacio} />

      <div className="alu-leccion">
        <p className="eyebrow" style={{ margin: 0 }}>{p.eyebrow}</p>
        <h1 className="alu-h1">{p.titulo}</h1>
        {p.descripcion && <p className="alu-desc">{p.descripcion}</p>}

        {p.prompt && <CopiarPrompt texto={p.prompt} />}

        {p.recursos.length > 0 && (
          <section className="alu-card" aria-labelledby="recursos-leccion">
            <strong id="recursos-leccion">Recursos de esta lección</strong>
            <ul className="alu-recursos">
              {p.recursos.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" download>
                    <span aria-hidden="true">⬇</span> {r.nombre}
                  </a>
                </li>
              ))}
            </ul>
            {p.recursosUrl && <a href={p.recursosUrl} target="_blank" rel="noopener noreferrer" className="alu-link-sec">Ver todos los recursos del curso ↗</a>}
          </section>
        )}

        {p.marcar && ("action" in p.marcar
          ? <form action={p.marcar.action}><button type="submit" className={clase}>{etiqueta}</button></form>
          : <Link href={p.marcar.href} className={`btn ${p.vista ? "alu-btn-sec " : ""}alu-btn-full`} scroll={false}>{etiqueta}</Link>)}

        {(p.anterior || p.siguiente || p.todas) && <nav className="alu-pasos" aria-label="Lecciones">
          {p.anterior ? <Link href={p.anterior} className="btn alu-btn-sec">← Anterior</Link> : <span />}
          {p.siguiente ? <Link href={p.siguiente} className="btn">Siguiente →</Link> : p.todas ? <Link href={p.todas} className="btn alu-btn-sec">Ver módulos</Link> : <span />}
        </nav>}

        {p.despues}
      </div>
    </>
  );
}
