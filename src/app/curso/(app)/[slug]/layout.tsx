import { configCurso, esCursoConocido } from "@/lib/cursos-embudo";
import { MarcaCurso } from "@/components/workshop/marca";

type Props = { children: React.ReactNode; params: Promise<{ slug: string }> };

// Cada curso abre con su propia marca dentro del área del alumno: ALMA (blanco y dorado, la base del área)
// o HOY SÍ (azul noche y amanecer, clase .hoysi). Las lecciones heredan el tema.
export default async function TemaCurso({ children, params }: Props) {
  const { slug } = await params;
  const cfg = configCurso(slug);
  if (!esCursoConocido(slug) || cfg.tema === "alma") return <>{children}</>;
  return (
    <div className={cfg.tema}>
      <p className="hs-curso-marca"><MarcaCurso cfg={cfg} className="" decorativa /><span>{cfg.marca}</span></p>
      {children}
    </div>
  );
}
