"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Barra fija inferior (lleva a reservar y pagar) que aparece después del hero y se oculta al llegar al cierre (#cierre).
export function BarraReserva({ href }: { href: string }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const cierre = document.getElementById("cierre");
    const f = () => {
      const pasado = window.scrollY > window.innerHeight * 0.8;
      const enCierre = cierre ? cierre.getBoundingClientRect().top < window.innerHeight : false;
      setVer(pasado && !enCierre);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className={`sticky-cta${ver ? " ver" : ""}`} aria-hidden={!ver}>
      <span>Consejo Real · USD 147</span>
      <Link href={href} className="btn" data-evento="cta_consejo" tabIndex={ver ? 0 : -1}>Quiero mi Consejo Real</Link>
    </div>
  );
}
