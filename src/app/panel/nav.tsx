"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { itemActivo, menuPara, urlItem } from "./menu";

// Menú lateral (computador): agrupado por tareas, con la página abierta resaltada.
export function Nav({ esGestor }: { esGestor: boolean }) {
  const path = usePathname();
  const ver = useSearchParams().get("ver");
  return (
    <nav className="menu" aria-label="Menú del panel">
      {menuPara(esGestor).map((g) => (
        <div key={g.titulo ?? "inicio"} className="menu-grupo">
          {g.titulo && <div className="menu-titulo">{g.titulo}</div>}
          {g.items.map((i) => {
            const on = itemActivo(i, path, ver);
            return (
              <Link key={i.label} href={urlItem(i)} className={on ? "active" : undefined} aria-current={on ? "page" : undefined}>
                {i.label}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
