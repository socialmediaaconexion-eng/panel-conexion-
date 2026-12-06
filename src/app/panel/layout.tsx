import { Suspense } from "react";
import type { Metadata } from "next";
import { requireSeller, esGestor, type Seller } from "@/lib/auth";
import { logout } from "../login/actions";
import { Nav } from "./nav";
import { TemaToggle } from "@/components/tema-toggle";
import { NavMovil } from "./nav-movil";

// El panel del equipo nunca se indexa (además pide sesión).
export const metadata: Metadata = { robots: { index: false, follow: false } };

const ROL: Record<Seller["rol"], string> = { admin: "Admin", manager: "Manager", vendedor: "Vendedor" };
const TIPO: Record<Seller["tipo"], string> = { closer: "Closer", setter: "Setter" };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { seller } = await requireSeller();
  const gestor = esGestor(seller);
  const rol = `${ROL[seller.rol] ?? seller.rol} · ${TIPO[seller.tipo] ?? seller.tipo}`;
  return (
    <div className="shell">
      <aside className="sidebar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" />
        <Suspense fallback={null}><Nav esGestor={gestor} /></Suspense>
        <div className="who">
          <div><strong>{seller.nombre}</strong></div>
          <div className="muted">{rol}</div>
          <div className="row" style={{ marginTop: 10, gap: 8 }}>
            <TemaToggle />
            <form action={logout}><button type="submit" className="ghost small">Cerrar sesión</button></form>
          </div>
        </div>
      </aside>
      <Suspense fallback={null}><NavMovil esGestor={gestor} nombre={seller.nombre} rol={rol} logout={logout} /></Suspense>
      <main className="main">{children}</main>
    </div>
  );
}
