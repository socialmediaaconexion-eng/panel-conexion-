import Link from "next/link";
import type { TarjetaCierre as Cierre } from "@/lib/area-alumno";

// Tarjeta de cierre del área del alumno: «¿Quieres que lo hagamos por ti? Conexión te lo implementa» → /aplicar.
// Invita sin presionar: sin contadores ni urgencia.
export function TarjetaCierre({ cierre }: { cierre: Cierre }) {
  return (
    <aside className="alu-siguiente" aria-label={cierre.subtitulo}>
      <span className="alu-tag">Implementación</span>
      <h2>{cierre.titulo}</h2>
      <p className="alu-siguiente-sub">{cierre.subtitulo}</p>
      <p>{cierre.texto}</p>
      <Link href={cierre.href} className="btn">{cierre.cta}</Link>
    </aside>
  );
}
