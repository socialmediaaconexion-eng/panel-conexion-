import { Rastreo } from "@/components/rastreo";
import { fuentesHoySi } from "@/lib/fuentes-hoysi";

// Embudo de HOY SÍ (taller de cierre de ventas de Alex Cuna · by Conexión). El Rastreo escucha los clics con
// data-evento (hoysi_cta) y guarda los UTMs de la visita. Marca propia: azul noche + amanecer (clase .hoysi).
export default function HoySiLayout({ children }: { children: React.ReactNode }) {
  return <div className={`hoysi ${fuentesHoySi}`}><Rastreo />{children}</div>;
}
