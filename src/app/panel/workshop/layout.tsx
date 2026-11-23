import { requireGestor } from "@/lib/auth";
import { SubNav } from "./ui";

// Sección Workshops (ALMA y HOY SÍ) del panel: solo gestores (admin, manager o asignador).
export default async function WorkshopPanelLayout({ children }: { children: React.ReactNode }) {
  await requireGestor();
  return (
    <>
      <h1>Workshops · ALMA y HOY SÍ</h1>
      <SubNav />
      {children}
    </>
  );
}
