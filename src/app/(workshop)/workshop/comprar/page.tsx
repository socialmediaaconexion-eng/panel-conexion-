import type { Metadata } from "next";
import { WORKSHOP } from "@/lib/workshop";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaComprar } from "@/components/workshop/pagina-comprar";
import { comprarWorkshop } from "./actions";

export const metadata: Metadata = {
  title: `Comprar ${WORKSHOP.nombre} — Conexión`,
  description: WORKSHOP.descripcion,
  openGraph: { title: `${WORKSHOP.marca} — Dale ALMA a tu negocio con IA`, description: WORKSHOP.descripcion, siteName: "Conexión", locale: "es_CO", type: "website" },
  robots: { index: false },
};
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ moneda?: string }> };

export default async function ComprarPage({ searchParams }: Props) {
  const { moneda } = await searchParams;
  return <PaginaComprar cfg={configCurso(WORKSHOP.slug)} accion={comprarWorkshop} moneda={moneda} />;
}
