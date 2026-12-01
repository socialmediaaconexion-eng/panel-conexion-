import { requireGestor } from "@/lib/auth";
import { HOYSI } from "@/lib/hoysi";
import { SubNav } from "./ui";

// Sección Workshops (ALMA y HOY SÍ) del panel: solo gestores (admin, manager o asignador).
export default async function WorkshopPanelLayout({ children }: { children: React.ReactNode }) {
  await requireGestor();
  return (
    <>
      <h1>Workshops</h1>
      <p className="muted">
        ALMA (a la venta) y HOY SÍ{HOYSI.paginaVisible ? "" : " (oculto al público: su página no abre, pero sus datos siguen aquí)"}.
      </p>
      <SubNav />
      {children}
    </>
  );
}
