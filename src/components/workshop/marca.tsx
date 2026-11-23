import type { ConfigCurso } from "@/lib/cursos-embudo";

// Marca del curso: logo en imagen (ALMA) o logotipo tipográfico (HOY SÍ: "HOY" en amanecer + "SÍ").
export function MarcaCurso({ cfg, className = "embudo-logo", decorativa = false }: { cfg: ConfigCurso; className?: string; decorativa?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (cfg.logo) return <img src={cfg.logo} alt={decorativa ? "" : cfg.marca} className={className} />;
  return (
    <span className={`hs-logo ${className}`} role={decorativa ? undefined : "img"} aria-label={decorativa ? undefined : cfg.marca} aria-hidden={decorativa || undefined}>
      <span className="hs-logo-hoy">HOY</span><span className="hs-logo-si">SÍ</span>
    </span>
  );
}
