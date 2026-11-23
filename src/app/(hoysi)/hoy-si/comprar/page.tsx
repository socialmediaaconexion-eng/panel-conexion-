import type { Metadata } from "next";
import { HOYSI } from "@/lib/hoysi";
import { configCurso } from "@/lib/cursos-embudo";
import { PaginaComprar } from "@/components/workshop/pagina-comprar";
import { ListaEsperaForm } from "@/components/workshop/lista-espera-form";
import { comprarHoySi, unirseEsperaHoySi } from "../actions";

export const metadata: Metadata = { title: `Inscríbete a ${HOYSI.nombre} — por Alex Cuna`, robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ moneda?: string }> };

export default async function ComprarHoySi({ searchParams }: Props) {
  const { moneda } = await searchParams;
  const cerrado = (
    <>
      <p className="embudo-lead">{HOYSI.espera.texto}</p>
      <ListaEsperaForm accion={unirseEsperaHoySi} boton={HOYSI.ctaEspera} />
    </>
  );
  return <PaginaComprar cfg={configCurso(HOYSI.slug)} accion={comprarHoySi} moneda={moneda} cerrado={cerrado} />;
}
