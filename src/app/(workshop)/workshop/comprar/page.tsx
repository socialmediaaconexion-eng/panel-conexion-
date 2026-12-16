import type { Metadata } from "next";
import { WORKSHOP, valorBonos } from "@/lib/workshop";
import { avisoPrecioAlma } from "@/lib/precio-alma";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaComprar } from "@/components/workshop/pagina-comprar";
import { Icono } from "@/components/workshop/icono";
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
  return <PaginaComprar cfg={configCurso(WORKSHOP.slug)} accion={comprarWorkshop} moneda={moneda} resumen={Resumen} />;
}

// S14 del copy final: resumen de la oferta junto al formulario.
function Resumen({ lecciones, meses }: { lecciones: number; meses: number | null }) {
  const aviso = avisoPrecioAlma();
  return (
    <aside className="ws-resumen-oferta" aria-label="Lo que incluye ALMA">
      <p className="ws-resumen-tag">Incluye</p>
      <ul>{WORKSHOP.resumenCompra({ lecciones, bonos: valorBonos(), meses }).map((x) => <li key={x}><Icono nombre="check" tamano={18} />{x}</li>)}</ul>
      <p><Icono nombre="laptop" tamano={18} />{WORKSHOP.requisito}</p>
      {aviso && <p><Icono nombre="calendar" tamano={18} />{aviso.titulo}</p>}
      <p><Icono nombre="shield-check" tamano={18} />{WORKSHOP.garantia}</p>
    </aside>
  );
}
