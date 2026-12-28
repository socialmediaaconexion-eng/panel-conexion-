import type { Metadata } from "next";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaGracias } from "@/components/workshop/pagina-gracias";

export const metadata: Metadata = { title: "Tu compra | LLAMAH", robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ i?: string; id?: string }> };

export default async function GraciasMachineContent({ searchParams }: Props) {
  const { i, id } = await searchParams;
  return <PaginaGracias cfg={configCurso("machine-content")} i={i} tx={id} />;
}
