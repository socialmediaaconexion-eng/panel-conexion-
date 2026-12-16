import { Rastreo } from "@/components/rastreo";
import { PixelMeta } from "@/components/pixel-meta";
import { playfair } from "@/lib/fuentes-alma";
import "./iconos-alma.css";

// Embudo del workshop: el Rastreo escucha los clics con data-evento (workshop_cta) y guarda los UTMs de la visita.
// PixelMeta: píxel de Conexión (PageView, ViewContent, InitiateCheckout; Purchase en gracias).
// Marca propia de ALMA: blanco y dorado (clase .alma en globals.css).
export default function WorkshopLayout({ children }: { children: React.ReactNode }) {
  return <div className={`alma ${playfair.variable}`}><Rastreo /><PixelMeta />{children}</div>;
}
