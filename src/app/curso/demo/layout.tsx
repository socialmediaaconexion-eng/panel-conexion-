import Link from "next/link";
import { notFound } from "next/navigation";
import { areaAlumno } from "@/lib/area-alumno";
import { ALUMNA_DEMO, SLUG_DEMO } from "@/lib/curso-demo";

export const dynamic = "force-dynamic";
export const metadata = { title: "ALMA — Demo del curso", robots: { index: false, follow: false } };

// Demo del área del alumno: la misma barra, los mismos componentes y el temario real, con una alumna de ejemplo.
// Se apaga con `demo: false` en src/lib/area-alumno.ts.
export default function DemoLayout({ children }: { children: React.ReactNode }) {
  if (!areaAlumno(SLUG_DEMO)?.demo) notFound();
  return (
    <div className="alu-shell">
      <header className="alu-top">
        <Link href="/curso/demo" className="alu-marca" aria-label="Demo del curso">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-alma.png" alt="" />
          <span className="alu-marca-txt">Mis cursos</span>
        </Link>
        <details className="alu-menu">
          <summary aria-label="Abrir menú"><span className="m-avatar">{ALUMNA_DEMO.nombre.charAt(0)}</span></summary>
          <div className="alu-menu-hoja">
            <span className="muted small">{ALUMNA_DEMO.email}</span>
            <Link href="/curso/demo">Portada del curso</Link>
            <Link href="/curso/demo?nuevo=1">Ver como alumna nueva</Link>
            <Link href="/curso/login">Ir al inicio de sesión</Link>
          </div>
        </details>
      </header>
      <p className="alu-demo" role="note"><strong>Modo demo</strong> · Así ve ALMA quien lo compra. Datos de ejemplo: nada se guarda y los videos pagos no se muestran.</p>
      <main className="alu-main">{children}</main>
    </div>
  );
}
