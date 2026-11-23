import type { Metadata } from "next";
import { WORKSHOP } from "@/lib/workshop";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaGracias } from "@/components/workshop/pagina-gracias";

export const metadata: Metadata = { title: "Tu compra — Conexión", robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ i?: string }> };

export default async function GraciasWorkshop({ searchParams }: Props) {
  const { i } = await searchParams;
  return <PaginaGracias cfg={configCurso(WORKSHOP.slug)} i={i} />;
}
