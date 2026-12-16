import type { Metadata } from "next";
import { WORKSHOP } from "@/lib/workshop";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaGracias } from "@/components/workshop/pagina-gracias";

export const metadata: Metadata = {
  title: "Tu compra — Conexión",
  description: WORKSHOP.descripcion,
  openGraph: { title: `${WORKSHOP.marca} — Dale ALMA a tu negocio con IA`, description: WORKSHOP.descripcion, siteName: "Conexión", locale: "es_CO", type: "website" },
  robots: { index: false },
};
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ i?: string; id?: string }> };

export default async function GraciasWorkshop({ searchParams }: Props) {
  const { i, id } = await searchParams;
  return <PaginaGracias cfg={configCurso(WORKSHOP.slug)} i={i} tx={id} />;
}
