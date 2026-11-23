import type { Metadata } from "next";
import { playfair } from "@/lib/fuentes-alma";
import { fuentesHoySi } from "@/lib/fuentes-hoysi";

// Área del alumno: manifiesto propio para que "Instalar en mi celular" abra el curso (y no el panel del equipo).
export const metadata: Metadata = {
  title: "ALMA — Mis cursos",
  manifest: "/curso/manifest.webmanifest",
  appleWebApp: { capable: true, title: "ALMA", statusBarStyle: "default" },
  robots: { index: false },
};

export default function CursoLayout({ children }: { children: React.ReactNode }) {
  // Las fuentes de HOY SÍ se cargan aquí para que sus cursos (clase .hoysi dentro del área) usen su propia marca.
  return <div className={`alu alma ${playfair.variable} ${fuentesHoySi}`}>{children}</div>;
}
