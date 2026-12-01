import { notFound } from "next/navigation";
import { Rastreo } from "@/components/rastreo";
import { fuentesHoySi } from "@/lib/fuentes-hoysi";
import { HOYSI } from "@/lib/hoysi";

// Embudo de HOY SÍ (taller de cierre de ventas de Alex Cuna · by Conexión). El Rastreo escucha los clics con
// data-evento (hoysi_cta) y guarda los UTMs de la visita. Marca propia: azul noche + amanecer (clase .hoysi).
// Mientras HOYSI.paginaVisible = false, todo el embudo responde 404.
export default function HoySiLayout({ children }: { children: React.ReactNode }) {
  if (!HOYSI.paginaVisible) notFound();
  return <div className={`hoysi ${fuentesHoySi}`}><Rastreo />{children}</div>;
}
