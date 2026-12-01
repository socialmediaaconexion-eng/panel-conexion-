import Link from "next/link";
import type { BonoAlumno } from "@/lib/area-alumno";

// «Tus bonos»: los 3 bonos de la oferta, cada uno con su enlace o con «disponible pronto».
export function TusBonos({ bonos, titulo = "Tus bonos" }: { bonos: BonoAlumno[]; titulo?: string }) {
  if (!bonos.length) return null;
  return (
    <section className="alu-seccion" aria-labelledby="tus-bonos">
      <h2 id="tus-bonos" className="alu-h2">{titulo}</h2>
      <div className="alu-bonos">
        {bonos.map((b) => (
          <article key={b.titulo} className="alu-card alu-bono">
            <span className="alu-tag">Bono</span>
            <h3>{b.titulo}</h3>
            <p className="muted">{b.texto}</p>
            {(b.acciones.length > 0 || b.pronto) && (
              <div className="alu-acciones">
                {b.acciones.map((a) => a.externo
                  ? <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className="btn alu-btn-sec">{a.texto} ↗</a>
                  : <Link key={a.href} href={a.href} className="btn">{a.texto}</Link>)}
                {b.pronto && <span className="pill alu-pronto-pill">{b.pronto}</span>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
