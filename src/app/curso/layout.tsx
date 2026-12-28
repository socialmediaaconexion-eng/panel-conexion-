import type { Metadata, Viewport } from "next";
import { playfair } from "@/lib/fuentes-alma";
import { fuentesHoySi } from "@/lib/fuentes-hoysi";

// Área del alumno: manifiesto propio para que "Instalar en mi celular" abra el curso (y no el panel del equipo).
export const metadata: Metadata = {
  title: "LLAMAH — Mis cursos",
  manifest: "/curso/manifest.webmanifest",
  icons: { icon: "/llamah/icon-192.png", apple: "/llamah/icon-192.png" },
  appleWebApp: { capable: true, title: "LLAMAH", statusBarStyle: "default" },
  robots: { index: false },
};

// Barra del celular en el crema de ALMA (--bg de .alma), también con la app instalada.
export const viewport: Viewport = { themeColor: "#FFFDF8", colorScheme: "light" };

export default function CursoLayout({ children }: { children: React.ReactNode }) {
  // Las fuentes de HOY SÍ se cargan aquí para que sus cursos (clase .hoysi dentro del área) usen su propia marca.
  return <div className={`alu alma ${playfair.variable} ${fuentesHoySi}`}>{children}</div>;
}
