"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TemaToggle } from "@/components/tema-toggle";
import { itemActivo, menuPara, tituloDe, urlItem, type ItemMenu } from "./menu";

// Navegación del panel en el celular (y como app instalada): barra superior + pestañas abajo + hoja "Más" con el resto del menú.
const I = {
  inicio: <path d="M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm10 0h6v-9h-6v9Zm0-16v5h6V4h-6Z" />,
  leads: <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-8 1a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm8 1c-2.7 0-8 1.3-8 4v3h16v-3c0-2.7-5.3-4-8-4ZM8 14c-.3 0-.7 0-1.1.1A5 5 0 0 1 9 17v3H1v-2.5C1 15.6 5.2 14 8 14Z" />,
  citas: <path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 8H5v10h14V10Z" />,
  ventas: <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 15.9V19h-2v-1.1c-1.7-.3-3-1.4-3.1-3h2c.1.9.9 1.5 2.1 1.5 1.3 0 2-.6 2-1.4s-.6-1.2-2.4-1.6c-2-.5-3.4-1.2-3.4-3 0-1.4 1.1-2.4 2.8-2.8V6.5h2v1.1c1.6.3 2.6 1.4 2.7 2.9h-2c-.1-.8-.7-1.4-1.8-1.4s-1.8.5-1.8 1.3.7 1.1 2.4 1.5c2 .5 3.4 1.2 3.4 3.1 0 1.5-1.2 2.6-2.9 2.9Z" />,
  prospectos: <path d="M3 5h18v2H3V5Zm0 6h12v2H3v-2Zm0 6h8v2H3v-2Zm15.5-4a3.5 3.5 0 1 1-2.5 6l-2.3 2.3-1.4-1.4 2.3-2.3a3.5 3.5 0 0 1 3.9-4.6Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />,
  mas: <path d="M5 10a2 2 0 1 0 2 2 2 2 0 0 0-2-2Zm7 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2Zm7 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2Z" />,
};
const Ico = ({ d }: { d: React.ReactNode }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">{d}</svg>;

// Las 4 tareas de todos los días van como pestañas; el resto, en «Más».
// Los closers no ven Ventas: su cuarta pestaña es Prospectos.
type Tab = ItemMenu & { ico: React.ReactNode };
const tabsPara = (esGestor: boolean): Tab[] => [
  { href: "/panel", label: "Inicio", ico: I.inicio },
  { href: "/panel/leads", label: "Leads", ico: I.leads },
  { href: "/panel/citas", label: "Citas", ico: I.citas },
  esGestor ? { href: "/panel/ventas", label: "Ventas", ico: I.ventas } : { href: "/panel/prospectos", label: "Prospectos", ico: I.prospectos },
];

export function NavMovil({ esGestor, nombre, rol, logout }: { esGestor: boolean; nombre: string; rol: string; logout: () => Promise<void> }) {
  const path = usePathname();
  const ver = useSearchParams().get("ver");
  const [abierto, setAbierto] = useState(false);
  useEffect(() => { setAbierto(false); }, [path, ver]);
  const TABS = tabsPara(esGestor);
  const enTabs = (i: ItemMenu) => TABS.some((t) => t.href === i.href && !i.ver);
  const grupos = menuPara(esGestor).map((g) => ({ ...g, items: g.items.filter((i) => !enTabs(i)) })).filter((g) => g.items.length);
  const masActivo = grupos.some((g) => g.items.some((i) => itemActivo(i, path, ver)));

  return (
    <>
      <header className="m-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-3d.png" alt="Conexión" />
        <strong>{tituloDe(path, ver)}</strong>
        <span className="m-avatar" aria-hidden="true">{nombre.charAt(0)}</span>
      </header>

      <nav className="m-tabs" aria-label="Secciones del panel">
        {TABS.map((t) => {
          const on = itemActivo(t, path, ver);
          return <Link key={t.href} href={t.href} className={on ? "on" : undefined} aria-current={on ? "page" : undefined}><Ico d={t.ico} /><span>{t.label}</span></Link>;
        })}
        <button type="button" className={masActivo || abierto ? "on" : undefined} onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls="m-hoja"><Ico d={I.mas} /><span>Más</span></button>
      </nav>

      {abierto && <div className="m-velo" onClick={() => setAbierto(false)} aria-hidden="true" />}
      <div id="m-hoja" className={`m-hoja${abierto ? " on" : ""}`} role="dialog" aria-label="Más secciones" aria-hidden={!abierto}>
        <span className="m-asa" aria-hidden="true" />
        {grupos.map((g) => (
          <div key={g.titulo ?? "inicio"} className="m-hoja-grupo">
            {g.titulo && <div className="menu-titulo">{g.titulo}</div>}
            <div className="m-hoja-grid">
              {g.items.map((i) => (
                <Link key={i.label} href={urlItem(i)} className={itemActivo(i, path, ver) ? "on" : undefined} tabIndex={abierto ? 0 : -1}>{i.label}</Link>
              ))}
            </div>
          </div>
        ))}
        <div className="m-hoja-pie">
          <span className="muted small"><strong>{nombre}</strong> · {rol}</span>
          <div className="row" style={{ gap: 8 }}>
            <TemaToggle />
            <form action={logout}><button type="submit" className="ghost small" tabIndex={abierto ? 0 : -1}>Cerrar sesión</button></form>
          </div>
        </div>
      </div>
    </>
  );
}
