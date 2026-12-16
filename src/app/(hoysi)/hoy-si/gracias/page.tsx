import type { Metadata } from "next";
import { HOYSI } from "@/lib/hoysi";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaGracias } from "@/components/workshop/pagina-gracias";

export const metadata: Metadata = { title: `Tu compra — ${HOYSI.nombre}`, robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ i?: string; id?: string }> };

export default async function GraciasHoySi({ searchParams }: Props) {
  const { i, id } = await searchParams;
  return <PaginaGracias cfg={configCurso(HOYSI.slug)} i={i} tx={id} />;
}
